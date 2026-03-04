"use client";

import { useRef, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Service, Category, User } from "@/lib/store";
import { CheckCircle, ImagePlus, Loader2, X } from "lucide-react";

interface AddServiceModalProps {
  open: boolean;
  onClose: () => void;
  user: User;
  onAdd: (service: Service) => void;
}

const CATEGORIES: Category[] = ["Дизайн", "Ремонт", "IT"];

const CATEGORY_DEFAULT_IMAGES: Record<Category, string> = {
  Дизайн: "/images/service-design-1.jpg",
  Ремонт: "/images/service-repair-1.jpg",
  IT: "/images/service-it-1.jpg",
};

const CATEGORY_COLORS: Record<Category, string> = {
  Дизайн: "border-violet-300 bg-violet-50 text-violet-700",
  Ремонт: "border-orange-300 bg-orange-50 text-orange-700",
  IT: "border-sky-300 bg-sky-50 text-sky-700",
};

const CATEGORY_ACTIVE: Record<Category, string> = {
  Дизайн: "bg-violet-600 text-white border-violet-600",
  Ремонт: "bg-orange-500 text-white border-orange-500",
  IT: "bg-sky-600 text-white border-sky-600",
};

export default function AddServiceModal({
  open,
  onClose,
  user,
  onAdd,
}: AddServiceModalProps) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<Category>("IT");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setImagePreview(ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async () => {
    if (!title.trim() || !price || !description.trim()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));

    const parsedTags = tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const newService: Service = {
      id: `s_${Date.now()}`,
      title: title.trim(),
      category,
      price: Number(price),
      rating: 5.0,
      reviews: 0,
      executorId: user.id,
      executorName: user.name,
      executorAvatar: user.avatar,
      image: imagePreview ?? CATEGORY_DEFAULT_IMAGES[category],
      description: description.trim(),
      tags: parsedTags.length > 0 ? parsedTags : [category],
    };

    onAdd(newService);
    setLoading(false);
    setDone(true);
  };

  const handleClose = () => {
    setTitle("");
    setCategory("IT");
    setPrice("");
    setDescription("");
    setTags("");
    setImagePreview(null);
    setDone(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
    onClose();
  };

  const isValid = title.trim() && price && description.trim();

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-2xl animate-in fade-in-0 zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto border border-border/50 shadow-2xl">
        <DialogHeader className="pb-4 border-b border-border/30">
          <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            Добавить новую услугу
          </DialogTitle>
        </DialogHeader>

        {done ? (
          <div className="flex flex-col items-center gap-6 py-12">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center ring-8 ring-green-50 animate-in zoom-in-50 duration-300">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <div className="text-center">
              <p className="font-bold text-foreground text-2xl">Услуга добавлена! 🎉</p>
              <p className="text-sm text-muted-foreground mt-2">
                Она уже видна на главной странице, в каталоге и в вашем профиле.
              </p>
              <p className="text-xs text-muted-foreground mt-3">
                Клиенты уже могут находить и заказывать вашу услугу.
              </p>
            </div>
            <div className="flex gap-3 w-full">
              <Button onClick={handleClose} variant="outline" className="flex-1">
                Добавить ещё
              </Button>
              <Button onClick={handleClose} className="btn-gradient flex-1">
                Готово
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-6 pt-2">
            {/* Image upload */}
            <div className="flex flex-col gap-3">
              <Label className="text-base font-semibold">Изображение услуги</Label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
              {imagePreview ? (
                <div className="relative rounded-2xl overflow-hidden aspect-[16/7] border-2 border-primary/30 group shadow-md hover:shadow-lg transition-all">
                  <img
                    src={imagePreview}
                    alt="Превью"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-foreground/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-4 py-2.5 bg-white/95 rounded-lg text-sm font-semibold text-foreground hover:bg-white transition-all shadow-lg"
                    >
                      Заменить
                    </button>
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      className="p-2 bg-white/95 rounded-lg text-foreground hover:bg-white transition-all shadow-lg"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-primary/30 bg-gradient-to-br from-primary/5 to-primary/2 aspect-[16/7] hover:border-primary/60 hover:from-primary/10 hover:to-primary/5 transition-all cursor-pointer group"
                >
                  <div className="w-14 h-14 rounded-full bg-primary/15 flex items-center justify-center group-hover:bg-primary/20 transition-all shadow-sm">
                    <ImagePlus className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-semibold text-foreground">
                      Нажмите чтобы загрузить изображение
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      PNG, JPG, WEBP — до 10 МБ
                    </p>
                  </div>
                </button>
              )}
            </div>

            {/* Title */}
            <div className="flex flex-col gap-2">
              <Label className="text-base font-semibold">Название услуги <span className="text-destructive">*</span></Label>
              <Input
                placeholder="Разработка сайта на React..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="h-12 rounded-xl border-border/50 focus:border-primary focus:ring-2 focus:ring-primary/20 bg-accent/50"
              />
            </div>

            {/* Category */}
            <div className="flex flex-col gap-3">
              <Label className="text-base font-semibold">Категория</Label>
              <div className="grid grid-cols-3 gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`py-3 rounded-xl border-2 text-sm font-semibold transition-all duration-200 hover:scale-105 ${
                      category === cat
                        ? CATEGORY_ACTIVE[cat]
                        : CATEGORY_COLORS[cat]
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid: Price & Tags */}
            <div className="grid grid-cols-2 gap-4">
              {/* Price */}
              <div className="flex flex-col gap-2">
                <Label className="text-base font-semibold">Стоимость (₽) <span className="text-destructive">*</span></Label>
                <div className="relative">
                  <Input
                    type="number"
                    placeholder="10 000"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    min={0}
                    className="h-12 pr-8 rounded-xl border-border/50 focus:border-primary focus:ring-2 focus:ring-primary/20 bg-accent/50"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold pointer-events-none">
                    ₽
                  </span>
                </div>
              </div>

              {/* Quick Tags Selector */}
              <div className="flex flex-col gap-2">
                <Label className="text-base font-semibold">Теги (через запятую)</Label>
                <Input
                  placeholder="React, Figma..."
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  className="h-12 rounded-xl border-border/50 focus:border-primary focus:ring-2 focus:ring-primary/20 bg-accent/50"
                />
              </div>
            </div>

            {/* Description */}
            <div className="flex flex-col gap-2">
              <Label className="text-base font-semibold">Описание <span className="text-destructive">*</span></Label>
              <Textarea
                placeholder="Расскажите о своей услуге, что включено, опыт, сроки..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="min-h-[120px] resize-none rounded-xl border-border/50 focus:border-primary focus:ring-2 focus:ring-primary/20 bg-accent/50 font-medium"
              />
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-3 border-t border-border/30">
              <Button
                variant="outline"
                className="flex-1 h-12 rounded-xl border-border/50 hover:bg-accent"
                onClick={handleClose}
              >
                Отмена
              </Button>
              <Button
                className="flex-1 h-12 btn-gradient text-base font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
                onClick={handleSubmit}
                disabled={!isValid || loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Публикация...
                  </>
                ) : (
                  "Опубликовать услугу"
                )}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
