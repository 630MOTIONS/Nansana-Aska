import type { EnquiryTypeId } from "./enquiries-types";

export const enquiryTypes: { id: EnquiryTypeId; label: string }[] = [
  { id: "general", label: "General question" },
  { id: "trials", label: "Player trials" },
  { id: "partnership", label: "Partnership" },
  { id: "media", label: "Media request" },
];

export function enquiryTypeLabel(id: EnquiryTypeId): string {
  return enquiryTypes.find((type) => type.id === id)?.label ?? id;
}
