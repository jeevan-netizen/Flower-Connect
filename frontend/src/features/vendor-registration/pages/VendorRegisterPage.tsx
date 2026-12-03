import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SlideUp } from "@/motion/SlideUp";
import { useServiceLocations } from "@/features/location/queries";
import { useRegisterVendor } from "@/features/vendor-registration/queries";
import {
  isVendorRegisterField,
  vendorRegisterSchema,
  type VendorRegisterForm,
} from "@/features/vendor-registration/form-schema";
import {
  buildVendorRegisterRequest,
  VENDOR_REGISTER_DEFAULTS,
  type VendorRegistrationResult,
} from "@/features/vendor-registration/types";
import { TextInput } from "@/features/vendor-registration/components/TextInput";
import { PasswordField } from "@/features/auth/components/PasswordField";
import {
  FormErrorSummary,
  SubmitButton,
  SuccessMessage,
} from "@/features/vendor/components/FormFields";
import { Card, PageHeading } from "@/features/vendor/components/StatCard";
import { FadeIn } from "@/motion/FadeIn";
import { FOCUS_RING, PRESSABLE } from "@/motion/pressable";
import { toApiError, type ApiErrorInfo } from "@/shared/lib/api-error";

/**
 * The vendor entry point (plan task 1.7).
 *
 * Public page: `POST /api/v1/vendors/register` creates the FLORIST account and a
 * `PENDING_APPROVAL` profile in one transaction. It returns the profile, **not**
 * tokens, so this page deliberately never touches the auth store — it hands off to
 * the existing login page with `from: "/vendor"`, which lands the new florist on the
 * Task 2.9 vendor dashboard where the existing pending-approval banner explains the
 * wait. No approval state is evaluated here; the banner owns that.
 *
 * The form sends only the identity, business and location fields. Every delivery
 * setting is optional on the backend and falls back to its schema default, and the
 * vendor edits them on `/vendor/settings` and `/vendor/hours`, which are the same
 * profile resource (docs/decisions.md, D-15).
 */
