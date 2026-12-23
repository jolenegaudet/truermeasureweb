"use client";

import { useEffect } from "react";

/**
 * Holds `data-tm-currency` on <html> where the stylesheet can see it.
 *
 * ── WHY THIS EXISTS ──────────────────────────────────────────────────────
 *
 * netlify/edge-functions/currency.ts stamps the visitor's currency on <html>
 * before the page is delivered, and app/globals.css shows the matching price
 * from that attribute alone. React never renders the attribute, because no
 * component knows it: it arrives after the build and before the browser.
 *
 * An attribute React does not know about is an attribute React can drop. If
 * the client router ever re-renders the document, the stamp goes with it, the
 * stylesheet falls back to United States dollars, and a parent in Canada is
 * quietly looking at the wrong price with nothing broken on screen to say so.
 *
 * components/plan-cards.tsx has defended against this since it was written,
 * for the home page: its effect reads the attribute, or `window.__TM_CURRENCY`
 * which the inline script in app/layout.tsx saved before React touched
 * anything, and puts it back. Its comment records that the loss was "seen
 * while testing". /gift carries prices and no plan card, so it needs the same
 * defence and had none.
 *
 * ── SEEN, AND WHERE ──────────────────────────────────────────────────────
 *
 * Reproduced on 23 December 2026 while checking /gift: served from a plain
 * static file server, with no RSC payloads beside the pages, Next fetches one,
 * gets a 404, re-renders the document, and `data-tm-currency` is gone about
 * 190ms in. Measured the same way on the live site the same afternoon, on /,
 * /watch and /gift, the attribute survives: production serves those payloads,
 * so nothing re-renders. So this is insurance rather than a fix for a fault
 * anybody is hitting today, on the one page where being wrong means charging
 * somebody in a currency they did not choose.
 *
 * ── WHY IT WATCHES INSTEAD OF SETTING ONCE ───────────────────────────────
 *
 * Because the loss happens AFTER mount, which is after a mount effect has run.
 * A one-shot restore would run first and find nothing wrong. The observer
 * costs one callback on one attribute of one element, and it only ever writes
 * back the value the edge function already chose: it cannot invent a currency,
 * and with nothing stamped it does nothing at all, which is the case the
 * stylesheet already answers with United States dollars.
 */

/* The three the edge function can stamp. Anything else is not a currency this
   site prices in, and is left alone rather than written back. */
const STAMPABLE = ["CAD", "USD", "EUR"];

const ATTRIBUTE = "data-tm-currency";

export function KeepCurrency() {
  useEffect(() => {
    const root = document.documentElement;
    const saved =
      root.getAttribute(ATTRIBUTE) ||
      (window as { __TM_CURRENCY?: string | null }).__TM_CURRENCY ||
      null;

    /* Nothing was stamped: JavaScript off at the edge, or a country it cannot
       place. The stylesheet's own fallback covers that, and guessing here
       would be the one thing content/currency-map.ts exists to prevent. */
    if (!saved || !STAMPABLE.includes(saved)) return;

    const restore = () => {
      if (root.getAttribute(ATTRIBUTE) !== saved) root.setAttribute(ATTRIBUTE, saved);
    };
    restore();

    const observer = new MutationObserver(restore);
    observer.observe(root, { attributes: true, attributeFilter: [ATTRIBUTE] });
    return () => observer.disconnect();
  }, []);

  return null;
}
