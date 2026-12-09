import Script from "next/script";

/** Google Analytics 4 measurement ID of the property "sublimapparel.com". */
const MEASUREMENT_ID = "G-CNN4LNGR2D";

/**
 * Google tag for the whole site. Page views after a client-side navigation
 * are recorded by the stream's enhanced measurement.
 */
export function Analytics() {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${MEASUREMENT_ID}');`}
      </Script>
    </>
  );
}
