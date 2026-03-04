"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { Menu, X, Zap, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  Home, 
  Settings, 
  HelpCircle,
  ChevronDown,
  Sparkles 
} from "lucide-react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.push("/");
    setMobileOpen(false);
  };

  const navLinks = [
    { href: "/", label: "Услуги" },
    ...(user ? [{ href: "/profile", label: "Профиль" }] : []),
  ];

  const roleLabel = user?.role === "executor" ? "Исполнитель" : "Клиент";
  const roleColor =
    user?.role === "executor"
      ? "bg-amber-100 text-amber-700"
      : "bg-sky-100 text-sky-700";

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-8">
          {/* Logo - Left Side */}
          <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="font-bold text-base tracking-tight text-foreground leading-none">
                ProMarket
              </span>
              <span className="text-xs text-muted-foreground">Маркетплейс услуг</span>
            </div>
          </Link>

          {/* Desktop Nav - Center */}
          <nav className="hidden lg:flex items-center gap-1 flex-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                    isActive
                      ? "bg-primary/10 text-primary shadow-sm"
                      : "text-foreground/70 hover:text-foreground hover:bg-accent/50"
                  }`}
                >
                  {link.href === "/" && <Home className="w-4 h-4" />}
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Auth - Right Side */}
          <div className="hidden md:flex items-center gap-2">
            {user ? (
              <>
                {/* Quick Actions */}
                <div className="flex items-center gap-1 border-r border-border/30 pr-2">
                  <button className="p-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-all duration-200" title="Справка">
                    <HelpCircle className="w-4 h-4" />
                  </button>
                </div>

                {/* User Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center gap-2 px-3 py-2 rounded-xl border border-border/30 hover:border-border/60 hover:bg-accent/50 transition-all duration-200 cursor-pointer group">
                      <img
                        src={
                          user.avatar ||
                          `https://api.dicebear.com/8.x/avataaars/svg?seed=${user.name}`
                        }
                        alt={user.name}
                        className="w-8 h-8 rounded-lg bg-muted ring-1 ring-border/30 group-hover:ring-primary/20"
                      />
                      <div className="text-left hidden sm:block">
                        <p className="text-sm font-semibold leading-none text-foreground">
                          {user.name.split(" ")[0]}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {roleLabel}
                        </p>
                      </div>
                      <ChevronDown className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56 rounded-xl">
                    <DropdownMenuItem asChild>
                      <Link href="/profile" className="cursor-pointer flex items-center gap-2">
                        <User className="w-4 h-4" />
                        Мой профиль
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/profile" className="cursor-pointer flex items-center gap-2">
                        <Settings className="w-4 h-4" />
                        Настройки
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="text-destructive cursor-pointer flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      Выйти
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                <Button variant="ghost" size="sm" asChild className="text-foreground/70 hover:text-foreground">
                  <Link href="/login">Войти</Link>
                </Button>
                <Button size="sm" asChild className="btn-gradient rounded-lg shadow-md hover:shadow-lg">
                  <Link href="/register">
                    <Sparkles className="w-4 h-4 mr-1.5" />
                    Регистрация
                  </Link>
                </Button>
              </>
            )}
          </div>

          {/* Mobile Burger */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-accent transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Меню"
          >
            {mobileOpen ? (
              <X className="w-5 h-5 text-foreground" />
            ) : (
              <Menu className="w-5 h-5 text-foreground" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border/30 bg-background/95 backdrop-blur">
          <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col gap-4">
            {/* User Info Card */}
            {user && (
              <div className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-primary/5 to-primary/2 border border-border/30">
                <img
                  src={
                    user.avatar ||
                    `https://api.dicebear.com/8.x/avataaars/svg?seed=${user.name}`
                  }
                  alt={user.name}
                  className="w-12 h-12 rounded-lg bg-muted ring-2 ring-border/30"
                />
                <div className="flex-1">
                  <p className="font-semibold text-foreground text-sm">{user.name}</p>
                  <p className={`text-xs font-medium rounded-full inline-block mt-1 px-2 py-0.5 ${roleColor}`}>
                    {roleLabel}
                  </p>
                </div>
              </div>
            )}

            {/* Navigation Links */}
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                    pathname === link.href
                      ? "bg-primary/10 text-primary"
                      : "text-foreground/70 hover:text-foreground hover:bg-accent/50"
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.href === "/" && <Home className="w-4 h-4" />}
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Auth Actions */}
            {user ? (
              <>
                <div className="border-t border-border/20 pt-4 flex flex-col gap-2">
                  <button
                    onClick={handleLogout}
                    className="px-4 py-3 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/5 transition-all duration-200 flex items-center gap-2 justify-center"
                  >
                    <LogOut className="w-4 h-4" />
                    Выйти из аккаунта
                  </button>
                </div>
              </>
            ) : (
              <div className="flex flex-col gap-2 pt-2 border-t border-border/20">
                <Button variant="outline" asChild className="rounded-lg">
                  <Link href="/login" onClick={() => setMobileOpen(false)}>
                    Войти
                  </Link>
                </Button>
                <Button asChild className="btn-gradient rounded-lg shadow-md">
                  <Link href="/register" onClick={() => setMobileOpen(false)}>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Регистрация
                  </Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
