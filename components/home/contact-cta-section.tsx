import { getContactCtaData, getContactPageData } from "@/lib/apis";
import ContactCta from "./contact-cta";

export default async function ContactCtaSection({
  isContactPage,
}: {
  isContactPage?: boolean;
}) {
  const [contactCtaData, contactPageData] = await Promise.all([
    getContactCtaData().catch(() => null),
    getContactPageData().catch(() => null),
  ]);

  const mergedData = {
    _id: contactCtaData?._id || "contactCta",
    tag: contactCtaData?.tag,
    title: contactCtaData?.title,
    description: contactCtaData?.description,
    // Form fields always come from the Contact Us Page schema
    firstNameLabel: contactPageData?.formFirstNameLabel,
    firstNamePlaceholder: contactPageData?.formFirstNamePlaceholder,
    lastNameLabel: contactPageData?.formLastNameLabel,
    lastNamePlaceholder: contactPageData?.formLastNamePlaceholder,
    emailLabel: contactPageData?.formEmailLabel,
    emailPlaceholder: contactPageData?.formEmailPlaceholder,
    phoneLabel: contactPageData?.formPhoneLabel,
    phonePlaceholder: contactPageData?.formPhonePlaceholder,
    messageLabel: contactPageData?.formMessageLabel,
    messagePlaceholder: contactPageData?.formMessagePlaceholder,
    submitText: contactPageData?.formSubmitText,
    successTitle: contactPageData?.formSuccessTitle,
    successMessage: contactPageData?.formSuccessMessage,
  };

  return (
    <ContactCta
      contactCtaData={mergedData}
      contactPageData={contactPageData}
      isContactPage={isContactPage}
    />
  );
}
