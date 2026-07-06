import { z } from "zod";

export const quoteSchema = z.object({
  name: z.string().min(2, "이름을 입력해 주세요"),
  phone: z.string().min(10, "연락처를 입력해 주세요"),
  address: z.string().min(2, "주소를 입력해 주세요"),
  area: z.string().optional(),
  businessType: z.string().min(1, "업종을 선택해 주세요"),
  demolitionType: z.string().min(1, "철거 종류를 선택해 주세요"),
  hasWaste: z.enum(["yes", "no"]),
  needsRestoration: z.enum(["yes", "no"]),
  needsSubsidy: z.enum(["yes", "no"]),
  preferredDate: z.string().optional(),
  message: z.string().optional(),
});

export type QuoteFormData = z.infer<typeof quoteSchema>;
