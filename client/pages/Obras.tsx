import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CoverSlot from "@/components/obras/CoverSlot";
import { useQuery } from "@tanstack/react-query";
import { fetchWorks } from "@/lib/api";
import {
  WORK_CATEGORIES,
  getCategoryLabel,
  type WorkCategoryId,
} from "@/data/works";

const DEFAULT_CATEGORY = WORK_CATEGORIES[0]?.id ?? "historica";

export default function Obras() {
  const { data: works = [] } = useQuery({ queryKey: ["works"], queryFn: fetchWorks });
  const grouped = groupByCategory(works);

  return (
    <div>
      <PageHero />

      <section className="container py-10 md:py-16">
        <Tabs defaultValue={DEFAULT_CATEGORY} className="w-full">
          <TabsList className="bg-secondary/60 ring-1 ring-inset ring-border/80">
            {WORK_CATEGORIES.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="data-[state=active]:bg-background data-[state=active]:text-foreground rounded-full px-4 py-2 text-sm transition-all data-[state=active]:shadow-sm"
              >
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {WORK_CATEGORIES.map((category) => (
            <TabsContent
              key={category.id}
              value={category.id}
              className="animate-in fade-in-50 slide-in-from-bottom-2 duration-300"
            >
              <Category categoryId={category.id} items={grouped[category.id] ?? []} />
            </TabsContent>
          ))}
        </Tabs>
      </section>
    </div>
  );
}

function PageHero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(1200px_600px_at_30%_10%,hsl(var(--primary)/0.22),transparent)]" />
      </div>
      <div className="container py-12 md:py-16">
        <h1 className="font-brand text-4xl sm:text-5xl">Explorar obras</h1>
        <p className="mt-3 max-w-3xl text-muted-foreground">
          Descubre cada novela según su universo. Abre la ficha de la obra que te interese para leer la sinopsis completa, conocer su fecha de publicación y el género al que pertenece.
        </p>
      </div>
    </section>
  );
}

function Category({ categoryId, items }: { categoryId: WorkCategoryId; items: Array<{ slug: string; title: string; genre: string; date: string; synopsis: string; coverUrl?: string | null }>; }) {
  const categoryLabel = getCategoryLabel(categoryId);

  return (
    <div id={`categoria-${categoryId}`}>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-brand text-2xl md:text-3xl">{categoryLabel}</h2>
          <p className="text-sm text-muted-foreground">
            {items.length} {items.length === 1 ? "obra disponible" : "obras disponibles"}
          </p>
        </div>
      </div>
      <div className="mt-6 grid gap-7 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((work) => (
          <CoverSlot key={work.slug} {...work} />
        ))}
      </div>
    </div>
  );
}

function groupByCategory(works: Array<{ slug: string; title: string; genre: string; date: string; synopsis: string; coverUrl?: string | null }>) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const map: Record<WorkCategoryId, Array<{ slug: string; title: string; genre: string; date: string; synopsis: string; coverUrl?: string | null }>> = {
    historica: [],
    suspense: [],
    contemporanea: [],
  };
  for (const w of works) {
    const d = new Date(w.date);
    if (!(d instanceof Date) || isNaN(d.getTime())) continue;
    d.setHours(0, 0, 0, 0);
    if (d.getTime() > today.getTime()) continue; // exclude upcoming from published list
    let id: WorkCategoryId = "contemporanea";
    if (w.genre === "Romántica histórica") id = "historica";
    else if (w.genre === "Romántica suspense") id = "suspense";
    map[id].push({ slug: w.slug, title: w.title, genre: w.genre, date: w.date, synopsis: w.synopsis, coverUrl: w.coverUrl });
  }
  return map;
}
