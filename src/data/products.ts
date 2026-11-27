// src/data/products.ts
// Shop product metadata that is NOT part of the Shopify catalog itself:
// parent service page, related guides, and Google Merchant feed taxonomy.
// This is merchandising/cross-linking data, not product specs — safe to
// curate here without touching src/content/products/*.md.

export interface ProductMeta {
  handle: string;
  /** Service page this product belongs to (used for the product → service back-link). */
  parentService: { label: string; href: string };
  /** At least one relevant guide/resource page (used for the product → guide back-link). */
  guides: { label: string; href: string }[];
  /** Google Merchant Center taxonomy (best-effort classification, not a fabricated spec). */
  googleProductCategory: string;
  productType: string;
  /** Group on the /shop index page. */
  category?: ShopCategoryId;
}

export type ShopCategoryId = 'political' | 'union' | 'direct-mail' | 'business' | 'packages' | 'ink';

export const SHOP_CATEGORIES: { id: ShopCategoryId; title: string; blurb: string }[] = [
  {
    id: 'political',
    title: 'Campaign and event print',
    blurb:
      'Palm cards, lawn signs, door hangers and banners for campaigns, causes, events and open houses. Every product shows live prices by size and quantity, and you can add design services at checkout.',
  },
  {
    id: 'union',
    title: 'Union-printed products',
    blurb:
      'Palm cards, postcards, letters and envelopes printed in a union shop with the union bug. Built for unions, labor councils, advocacy groups, nonprofits and campaigns that want the label on the piece.',
  },
  {
    id: 'direct-mail',
    title: 'Direct mail printing',
    blurb:
      'Postcards, EDDM cards, specialty postcards and brochures sized for the mail. Pick a size and a quantity, then add mailing when you are ready.',
  },
  {
    id: 'packages',
    title: 'Mailing packages',
    blurb:
      'Print, seal and mail packages: simple letters and postcards, certified letters with proof of delivery, and appeal letter packages for fundraising.',
  },
  {
    id: 'business',
    title: 'Business print',
    blurb:
      'Envelopes, car magnets, folders, greeting cards and raffle tickets for offices, small businesses, schools and community groups.',
  },
  {
    id: 'ink',
    title: 'Printer ink',
    blurb: 'Replacement ink cartridges for mailing and inkjet addressing equipment.',
  },
];

