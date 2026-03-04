"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { useServices } from "@/lib/services-context";
import {
  loadOrders,
  saveOrders,
  Order,
  Service,
  User,
} from "@/lib/store";
import ServiceCard from "@/components/service-card";
import AddServiceModal from "@/components/add-service-modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Package,
  Plus,
  Edit2,
  Clock,
  CheckCircle,
  PlayCircle,
  Loader2,
  Star,
  TrendingUp,
  Briefcase,
  Award,
} from "lucide-react";

const statusConfig: Record<
  string,
  { color: string; icon: React.ReactNode }
> = {
  Новый: {
    color: "bg-sky-100 text-sky-700",
    icon: <Clock className="w-3.5 h-3.5" />,
  },
  "В работе": {
    color: "bg-amber-100 text-amber-700",
    icon: <PlayCircle className="w-3.5 h-3.5" />,
  },
  Выполнен: {
    color: "bg-green-100 text-green-700",
    icon: <CheckCircle className="w-3.5 h-3.5" />,
  },
};

export default function ProfilePage() {
  const { user, login, isLoading } = useAuth();
  const { services, addService } = useServices();
  const router = useRouter();

  const [orders, setOrders] = useState<Order[]>([]);
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editName, setEditName] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const [editLoading, setEditLoading] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login");
    }
  }, [user, isLoading, router]);

  // Derive executor's services live from global context
  const myServices = user
    ? services.filter((s) => s.executorId === user.id)
    : [];

  useEffect(() => {
    if (user) {
      const allOrders = loadOrders();
      if (user.role === "client") {
        setOrders(allOrders.filter((o) => o.clientId === user.id));
      } else {
        setOrders(allOrders.filter((o) => o.executorName === user.name));
      }
    }
  }, [user]);

  const handleEditProfile = async () => {
    if (!user || !editName.trim()) return;
    setEditLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    const updated: User = {
      ...user,
      name: editName.trim(),
      description: editDesc.trim(),
    };
    login(updated);
    setEditLoading(false);
    setEditOpen(false);
  };

  const openEdit = () => {
    if (!user) return;
    setEditName(user.name);
    setEditDesc(user.description ?? "");
    setEditOpen(true);
  };

  if (isLoading || !user) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  const isClient = user.role === "client";
  const roleLabel = isClient ? "Клиент" : "Исполнитель";
  const roleColor = isClient
    ? "bg-sky-100 text-sky-700"
    : "bg-amber-100 text-amber-700";

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar: user info */}
        <aside className="lg:col-span-1">
          <div className="bg-gradient-to-br from-card to-card border border-border rounded-2xl p-6 flex flex-col items-center text-center gap-6 sticky top-24 shadow-lg hover:shadow-xl transition-shadow">
            {/* Avatar */}
            <div className="relative group">
              <img
                src={
                  user.avatar ||
                  `https://api.dicebear.com/8.x/avataaars/svg?seed=${user.name}`
                }
                alt={user.name}
                className="w-24 h-24 rounded-full bg-muted ring-4 ring-primary/10 group-hover:ring-primary/20 transition-all shadow-md"
              />
              <div className="absolute -bottom-2 -right-2 bg-primary text-white rounded-full p-2 shadow-lg">
                <Award className="w-4 h-4" />
              </div>
            </div>

            {/* User Info */}
            <div className="w-full">
              <h2 className="font-bold text-xl text-foreground">{user.name}</h2>
              <span className={`text-xs px-3 py-1.5 rounded-full font-semibold inline-block mt-2 ${roleColor}`}>
                {roleLabel}
              </span>
              {user.description && (
                <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                  {user.description}
                </p>
              )}
            </div>

            {/* Stats for Executor */}
            {!isClient && (
              <div className="w-full grid grid-cols-3 gap-3 py-4 border-t border-b border-border/50">
                <div className="flex flex-col items-center gap-1">
                  <p className="text-lg font-bold text-foreground">{myServices.length}</p>
                  <p className="text-xs text-muted-foreground">Услуг</p>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <p className="text-lg font-bold text-primary flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    {myServices.length > 0
                      ? (myServices.reduce((sum, s) => sum + s.rating, 0) / myServices.length).toFixed(1)
                      : "—"}
                  </p>
                  <p className="text-xs text-muted-foreground">Рейтинг</p>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <p className="text-lg font-bold text-foreground">{orders.length}</p>
                  <p className="text-xs text-muted-foreground">Заказов</p>
                </div>
              </div>
            )}

            {/* Edit Button */}
            {!isClient && (
              <Button
                variant="outline"
                size="sm"
                className="w-full gap-2 border-border/50 hover:bg-accent"
                onClick={openEdit}
              >
                <Edit2 className="w-3.5 h-3.5" />
                Редактировать профиль
              </Button>
            )}
          </div>
        </aside>

        {/* Main content */}
        <div className="lg:col-span-3 flex flex-col gap-8">
          {isClient ? (
            /* Client: orders */
            <section>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                    <Package className="w-6 h-6 text-primary" />
                    Мои заказы
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    {orders.length} {orders.length === 1 ? "заказ" : orders.length < 5 ? "заказа" : "заказов"}
                  </p>
                </div>
              </div>

              {orders.length === 0 ? (
                <div className="text-center py-20 bg-gradient-to-br from-accent/50 to-accent/30 rounded-3xl border-2 border-dashed border-primary/20 group hover:border-primary/40 transition-all">
                  <div className="mb-4 text-5xl group-hover:scale-110 transition-transform">📦</div>
                  <p className="font-bold text-foreground text-lg">
                    Заказов пока нет
                  </p>
                  <p className="text-muted-foreground text-sm mt-2 mb-6">
                    Найдите исполнителя и сделайте первый заказ
                  </p>
                  <Button asChild className="btn-gradient gap-2 h-11 px-6 rounded-xl shadow-lg hover:shadow-xl">
                    <Link href="/">Найти услугу</Link>
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {orders.map((order) => {
                    const sc = statusConfig[order.status] ?? statusConfig["Новый"];
                    return (
                      <div
                        key={order.id}
                        className="flex items-center gap-4 p-4 bg-card border border-border rounded-xl hover:shadow-sm transition-shadow"
                      >
                        <img
                          src={order.serviceImage}
                          alt={order.serviceTitle}
                          className="w-16 h-16 rounded-lg object-cover bg-muted flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-foreground truncate">
                            {order.serviceTitle}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {order.executorName} · {order.createdAt}
                          </p>
                          <p className="text-sm font-semibold text-foreground mt-0.5">
                            {order.price.toLocaleString("ru-RU")} ₽
                          </p>
                        </div>
                        <span
                          className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-full flex-shrink-0 ${sc.color}`}
                        >
                          {sc.icon}
                          {order.status}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          ) : (
            /* Executor: services + incoming orders */
            <>
              <section>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                      <Briefcase className="w-6 h-6 text-primary" />
                      Мои услуги
                    </h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      {myServices.length} {myServices.length === 1 ? "услуга" : myServices.length < 5 ? "услуги" : "услуг"}
                    </p>
                  </div>
                  <Button
                    className="btn-gradient gap-2 h-10 px-4 rounded-xl shadow-lg hover:shadow-xl"
                    onClick={() => setAddOpen(true)}
                  >
                    <Plus className="w-4 h-4" />
                    Добавить услугу
                  </Button>
                </div>

                {myServices.length === 0 ? (
                  <div className="text-center py-20 bg-gradient-to-br from-accent/50 to-accent/30 rounded-3xl border-2 border-dashed border-primary/20 group hover:border-primary/40 transition-all">
                    <div className="mb-4 text-5xl group-hover:scale-110 transition-transform">✨</div>
                    <p className="font-bold text-foreground text-lg">
                      Услуг пока нет
                    </p>
                    <p className="text-muted-foreground text-sm mt-2 mb-6">
                      Добавьте свою первую услугу и начните получать заказы
                    </p>
                    <Button
                      className="btn-gradient gap-2 h-11 px-6 rounded-xl shadow-lg hover:shadow-xl"
                      onClick={() => setAddOpen(true)}
                    >
                      <Plus className="w-4 h-4" />
                      Добавить услугу
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {myServices.map((s) => (
                      <ServiceCard key={s.id} service={s} />
                    ))}
                  </div>
                )}
              </section>

              {/* Incoming orders */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-primary" />
                  Входящие заказы
                </h2>
                {orders.length === 0 ? (
                  <div className="text-center py-16 bg-gradient-to-br from-accent/50 to-accent/30 rounded-3xl border-2 border-dashed border-primary/20 group hover:border-primary/40 transition-all">
                    <div className="mb-4 text-4xl group-hover:scale-110 transition-transform">📬</div>
                    <p className="font-bold text-foreground text-lg">
                      Заказов пока нет
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      Они появятся, когда клиенты закажут ваши услуги
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    {orders.map((order) => {
                      const sc =
                        statusConfig[order.status] ?? statusConfig["Новый"];
                      return (
                        <div
                          key={order.id}
                          className="flex items-center gap-4 p-4 bg-card border border-border rounded-xl hover:shadow-sm transition-shadow"
                        >
                          <img
                            src={order.serviceImage}
                            alt={order.serviceTitle}
                            className="w-16 h-16 rounded-lg object-cover bg-muted flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-foreground truncate">
                              {order.serviceTitle}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              от {order.clientName} · {order.createdAt}
                            </p>
                            <p className="text-sm font-semibold text-foreground mt-0.5">
                              {order.price.toLocaleString("ru-RU")} ₽
                            </p>
                          </div>
                          <span
                            className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-full flex-shrink-0 ${sc.color}`}
                          >
                            {sc.icon}
                            {order.status}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            </>
          )}
        </div>
      </div>

      {/* Add Service Modal */}
      <AddServiceModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        user={user}
        onAdd={addService}
      />

      {/* Edit Profile Modal */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="sm:max-w-md animate-in fade-in-0 zoom-in-95 duration-200">
          <DialogHeader>
            <DialogTitle>Редактировать профиль</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4 pt-2">
            <div className="flex flex-col gap-1.5">
              <Label>Имя</Label>
              <Input
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                placeholder="Ваше имя"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>О себе</Label>
              <Textarea
                value={editDesc}
                onChange={(e) => setEditDesc(e.target.value)}
                placeholder="Расскажите о своём опыте..."
                className="resize-none min-h-[100px]"
              />
            </div>
            <div className="flex gap-2 pt-1">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setEditOpen(false)}
              >
                Отмена
              </Button>
              <Button
                className="flex-1 btn-gradient"
                onClick={handleEditProfile}
                disabled={!editName.trim() || editLoading}
              >
                {editLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Сохранение...
                  </>
                ) : (
                  "Сохранить"
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  );
}
