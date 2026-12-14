import React from "react";
import Script from "next/script";

export function AnalyticsScripts() {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim();
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID?.trim();

  if (!pixelId && !clarityId) return null;

  return (
    <>
      {pixelId && (
        <Script id="makido-meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${pixelId.replace(/[^0-9A-Za-z_-]/g, "")}');
            fbq('track', 'PageView');
          `}
        </Script>
      )}
      {clarityId && (
        <Script id="makido-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${clarityId.replace(/[^0-9A-Za-z_-]/g, "")}");
          `}
        </Script>
      )}
    </>
  );
}