export const PRODUCT_META: Record<string, ProductMeta> = {
  'palm-card': {
    handle: 'palm-card',
    parentService: { label: 'Printing Services', href: '/services/printing' },
    guides: [
      { label: 'Palm Card Sizes Guide', href: '/guides/palm-card-sizes' },
      { label: 'Union Printing for Political Campaigns', href: '/services/union-printing/union-printing-for-political-campaigns' },
    ],
    googleProductCategory: 'Business & Industrial > Advertising & Marketing',
    productType: 'Political & Campaign > Palm Cards',
    category: 'political',
  },
  'lawn-sign': {
    handle: 'lawn-sign',
    parentService: { label: 'Printing Services', href: '/services/printing' },
    guides: [
      { label: 'USPS Direct Mailer Templates', href: '/usps-direct-mailer-templates' },
    ],
    googleProductCategory: 'Business & Industrial > Signage',
    productType: 'Signage > Lawn Signs',
    category: 'political',
  },
  'door-hangers': {
    handle: 'door-hangers',
    parentService: { label: 'Printing Services', href: '/services/printing' },
    guides: [
      { label: 'How Much Does EDDM Cost?', href: '/services/eddm/how-much-does-eddm-cost' },
      { label: 'USPS Direct Mailer Templates', href: '/usps-direct-mailer-templates' },
    ],
    googleProductCategory: 'Business & Industrial > Advertising & Marketing',
    productType: 'Direct Marketing > Door Hangers',
    category: 'political',
  },
  'banner': {
    handle: 'banner',
    parentService: { label: 'Printing Services', href: '/services/printing' },
    guides: [
      { label: 'USPS Direct Mailer Templates', href: '/usps-direct-mailer-templates' },
    ],
    googleProductCategory: 'Business & Industrial > Signage',
    productType: 'Signage > Banners',
    category: 'political',
  },
  'up-palm-card': {
    handle: 'up-palm-card',
    parentService: { label: 'Union Printing', href: '/services/union-printing' },
    guides: [
      { label: 'Union Bug Printing Guide', href: '/guides/union-bug-printing' },
      { label: 'What Is the Union Bug?', href: '/services/union-printing/what-is-the-union-bug' },
      { label: 'Union Printing for Political Campaigns', href: '/services/union-printing/union-printing-for-political-campaigns' },
    ],
    googleProductCategory: 'Business & Industrial > Advertising & Marketing',
    productType: 'Political & Campaign > Union-Printed Palm Cards',
    category: 'union',
  },
  'up-postcard': {
    handle: 'up-postcard',
    parentService: { label: 'Union Printing', href: '/services/union-printing' },
    guides: [
      { label: 'Union Bug Printing Guide', href: '/guides/union-bug-printing' },
      { label: 'Why Choose a Union Print Shop', href: '/services/union-printing/why-choose-a-union-print-shop' },
    ],
    googleProductCategory: 'Business & Industrial > Advertising & Marketing',
    productType: 'Political & Campaign > Union-Printed Postcards',
    category: 'union',
  },
  'up-letter': {
    handle: 'up-letter',
    parentService: { label: 'Union Printing', href: '/services/union-printing' },
    guides: [
      { label: 'Union Bug Printing Guide', href: '/guides/union-bug-printing' },
      { label: 'Why Choose a Union Print Shop', href: '/services/union-printing/why-choose-a-union-print-shop' },
    ],
    googleProductCategory: 'Business & Industrial > Advertising & Marketing',
    productType: 'Political & Campaign > Union-Printed Letters',
    category: 'union',
  },
  'up-envelope': {
    handle: 'up-envelope',
    parentService: { label: 'Union Printing', href: '/services/union-printing' },
    guides: [
      { label: 'Union Bug Printing Guide', href: '/guides/union-bug-printing' },
      { label: 'Envelope Sizes Guide', href: '/guides/envelope-sizes' },
    ],
    googleProductCategory: 'Business & Industrial > Office Supplies > General Office Supplies > Envelopes',
    productType: 'Political & Campaign > Union-Printed Envelopes',
    category: 'union',
  },
  'postcard': {
    handle: 'postcard',
    parentService: { label: 'Direct Mail Campaigns', href: '/services/direct-mail' },
    guides: [
      { label: 'USPS Postage Rates', href: '/direct-mail-tools/postage-rates' },
      { label: 'USPS Direct Mailer Templates', href: '/usps-direct-mailer-templates' },
    ],
    googleProductCategory: 'Business & Industrial > Advertising & Marketing',
    productType: 'Direct Mail > Postcards',
    category: 'direct-mail',
  },
  'eddm-card': {
    handle: 'eddm-card',
    parentService: { label: 'EDDM', href: '/services/eddm' },
    guides: [
      { label: 'How Much Does EDDM Cost?', href: '/services/eddm/how-much-does-eddm-cost' },
      { label: 'EDDM Postcard Sizes and Specs', href: '/services/eddm/eddm-postcard-sizes-and-specs' },
      { label: 'USPS Postage Rates', href: '/direct-mail-tools/postage-rates' },
    ],
    googleProductCategory: 'Business & Industrial > Advertising & Marketing',
    productType: 'Direct Mail > EDDM Cards',
    category: 'direct-mail',
  },
  'scratchoff-postcard': {
    handle: 'scratchoff-postcard',
    parentService: { label: 'Direct Mail Campaigns', href: '/services/direct-mail' },
    guides: [
      { label: 'USPS Postage Rates', href: '/direct-mail-tools/postage-rates' },
      { label: 'USPS Direct Mailer Templates', href: '/usps-direct-mailer-templates' },
    ],
    googleProductCategory: 'Business & Industrial > Advertising & Marketing',
    productType: 'Direct Mail > Postcards > Scratch-Off Postcards',
    category: 'direct-mail',
  },
  'magnet-postcard': {
    handle: 'magnet-postcard',
    parentService: { label: 'Direct Mail Campaigns', href: '/services/direct-mail' },
    guides: [
      { label: 'USPS Postage Rates', href: '/direct-mail-tools/postage-rates' },
      { label: 'USPS Direct Mailer Templates', href: '/usps-direct-mailer-templates' },
    ],
    googleProductCategory: 'Business & Industrial > Advertising & Marketing',
    productType: 'Direct Mail > Postcards > Magnet Postcards',
    category: 'direct-mail',
  },
  'plastic-postcard': {
    handle: 'plastic-postcard',
    parentService: { label: 'Direct Mail Campaigns', href: '/services/direct-mail' },
    guides: [
      { label: 'USPS Postage Rates', href: '/direct-mail-tools/postage-rates' },
      { label: 'USPS Direct Mailer Templates', href: '/usps-direct-mailer-templates' },
    ],
    googleProductCategory: 'Business & Industrial > Advertising & Marketing',
    productType: 'Direct Mail > Postcards > Plastic Postcards',
    category: 'direct-mail',
  },
  'brochure': {
    handle: 'brochure',
    parentService: { label: 'Printing Services', href: '/services/printing' },
    guides: [
      { label: 'USPS Direct Mailer Templates', href: '/usps-direct-mailer-templates' },
      { label: 'USPS Postage Rates', href: '/direct-mail-tools/postage-rates' },
    ],
    googleProductCategory: 'Business & Industrial > Advertising & Marketing',
    productType: 'Printing > Brochures',
    category: 'direct-mail',
  },
  'simple-mail-package': {
    handle: 'simple-mail-package',
    parentService: { label: 'Mailing Services', href: '/services/mailing' },
    guides: [
      { label: 'USPS Postage Rates', href: '/direct-mail-tools/postage-rates' },
      { label: 'What Is a Lettershop?', href: '/services/mailing/what-is-a-lettershop' },
    ],
    googleProductCategory: 'Business & Industrial > Advertising & Marketing',
    productType: 'Mailing Services > Simple Mail Packages',
    category: 'packages',
  },
  'certified-mailing-package': {
    handle: 'certified-mailing-package',
    parentService: { label: 'Mailing Services', href: '/services/mailing' },
    guides: [
      { label: 'USPS Postage Rates', href: '/direct-mail-tools/postage-rates' },
      { label: 'What Is a Lettershop?', href: '/services/mailing/what-is-a-lettershop' },
    ],
    googleProductCategory: 'Business & Industrial > Advertising & Marketing',
    productType: 'Mailing Services > Certified Mail',
    category: 'packages',
  },
  'appeal-mailing-package': {
    handle: 'appeal-mailing-package',
    parentService: { label: 'Non-Profit Mailing', href: '/services/non-profit-mailing' },
    guides: [
      { label: 'Writing Nonprofit Fundraising Letters', href: '/services/non-profit-mailing/writing-nonprofit-fundraising-letters' },
      { label: 'Annual Fund Direct Mail Strategy', href: '/services/non-profit-mailing/annual-fund-direct-mail-strategy' },
      { label: 'Complete Friendraising Guide', href: '/resources/complete-friendraising-guide' },
    ],
    googleProductCategory: 'Business & Industrial > Advertising & Marketing',
    productType: 'Mailing Services > Appeal Letter Packages',
    category: 'packages',
  },
  'envelope': {
    handle: 'envelope',
    parentService: { label: 'Printing Services', href: '/services/printing' },
    guides: [
      { label: 'Envelope Sizes Guide', href: '/guides/envelope-sizes' },
      { label: 'USPS Postage Rates', href: '/direct-mail-tools/postage-rates' },
    ],
    googleProductCategory: 'Business & Industrial > Office Supplies > General Office Supplies > Envelopes',
    productType: 'Printing > Envelopes',
    category: 'business',
  },
  'car-magnet': {
    handle: 'car-magnet',
    parentService: { label: 'Printing Services', href: '/services/printing' },
    guides: [
      { label: 'USPS Direct Mailer Templates', href: '/usps-direct-mailer-templates' },
    ],
    googleProductCategory: 'Vehicles & Parts > Vehicle Parts & Accessories > Motor Vehicle Exterior Accessories',
    productType: 'Signage > Car Magnets',
    category: 'business',
  },
  'presentation-folder': {
    handle: 'presentation-folder',
    parentService: { label: 'Printing Services', href: '/services/printing' },
    guides: [
      { label: 'USPS Direct Mailer Templates', href: '/usps-direct-mailer-templates' },
    ],
    googleProductCategory: 'Business & Industrial > Office Supplies > Presentation Supplies > Business Folders',
    productType: 'Printing > Presentation Folders',
    category: 'business',
  },
  'greeting-card': {
    handle: 'greeting-card',
    parentService: { label: 'Printing Services', href: '/services/printing' },
    guides: [
      { label: 'Envelope Sizes Guide', href: '/guides/envelope-sizes' },
    ],
    googleProductCategory: 'Occasions & Gifts > Cards & Invitations > Greeting Cards',
    productType: 'Printing > Greeting Cards',
    category: 'business',
  },
  'raffle-ticket': {
    handle: 'raffle-ticket',
    parentService: { label: 'Printing Services', href: '/services/printing' },
    guides: [
      { label: 'Complete Friendraising Guide', href: '/resources/complete-friendraising-guide' },
    ],
    googleProductCategory: 'Business & Industrial > Advertising & Marketing',
    productType: 'Printing > Raffle Tickets',
    category: 'business',
  },
  'ink_simplehd': {
    handle: 'ink_simplehd',
    parentService: { label: 'Mailing Services', href: '/services/mailing' },
    guides: [
      { label: 'Inkjet Addressing for Direct Mail', href: '/services/mailing/inkjet-addressing-for-direct-mail' },
    ],
    googleProductCategory: 'Electronics > Print, Copy, Scan & Fax > Printer, Copier & Fax Machine Accessories > Printer Consumables > Ink',
    productType: 'Mailing Equipment > Ink Cartridges',
    category: 'ink',
  },
  'ink_quickdryhd': {
    handle: 'ink_quickdryhd',
    parentService: { label: 'Mailing Services', href: '/services/mailing' },
    guides: [
      { label: 'Inkjet Addressing for Direct Mail', href: '/services/mailing/inkjet-addressing-for-direct-mail' },
    ],
    googleProductCategory: 'Electronics > Print, Copy, Scan & Fax > Printer, Copier & Fax Machine Accessories > Printer Consumables > Ink',
    productType: 'Mailing Equipment > Ink Cartridges',
    category: 'ink',
  },
  'ink_advancedhq': {
    handle: 'ink_advancedhq',
    parentService: { label: 'Mailing Services', href: '/services/mailing' },
    guides: [
      { label: 'Inkjet Addressing for Direct Mail', href: '/services/mailing/inkjet-addressing-for-direct-mail' },
    ],
    googleProductCategory: 'Electronics > Print, Copy, Scan & Fax > Printer, Copier & Fax Machine Accessories > Printer Consumables > Ink',
    productType: 'Mailing Equipment > Ink Cartridges',
    category: 'ink',
  },
};

/** Gates schema.org shippingDetails / hasMerchantReturnPolicy on product Offers.
 *  Default FALSE — flip to true only once real shipping rates and a return
 *  policy are supplied; until then the values are TODO_SPEC and must not ship. */
export const SHOP_SCHEMA_CONFIG = {
  includeShippingAndReturns: false,
};
