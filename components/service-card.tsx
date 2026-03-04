"use client";

import Link from "next/link";
import { Star, ArrowUpRight } from "lucide-react";
import { Service } from "@/lib/store";

interface ServiceCardProps {
  service: Service;
}

const categoryConfig: Record<string, { pill: string; dot: string }> = {
  Дизайн: { pill: "bg-violet-100/80 text-violet-700", dot: "bg-violet-500" },
  Ремонт: { pill: "bg-orange-100/80 text-orange-700", dot: "bg-orange-500" },
  IT: { pill: "bg-sky-100/80 text-sky-700", dot: "bg-sky-500" },
};

export default function ServiceCard({ service }: ServiceCardProps) {
  const config = categoryConfig[service.category] ?? {
    pill: "bg-muted text-muted-foreground",
    dot: "bg-muted-foreground",
  };

  return (
    <Link href={`/services/${service.id}`} className="group block h-full">
      <article className="relative rounded-2xl border border-border bg-card overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 h-full flex flex-col">
        {/* ── Image ── */}
        <div className="relative overflow-hidden aspect-[16/9] flex-shrink-0">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
          />
          {/* Dark gradient overlay at bottom of image */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

          {/* Category pill */}
          <div className="absolute top-3 left-3">
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm ${config.pill}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
              {service.category}
            </span>
          </div>

          {/* Rating pill */}
          <div className="absolute top-3 right-3 group-hover:scale-110 transition-transform duration-300">
            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-full bg-black/50 text-white backdrop-blur-md hover:bg-black/70 transition-all shadow-lg">
              <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
              {service.rating}
            </span>
          </div>
        </div>

        {/* ── Content ── */}
        <div className="p-5 flex flex-col gap-4 flex-1">
          {/* Title */}
          <h3 className="font-bold text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-colors text-base">
            {service.title}
          </h3>

          {/* Tags */}
          {service.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {service.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Executor row + Price */}
          <div className="mt-auto pt-4 border-t border-border flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={
                  service.executorAvatar ||
                  `https://api.dicebear.com/8.x/avataaars/svg?seed=${service.executorName}`
                }
                alt={service.executorName}
                className="w-8 h-8 rounded-full bg-muted ring-1 ring-border flex-shrink-0"
              />
              <span className="text-sm text-muted-foreground truncate">
                {service.executorName}
              </span>
            </div>

            <div className="flex items-center gap-2.5 flex-shrink-0">
              <div className="text-right">
                <span className="text-xs text-muted-foreground">от </span>
                <span className="font-bold text-foreground text-sm">
                  {service.price.toLocaleString("ru-RU")} ₽
                </span>
              </div>
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors flex-shrink-0">
                <ArrowUpRight className="w-4 h-4 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
