import api from "@/shared/lib/api";
import type { VendorProfile } from "@/features/vendor/types";
import type {
  AdminFarmer,
  AdminFarmerDetail,
  AdminFarmerFilters,
  AdminFarmerPageResponse,
  AdminFarmerStatusRequest,
  AdminRole,
  AdminUser,
  AdminUserPageResponse,
  ApproveServiceLocationProposalRequest,
  ServiceLocationProposal,
  UserStatus,
  UserStatusUpdateRequest,
  VendorAdminReasonRequest,
  NewCityApprovalRequest,
  VendorListFilters,
  VendorProfilePageResponse,
  MarkRefundRequest,
  RefundMarkedResponse,
  RefundQueuePageResponse,
  RefundQueueFilters,
} from "@/features/admin/types";
import type {
  AnalyticsDailyTrend,
  AnalyticsOverviewResponse,
} from "@/features/review/types";
import { ADMIN_PAGE_SIZE } from "@/features/admin/types";

/**
 * The admin API client — plan task 2.10.
 *
 * Every call here sits under `/api/v1/admin/**`, which `SecurityConfig` matches
 * with `hasRole("ADMIN")`. That backend check is the authorization authority; the
 * frontend `ProtectedRoute roles={["ADMIN"]}` is routing UX only.
 */

/* -------------------------------------------------------------------------- */
/* Vendor administration (plan task 2.6)                                       */
/* -------------------------------------------------------------------------- */

/**
 * `GET /api/v1/admin/vendors` — page of vendor profiles, optionally narrowed to
 * one status. Sorted by `businessName` then `id`, so paging is stable.
 *
 * The backend clamps `size` to `1..100` and defaults `page` to `0`; the caller
 * always sends an explicit size so the page controls know what they asked for.
 */
export async function fetchAdminVendors(
  filters: VendorListFilters,
): Promise<VendorProfilePageResponse> {
  const params: Record<string, string> = {
    page: String(filters.page),
    size: String(ADMIN_PAGE_SIZE),
  };
  if (filters.status) {
    params.status = filters.status;
  }

  const response = await api.get<VendorProfilePageResponse>("/admin/vendors", { params });
  return response.data;
}

/**
 * `POST /api/v1/admin/vendors/{id}/approve` — `PENDING_APPROVAL -> APPROVED`.
 * No request body: the reason field belongs only to reject and suspend.
 */
export async function approveVendor(
  profileId: number,
  payload?: NewCityApprovalRequest,
): Promise<VendorProfile> {
  const response = payload
    ? await api.post<VendorProfile>(`/admin/vendors/${profileId}/approve`, payload)
    : await api.post<VendorProfile>(`/admin/vendors/${profileId}/approve`);
  return response.data;
}

/**
 * `POST /api/v1/admin/vendors/{id}/reject` — `PENDING_APPROVAL -> REJECTED`.
 * The reason is `@NotBlank` and is stored on the `audit_log` row.
 */
export async function rejectVendor(
  profileId: number,
  payload: VendorAdminReasonRequest,
): Promise<VendorProfile> {
  const response = await api.post<VendorProfile>(`/admin/vendors/${profileId}/reject`, payload);
  return response.data;
}

/**
 * `POST /api/v1/admin/vendors/{id}/suspend` — `APPROVED -> SUSPENDED`.
 * In-flight orders are deliberately unaffected (D-6).
 */
export async function suspendVendor(
  profileId: number,
  payload: VendorAdminReasonRequest,
): Promise<VendorProfile> {
  const response = await api.post<VendorProfile>(`/admin/vendors/${profileId}/suspend`, payload);
  return response.data;
}

/**
 * `POST /api/v1/admin/vendors/{id}/reinstate` — `SUSPENDED -> APPROVED`.
 * Deliberately distinct from `approve` because reinstatement skips a fresh
 * approval review. No request body.
 */
export async function reinstateVendor(profileId: number): Promise<VendorProfile> {
  const response = await api.post<VendorProfile>(`/admin/vendors/${profileId}/reinstate`);
  return response.data;
}

/* -------------------------------------------------------------------------- */
/* Service location proposals (Phase 14 vendor registration)                  */
/* -------------------------------------------------------------------------- */

