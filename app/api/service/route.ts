import { loadAreas, loadServiceBody } from "@/lib/catalog";
import { hasPage, isLang } from "@/lib/routes";

// Only fetch details for services published in the catalog. The server cache is shared by visitors.
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const lang = params.get("lang");
  const slug = params.get("slug");
  if (!lang || !isLang(lang) || !slug) return new Response(null, { status: 400 });
  const areas = await loadAreas(lang);
  if (!areas) return new Response(null, { status: 503 });
  if (
    !areas.some(
      (area) =>
        hasPage(area.slug) &&
        area.groups.some((group) => group.services.some((service) => service.slug === slug)),
    )
  )
    return new Response(null, { status: 404 });
  try {
    return Response.json({ body: await loadServiceBody(lang, slug) });
  } catch {
    return new Response(null, { status: 502 });
  }
}
