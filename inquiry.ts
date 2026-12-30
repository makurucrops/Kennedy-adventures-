import { createServerFn } from "@tanstack/react-start";

type InquiryMail = {
  name: string;
  email: string;
  phone?: string;
  travellers?: string;
  month?: string;
  message?: string;
};

export const sendInquiry = createServerFn({ method: "POST" })
  .validator((data: InquiryMail) => data)
  .handler(async ({ data }) => {
    const { deliverInquiry } = await import("./zoho-mail.server.ts");
    await deliverInquiry(data);
    return { ok: true as const };
  });
