'use client';

import Link from 'next/link';
import { ShoppingCart, Search, Menu } from 'lucide-react';
import { CurrencySelector } from './CurrencySelector';
import { CountrySelector } from './CountrySelector';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold">GEN Z</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/collection" className="text-sm font-medium hover:text-primary transition-colors">
              Collections
            </Link>
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
              New Arrivals
            </Link>
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
              Sale
            </Link>
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            <button
              aria-label="Search"
              className="hidden md:inline-flex items-center justify-center rounded-md p-2 hover:bg-accent"
            >
              <Search className="h-5 w-5" />
            </button>

            <div className="hidden md:flex items-center space-x-2">
              <CurrencySelector />
              <CountrySelector />
            </div>

            <Link
              href="/cart"
              className="inline-flex items-center justify-center rounded-md p-2 hover:bg-accent"
              aria-label="Shopping cart"
            >
              <ShoppingCart className="h-5 w-5" />
            </Link>

            <button
              aria-label="Menu"
              className="md:hidden inline-flex items-center justify-center rounded-md p-2 hover:bg-accent"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

