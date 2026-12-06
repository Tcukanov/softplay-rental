import Script from "next/script";
import { SITE } from "@/lib/site";

/** Same Google tags as the GoDaddy site: GA4 + Google Ads. */
export default function Analytics() {
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${SITE.ga4}`} strategy="afterInteractive" />
      <Script id="gtag-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${SITE.ga4}');
gtag('config', '${SITE.googleAds}');
gtag('config', '${SITE.googleAds2}');`}
      </Script>
    </>
  );
}
