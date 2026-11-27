import { useState } from 'react';
import { Check, RefreshCw, ShoppingBag } from 'lucide-react';
import {
  formatEur,
  getSubscriptionPrice,
  PurchaseType,
  SUBSCRIPTION_DISCOUNT_LABEL,
  useCart,
} from '../context/CartContext';
import {
  CoffeeGrind,
  CoffeeWeight,
  CupPackOption,
  getCupVariantImage,
  HOUSE_COFFEES,
  HOUSE_CUPS,
  HouseCoffeeProduct,
  HouseCupProduct,
} from '../data/coffeeData';
import { BotanicalCorner, BrandLogo } from './CoffeeDecor';
import { ImageWithFallback } from './ImageWithFallback';

const WEIGHT_OPTIONS: CoffeeWeight[] = ['250g', '500g', '1kg'];
const CUP_PACK_OPTIONS: CupPackOption[] = [
  'À l’unité',
  'Coffret de 2',
  'Coffret de 4',
];
const GRIND_OPTIONS: { value: CoffeeGrind; label: string }[] = [
  { value: 'En grains', label: 'En grains' },
  { value: 'Moulu Espresso', label: 'Espresso' },
  { value: 'Moulu Filtre', label: 'Filtre' },
];

interface SelectionState {
  weight: CoffeeWeight;
  grind: CoffeeGrind;
  purchaseType: PurchaseType;
}

interface CupSelectionState {
  pack: CupPackOption;
  capacity: string;
}

