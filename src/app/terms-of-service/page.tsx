import type { Metadata } from "next";
import { TermsOfServiceView } from "@/features/landing/components/terms-of-service-view";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for ELIMI LMS governing access to and use of the E-limi website and mobile application.",
};

export default function TermsOfServicePage() {
  return <TermsOfServiceView />;
}
