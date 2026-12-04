import "server-only";
import { apiRequest, unwrap } from "./api";
import { getAuth } from "./auth";
import type {
  EnquiryDetail,
  EnquiryList,
  EnquiryStatusFilter,
  EnquiryTypeId,
} from "./enquiries-types";

export async function listEnquiries(filters: {
  status?: EnquiryStatusFilter;
  type?: EnquiryTypeId;
  q?: string;
  page?: number;
}) {
  const { token } = await getAuth();

  const params = new URLSearchParams();
  if (filters.status) params.set("status", filters.status);
  if (filters.type) params.set("type", filters.type);
  if (filters.q) params.set("q", filters.q);
  if (filters.page && filters.page > 1) params.set("page", String(filters.page));
  const query = params.toString();

  return unwrap(
    await apiRequest<EnquiryList>(`/admin/enquiries${query ? `?${query}` : ""}`, {
      token,
    }),
  );
}

export async function getEnquiry(id: string): Promise<EnquiryDetail | null> {
  const { token } = await getAuth();
  const result = await apiRequest<EnquiryDetail>(
    `/admin/enquiries/${encodeURIComponent(id)}`,
    { token },
  );
  if (!result.ok && result.status === 404) return null;
  return unwrap(result);
}