export function HouseCoffeeSection() {
  const { addItem } = useCart();
  const [selections, setSelections] = useState<Record<string, SelectionState>>({
    'assemblage-maison': {
      weight: '250g',
      grind: 'En grains',
      purchaseType: 'one-time',
    },
    'reserve-royale': {
      weight: '250g',
      grind: 'En grains',
      purchaseType: 'one-time',
    },
  });
  const [cupSelections, setCupSelections] = useState<
    Record<string, CupSelectionState>
  >({
    'tasse-cannelee-creme': {
      pack: 'À l’unité',
      capacity: '9 cl · Espresso',
    },
    'mug-noir-torrefie': {
      pack: 'À l’unité',
      capacity: '25 cl · Standard',
    },
  });
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const updateSelection = (
    coffeeId: string,
    patch: Partial<SelectionState>
  ) => {
    setSelections((prev) => ({
      ...prev,
      [coffeeId]: {
        ...prev[coffeeId],
        ...patch,
      },
    }));
  };

  const updateCupSelection = (
    cupId: string,
    patch: Partial<CupSelectionState>
  ) => {
    setCupSelections((prev) => ({
      ...prev,
      [cupId]: {
        ...prev[cupId],
        ...patch,
      },
    }));
  };

  const handleAddToCart = (coffee: HouseCoffeeProduct) => {
    const sel = selections[coffee.id] ?? {
      weight: '250g',
      grind: 'En grains',
      purchaseType: 'one-time',
    };
    const regularPrice = coffee.prices[sel.weight];
    const unitPrice =
      sel.purchaseType === 'subscription'
        ? getSubscriptionPrice(regularPrice)
        : regularPrice;

    addItem({
      coffeeId: coffee.id,
      name: coffee.name,
      image: coffee.image,
      weight: sel.weight,
      grind: sel.grind,
      purchaseType: sel.purchaseType,
      unitPrice,
      regularUnitPrice: regularPrice,
    });

    setJustAddedId(coffee.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === coffee.id ? null : curr));
    }, 1500);
  };

  const handleAddCupToCart = (cup: HouseCupProduct) => {
    const sel = cupSelections[cup.id] ?? {
      pack: 'À l’unité',
      capacity: cup.capacities[0],
    };
    const price = cup.prices[sel.pack];
    const activeImage = getCupVariantImage(cup, sel.pack, sel.capacity);

    addItem({
      coffeeId: cup.id,
      name: cup.name,
      image: activeImage,
      weight: sel.pack,
      grind: sel.capacity,
      purchaseType: 'one-time',
      unitPrice: price,
      regularUnitPrice: price,
    });

    setJustAddedId(cup.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === cup.id ? null : curr));
    }, 1500);
  };

  return (
    <section
      id="cafes-maison"
      className="relative overflow-hidden bg-coffee-roast border-b border-[#3A271D]"
    >
      <BotanicalCorner
        variant="dark"
        className="hidden lg:block absolute -top-4 -right-4 rotate-90 opacity-65"
      />
      <BotanicalCorner
        variant="dark"
        className="hidden lg:block absolute -bottom-4 -left-4 -rotate-90 opacity-65"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {/* Compact Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 mb-6">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#D7A876] tracking-wide mb-1">
              Boutique Maison · 18 rue&nbsp;Royale
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF4EC]">
              Nos tasses signature &amp; cafés&nbsp;maison
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#DDD0C3] leading-relaxed lg:text-right">
            Tasses en grès cannelé, puis grains torréfiés à&nbsp;la&nbsp;demande.
            <br />
            Abonnement café mensuel à&nbsp;-15&nbsp;%, sans&nbsp;engagement.
          </p>
        </div>

        {/* Compact 4-Card Grid: Cups First (Cols 1-2), Coffees Second (Cols 3-4) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-stretch">
          {/* 1-2. Branded Ceramic Cups First */}
          {HOUSE_CUPS.map((cup) => {
            const sel = cupSelections[cup.id] ?? {
              pack: 'À l’unité',
              capacity: cup.capacities[0],
            };
            const currentPrice = cup.prices[sel.pack];
            const activeImage = getCupVariantImage(
              cup,
              sel.pack,
              sel.capacity
            );
            const isLargeCapacity = sel.capacity === cup.capacities[1];
            const isAdded = justAddedId === cup.id;

            return (
              <article
                key={cup.id}
                className="w-full max-w-[280px] mx-auto sm:max-w-none bg-[#FAF4EC] rounded-xl overflow-hidden border border-[#DFD1BF] flex flex-col"
              >
                <div className="h-32 sm:h-36 overflow-hidden bg-[#EFE9E0] border-b border-[#E5DDD3]">
                  <ImageWithFallback
                    key={activeImage}
                    src={activeImage}
                    alt={`${cup.name} — ${sel.pack} (${sel.capacity})`}
                    loading="lazy"
                    className={`cup-image-swap w-full h-full object-cover object-center transition-transform duration-300 ${
                      sel.pack !== 'À l’unité' && isLargeCapacity
                        ? 'scale-[1.04]'
                        : 'scale-100'
                    }`}
                  />
                </div>

                <div className="p-3 flex-1 flex flex-col justify-between gap-2.5">
                  <div>
                    <p className="inline-flex items-center gap-1 text-[10.5px] font-medium text-[#3D5A45] tracking-wide">
                      <BrandLogo variant="light" className="w-3 h-3 shrink-0" />
                      <span>Tasse · {cup.material.split('·')[0].trim()}</span>
                    </p>

                    <div className="mt-0.5 flex items-baseline justify-between gap-1.5">
                      <h3 className="font-serif text-base font-semibold text-[#231915] leading-snug">
                        {cup.name}
                      </h3>
                      <span className="text-sm font-semibold text-[#5E3A22] tabular-nums whitespace-nowrap shrink-0">
                        {formatEur(currentPrice)}
                      </span>
                    </div>

                    <p className="text-[11px] text-[#5A4D44] mt-1 leading-snug">
                      {cup.details}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="grid grid-cols-3 gap-1">
                      {CUP_PACK_OPTIONS.map((pack) => {
                        const active = sel.pack === pack;
                        return (
                          <button
                            key={pack}
                            type="button"
                            onClick={() => updateCupSelection(cup.id, { pack })}
                            className={`py-1 px-0.5 text-[10px] font-medium rounded-md border transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B2314] ${
                              active
                                ? 'bg-[#3B2314] text-[#FAF4EC] border-[#3B2314]'
                                : 'bg-[#F2EAE0] text-[#5A4D44] border-[#DFD1BF] hover:text-[#231915] hover:border-[#B89D7F]'
                            }`}
                          >
                            {pack}
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-2 gap-1">
                      {cup.capacities.map((capacity) => {
                        const active = sel.capacity === capacity;
                        return (
                          <button
                            key={capacity}
                            type="button"
                            onClick={() =>
                              updateCupSelection(cup.id, { capacity })
                            }
                            className={`py-1 px-0.5 text-[10px] font-medium rounded-md border transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B2314] ${
                              active
                                ? 'bg-[#3D5A45] text-[#FAF8F5] border-[#3D5A45]'
                                : 'bg-[#F2EAE0] text-[#5A4D44] border-[#DFD1BF] hover:text-[#231915] hover:border-[#8AA791]'
                            }`}
                          >
                            {capacity}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddCupToCart(cup)}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-2.5 py-2 text-xs font-medium text-[#FAF4EC] bg-[#5E3A22] hover:bg-[#3B2314] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B2314]"
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Ajouté au panier</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Ajouter · {formatEur(currentPrice)}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}

          {/* 3-4. House Roasted Coffees Second */}
          {HOUSE_COFFEES.map((coffee) => {
            const sel = selections[coffee.id] ?? {
              weight: '250g',
              grind: 'En grains',
              purchaseType: 'one-time',
            };
            const regularPrice = coffee.prices[sel.weight];
            const isSub = sel.purchaseType === 'subscription';
            const currentPrice = isSub
              ? getSubscriptionPrice(regularPrice)
              : regularPrice;
            const isAdded = justAddedId === coffee.id;

            return (
              <article
                key={coffee.id}
                className="w-full max-w-[280px] mx-auto sm:max-w-none bg-[#FAF4EC] rounded-xl overflow-hidden border border-[#DFD1BF] flex flex-col"
              >
                <div className="h-32 sm:h-36 overflow-hidden bg-[#EFE9E0] border-b border-[#E5DDD3]">
                  <ImageWithFallback
                    src={coffee.image}
                    alt={coffee.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                <div className="p-3 flex-1 flex flex-col justify-between gap-2.5">
                  <div>
                    <p className="inline-flex items-center gap-1 text-[10.5px] font-medium text-[#3D5A45] tracking-wide">
                      <BrandLogo variant="light" className="w-3 h-3 shrink-0" />
                      <span>Café · {coffee.origin}</span>
                    </p>

                    <div className="mt-0.5 flex items-baseline justify-between gap-1.5">
                      <h3 className="font-serif text-base font-semibold text-[#231915] leading-snug">
                        {coffee.name}
                      </h3>
                      <div className="text-right shrink-0">
                        {isSub && (
                          <span className="text-[10px] text-[#8C7F74] line-through tabular-nums mr-1">
                            {formatEur(regularPrice)}
                          </span>
                        )}
                        <span className="text-sm font-semibold text-[#5E3A22] tabular-nums whitespace-nowrap">
                          {formatEur(currentPrice)}
                        </span>
                        {isSub && (
                          <span className="text-[10px] font-medium text-[#5A4D44] ml-0.5">
                            / mois
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-[11px] text-[#5A4D44] mt-1 leading-snug">
                      {coffee.notes}
                    </p>
                    {isSub && (
                      <p className="text-[10px] font-medium text-[#3D5A45] mt-1">
                        Livraison offerte · Sans engagement
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <div className="grid grid-cols-2 gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          updateSelection(coffee.id, {
                            purchaseType: 'one-time',
                          })
                        }
                        className={`py-1 px-1 text-[10px] font-medium rounded-md border transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B2314] ${
                          !isSub
                            ? 'bg-[#3B2314] text-[#FAF4EC] border-[#3B2314]'
                            : 'bg-[#F2EAE0] text-[#5A4D44] border-[#DFD1BF] hover:text-[#231915] hover:border-[#B89D7F]'
                        }`}
                      >
                        Achat unique
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          updateSelection(coffee.id, {
                            purchaseType: 'subscription',
                          })
                        }
                        className={`py-1 px-1 text-[10px] font-medium rounded-md border transition-colors duration-150 inline-flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B2314] ${
                          isSub
                            ? 'bg-[#3D5A45] text-[#FAF8F5] border-[#3D5A45]'
                            : 'bg-[#F2EAE0] text-[#3D5A45] border-[#C7D8CA] hover:border-[#3D5A45]'
                        }`}
                      >
                        <RefreshCw className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
                        <span>Abo {SUBSCRIPTION_DISCOUNT_LABEL}</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-1">
                      {WEIGHT_OPTIONS.map((weight) => {
                        const active = sel.weight === weight;
                        return (
                          <button
                            key={weight}
                            type="button"
                            onClick={() =>
                              updateSelection(coffee.id, { weight })
                            }
                            className={`py-1 px-0.5 text-[10px] font-medium rounded-md border transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B2314] ${
                              active
                                ? 'bg-[#3B2314] text-[#FAF4EC] border-[#3B2314]'
                                : 'bg-[#F2EAE0] text-[#5A4D44] border-[#DFD1BF] hover:text-[#231915] hover:border-[#B89D7F]'
                            }`}
                          >
                            {weight === '1kg'
                              ? '1 kg'
                              : weight.replace('g', ' g')}
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-3 gap-1">
                      {GRIND_OPTIONS.map((grind) => {
                        const active = sel.grind === grind.value;
                        return (
                          <button
                            key={grind.value}
                            type="button"
                            onClick={() =>
                              updateSelection(coffee.id, { grind: grind.value })
                            }
                            className={`py-1 px-0.5 text-[10px] font-medium rounded-md border transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B2314] ${
                              active
                                ? 'bg-[#3D5A45] text-[#FAF8F5] border-[#3D5A45]'
                                : 'bg-[#F2EAE0] text-[#5A4D44] border-[#DFD1BF] hover:text-[#231915] hover:border-[#8AA791]'
                            }`}
                          >
                            {grind.label}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddToCart(coffee)}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-2.5 py-2 text-xs font-medium text-[#FAF4EC] bg-[#5E3A22] hover:bg-[#3B2314] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B2314]"
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Ajouté au panier</span>
                        </>
                      ) : isSub ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            S’abonner · {formatEur(currentPrice)} / mois
                          </span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Ajouter · {formatEur(currentPrice)}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
