import FinalCta from "@components/home/final-cta";
import type { ServiceDetail } from "@/lib/service-details";

export default function ServiceCustomerAssistance({
  service,
}: {
  service?: ServiceDetail;
}) {
  return (
    <FinalCta
      eyebrow={service?.finalCtaTag || ""}
      title={service?.finalCtaTitle || ""}
      description={service?.finalCtaDescription || ""}
      primaryText={service?.finalCtaButtonLabel || ""}
      primaryHref="/contact-us"
    />
  );
}
