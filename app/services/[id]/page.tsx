"use client";

import { useState, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  MOCK_SERVICES,
  loadOrders,
  saveOrders,
  Order,
} from "@/lib/store";
import { useAuth } from "@/lib/auth-context";
import { useServices } from "@/lib/services-context";
import ServiceCard from "@/components/service-card";
import ContactModal from "@/components/contact-modal";
import { Button } from "@/components/ui/button";
import {
  Star,
  ArrowLeft,
  MessageCircle,
  ShoppingCart,
  CheckCircle,
  Tag,
} from "lucide-react";

const categoryColors: Record<string, string> = {
  Дизайн: "bg-violet-100 text-violet-700",
  Ремонт: "bg-orange-100 text-orange-700",
  IT: "bg-sky-100 text-sky-700",
};

export default function ServicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { user } = useAuth();
  const router = useRouter();
  const [contactOpen, setContactOpen] = useState(false);
  const [ordered, setOrdered] = useState(false);
  const [ordering, setOrdering] = useState(false);

  // Load both mock and user-added services
  const { services } = useServices();
  const service = services.find((s) => s.id === id);

  if (!service) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-20 text-center">
        <p className="text-5xl mb-4">😕</p>
        <h1 className="text-2xl font-bold text-foreground mb-2">
          Услуга не найдена
        </h1>
        <Link href="/" className="text-primary hover:underline">
          Вернуться на главную
        </Link>
      </main>
    );
  }

  const similar = services.filter(
    (s) => s.id !== service.id && s.category === service.category
  ).slice(0, 3);

  const handleOrder = async () => {
    if (!user) {
      router.push("/login");
      return;
    }
    setOrdering(true);
    await new Promise((r) => setTimeout(r, 1000));

    const newOrder: Order = {
      id: `o_${Date.now()}`,
      serviceId: service.id,
      serviceTitle: service.title,
      serviceImage: service.image,
      clientId: user.id,
      clientName: user.name,
      executorName: service.executorName,
      price: service.price,
      status: "Новый",
      createdAt: new Date().toISOString().split("T")[0],
    };

    const orders = loadOrders();
    saveOrders([...orders, newOrder]);
    setOrdering(false);
    setOrdered(true);
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Назад
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: image + details */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Hero image */}
          <div className="rounded-2xl overflow-hidden aspect-video shadow-sm">
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Title & category */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span
                className={`text-xs font-semibold px-2.5 py-1 rounded-full ${categoryColors[service.category] ?? "bg-muted text-muted-foreground"}`}
              >
                {service.category}
              </span>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-4 h-4 ${
                      star <= Math.round(service.rating)
                        ? "fill-amber-400 text-amber-400"
                        : "text-muted-foreground/30"
                    }`}
                  />
                ))}
                <span className="text-sm text-muted-foreground ml-1">
                  {service.rating} ({service.reviews} отзывов)
                </span>
              </div>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground text-balance">
              {service.title}
            </h1>
          </div>

          {/* Description */}
          <div className="bg-muted/40 rounded-xl p-5">
            <h2 className="font-semibold text-foreground mb-3">Описание</h2>
            <p className="text-muted-foreground leading-relaxed">
              {service.description}
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {service.tags.map((tag) => (
              <span
                key={tag}
                className="flex items-center gap-1 text-xs bg-muted text-muted-foreground px-3 py-1.5 rounded-full border border-border"
              >
                <Tag className="w-3 h-3" />
                {tag}
              </span>
            ))}
          </div>

          {/* Executor info */}
          <div className="flex items-center gap-4 p-4 bg-card border border-border rounded-xl">
            <img
              src={
                service.executorAvatar ||
                `https://api.dicebear.com/8.x/avataaars/svg?seed=${service.executorName}`
              }
              alt={service.executorName}
              className="w-14 h-14 rounded-full bg-muted"
            />
            <div>
              <p className="font-semibold text-foreground">
                {service.executorName}
              </p>
              <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">
                Исполнитель
              </span>
              <p className="text-sm text-muted-foreground mt-1">
                Профессиональный специалист
              </p>
            </div>
          </div>
        </div>

        {/* Right: order card */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col gap-5">
            <div>
              <p className="text-sm text-muted-foreground">Стоимость от</p>
              <p className="text-3xl font-extrabold text-foreground mt-0.5">
                {service.price.toLocaleString("ru-RU")} ₽
              </p>
            </div>

            {ordered ? (
              <div className="flex flex-col items-center gap-3 py-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <p className="font-semibold text-foreground text-center">
                  Заказ оформлен!
                </p>
                <p className="text-sm text-muted-foreground text-center">
                  Он появится в вашем профиле
                </p>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/profile">Перейти в профиль</Link>
                </Button>
              </div>
            ) : (
              <>
                {user?.role === "client" && (
                  <Button
                    className="btn-gradient w-full h-11 gap-2"
                    onClick={handleOrder}
                    disabled={ordering}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    {ordering ? "Оформление..." : "Заказать услугу"}
                  </Button>
                )}

                <Button
                  variant="outline"
                  className="w-full h-11 gap-2"
                  onClick={() => {
                    if (!user) router.push("/login");
                    else setContactOpen(true);
                  }}
                >
                  <MessageCircle className="w-4 h-4" />
                  Связаться
                </Button>

                {!user && (
                  <p className="text-xs text-muted-foreground text-center">
                    <Link href="/login" className="text-primary hover:underline">
                      Войдите
                    </Link>
                    , чтобы заказать или написать
                  </p>
                )}
              </>
            )}

            <div className="border-t border-border pt-4 flex flex-col gap-2 text-sm text-muted-foreground">
              <div className="flex justify-between">
                <span>Рейтинг</span>
                <span className="font-medium text-foreground">
                  ⭐ {service.rating}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Отзывов</span>
                <span className="font-medium text-foreground">
                  {service.reviews}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Категория</span>
                <span className="font-medium text-foreground">
                  {service.category}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Executor's other services */}
      {services.filter((s) => s.executorId === service.executorId && s.id !== service.id).length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-foreground mb-8">
            Другие услуги исполнителя
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
            {services
              .filter((s) => s.executorId === service.executorId && s.id !== service.id)
              .slice(0, 3)
              .map((s) => (
                <ServiceCard key={s.id} service={s} />
              ))}
          </div>
        </section>
      )}

      {/* Similar */}
      {similar.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-foreground mb-8">
            Похожие услуги
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
            {similar.map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>
        </section>
      )}

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        executorName={service.executorName}
        serviceTitle={service.title}
        defaultName={user?.name ?? ""}
      />
    </main>
  );
}
