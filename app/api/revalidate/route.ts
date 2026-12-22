import { revalidateTag } from "next/cache";

/** The cache tags of the backend reads: lib/insights.ts, lib/logos.ts, lib/catalog.ts and lib/reviews.ts. */
const TAGS = ["insights", "logos", "catalog", "reviews"];

/**
 * Refreshes the backend content at once, instead of within five minutes. The API has no webhook,
 * so call it after publishing in the dashboard:
 *
 *   curl -X POST "https://primelex-app.vercel.app/api/revalidate?tag=insights" \
 *     -H "Authorization: Bearer $REVALIDATE_SECRET"
 *
 * Without `tag`, all of them are refreshed. `expire: 0` makes the next visit wait for fresh data rather
 * than see the old copy once (updateTag would do the same, but only works in server actions).
 */
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ revalidated: false }, { status: 401 });
  }
  const tag = new URL(request.url).searchParams.get("tag");
  if (tag && !TAGS.includes(tag)) {
    return Response.json({ revalidated: false, tags: TAGS }, { status: 400 });
  }
  const tags = tag ? [tag] : TAGS;
  for (const name of tags) revalidateTag(name, { expire: 0 });
  return Response.json({ revalidated: tags });
}
