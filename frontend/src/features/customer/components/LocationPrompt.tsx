import { useId } from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "@/features/auth/stores/auth-store";
import { Card } from "@/features/vendor/components/StatCard";
import { FadeIn } from "@/motion/FadeIn";

interface LocationPromptProps {
  title?: string;
  description?: string;
}

const DEFAULT_TITLE = "Choose your delivery area";
const DEFAULT_DESCRIPTION =
  "Sign in and choose your delivery city in your profile to see shops that serve your area.";

/**
 * The gate in front of every location-aware catalogue surface.
 *
 * Location is account-owned and can only be changed in Profile. This prompt
 * directs a customer there rather than offering a second city selector.
 */
export function LocationPrompt({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
}: LocationPromptProps) {
  const { isAuthenticated, user } = useAuthStore();
  const headingId = useId();
  const hasCustomerProfile = isAuthenticated && user?.role === "CUSTOMER";

  return (
    <FadeIn>
      <Card>
        {/*
          The region is named by its heading, not by a second "Delivery location"
          string: the picker below already owns that name, and two elements
          answering to the same accessible name makes the control ambiguous to
          a screen reader.
        */}
        <div role="region" aria-labelledby={headingId}>
          <h2 id={headingId} className="text-lg font-semibold text-bolder-text">
            {title}
          </h2>
          <p className="mt-1 text-sm text-bolder-muted">{description}</p>
          <Link
            to={hasCustomerProfile ? "/profile" : "/login"}
            className="mt-4 inline-flex rounded-md bg-bolder-rose-action px-4 py-2 text-sm font-medium text-white hover:bg-bolder-rose-deep"
          >
            {hasCustomerProfile ? "Choose location in Profile" : "Sign in to choose your location"}
          </Link>
        </div>
      </Card>
    </FadeIn>
  );
}
