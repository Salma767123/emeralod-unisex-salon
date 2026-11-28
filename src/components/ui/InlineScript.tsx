/**
 * Inline script that runs while the HTML is being parsed, before first paint.
 *
 * It is a real script only in the server's HTML. On the client React would
 * warn about rendering a script tag (and would never run it anyway), so there
 * it becomes inert `text/plain`; `suppressHydrationWarning` covers the
 * difference. Pattern from the Next.js "preventing flash before hydration"
 * guide. Use it from a Client Component.
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
