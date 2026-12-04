export type EnquiryTypeId = "general" | "trials" | "partnership" | "media";
export type EnquiryStatusFilter = "new" | "handled";

// A row in the list: only a short preview of the message.
export type EnquirySummary = {
  id: string;
  fullName: string;
  email: string;
  type: EnquiryTypeId;
  subject: string | null;
  preview: string;
  createdAt: string;
  // Null means nobody has marked it as handled yet.
  handledAt: string | null;
};

export type EnquiryDetail = EnquirySummary & {
  phone: string | null;
  organisation: string | null;
  message: string;
  consent: boolean;
};

export type EnquiryList = {
  items: EnquirySummary[];
  total: number;
  page: number;
  pageSize: number;
  // How many are still waiting, whatever the filters are.
  newCount: number;
};
