'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import { Menu, X, Search, LayoutGrid } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LiveSearch, type SearchPost } from '@/components/site/LiveSearch';
import { cn } from '@/lib/utils';
import type { Category } from '@/lib/types';

interface PostCount {
  categoryId: string;
  count: number;
}

interface HeaderProps {
  categories: Category[];
  posts: SearchPost[];
  postCountByCategory?: PostCount[];
}

const navLinkClass =
  'px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-sm';

const categoriesButtonClass =
  'ml-1 inline-flex items-center gap-2 rounded-sm bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90';

const mobileLinkClass =
  'px-3 py-2.5 text-sm font-medium hover:bg-secondary rounded-md transition-colors';

function CountBadge({ count }: { count: number }) {
  return (
    <span className="flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full bg-orange-400 px-1.5 text-[12px] font-semibold leading-none text-white">
      {count}
    </span>
  );
}

export function Header({
  categories,
  posts,
  postCountByCategory = [],
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);

  const countMap = useMemo(
    () => new Map(postCountByCategory.map((c) => [c.categoryId, c.count])),
    [postCountByCategory]
  );

  // Esc চাপলে প্যানেল বন্ধ + প্যানেল খোলা থাকলে পেজ স্ক্রল বন্ধ
  useEffect(() => {
    if (!panelOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPanelOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [panelOpen]);

  const closeMobileMenu = () => setMobileOpen(false);
  const closePanel = () => setPanelOpen(false);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-lg supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            {/* বাম দিক: Logo + GainLance + Search */}
            <div className="flex min-w-0 items-center gap-4">
              <Link href="/" className="flex shrink-0 items-center gap-2">
                <Image
                  src="/favicon.ico"
                  alt="GainLance logo"
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <span className="hidden font-heading text-xl font-bold tracking-tight sm:block">
                  GainLance
                </span>
              </Link>

              <LiveSearch posts={posts} className="hidden md:block md:w-56 lg:w-72" />
            </div>

            {/* ডান দিক: Nav + mobile buttons */}
            <div className="flex shrink-0 items-center gap-1">
              {/* Desktop Nav */}
              <nav className="hidden items-center gap-1 lg:flex">
                <Link href="/" className={navLinkClass}>
                  Home
                </Link>
                <Link href="/blog" className={navLinkClass}>
                  All Reviews
                </Link>
                <Link href="/about" className={navLinkClass}>
                  About
                </Link>

                {categories.length > 0 && (
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-expanded={panelOpen}
                    onClick={() => setPanelOpen(true)}
                    className={categoriesButtonClass}
                  >
                    <LayoutGrid className="h-4 w-4" />
                    Categories
                  </button>
                )}
              </nav>

              {/* Mobile: সার্চ আইকন */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => {
                  setMobileSearchOpen(!mobileSearchOpen);
                  setMobileOpen(false);
                }}
                aria-label="Toggle search"
              >
                {mobileSearchOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Search className="h-5 w-5" />
                )}
              </Button>

              {/* Mobile/tablet: মেনু আইকন */}
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => {
                  setMobileOpen(!mobileOpen);
                  setMobileSearchOpen(false);
                }}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile search row */}
          {mobileSearchOpen && (
            <div className="pb-3 md:hidden">
              <LiveSearch
                posts={posts}
                autoFocus
                className="w-full"
                onNavigate={() => setMobileSearchOpen(false)}
              />
            </div>
          )}

          {/* Mobile Menu */}
          <div
            className={cn(
              'transition-all duration-300 ease-in-out lg:hidden',
              mobileOpen ? 'max-h-[70vh] overflow-y-auto pb-4' : 'max-h-0 overflow-hidden'
            )}
          >
            <nav className="flex flex-col gap-1 pt-2">
              <Link href="/" className={mobileLinkClass} onClick={closeMobileMenu}>
                Home
              </Link>
              <Link href="/blog" className={mobileLinkClass} onClick={closeMobileMenu}>
                All Reviews
              </Link>
              <Link href="/about" className={mobileLinkClass} onClick={closeMobileMenu}>
                About
              </Link>

              <div className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground/60">
                Categories
              </div>

              <div className="grid grid-cols-2 gap-1">
                {categories.map((cat) => {
                  const count = countMap.get(cat.id) ?? 0;

                  return (
                    <Link
                      key={cat.slug}
                      href={`/category/${cat.slug}`}
                      className={cn(mobileLinkClass, 'flex items-center gap-2')}
                      onClick={closeMobileMenu}
                    >
                      <CountBadge count={count} />
                      <span className="min-w-0 truncate">{cat.name}</span>
                    </Link>
                  );
                })}
              </div>
            </nav>
          </div>
        </div>
      </header>

      {/* Categories: ডান পাশের পূর্ণ-উচ্চতার প্যানেল (header-এর বাইরে) */}
      {categories.length > 0 && (
        <>
          {/* Overlay */}
          <div
            onClick={closePanel}
            aria-hidden="true"
            className={cn(
              'fixed inset-0 z-[55] hidden bg-black/40 transition-opacity duration-300 lg:block',
              panelOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
            )}
          />

          {/* Panel */}
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Browse by category"
            className={cn(
              'fixed inset-y-0 right-0 z-[60] hidden w-[440px] max-w-full flex-col border-l bg-popover shadow-2xl transition-[transform,visibility] duration-300 ease-in-out lg:flex',
              panelOpen ? 'visible translate-x-0' : 'invisible translate-x-full'
            )}
          >
            <div className="flex items-center justify-between border-b px-5 py-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Browse by Category
              </p>
              <Button
                variant="ghost"
                size="icon"
                onClick={closePanel}
                aria-label="Close categories"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              <div className="grid grid-cols-2 gap-2">
                {categories.map((cat) => {
                  const count = countMap.get(cat.id) ?? 0;

                  return (
                    <Link
                      key={cat.slug}
                      href={`/category/${cat.slug}`}
                      className="flex items-center gap-2 rounded px-3 py-2.5 text-sm font-medium leading-snug text-foreground transition-colors hover:bg-foreground/5"
                      onClick={closePanel}
                    >
                      <CountBadge count={count} />
                      <span className="min-w-0">{cat.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="border-t p-4">
              <Link
                href="/blog"
                className="flex items-center justify-between rounded px-3 py-2 text-sm font-medium text-primary transition-colors hover:bg-foreground/5"
                onClick={closePanel}
              >
                View all reviews
                <span className="text-xs">→</span>
              </Link>
            </div>
          </aside>
        </>
      )}
    </>
  );
}