/**
 * `GET /api/v1/locations/proposals` — pending proposals awaiting administrator
 * review, oldest first. No pagination parameters are sent: the backend returns
 * every PENDING proposal in one list (the volume is low by design).
 */
export async function fetchServiceLocationProposals(): Promise<ServiceLocationProposal[]> {
  const response = await api.get<ServiceLocationProposal[]>("/locations/proposals");
  return response.data;
}

/**
 * `POST /api/v1/locations/proposals/{id}/approve` — flips a PENDING proposal to
 * APPROVED and creates the real service location with administrator-supplied
 * coordinates and timezone.
 */
export async function approveServiceLocationProposal(
  proposalId: number,
  payload: ApproveServiceLocationProposalRequest,
): Promise<ServiceLocationProposal> {
  const response = await api.post<ServiceLocationProposal>(
    `/locations/proposals/${proposalId}/approve`,
    payload,
  );
  return response.data;
}

/**
 * `POST /api/v1/locations/proposals/{id}/reject` — flips a PENDING proposal to
 * REJECTED and records the reason.
 */
export async function rejectServiceLocationProposal(
  proposalId: number,
  payload: VendorAdminReasonRequest,
): Promise<ServiceLocationProposal> {
  const response = await api.post<ServiceLocationProposal>(
    `/locations/proposals/${proposalId}/reject`,
    payload,
  );
  return response.data;
}

/* -------------------------------------------------------------------------- */
/* User administration (plan task 2.8)                                         */
/* -------------------------------------------------------------------------- */

/**
 * `GET /api/v1/admin/users` — page of users, optionally narrowed to one role
 * and/or one status. `AdminUserService` combines the two filters with `AND` and
 * rejects an unseeded role name with 400 `VALIDATION_FAILED`.
 */
export async function fetchAdminUsers(filters: {
  role: AdminRole | null;
  status: UserStatus | null;
  page: number;
}): Promise<AdminUserPageResponse> {
  const params: Record<string, string> = {
    page: String(filters.page),
    size: String(ADMIN_PAGE_SIZE),
  };
  if (filters.role) {
    params.role = filters.role;
  }
  if (filters.status) {
    params.status = filters.status;
  }

  const response = await api.get<AdminUserPageResponse>("/admin/users", { params });
  return response.data;
}

/**
 * `PATCH /api/v1/admin/users/{id}/status`.
 *
 * The backend refuses a self-targeted change with 403 `FORBIDDEN` (`D-14`) — see
 * `UserStatusService.changeStatus`. The admin UI disables the control for the
 * signed-in admin's own row, but that is usability only; this call is still made
 * the same way and any 403 is reported from the error envelope.
 */
export async function updateUserStatus(
  userId: number,
  payload: UserStatusUpdateRequest,
): Promise<AdminUser> {
  const response = await api.patch<AdminUser>(`/admin/users/${userId}/status`, payload);
  return response.data;
}

/* -------------------------------------------------------------------------- */
/* Refund queue (plan Phase 8, task 8.3)                                       */
/* -------------------------------------------------------------------------- */

/**
 * `GET /api/v1/admin/refunds` — paginated page of `REFUND_PENDING` payments,
 * optionally narrowed to one vendor and/or a date range.
 *
 * The backend clamps `size` to `1..100` and defaults `page` to `0`; the caller
 * always sends an explicit size so the page controls know what they asked for.
 * Null filters are omitted entirely rather than sent as empty strings.
 */
export async function fetchRefundQueue(
  filters: RefundQueueFilters,
): Promise<RefundQueuePageResponse> {
  const params: Record<string, string> = {
    page: String(filters.page),
    size: String(ADMIN_PAGE_SIZE),
  };
  if (filters.status) {
    params.status = filters.status;
  }
  if (filters.vendorId) {
    params.vendorId = String(filters.vendorId);
  }
  if (filters.fromDate) {
    params.fromDate = filters.fromDate;
  }
  if (filters.toDate) {
    params.toDate = filters.toDate;
  }

  const response = await api.get<RefundQueuePageResponse>("/admin/refunds", { params });
  return response.data;
}