export function VendorRegisterPage() {
  const {
    data: cities,
    isPending: locationsPending,
    error: locationsError,
    refetch: refetchLocations,
  } = useServiceLocations();
  const registerVendor = useRegisterVendor();

  const [registered, setRegistered] = useState<VendorRegistrationResult | null>(null);
  const [registeredEmail, setRegisteredEmail] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<ApiErrorInfo | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<VendorRegisterForm>({
    resolver: zodResolver(vendorRegisterSchema),
    defaultValues: VENDOR_REGISTER_DEFAULTS,
  });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null);

    try {
      const result = await registerVendor.mutateAsync(buildVendorRegisterRequest(values, cities));
      setRegistered(result);
      setRegisteredEmail(values.email.trim());
    } catch (error) {
      const info = toApiError(error);
      setSubmitError(info);
      // Surface per-field backend messages on the matching inputs. Unknown keys stay
      // in the summary banner.
      Object.entries(info.validation).forEach(([field, message]) => {
        if (isVendorRegisterField(field)) {
          setError(field, { type: "server", message });
        }
      });
    }
  });

  if (registered) {
    return (
      <SlideUp className="mx-auto max-w-2xl space-y-6">
        <PageHeading
          title="Application received"
          description="FlowerConnect reviews every new florist before it can list products."
        />

        <Card>
          <SuccessMessage
            message={`Thanks — ${registered.businessName} has been registered in ${registered.city}.`}
          />
          {registered.requestedServiceCity && (
            <p className="rounded-md bg-bolder-blush-light p-4 text-sm text-bolder-rose-deep">
              This is a new city. It will be added to delivery cities when your shop application
              is approved.
            </p>
          )}
          <p className="mt-3 text-sm text-bolder-muted">
            Your profile is <span className="font-medium">{registered.status}</span> until an
            administrator approves it. Sign in now to follow your application in the vendor
            dashboard; listing products unlocks once you are approved.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to="/login"
              state={{ registeredEmail, from: "/vendor" }}
              className={`rounded-md border border-transparent bg-bolder-rose-action px-4 py-2 text-sm font-medium text-white hover:bg-bolder-rose-deep ${PRESSABLE}`}
            >
              Sign in to your vendor dashboard
            </Link>
            <button
              type="button"
              onClick={() => {
                setRegistered(null);
                setRegisteredEmail(null);
              }}
              className={`rounded-md border border-bolder-line-control bg-bolder-surface px-4 py-2 text-sm font-medium text-bolder-text hover:bg-bolder-bg ${PRESSABLE} ${FOCUS_RING}`}
            >
              Register another shop
            </button>
          </div>
        </Card>
      </SlideUp>
    );
  }

  return (
    <SlideUp className="mx-auto max-w-2xl space-y-6">
      <PageHeading
        title="Register your flower shop"
        description="Create a florist account, add your shop address, and choose the city you serve. Your shop can deliver anywhere in that city. An administrator approves every new shop before it can list products."
      />

      <Card>
        <form className="space-y-5" onSubmit={onSubmit} noValidate>
          <FormErrorSummary
            message={
              submitError && Object.keys(submitError.validation).length === 0
                ? submitError.message
                : submitError
                  ? "Some fields need attention."
                  : null
            }
          />

          <fieldset className="space-y-5">
            <legend className="text-sm font-semibold text-bolder-text">Your account</legend>
            <TextInput
              label="Full name"
              autoComplete="name"
              error={errors.fullName?.message}
              registration={register("fullName")}
            />
            <TextInput
              label="Email address"
              type="email"
              autoComplete="email"
              error={errors.email?.message}
              registration={register("email")}
            />
            <TextInput
              label="Phone number"
              type="tel"
              autoComplete="tel"
              hint="Optional. 7-15 digits, with an optional leading +."
              error={errors.phone?.message}
              registration={register("phone")}
            />
            <PasswordField
              label="Password"
              autoComplete="new-password"
              error={errors.password?.message}
              registration={register("password")}
            />
            <PasswordField
              label="Confirm password"
              autoComplete="new-password"
              error={errors.confirmPassword?.message}
              registration={register("confirmPassword")}
            />
          </fieldset>

          <fieldset className="space-y-5 border-t border-bolder-line pt-5">
            <legend className="text-sm font-semibold text-bolder-text">Your business</legend>
            <TextInput
              label="Business name"
              error={errors.businessName?.message}
              registration={register("businessName")}
            />
            <TextInput
              label="Description"
              multiline
              hint="Optional. Shown to customers browsing nearby shops."
              error={errors.description?.message}
              registration={register("description")}
            />
          </fieldset>

          <fieldset className="space-y-5 border-t border-bolder-line pt-5">
            <legend className="text-sm font-semibold text-bolder-text">Shop address</legend>
            <TextInput
              label="Address line 1"
              autoComplete="address-line1"
              error={errors.addressLine1?.message}
              registration={register("addressLine1")}
            />
            <TextInput
              label="Address line 2"
              autoComplete="address-line2"
              hint="Optional."
              error={errors.addressLine2?.message}
              registration={register("addressLine2")}
            />
            <TextInput
              label="City"
              autoComplete="address-level2"
              list="vendor-city-options"
              hint="Choose a listed city or type a new one. A new city is added after your shop application is approved."
              error={errors.city?.message}
              registration={register("city")}
            />
            <datalist id="vendor-city-options">
              {(cities ?? []).map((city) => (
                <option key={city.city} value={city.city} />
              ))}
            </datalist>

            {locationsError && (
              <FadeIn
                role="alert"
                className="rounded-md bg-bolder-danger-surface p-3 text-sm text-bolder-danger"
              >
                <p>Existing city suggestions could not be loaded. You can still type your city.</p>
                <button
                  type="button"
                  onClick={() => void refetchLocations()}
                  className={`mt-2 inline-flex rounded-md font-medium underline underline-offset-2 ${PRESSABLE} ${FOCUS_RING}`}
                >
                  Try again
                </button>
              </FadeIn>
            )}

          </fieldset>

          <SubmitButton
            isSubmitting={isSubmitting || registerVendor.isPending}
            idleLabel="Submit application"
            busyLabel="Submitting..."
          />

          {locationsPending && <p className="text-xs text-bolder-muted">Loading city suggestions…</p>}
        </form>
      </Card>

      <p className="text-center text-sm text-bolder-muted">
        Already registered?{" "}
        <Link
          to="/login"
          state={{ from: "/vendor", floristEntry: true }}
          className="font-medium text-bolder-rose-action transition-colors duration-micro ease-standard hover:text-bolder-rose-strong"
        >
          Sign in
        </Link>{" "}
        or{" "}
        <Link
          to="/register"
          className="font-medium text-bolder-rose-action transition-colors duration-micro ease-standard hover:text-bolder-rose-strong"
        >
          create a customer account
        </Link>
        .
      </p>
    </SlideUp>
  );
}
