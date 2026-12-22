import { revalidateTag } from "next/cache";

// Keep the webhook contract for existing callers. Live reads no longer depend on it.
const TAGS = ["insights", "logos", "catalog", "reviews"];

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
