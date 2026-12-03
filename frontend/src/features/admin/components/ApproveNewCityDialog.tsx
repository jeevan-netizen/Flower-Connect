import { useId, useState, type FormEvent } from "react";
import type { NewCityApprovalRequest } from "@/features/admin/types";
import type { ApiErrorInfo } from "@/shared/lib/api-error";
import { FormErrorSummary, SubmitButton } from "@/features/vendor/components/FormFields";
import { FOCUS_RING, FIELD_TRANSITION, PRESSABLE } from "@/motion/pressable";

const CONTROL = `mt-1 block w-full rounded-md border-bolder-line-control shadow-sm ${FIELD_TRANSITION} focus:border-bolder-rose focus:ring-bolder-rose sm:text-sm`;

export function ApproveNewCityDialog({
  city,
  isSubmitting,
  error,
  onConfirm,
  onCancel,
}: {
  city: string;
  isSubmitting: boolean;
  error: ApiErrorInfo | null;
  onConfirm: (details: NewCityApprovalRequest) => void;
  onCancel: () => void;
}) {
  const id = useId();
  const [pincode, setPincode] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [timezone, setTimezone] = useState("Asia/Kolkata");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onConfirm({ pincode, latitude: Number(latitude), longitude: Number(longitude), timezone });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-bolder-overlay p-4">
      <div role="dialog" aria-modal="true" aria-labelledby={`${id}-title`} className="w-full max-w-md space-y-4 rounded-lg border border-bolder-line bg-bolder-surface p-5 shadow-lg">
        <div>
          <h2 id={`${id}-title`} className="text-base font-semibold text-bolder-text">
            Approve florist in {city}
          </h2>
          <p className="mt-1 text-sm text-bolder-muted">
            Enter the city-centre location. Approving this application will add {city} to the available delivery cities.
          </p>
        </div>

        <form className="space-y-4" onSubmit={submit}>
          <FormErrorSummary
            message={error ? [error.message, ...Object.values(error.validation)].join(" ") : null}
          />
          <div>
            <label htmlFor={`${id}-pincode`} className="block text-sm font-medium text-bolder-text">City-centre pincode</label>
            <input id={`${id}-pincode`} value={pincode} onChange={(event) => setPincode(event.target.value)} required pattern="[0-9]{6}" maxLength={6} inputMode="numeric" className={CONTROL} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor={`${id}-latitude`} className="block text-sm font-medium text-bolder-text">Latitude</label>
              <input id={`${id}-latitude`} type="number" min="-90" max="90" step="any" value={latitude} onChange={(event) => setLatitude(event.target.value)} required className={CONTROL} />
            </div>
            <div>
              <label htmlFor={`${id}-longitude`} className="block text-sm font-medium text-bolder-text">Longitude</label>
              <input id={`${id}-longitude`} type="number" min="-180" max="180" step="any" value={longitude} onChange={(event) => setLongitude(event.target.value)} required className={CONTROL} />
            </div>
          </div>
          <div>
            <label htmlFor={`${id}-timezone`} className="block text-sm font-medium text-bolder-text">Timezone</label>
            <input id={`${id}-timezone`} value={timezone} onChange={(event) => setTimezone(event.target.value)} required maxLength={64} className={CONTROL} />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={onCancel} disabled={isSubmitting} className={`rounded-md border border-bolder-line-control bg-bolder-surface px-3 py-2 text-sm font-medium text-bolder-text hover:bg-bolder-bg disabled:opacity-50 ${PRESSABLE} ${FOCUS_RING}`}>
              Cancel
            </button>
            <SubmitButton isSubmitting={isSubmitting} idleLabel="Approve and add city" busyLabel="Approving..." />
          </div>
        </form>
      </div>
    </div>
  );
}
