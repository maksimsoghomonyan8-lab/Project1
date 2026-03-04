"use client";

import { useState, useMemo } from "react";
import { Category, Service } from "@/lib/store";
import { useServices } from "@/lib/services-context";
import ServiceCard from "@/components/service-card";
import { Search, SlidersHorizontal, X, ChevronDown, Sparkles, Users, Star, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const CATEGORIES: (Category | "Все")[] = ["Все", "Дизайн", "IT", "Ремонт"];
type SortOption = "default" | "price_asc" | "price_desc" | "rating";

const sortLabels: Record<SortOption, string> = {
  default: "По умолчанию",
  price_asc: "Цена: низкая → высокая",
  price_desc: "Цена: высокая → низкая",
  rating: "По рейтингу",
};

const CATEGORY_ICONS: Record<string, string> = {
  Все: "✦",
  Дизайн: "✦",
  IT: "⚡",
  Ремонт: "🔧",
};

const stats = [
  { icon: Sparkles, value: "500+", label: "Услуг" },
  { icon: Users, value: "1 200+", label: "Специалистов" },
  { icon: Star, value: "4.9", label: "Средний рейтинг" },
];

export default function HomePage() {
  const { services } = useServices();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category | "Все">("Все");
  const [sort, setSort] = useState<SortOption>("default");
  const [sortOpen, setSortOpen] = useState(false);
  const [itemsToShow, setItemsToShow] = useState(6);

  const filtered = useMemo(() => {
    // Separate custom (user-added) and mock services for proper ordering
    const mockServiceIds = new Set(["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9", "s10", "s11", "s12"]);
    const customServices = services.filter((s) => !mockServiceIds.has(s.id));
    const mockServices = services.filter((s) => mockServiceIds.has(s.id));

    let list: typeof services = [];

    if (search.trim()) {
      const q = search.toLowerCase();
      const filtered = services.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          s.tags.some((t) => t.toLowerCase().includes(q))
      );
      // Separate filtered results to maintain custom first
      const customFiltered = filtered.filter((s) => !mockServiceIds.has(s.id));
      const mockFiltered = filtered.filter((s) => mockServiceIds.has(s.id));
      list = [...customFiltered, ...mockFiltered];
    } else {
      list = [...customServices, ...mockServices];
    }

    if (category !== "Все") {
      list = list.filter((s) => s.category === category);
    }

    if (sort === "price_asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "price_desc") list.sort((a, b) => b.price - a.price);
    else if (sort === "rating") list.sort((a, b) => b.rating - a.rating);

    return list;
  }, [services, search, category, sort]);

  // Get featured services (top rated)
  const featuredServices = useMemo(() => {
    return [...services].sort((a, b) => b.rating - a.rating).slice(0, 6);
  }, [services]);

  // Get unique executors
  const executors = useMemo(() => {
    const seen = new Set<string>();
    return services
      .filter((s) => {
        if (seen.has(s.executorId)) return false;
        seen.add(s.executorId);
        return true;
      })
      .slice(0, 5);
  }, [services]);

  return (
    <main>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-hero-bg pt-16 pb-20">
        {/* Decorative grid lines */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 hero-grid-overlay"
        />
        {/* Decorative orbs */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-primary/10 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-20 right-10 w-80 h-80 rounded-full bg-accent-orb/15 blur-3xl"
        />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/25 bg-primary/8 text-primary text-sm font-medium mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            Маркетплейс профессиональных услуг
          </div>

          <h1 className="font-serif text-5xl sm:text-6xl font-extrabold text-foreground tracking-tight text-balance leading-tight mb-5">
            Найдите лучших{" "}
            <span className="text-gradient">специалистов</span>
            <br className="hidden sm:block" /> для вашего проекта
          </h1>
          <p className="text-muted-foreground text-lg sm:text-xl max-w-2xl mx-auto text-pretty leading-relaxed mb-10">
            Дизайн, IT и ремонт — тысячи профессионалов готовы помочь. Найдите
            идеального исполнителя и запустите проект уже сегодня.
          </p>

          {/* Search bar */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none z-10" />
            <Input
              placeholder="Поиск: дизайн сайта, React-разработка, укладка плитки..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-12 pr-12 h-14 text-base rounded-2xl shadow-card border-border/80 bg-card focus-visible:ring-primary/30"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Очистить поиск"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap justify-center gap-8 mt-12">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4.5 h-4.5 text-primary" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-foreground text-lg leading-none">{value}</p>
                  <p className="text-xs text-muted-foreground leading-none mt-0.5">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Executors ── */}
      {executors.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-border/40">
          <h2 className="text-2xl font-bold text-foreground mb-8 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-primary" />
            Топ исполнители
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {executors.map((executor) => {
              const executorServices = services.filter((s) => s.executorId === executor.executorId);
              const avgRating = executorServices.length > 0
                ? (executorServices.reduce((sum, s) => sum + s.rating, 0) / executorServices.length).toFixed(1)
                : "0";

              return (
                <div
                  key={executor.executorId}
                  className="bg-card border border-border rounded-2xl p-5 hover:shadow-lg hover:border-primary/20 transition-all group cursor-pointer text-center"
                >
                  <img
                    src={
                      executor.executorAvatar ||
                      `https://api.dicebear.com/8.x/avataaars/svg?seed=${executor.executorName}`
                    }
                    alt={executor.executorName}
                    className="w-16 h-16 rounded-full bg-muted mx-auto mb-3 group-hover:scale-110 transition-transform"
                  />
                  <h3 className="font-bold text-foreground text-sm">{executor.executorName}</h3>
                  <div className="flex items-center justify-center gap-1 mt-2 text-xs">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span className="text-muted-foreground">{avgRating}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    {executorServices.length} {executorServices.length === 1 ? "услуга" : "услуг"}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ── Filters & Grid ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Filter bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          {/* Category pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 border ${
                  category === cat
                    ? "bg-primary text-primary-foreground border-primary shadow-sm shadow-primary/20"
                    : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
                }`}
              >
                <span className="text-xs">{CATEGORY_ICONS[cat]}</span>
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground hidden sm:inline">
              {filtered.length}{" "}
              {filtered.length === 1 ? "услуга" : filtered.length < 5 ? "услуги" : "услуг"}
            </span>

            {/* Sort */}
            <div className="relative">
              <Button
                variant="outline"
                className="h-10 gap-2 pr-3 text-sm"
                onClick={() => setSortOpen(!sortOpen)}
              >
                <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
                <span className="hidden sm:inline">{sortLabels[sort]}</span>
                <span className="sm:hidden">Сортировка</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-muted-foreground transition-transform duration-200 ${sortOpen ? "rotate-180" : ""}`}
                />
              </Button>
              {sortOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setSortOpen(false)}
                  />
                  <div className="absolute right-0 top-12 z-20 bg-popover border border-border rounded-2xl shadow-dropdown py-1.5 w-60 animate-in fade-in-0 zoom-in-95 duration-150">
                    {(Object.keys(sortLabels) as SortOption[]).map((opt) => (
                      <button
                        key={opt}
                        className={`w-full text-left px-4 py-2.5 text-sm rounded-lg mx-1 transition-colors ${
                          sort === opt
                            ? "text-primary font-semibold bg-accent"
                            : "text-foreground hover:bg-accent"
                        }`}
                        style={{ width: "calc(100% - 8px)" }}
                        onClick={() => {
                          setSort(opt);
                          setSortOpen(false);
                        }}
                      >
                        {sortLabels[opt]}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-28">
            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
              <Search className="w-7 h-7 text-muted-foreground" />
            </div>
            <p className="text-xl font-bold text-foreground">Ничего не найдено</p>
            <p className="text-muted-foreground mt-2 text-sm">
              Попробуйте изменить запрос или фильтры
            </p>
            <Button
              variant="outline"
              className="mt-5"
              onClick={() => {
                setSearch("");
                setCategory("Все");
              }}
            >
              Сбросить фильтры
            </Button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              {filtered.slice(0, itemsToShow).map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>

            {/* Show More Button */}
            {itemsToShow < filtered.length && (
              <div className="flex justify-center mt-12">
                <Button
                  onClick={() => setItemsToShow((prev) => prev + 3)}
                  variant="outline"
                  className="gap-2 px-6 h-11 text-base rounded-xl border-2 hover:bg-primary/5"
                >
                  <ChevronDown className="w-4 h-4" />
                  Показать ещё
                </Button>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}
