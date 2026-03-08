'use client';

import { useState, useMemo } from 'react';
import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/routing';
import { locales, localeNames, localeFlags, type Locale } from '@/i18n/config';
import { Globe, Search, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';

export function LanguageSwitcher() {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');

  const filteredLocales = useMemo(() => {
    if (!search.trim()) return [...locales];
    const q = search.toLowerCase();
    return locales.filter(
      (loc) =>
        localeNames[loc].toLowerCase().includes(q) ||
        loc.toLowerCase().includes(q)
    );
  }, [search]);

  function switchLocale(nextLocale: Locale) {
    router.replace(pathname, { locale: nextLocale });
    setOpen(false);
    setSearch('');
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        setOpen(v);
        if (!v) setSearch('');
      }}
    >
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <Globe className="size-4" />
          <span>{localeFlags[locale]}</span>
          <span className="hidden sm:inline">{localeNames[locale]}</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Select Language</DialogTitle>
        </DialogHeader>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search language..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="max-h-64 space-y-1 overflow-y-auto">
          {filteredLocales.length === 0 ? (
            <p className="py-4 text-center text-sm text-muted-foreground">
              No language found.
            </p>
          ) : (
            filteredLocales.map((loc) => (
              <button
                key={loc}
                onClick={() => switchLocale(loc)}
                className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors ${
                  loc === locale
                    ? 'bg-primary/10 font-medium text-primary'
                    : 'hover:bg-muted'
                }`}
              >
                <span className="text-xl">{localeFlags[loc]}</span>
                <span className="flex-1 text-left">{localeNames[loc]}</span>
                <span className="text-xs uppercase text-muted-foreground">
                  {loc}
                </span>
                {loc === locale && <Check className="size-4 text-primary" />}
              </button>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
