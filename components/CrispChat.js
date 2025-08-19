
import { useEffect } from 'react';

export default function CrispChat() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.$crisp = [];
    window.CRISP_WEBSITE_ID = "REPLACE_WITH_YOUR_CRISP_WEBSITE_ID";
    (function() {
      const d = document;
      const s = d.createElement("script");
      s.src = "https://client.crisp.chat/l.js";
      s.async = 1;
      d.getElementsByTagName("head")[0].appendChild(s);
    })();
  }, []);
  return null;
}
