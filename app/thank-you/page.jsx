"use client";

import Newsletter from "@/components/Home/Newsletter";
import ThankYouView from "@/components/Offers/ThankYouView";

export default function ThankYouPage() {
  return (
    <>
      <ThankYouView prefer="enquiry" />
      <Newsletter />
    </>
  );
}
