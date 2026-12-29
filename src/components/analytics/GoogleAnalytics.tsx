import Script from "next/script";

const DEFAULT_TAG_ID = "GTM-5LDFZVBL";
const VALID_TAG_ID = /^(GTM|G|GT|AW|DC)-[A-Z0-9]+$/i;

export function GoogleAnalytics() {
  const tagId =
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || DEFAULT_TAG_ID;

  if (!VALID_TAG_ID.test(tagId)) {
    return null;
  }

  const isGtmContainer = tagId.toUpperCase().startsWith("GTM-");
  const scriptSrc = isGtmContainer
    ? `https://www.googletagmanager.com/gtm.js?id=${tagId}`
    : `https://www.googletagmanager.com/gtag/js?id=${tagId}`;

  return (
    <>
      <Script src={scriptSrc} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {isGtmContainer
          ? `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
        `
          : `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${tagId}');
        `}
      </Script>
    </>
  );
}
