/** Listing URL with only the filters that are set. */
export function listUrl(
  base: string,
  { q, category, page = 1 }: { q?: string; category?: string; page?: number },
) {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (q) params.set("q", q);
  if (page > 1) params.set("page", String(page));
  return params.size ? base + "?" + params : base;
}
