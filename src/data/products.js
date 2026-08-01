export const PRODUCTS = [
  {
    id: 'luxe-001',
    name: 'Sovereign Cashmere Overcoat',
    category: 'Men',
    price: 1850,
    originalPrice: 2200,
    discount: '15% OFF',
    isNew: true,
    isTrending: true,
    isBestSeller: false,
    rating: 4.9,
    reviewsCount: 48,
    colors: [
      { name: 'Oatmeal Beige', hex: '#D8C3A5' },
      { name: 'Midnight Obsidian', hex: '#1C1C1E' },
      { name: 'Camel Tan', hex: '#C19A6B' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1000&auto=format&fit=crop',
    description: 'Tailored from pure Mongolian cashmere, the Sovereign Overcoat represents the pinnacle of subtle elegance. Double-breasted structure with handcrafted horn buttons and silk viscose lining.',
    details: [
      '100% Grade-A Mongolian Cashmere',
      'Hand-stitched lapels in Milan',
      'Double interior passport pockets',
      'Dry clean only by leather & wool specialists'
    ],
    tags: ['Coats', 'Winter', 'Haute Couture', 'Men']
  },
  {
    id: 'luxe-002',
    name: 'Atelier Silk Wrap Gown',
    category: 'Women',
    price: 1290,
    originalPrice: 1500,
    discount: '14% OFF',
    isNew: true,
    isTrending: true,
    isBestSeller: true,
    rating: 5.0,
    reviewsCount: 72,
    colors: [
      { name: 'Champagne Gold', hex: '#E6D7C3' },
      { name: 'Emerald Luxe', hex: '#1B4D3E' },
      { name: 'Soft Pearl', hex: '#F5F5F0' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1000&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1000&auto=format&fit=crop',
    description: 'Fluid Mulberry silk tailored into a floor-sweeping wrap gown with delicate shoulder drape and hand-embroidered metallic trim.',
    details: [
      '100% 22-Momme Mulberry Silk',
      'Self-tie waist with hidden internal snap button',
      'French seams throughout',
      'Crafted in Florence'
    ],
    tags: ['Dresses', 'Evening', 'Women', 'Silk']
  },
  {
    id: 'luxe-003',
    name: 'Monogram Calfless Tote Bag',
    category: 'Bags',
    price: 2450,
    originalPrice: 2450,
    discount: null,
    isNew: false,
    isTrending: true,
    isBestSeller: true,
    rating: 4.8,
    reviewsCount: 110,
    colors: [
      { name: 'Nude Beige', hex: '#E3C8B4' },
      { name: 'Espresso Brown', hex: '#4A3728' },
      { name: 'Noir Black', hex: '#121212' }
    ],
    sizes: ['One Size'],
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1000&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1000&auto=format&fit=crop',
    description: 'Handcrafted in Florence using full-grain Tuscan calfskin leather. Accented with 24k gold-plated brass hardware and plush suede microfiber lining.',
    details: [
      'Full-grain Italian Calfskin',
      '24k Gold-plated hardware with anti-tarnish coating',
      'Includes removable zippered inner pouch',
      'Dimensions: 38cm x 28cm x 15cm'
    ],
    tags: ['Bags', 'Leather', 'Accessories', 'Iconic']
  },
  {
    id: 'luxe-004',
    name: 'Chronograph Tourbillon Gold',
    category: 'Watches',
    price: 4950,
    originalPrice: 5800,
    discount: '15% OFF',
    isNew: true,
    isTrending: false,
    isBestSeller: true,
    rating: 5.0,
    reviewsCount: 39,
    colors: [
      { name: 'Rose Gold / Warm White', hex: '#D4AF37' },
      { name: 'Silver Steel', hex: '#C0C0C0' }
    ],
    sizes: ['41mm'],
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1000&auto=format&fit=crop',
    description: 'Swiss-made mechanical timepiece featuring an automatic flying tourbillon movement, sapphire crystal front and case back, and alligator leather strap.',
    details: [
      '18k Rose Gold PVD Coated Case',
      'Swiss Caliber LX-700 Mechanical Movement',
      '50m Water Resistance',
      'Sapphire Crystal glass with anti-reflective coating'
    ],
    tags: ['Watches', 'Timepieces', 'Luxury', 'Accessories']
  },
  {
    id: 'luxe-005',
    name: 'Velvet Venetian Loafers',
    category: 'Shoes',
    price: 890,
    originalPrice: 980,
    discount: '9% OFF',
    isNew: false,
    isTrending: true,
    isBestSeller: false,
    rating: 4.7,
    reviewsCount: 54,
    colors: [
      { name: 'Burgundy Velvet', hex: '#58111A' },
      { name: 'Onyx Velvet', hex: '#151515' },
      { name: 'Navy Royal', hex: '#13294B' }
    ],
    sizes: ['40', '41', '42', '43', '44', '45'],
    image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?q=80&w=1000&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1000&auto=format&fit=crop',
    description: 'Plush velvet evening loafers with hand-stitched leather sole, grosgrain piping, and memory-foam cushioned arch support.',
    details: [
      'Italian Silk Velvet Upper',
      'Blake-stitched genuine leather sole',
      'Quilted satin interior footbed',
      'Made in Naples'
    ],
    tags: ['Shoes', 'Loafers', 'Men', 'Footwear']
  },
  {
    id: 'luxe-006',
    name: 'Sculptural Gold Drop Earrings',
    category: 'Accessories',
    price: 460,
    originalPrice: 460,
    discount: null,
    isNew: true,
    isTrending: false,
    isBestSeller: true,
    rating: 4.9,
    reviewsCount: 63,
    colors: [
      { name: 'Vermeil Gold', hex: '#DAA520' },
      { name: 'Sterling Silver', hex: '#E5E4E2' }
    ],
    sizes: ['One Size'],
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1000&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=1000&auto=format&fit=crop',
    description: 'Organic fluid silhouette drop earrings handcrafted from 18k gold vermeil over recycled sterling silver with light-catching polished finish.',
    details: [
      '18k Gold Vermeil (2.5 Micron)',
      'Ultra-lightweight design for all-day comfort',
      'Hypoallergenic titanium posts',
      'Hand-finished by Parisian jewelers'
    ],
    tags: ['Jewelry', 'Earrings', 'Gold', 'Accessories']
  },
  {
    id: 'luxe-007',
    name: 'Structured Trench Coat in Sand',
    category: 'Women',
    price: 1650,
    originalPrice: 1950,
    discount: '15% OFF',
    isNew: false,
    isTrending: true,
    isBestSeller: false,
    rating: 4.8,
    reviewsCount: 42,
    colors: [
      { name: 'Sand Beige', hex: '#E2D4C9' },
      { name: 'Olive Drab', hex: '#4B5320' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    image: 'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1000&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop',
    description: 'Iconic double-breasted trench coat constructed from water-repellent organic cotton gabardine with horn buttons and storm flap.',
    details: [
      '100% Water-resistant Organic Gabardine',
      'Vintage-style tortoise buttons',
      'Removable belted waist with brass buckle',
      'Made in England'
    ],
    tags: ['Coats', 'Trench', 'Women', 'Outerwear']
  },
  {
    id: 'luxe-008',
    name: 'Minimalist Leather Strap Watch',
    category: 'Watches',
    price: 1850,
    originalPrice: 2100,
    discount: '12% OFF',
    isNew: true,
    isTrending: false,
    isBestSeller: false,
    rating: 4.9,
    reviewsCount: 29,
    colors: [
      { name: 'Champagne / Black Leather', hex: '#D4AF37' },
      { name: 'Slate / Brown Leather', hex: '#8B5A2B' }
    ],
    sizes: ['38mm'],
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=1000&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?q=80&w=1000&auto=format&fit=crop',
    description: 'Ultra-thin dress watch inspired by 1960s minimalism. Features champagne sunray dial, sapphire crystal, and supple bridle leather strap.',
    details: [
      'Japanese Precision Quartz Movement',
      '316L Surgical Grade Stainless Steel',
      'Quick-release leather strap mechanism',
      'Case thickness: only 6.8mm'
    ],
    tags: ['Watches', 'Minimal', 'Timepieces', 'Accessories']
  },
  {
    id: 'luxe-009',
    name: 'Artisanal Woven Crossbody Bag',
    category: 'Bags',
    price: 1420,
    originalPrice: 1420,
    discount: null,
    isNew: true,
    isTrending: true,
    isBestSeller: false,
    rating: 4.8,
    reviewsCount: 31,
    colors: [
      { name: 'Cream Ivory', hex: '#FFFDD0' },
      { name: 'Cognac Leather', hex: '#9E4714' }
    ],
    sizes: ['One Size'],
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1000&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=1000&auto=format&fit=crop',
    description: 'Hand-woven Intrecciato leather crossbody shoulder bag with signature gold knot accent and magnetic flap closure.',
    details: [
      'Hand-woven lambskin leather',
      'Adjustable leather shoulder strap',
      'Interior card slots and zipper pocket',
      'Handcrafted in Milan'
    ],
    tags: ['Bags', 'Crossbody', 'Woven', 'Women']
  },
  {
    id: 'luxe-010',
    name: 'Merino Wool Turtleneck Knit',
    category: 'Men',
    price: 640,
    originalPrice: 750,
    discount: '14% OFF',
    isNew: false,
    isTrending: false,
    isBestSeller: true,
    rating: 4.9,
    reviewsCount: 88,
    colors: [
      { name: 'Off-White', hex: '#FAF9F6' },
      { name: 'Charcoal Grey', hex: '#36454F' },
      { name: 'Deep Camel', hex: '#A87948' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1000&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1000&auto=format&fit=crop',
    description: 'Spun from extra-fine Australian Merino wool with a silky hand feel. Ribbed cuffs and collar ensure a perfect slim silhouette under tailoring.',
    details: [
      '100% Extra-fine Merino Wool (19.5 Micron)',
      'Seamless 3D knitting technology',
      'Breathable and thermoregulating',
      'Made in Biella, Italy'
    ],
    tags: ['Knitwear', 'Men', 'Wool', 'Sweaters']
  },
  {
    id: 'luxe-011',
    name: 'Nappa Leather Strap Heels',
    category: 'Shoes',
    price: 940,
    originalPrice: 1100,
    discount: '14% OFF',
    isNew: true,
    isTrending: true,
    isBestSeller: false,
    rating: 4.7,
    reviewsCount: 45,
    colors: [
      { name: 'Blush Beige', hex: '#DEB887' },
      { name: 'Jet Black', hex: '#0A0A0A' }
    ],
    sizes: ['36', '37', '38', '39', '40'],
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1000&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?q=80&w=1000&auto=format&fit=crop',
    description: 'Sleek stiletto sandal with paper-thin leather straps, square toe geometry, and signature gold buckle accent.',
    details: [
      '100% Butter-soft Nappa Leather',
      '85mm sculpted heel height',
      'Padded arch footbed for night-long comfort',
      'Crafted in Florence'
    ],
    tags: ['Shoes', 'Heels', 'Women', 'Footwear']
  },
  {
    id: 'luxe-012',
    name: 'Polarized Aviator Sunglasses',
    category: 'Accessories',
    price: 380,
    originalPrice: 380,
    discount: null,
    isNew: false,
    isTrending: false,
    isBestSeller: true,
    rating: 4.8,
    reviewsCount: 94,
    colors: [
      { name: 'Gold / Green Lens', hex: '#DAA520' },
      { name: 'Matte Black / Smoke Lens', hex: '#222222' }
    ],
    sizes: ['One Size'],
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1000&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1577803645773-f96470509666?q=80&w=1000&auto=format&fit=crop',
    description: 'Classic teardrop aviator frame crafted from ultra-lightweight Japanese Titanium with 100% UV polarized ZEISS glass lenses.',
    details: [
      'Japanese Pure Titanium frame',
      'ZEISS 100% UVA/UVB protection lenses',
      'Anti-scratch hydrophobic lens coating',
      'Includes leather hard case and microfiber cleaning cloth'
    ],
    tags: ['Eyewear', 'Sunglasses', 'Accessories', 'Unisex']
  }
];

export const CATEGORIES = [
  { id: 'men', name: 'Men', count: '140+ Items', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop' },
  { id: 'women', name: 'Women', count: '210+ Items', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop' },
  { id: 'shoes', name: 'Shoes', count: '95+ Items', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800&auto=format&fit=crop' },
  { id: 'bags', name: 'Bags', count: '75+ Items', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop' },
  { id: 'watches', name: 'Watches', count: '45+ Items', image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop' },
  { id: 'accessories', name: 'Accessories', count: '120+ Items', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop' }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Genevieve Laurent',
    role: 'Fashion Director, Vogue Paris',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    comment: 'LUXORA embodies the understated grandeur that true couture lovers seek. The tailoring on the Sovereign Cashmere Overcoat is rivaled only by Savile Row master tailors.',
    rating: 5
  },
  {
    id: 2,
    name: 'Alexander Wright',
    role: 'Architect & Collector',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    comment: 'The architectural precision of their leather goods and timepieces is astounding. Shopping on LUXORA feels like visiting a private salon in Place Vendôme.',
    rating: 5
  },
  {
    id: 3,
    name: 'Camilla Rossi',
    role: 'Creative Stylist, Milan',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop',
    comment: 'From the tactile unboxing experience to the exquisite drape of their silk gowns, every micro-detail exudes luxury and authentic Italian craftsmanship.',
    rating: 5
  }
];

export const INSTAGRAM_POSTS = [
  { id: 1, handle: '@luxora.official', likes: '3.4k', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600&auto=format&fit=crop' },
  { id: 2, handle: '@luxora.official', likes: '5.1k', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=600&auto=format&fit=crop' },
  { id: 3, handle: '@luxora.official', likes: '4.8k', image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=600&auto=format&fit=crop' },
  { id: 4, handle: '@luxora.official', likes: '6.2k', image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=600&auto=format&fit=crop' },
  { id: 5, handle: '@luxora.official', likes: '2.9k', image: 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?q=80&w=600&auto=format&fit=crop' },
  { id: 6, handle: '@luxora.official', likes: '7.0k', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop' }
];
