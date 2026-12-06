"use client";

import { useEffect, useId, useRef, useState } from "react";
import { SITE } from "@/lib/site";

/**
 * The same HoneyBook placement the GoDaddy site uses, rendered inside its own
 * iframe (as GoDaddy does), so it loads fresh on every page visit, including
 * client-side navigation.
 * placement 1 = booking form (/book-now), placement 2 = contact form.
 */
export default function HoneyBookForm({ placement }: { placement: 1 | 2 }) {
  const pid = SITE.honeybookPid;
  const id = useId();
  const ref = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(900);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.source !== ref.current?.contentWindow) return;
      const h = (e.data as { hbHeight?: number })?.hbHeight;
      if (typeof h === "number" && h > 0) setHeight(Math.ceil(h) + 20);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  const srcDoc = `<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="margin:0;font-family:Helvetica,Arial,sans-serif">
<div class="hb-p-${pid}-${placement}"></div>
<img height="1" width="1" style="display:none" alt="" src="https://www.honeybook.com/p.png?pid=${pid}">
<script>
(function(h,b,s,n,i,p,e,t){h._HB_=h._HB_||{};h._HB_.pid=i;t=b.createElement(s);t.type="text/javascript";t.async=!0;t.src=n;e=b.getElementsByTagName(s)[0];e.parentNode.insertBefore(t,e);})(window,document,"script","https://widget.honeybook.com/assets_users_production/websiteplacements/placement-controller.min.js","${pid}");
function report(){parent.postMessage({hbHeight:document.documentElement.scrollHeight},"*");}
new ResizeObserver(report).observe(document.body);
setInterval(report,1000);
</script>
</body></html>`;

  return (
    <iframe
      ref={ref}
      key={id}
      title={placement === 1 ? "Booking form" : "Contact form"}
      className="honeybook"
      srcDoc={srcDoc}
      style={{ width: "100%", height, border: 0 }}
    />
  );
}
