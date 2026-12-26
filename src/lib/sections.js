/** Next.js ignores navigation to the current #section, so scroll back to it here. */
export function repeatSection(href) {
  const url = new URL(href, window.location.href);
  if (url.hash && url.href === window.location.href) {
    document.getElementById(url.hash.slice(1))?.scrollIntoView();
  }
}