/**
 * `POST /api/v1/admin/refunds/{orderId}/mark` — marks a `REFUND_PENDING`
 * payment as `REFUNDED`. Requires a non-blank reference note of at most 500
 * characters.
 */
export async function markRefunded(
  orderId: number,
  payload: MarkRefundRequest,
): Promise<RefundMarkedResponse> {
  const response = await api.post<RefundMarkedResponse>(
    `/admin/refunds/${orderId}/mark`,
    payload,
  );
  return response.data;
}

/**
 * `POST /api/v1/orders/{orderId}/cancel` — admin cancels any order.
 * A reason is mandatory for an admin cancellation.
 */
export async function adminCancelOrder(
  orderId: number,
  reason: string,
): Promise<{ id: number; status: string; paymentStatus: string; refundPending: boolean }> {
  const response = await api.post<{
    id: number;
    status: string;
    paymentStatus: string;
    refundPending: boolean;
  }>(`/orders/${orderId}/cancel`, { reason });
  return response.data;
}

/* -------------------------------------------------------------------------- */
/* Analytics (plan Phase 12, task 12.4)                                       */
/* -------------------------------------------------------------------------- */

/**
 * `GET /api/v1/admin/analytics/overview` — summary metrics for a date range:
 * delivered orders, marketplace sales, platform revenue, active
 * vendors/customers, top vendors, dispute rate.
 */
export async function fetchAnalyticsOverview(
  fromDate?: string,
  toDate?: string,
): Promise<AnalyticsOverviewResponse> {
  const params: Record<string, string> = {};
  if (fromDate) {
    params.fromDate = fromDate;
  }
  if (toDate) {
    params.toDate = toDate;
  }
  const response = await api.get<AnalyticsOverviewResponse>("/admin/analytics/overview", {
    params,
  });
  return response.data;
}

/**
 * `GET /api/v1/admin/analytics/daily-trends` — daily delivered-order trend
 * series, zero-filled for days with no activity. Buckets are in UTC.
 */
export async function fetchAnalyticsDailyTrends(
  fromDate?: string,
  toDate?: string,
): Promise<AnalyticsDailyTrend[]> {
  const params: Record<string, string> = {};
  if (fromDate) {
    params.fromDate = fromDate;
  }
  if (toDate) {
    params.toDate = toDate;
  }
  const response = await api.get<AnalyticsDailyTrend[]>("/admin/analytics/daily-trends", {
    params,
  });
  return response.data;
}

/* -------------------------------------------------------------------------- */
/* Farmer administration (Admin Farmer Management)                            */
/* -------------------------------------------------------------------------- */

/**
 * `GET /api/v1/admin/farmers` — page of farmer accounts, optionally narrowed to
 * one account status and/or a free-text search over name, email and mobile
 * number. ADMIN-only.
 */
export async function fetchAdminFarmers(
  filters: AdminFarmerFilters,
): Promise<AdminFarmerPageResponse> {
  const params: Record<string, string> = {
    page: String(filters.page),
    size: String(ADMIN_PAGE_SIZE),
  };
  if (filters.search) {
    params.search = filters.search;
  }
  if (filters.status) {
    params.status = filters.status;
  }

  const response = await api.get<AdminFarmerPageResponse>("/admin/farmers", { params });
  return response.data;
}

/**
 * `GET /api/v1/admin/farmers/{id}` — one farmer's profile, linked florists and
 * a vendor-separated read-only ledger overview. ADMIN-only.
 */
export async function fetchAdminFarmerDetail(
  farmerId: number,
): Promise<AdminFarmerDetail> {
  const response = await api.get<AdminFarmerDetail>(`/admin/farmers/${farmerId}`);
  return response.data;
}

/**
 * `POST /api/v1/admin/farmers/{id}/status` — suspends or reactivates a farmer
 * account. A non-blank reason is mandatory and is stored on the audit record.
 * ADMIN-only.
 */
export async function updateFarmerStatus(
  farmerId: number,
  payload: AdminFarmerStatusRequest,
): Promise<AdminFarmer> {
  const response = await api.patch<AdminFarmer>(`/admin/farmers/${farmerId}/status`, payload);
  return response.data;
}
