"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { MOCK_USERS } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Zap, Eye, EyeOff, AlertCircle } from "lucide-react";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Заполните все поля");
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));

    const found = MOCK_USERS.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );

    if (!found) {
      setError("Пользователь не найден. Используйте демо-аккаунт ниже.");
      setLoading(false);
      return;
    }

    login(found);
    router.push("/");
  };

  const fillDemo = (email: string) => {
    setEmail(email);
    setPassword("demo");
    setError("");
  };

  return (
    <main className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-card border border-border rounded-2xl shadow-sm p-8">
          <div className="flex flex-col items-center mb-8">
            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center mb-4 shadow-sm">
              <Zap className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">Добро пожаловать</h1>
            <p className="text-muted-foreground text-sm mt-1">
              Войдите в свой аккаунт
            </p>
          </div>

          {error && (
            <div className="flex items-start gap-2 bg-destructive/10 text-destructive text-sm rounded-lg px-3 py-2.5 mb-5">
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="password">Пароль</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Введите пароль"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="btn-gradient w-full h-11 mt-1"
              disabled={loading}
            >
              {loading ? "Вход..." : "Войти"}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Нет аккаунта?{" "}
            <Link
              href="/register"
              className="text-primary font-medium hover:underline"
            >
              Зарегистрироваться
            </Link>
          </p>
        </div>

        {/* Demo accounts */}
        <div className="mt-6 bg-muted/50 border border-border rounded-xl p-4">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
            Демо-аккаунты
          </p>
          <div className="flex flex-col gap-2">
            <button
              onClick={() => fillDemo("client@demo.com")}
              className="flex items-center justify-between px-3 py-2.5 bg-background rounded-lg border border-border hover:border-primary/40 transition-colors text-sm group"
            >
              <div className="text-left">
                <p className="font-medium text-foreground">Алексей Петров</p>
                <p className="text-muted-foreground text-xs">client@demo.com</p>
              </div>
              <span className="text-xs bg-sky-100 text-sky-700 px-2 py-0.5 rounded-full font-medium">
                Клиент
              </span>
            </button>
            <button
              onClick={() => fillDemo("executor@demo.com")}
              className="flex items-center justify-between px-3 py-2.5 bg-background rounded-lg border border-border hover:border-primary/40 transition-colors text-sm"
            >
              <div className="text-left">
                <p className="font-medium text-foreground">Мария Смирнова</p>
                <p className="text-muted-foreground text-xs">
                  executor@demo.com
                </p>
              </div>
              <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">
                Исполнитель
              </span>
            </button>
            <button
              onClick={() => fillDemo("executor2@demo.com")}
              className="flex items-center justify-between px-3 py-2.5 bg-background rounded-lg border border-border hover:border-primary/40 transition-colors text-sm"
            >
              <div className="text-left">
                <p className="font-medium text-foreground">Дмитрий Козлов</p>
                <p className="text-muted-foreground text-xs">
                  executor2@demo.com
                </p>
              </div>
              <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">
                Исполнитель
              </span>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
