import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { BrandLogo } from './CoffeeDecor';

const NAV_LINKS = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#menu', label: 'La Carte' },
  { href: '#cafes-maison', label: 'Cafés Maison' },
  { href: '#galerie', label: 'Galerie' },
  { href: '#contact', label: 'Contact' },
] as const;

export function Navbar() {
  const { totalCount, openCart } = useCart();

  return (
    <header className="sticky top-0 z-40 bg-[#F7F1E8]/95 backdrop-blur-sm border-b border-[#DFD1BF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark + Emblem */}
        <a
          href="#accueil"
          className="inline-flex items-center gap-2.5 font-serif text-lg sm:text-xl lg:text-2xl font-semibold tracking-[0.06em] text-[#231915] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B2314]"
        >
          <BrandLogo variant="light" className="w-7 h-7 sm:w-8 sm:h-8 lg:w-9 lg:h-9" />
          <span>COFFEE LHARDY</span>
        </a>

        {/* Zone 2: 5 concise single-line text navigation links (md and up) */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-4 lg:gap-7 text-sm font-medium text-[#5A4D44]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#231915] border-b border-transparent hover:border-[#8C6239] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B2314]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (Panier) */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={openCart}
            aria-label={`Ouvrir le panier (${totalCount} ${totalCount > 1 ? 'articles' : 'article'})`}
            className="inline-flex items-center justify-center gap-2 px-3.5 sm:px-4 lg:px-5 py-2 md:py-2.5 text-xs sm:text-sm font-medium text-[#FAF8F5] bg-[#3B2314] hover:bg-[#2A180D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B2314]"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>Panier</span>
            <span className="tabular-nums font-semibold">({totalCount})</span>
          </button>
        </div>
      </div>

      {/* Always-visible top navigation links on mobile / narrow screens */}
      <nav
        aria-label="Navigation principale mobile"
        className="md:hidden border-t border-[#E5DDD3] bg-[#F3EAD9]/85 px-4 py-2 flex items-center justify-start sm:justify-center gap-5 overflow-x-auto text-xs font-medium text-[#5A4D44]"
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="whitespace-nowrap shrink-0 py-0.5 hover:text-[#231915] transition-colors duration-150"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
