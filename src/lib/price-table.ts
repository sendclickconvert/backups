// src/lib/price-table.ts
// Builds the visible "prices at a glance" table for a /shop product page from the
// live Shopify variants, so the price a visitor reads on the page, the price in the
// Product/Offer markup and the price in the Merchant feed all come from one source.
// Nothing here is typed by hand: if Shopify changes a price, the page follows.

export interface PriceVariant {
  price: { amount: string; currencyCode: string };
  selectedOptions: { name: string; value: string }[];
  availableForSale?: boolean;
}

export interface PriceOption {
  name: string;
  values: string[];
}

export interface RangeRow {
  label: string;
  minQty: number;
  minPrice: number;
  maxQty: number;
  maxPrice: number;
}

export interface PriceTable {
  /** 'matrix' = a price at each quantity; 'range' = smallest and largest order per row (used when sizes offer different quantities). */
  mode: 'matrix' | 'range';
  rangeRows: RangeRow[];
  rowHeader: string;
  quantities: number[];
  rows: { label: string; prices: (number | null)[] }[];
  from: number;
  to: number;
  currency: string;
  designNote: string | null;
}

const MAX_COLUMNS = 9;

function toNumber(value: string): number {
  return parseFloat(value.replace(/,/g, ''));
}

function evenlySpaced<T>(items: T[], count: number): T[] {
  if (items.length <= count) return items;
  const out: T[] = [];
  for (let i = 0; i < count; i++) {
    out.push(items[Math.round((i * (items.length - 1)) / (count - 1))]);
  }
  return Array.from(new Set(out));
}

/** Lowest price across all variants, for the visible "from" figure and the Offer markup. */
export function lowestPrice(variants: PriceVariant[]): number | null {
  const prices = variants.map((v) => parseFloat(v.price.amount)).filter((n) => !Number.isNaN(n));
  return prices.length ? Math.min(...prices) : null;
}

export function formatMoney(amount: number, currency = 'USD'): string {
  const whole = Number.isInteger(amount);
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function buildPriceTable(options: PriceOption[], variants: PriceVariant[]): PriceTable | null {
  if (!variants.length) return null;
  const quantityOpt = options.find((o) => /^quantity$/i.test(o.name));
  const designOpt = options.find((o) => /^design services/i.test(o.name));
  const rowOpts = options.filter((o) => o !== quantityOpt && o !== designOpt);
  if (!quantityOpt) return null;

  // Compare like with like: price with no design service ("No"), or the cheapest choice if there is none.
  const noDesign = designOpt ? designOpt.values.find((v) => /^no$/i.test(v.trim())) : undefined;
  const pool = designOpt && noDesign
    ? variants.filter((v) => v.selectedOptions.find((s) => s.name === designOpt.name)?.value === noDesign)
    : variants;

  const allQuantities = Array.from(new Set(quantityOpt.values.map(toNumber))).sort((a, b) => a - b);

  const rowKey = (v: PriceVariant) =>
    rowOpts.map((o) => v.selectedOptions.find((s) => s.name === o.name)?.value ?? '').join(' | ');
  const rowLabels: string[] = [];
  for (const v of pool) {
    const k = rowKey(v);
    if (!rowLabels.includes(k)) rowLabels.push(k);
  }

  // Show the quantities that most rows offer (some sizes skip small or odd quantities),
  // then thin them out evenly if there are still too many columns.
  const coverage = new Map<number, Set<string>>();
  for (const v of pool) {
    const q = toNumber(v.selectedOptions.find((s) => s.name === quantityOpt.name)?.value ?? '');
    if (Number.isNaN(q)) continue;
    if (!coverage.has(q)) coverage.set(q, new Set());
    coverage.get(q)!.add(rowKey(v));
  }
  const best = Math.max(...Array.from(coverage.values()).map((r) => r.size));
  const common = allQuantities.filter((q) => (coverage.get(q)?.size ?? 0) >= Math.ceil(best * 0.75));
  const quantities = evenlySpaced(common.length >= 3 ? common : allQuantities, MAX_COLUMNS);

  const rows = rowLabels.map((label) => {
    const prices = quantities.map((q) => {
      const match = pool.filter(
        (v) =>
          rowKey(v) === label &&
          toNumber(v.selectedOptions.find((s) => s.name === quantityOpt.name)?.value ?? '') === q
      );
      if (!match.length) return null;
      return Math.min(...match.map((v) => parseFloat(v.price.amount)));
    });
    return { label: label || 'Standard', prices };
  });

  const all = variants.map((v) => parseFloat(v.price.amount)).filter((n) => !Number.isNaN(n));

  // If too many cells are empty (sizes offer different quantities), show smallest and largest order instead.
  const cells = rows.flatMap((r) => r.prices);
  const emptyShare = cells.filter((c) => c === null).length / Math.max(cells.length, 1);
  const rangeRows: RangeRow[] = rows.length
    ? rowLabels.map((label) => {
        const mine = pool
          .filter((v) => rowKey(v) === label)
          .map((v) => ({
            q: toNumber(v.selectedOptions.find((s) => s.name === quantityOpt.name)?.value ?? ''),
            price: parseFloat(v.price.amount),
          }))
          .filter((x) => !Number.isNaN(x.q) && !Number.isNaN(x.price))
          .sort((a, b) => a.q - b.q);
        const first = mine[0];
        const last = mine[mine.length - 1];
        return { label: label || 'Standard', minQty: first.q, minPrice: first.price, maxQty: last.q, maxPrice: last.price };
      })
    : [];
  const paren = designOpt ? designOpt.name.match(/\(([^)]+)\)/)?.[1] : null;

  return {
    mode: emptyShare > 0.25 ? 'range' : 'matrix',
    rangeRows,
    rowHeader: rowOpts.map((o) => o.name).join(' / ') || 'Option',
    quantities,
    rows,
    from: Math.min(...all),
    to: Math.max(...all),
    currency: variants[0].price.currencyCode || 'USD',
    designNote: paren ? paren.replace(/^\+\s*/, '').toLowerCase() : null,
  };
}
