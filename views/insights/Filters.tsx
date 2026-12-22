"use client";

import { useEffect, useRef, type FormEvent } from "react";
import { useCatalog } from "@/components/CatalogProvider";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { LoaderCircle, Search } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { INSIGHTS_PATH, SERVICE_PAGES } from "@/lib/routes";
import { useListNavigation } from "./ListNavigation";
import { listUrl } from "./listUrl";

/** Search box and category chips. Both live in the URL, so results can be shared and the back button works. */
export default function Filters() {
  const params = useSearchParams();
  return <FiltersForm query={params.get("q") ?? ""} category={params.get("category") ?? ""} />;
}

/** Also the prerendered fallback, with nothing selected. */
export function FiltersForm({ query = "", category = "" }: { query?: string; category?: string }) {
  const { href, t } = useLang();
  const { areas } = useCatalog();
  const categories =
    areas?.filter((area) => area.slug !== "real-estate-registry") ??
    SERVICE_PAGES.map((slug) => ({ slug, short_name: t.insights.categories[slug] }));
  const { target, go } = useListNavigation();
  /** The chip just clicked, while its articles load. */
  const selected =
    target === null ? category : (new URLSearchParams(target.split("?")[1]).get("category") ?? "");
  const Icon = target === null ? Search : LoaderCircle;
  const input = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const base = href(INSIGHTS_PATH);

  // Follow the URL on back, forward and reset, but never overwrite what is being typed.
  useEffect(() => {
    if (input.current && input.current !== document.activeElement) input.current.value = query;
  }, [query]);
  useEffect(() => () => clearTimeout(timer.current), []);

  function search() {
    clearTimeout(timer.current);
    const q = input.current?.value.trim() ?? "";
    if (q !== query) go(listUrl(base, { q, category: selected }), { replace: true });
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    search();
  }

  return (
    <>
      <form
        role="search"
        action={base}
        onSubmit={submit}
        className="relative mx-auto mt-8 max-w-xl"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 start-5 grid place-items-center text-muted-foreground"
        >
          <Icon className={`size-5 ${target === null ? "" : "animate-spin text-primary"}`} />
        </span>
        <input
          ref={input}
          type="search"
          name="q"
          defaultValue={query}
          onChange={() => {
            clearTimeout(timer.current);
            timer.current = setTimeout(search, 350);
          }}
          aria-label={t.insights.search}
          placeholder={t.insights.search}
          className="h-14 w-full rounded-full border border-input bg-card pe-28 ps-13 text-base outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
        />
        {category && <input type="hidden" name="category" value={category} />}
        <button
          type="submit"
          className="absolute end-1.5 top-1.5 h-11 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-transform active:scale-95"
        >
          {t.insights.submit}
        </button>
      </form>
      <nav aria-label={t.insights.topics} className="mt-7">
        <ul className="flex flex-wrap justify-center gap-2">
          {[{ slug: "", short_name: t.insights.all }, ...categories].map(({ slug, short_name }) => (
            <li key={slug}>
              <Link
                href={listUrl(base, { q: query, category: slug })}
                scroll={false}
                onNavigate={(event) => {
                  event.preventDefault();
                  if (slug !== selected) go(listUrl(base, { q: query, category: slug }));
                }}
                aria-current={slug === selected ? "true" : undefined}
                className="block rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground transition duration-200 active:scale-95 hover:border-primary/50 hover:text-foreground aria-[current]:border-foreground aria-[current]:bg-foreground aria-[current]:text-background"
              >
                {short_name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
