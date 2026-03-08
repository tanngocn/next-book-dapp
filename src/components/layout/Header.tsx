'use client';

import { useTranslations } from 'next-intl';
import { usePathname, Link } from '@/i18n/routing';
import { Container } from './Container';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Menu, LogOut, User, History, UserCircle, Wallet, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { useModalStore } from '@/stores/useModalStore';
import { useAuthStore } from '@/stores/useAuthStore';
import { useAccount } from '@/lib/web3/hooks/wallet/useAccount';
import { useDisconnect } from '@/lib/web3/hooks/wallet/useDisconnect';
import { shortenAddress } from '@/lib/web3/utils/formatters';
import { Modal } from '@/constants';
import { toast } from 'sonner';

const navItems = [
  { href: '/', labelKey: 'stays' },
  { href: '/flights', labelKey: 'flights' },
] as const;

function UserDropdown() {
  const { user, logout } = useAuthStore();

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : 'U';

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative size-9 rounded-full">
          <Avatar className="size-9">
            <AvatarImage src={user?.avatar} alt={user?.name || ''} />
            <AvatarFallback className="text-xs">{initials}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <div className="px-2 py-1.5">
          <p className="text-sm font-medium truncate">{user?.name}</p>
          <p className="text-xs text-muted-foreground truncate">
            {user?.email}
          </p>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/profile" className="cursor-pointer">
            <UserCircle className="size-4" />
            My Profile
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/history" className="cursor-pointer">
            <History className="size-4" />
            History
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="text-destructive focus:text-destructive cursor-pointer"
          onClick={logout}
        >
          <LogOut className="size-4" />
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function WalletDropdown() {
  const { address } = useAccount();
  const { disconnect } = useDisconnect();
  const [copied, setCopied] = useState(false);

  if (!address) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    toast.success('Address copied!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <Wallet className="size-4" />
          {shortenAddress(address)}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <div className="px-2 py-1.5">
          <p className="text-xs text-muted-foreground">Connected Wallet</p>
          <p className="text-sm font-mono font-medium truncate">{shortenAddress(address, 6)}</p>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="cursor-pointer" onClick={handleCopy}>
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
          {copied ? 'Copied!' : 'Copy Address'}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="text-destructive focus:text-destructive cursor-pointer"
          onClick={disconnect}
        >
          <LogOut className="size-4" />
          Disconnect
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function Header() {
  const t = useTranslations('common');
  const tHeader = useTranslations('header');
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const openModal = useModalStore((s) => s.open);
  const { isAuthenticated, user, logout } = useAuthStore();
  const { isConnected: isWalletConnected, address } = useAccount();
  const { disconnect: walletDisconnect } = useDisconnect();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-sm">
      <Container>
        <div className="flex h-14 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            My DApp
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant={isActive ? 'secondary' : 'ghost'}
                    size="sm"
                  >
                    {t(item.labelKey)}
                  </Button>
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <LanguageSwitcher />

            {isWalletConnected ? (
              <WalletDropdown />
            ) : isAuthenticated ? (
              <UserDropdown />
            ) : (
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => openModal(Modal.Login)}
                >
                  Sign In
                </Button>
                <Button
                  size="sm"
                  onClick={() => openModal(Modal.Register)}
                >
                  Register
                </Button>
              </div>
            )}
          </div>

          {/* Mobile Menu */}
          <div className="flex md:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="size-5" />
                  <span className="sr-only">{tHeader('menu')}</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <SheetTitle>{tHeader('navigation')}</SheetTitle>
                <nav className="flex flex-col gap-1 mt-4">
                  {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                      >
                        <Button
                          variant={isActive ? 'secondary' : 'ghost'}
                          className="w-full justify-start"
                        >
                          {t(item.labelKey)}
                        </Button>
                      </Link>
                    );
                  })}
                </nav>
                <div className="mt-6 pt-6 border-t space-y-3">
                  <LanguageSwitcher />

                  {isWalletConnected && address ? (
                    <>
                      <div className="flex items-center gap-2 px-1 py-2">
                        <Wallet className="size-4 text-muted-foreground" />
                        <div className="min-w-0">
                          <p className="text-sm font-mono font-medium truncate">
                            {shortenAddress(address, 6)}
                          </p>
                          <p className="text-xs text-muted-foreground">Wallet Connected</p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        className="w-full justify-start"
                        size="sm"
                        onClick={() => {
                          navigator.clipboard.writeText(address);
                          toast.success('Address copied!');
                        }}
                      >
                        <Copy className="size-4" />
                        Copy Address
                      </Button>
                      <Button
                        variant="ghost"
                        className="w-full justify-start text-destructive hover:text-destructive"
                        size="sm"
                        onClick={() => {
                          walletDisconnect();
                          setOpen(false);
                        }}
                      >
                        <LogOut className="size-4" />
                        Disconnect
                      </Button>
                    </>
                  ) : isAuthenticated ? (
                    <>
                      <div className="flex items-center gap-2 px-1 py-2">
                        <User className="size-4 text-muted-foreground" />
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate">{user?.name}</p>
                          <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                        </div>
                      </div>
                      <Link href="/profile" onClick={() => setOpen(false)}>
                        <Button variant="ghost" className="w-full justify-start" size="sm">
                          <UserCircle className="size-4" />
                          My Profile
                        </Button>
                      </Link>
                      <Link href="/history" onClick={() => setOpen(false)}>
                        <Button variant="ghost" className="w-full justify-start" size="sm">
                          <History className="size-4" />
                          History
                        </Button>
                      </Link>
                      <Button
                        variant="ghost"
                        className="w-full justify-start text-destructive hover:text-destructive"
                        size="sm"
                        onClick={() => {
                          logout();
                          setOpen(false);
                        }}
                      >
                        <LogOut className="size-4" />
                        Logout
                      </Button>
                    </>
                  ) : (
                    <div className="flex flex-col gap-2">
                      <Button
                        variant="outline"
                        className="w-full"
                        onClick={() => {
                          openModal(Modal.Login);
                          setOpen(false);
                        }}
                      >
                        Sign In
                      </Button>
                      <Button
                        className="w-full"
                        onClick={() => {
                          openModal(Modal.Register);
                          setOpen(false);
                        }}
                      >
                        Register
                      </Button>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </Container>
    </header>
  );
}
