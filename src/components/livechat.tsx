"use client";

import { useState } from "react";
import Script from "next/script";
import { LITECHAT_EMBED, LITECHAT_LOADER } from "@/lib/site";

/**
 * LiteChat: the live chat widget (same two scripts as sodraqam.com and sodeduplus.com).
 * The channel is set once in lib/site.ts (LITECHAT_CHANNEL_ID). The embed script is loaded only
 * after the loader has run, so it always finds the channel config (avoids a "serverUrl" race).
 * Mounted once in the root layout and in the global 404 page.
 */
export function LiteChat() {
  const [loaderReady, setLoaderReady] = useState(false);
  return (
    <>
      <Script id="litechat-loader" src={LITECHAT_LOADER} strategy="afterInteractive" onLoad={() => setLoaderReady(true)} />
      {loaderReady ? <Script id="litechat-embed" src={LITECHAT_EMBED} strategy="afterInteractive" /> : null}
    </>
  );
}
