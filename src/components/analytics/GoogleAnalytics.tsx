const DEFAULT_TAG_ID = "G-SC74Z3Q6N2";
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

  const inlineScript = isGtmContainer
    ? `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`
    : `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${tagId}');`;

  return (
    <>
      <script async src={scriptSrc} />
      <script dangerouslySetInnerHTML={{ __html: inlineScript }} />
    </>
  );
}
