import api from "@/shared/lib/api";
import type { ServiceLocationGroup } from "@/features/location/types";

/**
 * `GET /api/v1/locations` — committed service locations, grouped by city.
 *
 * Called with no query parameters, which is the only form of the endpoint that
 * returns every area in one response (any `pincode`/`area`/`page`/`size` turns it
 * into a paginated search instead). The location picker needs the complete list
 * to offer a choice, and the demo region is a single city, so this is a one-shot
 * fetch rather than a search-as-you-type flow.
 *
 * Public endpoint: no Authorization required, which is why the picker works for
 * a signed-out visitor. The customer shell and customer, farmer, and vendor
 * registration/profile pages all use the same reference list.
 * Pending location proposals are kept out of this endpoint; approval creates
 * the service-location row that makes a new city available to selectors.
 */
export async function fetchServiceLocations(): Promise<ServiceLocationGroup[]> {
  const response = await api.get<ServiceLocationGroup[]>("/locations");
  return response.data;
}
