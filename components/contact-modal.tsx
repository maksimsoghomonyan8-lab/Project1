"use client";

import { useState } from "react";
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
import { CheckCircle, Loader2 } from "lucide-react";

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
  executorName: string;
  serviceTitle: string;
  defaultName?: string;
}

export default function ContactModal({
  open,
  onClose,
  executorName,
  serviceTitle,
  defaultName = "",
}: ContactModalProps) {
  const [name, setName] = useState(defaultName);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSend = async () => {
    if (!name.trim() || !message.trim()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
  };

  const handleClose = () => {
    setSent(false);
    setMessage("");
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md animate-in fade-in-0 zoom-in-95 duration-200">
        <DialogHeader>
          <DialogTitle className="text-xl">Связаться с исполнителем</DialogTitle>
          <p className="text-sm text-muted-foreground">
            {executorName} · {serviceTitle}
          </p>
        </DialogHeader>

        {sent ? (
          <div className="flex flex-col items-center gap-4 py-8">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <div className="text-center">
              <p className="font-semibold text-foreground text-lg">
                Сообщение отправлено!
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                {executorName} свяжется с вами в ближайшее время.
              </p>
            </div>
            <Button onClick={handleClose} className="btn-gradient w-full">
              Закрыть
            </Button>
          </div>
        ) : (
          <div className="flex flex-col gap-4 pt-2">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="contact-name">Ваше имя</Label>
              <Input
                id="contact-name"
                placeholder="Введите ваше имя"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="contact-message">Сообщение</Label>
              <Textarea
                id="contact-message"
                placeholder="Опишите вашу задачу..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="min-h-[120px] resize-none"
              />
            </div>
            <div className="flex gap-2 pt-1">
              <Button
                variant="outline"
                className="flex-1"
                onClick={handleClose}
              >
                Отмена
              </Button>
              <Button
                className="flex-1 btn-gradient"
                onClick={handleSend}
                disabled={!name.trim() || !message.trim() || loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Отправка...
                  </>
                ) : (
                  "Отправить"
                )}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
