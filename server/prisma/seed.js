import pkg from '@prisma/client';
import bcrypt from 'bcryptjs';

const { PrismaClient } = pkg;
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting Luxora Database Seeding...');

  // 1. Create Default Users (Admin, Manager, Customer)
  const adminPassword = await bcrypt.hash('Admin@123', 10);
  const customerPassword = await bcrypt.hash('Customer@123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@luxora.com' },
    update: {},
    create: {
      name: 'Lord Sovereign Admin',
      email: 'admin@luxora.com',
      password: adminPassword,
      role: 'ADMIN',
      isVerified: true,
      phone: '+1 (555) 987-6543',
    },
  });

  const manager = await prisma.user.upsert({
    where: { email: 'manager@luxora.com' },
    update: {},
    create: {
      name: 'Elena Rostova (Store Manager)',
      email: 'manager@luxora.com',
      password: adminPassword,
      role: 'MANAGER',
      isVerified: true,
      phone: '+1 (555) 456-7890',
    },
  });

  const customer = await prisma.user.upsert({
    where: { email: 'customer@luxora.com' },
    update: {},
    create: {
      name: 'Genevieve Laurent',
      email: 'customer@luxora.com',
      password: customerPassword,
      role: 'CUSTOMER',
      isVerified: true,
      phone: '+1 (555) 123-4567',
    },
  });

  console.log('✅ Users created: Admin (admin@luxora.com), Manager (manager@luxora.com), Customer (customer@luxora.com)');

  // 2. Create Default Address for Customer
  await prisma.address.create({
    data: {
      userId: customer.id,
      fullName: 'Genevieve Laurent',
      addressLine1: '740 Park Avenue',
      addressLine2: 'Penthouse B',
      city: 'New York',
      state: 'NY',
      postalCode: '10021',
      country: 'United States',
      phone: '+1 (555) 123-4567',
      addressType: 'Home',
      isDefault: true,
    },
  });

  // 3. Create Categories
  const categoriesData = [
    { name: 'Men', slug: 'men', description: 'Haute couture tailored menswear and knitwear', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop', isFeatured: true, displayOrder: 1 },
    { name: 'Women', slug: 'women', description: 'Atelier evening gowns, trench coats and refined wear', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop', isFeatured: true, displayOrder: 2 },
    { name: 'Shoes', slug: 'shoes', description: 'Handcrafted Venetian loafers and Italian leather heels', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800&auto=format&fit=crop', isFeatured: true, displayOrder: 3 },
    { name: 'Bags', slug: 'bags', description: 'Full-grain Tuscan calfskin totes and Intrecciato crossbodies', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop', isFeatured: true, displayOrder: 4 },
    { name: 'Watches', slug: 'watches', description: 'Swiss mechanical tourbillon timepieces', image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop', isFeatured: true, displayOrder: 5 },
    { name: 'Accessories', slug: 'accessories', description: '18k gold vermeil jewelry and Titanium polarized aviators', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop', isFeatured: true, displayOrder: 6 },
  ];

  const categoryMap = {};
  for (const cat of categoriesData) {
    const created = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
    categoryMap[cat.slug] = created.id;
  }

  // 4. Create Brands
  const brandsData = [
    { name: 'LUXORA Atelier', slug: 'luxora-atelier', isFeatured: true, logo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop' },
    { name: 'Sovereign Milan', slug: 'sovereign-milan', isFeatured: true, logo: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=200&auto=format&fit=crop' },
    { name: 'Geneva Timepieces', slug: 'geneva-timepieces', isFeatured: true, logo: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=200&auto=format&fit=crop' },
    { name: 'Firenze Leatherworks', slug: 'firenze-leatherworks', isFeatured: true, logo: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=200&auto=format&fit=crop' }
  ];

  const brandMap = {};
  for (const b of brandsData) {
    const created = await prisma.brand.upsert({
      where: { slug: b.slug },
      update: {},
      create: b,
    });
    brandMap[b.slug] = created.id;
  }

  // 5. Create Collections
  const collectionsData = [
    { name: 'Spring / Summer 2026', slug: 'ss-2026', isFeatured: true, banner: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop' },
    { name: 'Royal Heritage Collection', slug: 'royal-heritage', isFeatured: true, banner: 'https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1200&auto=format&fit=crop' }
  ];

  const collectionMap = {};
  for (const col of collectionsData) {
    const created = await prisma.collection.upsert({
      where: { slug: col.slug },
      update: {},
      create: col,
    });
    collectionMap[col.slug] = created.id;
  }

  // 6. Create Products & Variants
  const PRODUCTS = [
    {
      sku: 'LUX-001',
      title: 'Sovereign Cashmere Overcoat',
      slug: 'sovereign-cashmere-overcoat',
      categorySlug: 'men',
      brandSlug: 'sovereign-milan',
      collectionSlug: 'ss-2026',
      price: 1850,
      compareAtPrice: 2200,
      isNewArrival: true,
      isFeatured: true,
      isBestSeller: false,
      isFlashSale: true,
      flashSalePrice: 1650,
      stock: 18,
      description: 'Tailored from pure Mongolian cashmere, the Sovereign Overcoat represents the pinnacle of subtle elegance. Double-breasted structure with handcrafted horn buttons and silk viscose lining.',
      richDetails: '100% Grade-A Mongolian Cashmere. Hand-stitched lapels in Milan. Double interior passport pockets. Dry clean only by leather & wool specialists.',
      weight: 1.8,
      dimensions: '110cm x 55cm',
      tags: 'Coats,Winter,Haute Couture,Men',
      images: [
        { url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop', isMain: true, displayOrder: 1 },
        { url: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1000&auto=format&fit=crop', isMain: false, displayOrder: 2 }
      ],
      variants: [
        { color: 'Oatmeal Beige', colorCode: '#D8C3A5', size: 'S', sku: 'LUX-001-BG-S', price: 1850, stock: 5 },
        { color: 'Oatmeal Beige', colorCode: '#D8C3A5', size: 'M', sku: 'LUX-001-BG-M', price: 1850, stock: 6 },
        { color: 'Midnight Obsidian', colorCode: '#1C1C1E', size: 'L', sku: 'LUX-001-BK-L', price: 1850, stock: 4 },
        { color: 'Camel Tan', colorCode: '#C19A6B', size: 'XL', sku: 'LUX-001-TN-XL', price: 1850, stock: 3 }
      ]
    },
    {
      sku: 'LUX-002',
      title: 'Atelier Silk Wrap Gown',
      slug: 'atelier-silk-wrap-gown',
      categorySlug: 'women',
      brandSlug: 'luxora-atelier',
      collectionSlug: 'royal-heritage',
      price: 1290,
      compareAtPrice: 1500,
      isNewArrival: true,
      isFeatured: true,
      isBestSeller: true,
      stock: 12,
      description: 'Fluid Mulberry silk tailored into a floor-sweeping wrap gown with delicate shoulder drape and hand-embroidered metallic trim.',
      richDetails: '100% 22-Momme Mulberry Silk. Self-tie waist with hidden internal snap button. French seams throughout. Crafted in Florence.',
      weight: 0.6,
      dimensions: '145cm x 40cm',
      tags: 'Dresses,Evening,Women,Silk',
      images: [
        { url: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1000&auto=format&fit=crop', isMain: true, displayOrder: 1 },
        { url: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1000&auto=format&fit=crop', isMain: false, displayOrder: 2 }
      ],
      variants: [
        { color: 'Champagne Gold', colorCode: '#E6D7C3', size: 'S', sku: 'LUX-002-GD-S', price: 1290, stock: 4 },
        { color: 'Emerald Luxe', colorCode: '#1B4D3E', size: 'M', sku: 'LUX-002-EM-M', price: 1290, stock: 5 },
        { color: 'Soft Pearl', colorCode: '#F5F5F0', size: 'L', sku: 'LUX-002-PL-L', price: 1290, stock: 3 }
      ]
    },
    {
      sku: 'LUX-003',
      title: 'Monogram Calfskin Tote Bag',
      slug: 'monogram-calfskin-tote-bag',
      categorySlug: 'bags',
      brandSlug: 'firenze-leatherworks',
      collectionSlug: 'ss-2026',
      price: 2450,
      compareAtPrice: 2450,
      isNewArrival: false,
      isFeatured: true,
      isBestSeller: true,
      stock: 10,
      description: 'Handcrafted in Florence using full-grain Tuscan calfskin leather. Accented with 24k gold-plated brass hardware and plush suede microfiber lining.',
      richDetails: 'Full-grain Italian Calfskin. 24k Gold-plated hardware with anti-tarnish coating. Includes removable zippered inner pouch. Dimensions: 38cm x 28cm x 15cm.',
      weight: 1.2,
      dimensions: '38cm x 28cm x 15cm',
      tags: 'Bags,Leather,Accessories,Iconic',
      images: [
        { url: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1000&auto=format&fit=crop', isMain: true, displayOrder: 1 },
        { url: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1000&auto=format&fit=crop', isMain: false, displayOrder: 2 }
      ],
      variants: [
        { color: 'Nude Beige', colorCode: '#E3C8B4', size: 'One Size', sku: 'LUX-003-BG-OS', price: 2450, stock: 4 },
        { color: 'Espresso Brown', colorCode: '#4A3728', size: 'One Size', sku: 'LUX-003-BR-OS', price: 2450, stock: 3 },
        { color: 'Noir Black', colorCode: '#121212', size: 'One Size', sku: 'LUX-003-BK-OS', price: 2450, stock: 3 }
      ]
    },
    {
      sku: 'LUX-004',
      title: 'Chronograph Tourbillon Gold',
      slug: 'chronograph-tourbillon-gold',
      categorySlug: 'watches',
      brandSlug: 'geneva-timepieces',
      collectionSlug: 'royal-heritage',
      price: 4950,
      compareAtPrice: 5800,
      isNewArrival: true,
      isFeatured: true,
      isBestSeller: true,
      stock: 5,
      description: 'Swiss-made mechanical timepiece featuring an automatic flying tourbillon movement, sapphire crystal front and case back, and alligator leather strap.',
      richDetails: '18k Rose Gold PVD Coated Case. Swiss Caliber LX-700 Mechanical Movement. 50m Water Resistance. Sapphire Crystal glass with anti-reflective coating.',
      weight: 0.2,
      dimensions: '41mm case width',
      tags: 'Watches,Timepieces,Luxury,Accessories',
      images: [
        { url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop', isMain: true, displayOrder: 1 },
        { url: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1000&auto=format&fit=crop', isMain: false, displayOrder: 2 }
      ],
      variants: [
        { color: 'Rose Gold / Warm White', colorCode: '#D4AF37', size: '41mm', sku: 'LUX-004-RG-41', price: 4950, stock: 3 },
        { color: 'Silver Steel', colorCode: '#C0C0C0', size: '41mm', sku: 'LUX-004-SV-41', price: 4950, stock: 2 }
      ]
    },
    {
      sku: 'LUX-005',
      title: 'Velvet Venetian Loafers',
      slug: 'velvet-venetian-loafers',
      categorySlug: 'shoes',
      brandSlug: 'firenze-leatherworks',
      collectionSlug: 'ss-2026',
      price: 890,
      compareAtPrice: 980,
      isNewArrival: false,
      isFeatured: true,
      isBestSeller: false,
      stock: 25,
      description: 'Plush velvet evening loafers with hand-stitched leather sole, grosgrain piping, and memory-foam cushioned arch support.',
      richDetails: 'Italian Silk Velvet Upper. Blake-stitched genuine leather sole. Quilted satin interior footbed. Made in Naples.',
      weight: 0.9,
      dimensions: 'Standard Shoe Box',
      tags: 'Shoes,Loafers,Men,Footwear',
      images: [
        { url: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?q=80&w=1000&auto=format&fit=crop', isMain: true, displayOrder: 1 },
        { url: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1000&auto=format&fit=crop', isMain: false, displayOrder: 2 }
      ],
      variants: [
        { color: 'Burgundy Velvet', colorCode: '#58111A', size: '42', sku: 'LUX-005-BG-42', price: 890, stock: 8 },
        { color: 'Onyx Velvet', colorCode: '#151515', size: '43', sku: 'LUX-005-BK-43', price: 890, stock: 10 },
        { color: 'Navy Royal', colorCode: '#13294B', size: '44', sku: 'LUX-005-NV-44', price: 890, stock: 7 }
      ]
    },
    {
      sku: 'LUX-006',
      title: 'Sculptural Gold Drop Earrings',
      slug: 'sculptural-gold-drop-earrings',
      categorySlug: 'accessories',
      brandSlug: 'luxora-atelier',
      collectionSlug: 'royal-heritage',
      price: 460,
      compareAtPrice: 460,
      isNewArrival: true,
      isFeatured: true,
      isBestSeller: true,
      stock: 30,
      description: 'Organic fluid silhouette drop earrings handcrafted from 18k gold vermeil over recycled sterling silver with light-catching polished finish.',
      richDetails: '18k Gold Vermeil (2.5 Micron). Ultra-lightweight design for all-day comfort. Hypoallergenic titanium posts. Hand-finished by Parisian jewelers.',
      weight: 0.05,
      dimensions: '4.5cm length',
      tags: 'Jewelry,Earrings,Gold,Accessories',
      images: [
        { url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1000&auto=format&fit=crop', isMain: true, displayOrder: 1 },
        { url: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=1000&auto=format&fit=crop', isMain: false, displayOrder: 2 }
      ],
      variants: [
        { color: 'Vermeil Gold', colorCode: '#DAA520', size: 'One Size', sku: 'LUX-006-GD-OS', price: 460, stock: 18 },
        { color: 'Sterling Silver', colorCode: '#E5E4E2', size: 'One Size', sku: 'LUX-006-SV-OS', price: 460, stock: 12 }
      ]
    }
  ];

  for (const p of PRODUCTS) {
    const { categorySlug, brandSlug, collectionSlug, images, variants, ...prodData } = p;
    const createdProduct = await prisma.product.upsert({
      where: { sku: p.sku },
      update: {},
      create: {
        ...prodData,
        categoryId: categoryMap[categorySlug],
        brandId: brandMap[brandSlug],
        collectionId: collectionMap[collectionSlug],
        images: {
          create: images
        },
        variants: {
          create: variants
        }
      }
    });

    await prisma.productReview.create({
      data: {
        productId: createdProduct.id,
        userId: customer.id,
        rating: 5,
        title: 'Breathtaking Elegance',
        comment: 'The quality of craftsmanship surpasses all expectation. Prompt delivery and exquisite packaging.',
        isApproved: true
      }
    });
  }
  console.log('✅ Products, images, variants, and reviews created.');

  // 7. Create Coupons
  await prisma.coupon.upsert({
    where: { code: 'LUXORA10' },
    update: {},
    create: {
      code: 'LUXORA10',
      discountType: 'PERCENTAGE',
      discountValue: 10,
      minPurchase: 500,
      validUntil: new Date('2030-12-31'),
      usageLimit: 500,
      isActive: true
    }
  });

  await prisma.coupon.upsert({
    where: { code: 'WELCOME100' },
    update: {},
    create: {
      code: 'WELCOME100',
      discountType: 'FIXED',
      discountValue: 100,
      minPurchase: 1000,
      validUntil: new Date('2030-12-31'),
      usageLimit: 1000,
      isActive: true
    }
  });
  console.log('✅ Coupons created.');

  // 8. Create Banners
  const banners = [
    {
      type: 'HERO',
      title: 'The Sovereign Collection',
      subtitle: 'AUTUMN / WINTER 2026 COUTURE',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1800&auto=format&fit=crop',
      link: '/shop',
      buttonText: 'Explore Collection',
      isActive: true,
      displayOrder: 1
    },
    {
      type: 'PROMO',
      title: 'Private Haute Couture Atelier',
      subtitle: 'UP TO 20% OFF SELECTED CASHMERE & SILK PIECES',
      image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1800&auto=format&fit=crop',
      link: '/shop?category=women',
      buttonText: 'Discover Sale',
      isActive: true,
      displayOrder: 1
    }
  ];

  for (const b of banners) {
    await prisma.banner.create({ data: b });
  }

  // 9. Create Website Settings
  await prisma.websiteSetting.upsert({
    where: { key: 'site_config' },
    update: {},
    create: {
      key: 'site_config',
      value: JSON.stringify({
        siteName: 'LUXORA',
        tagline: 'HAUTE COUTURE & LUXURY GOODS',
        announcementText: 'Complimentary Global Express Delivery & Gift Wrapping on Orders Over $500',
        contactEmail: 'concierge@luxorafashion.com',
        contactPhone: '+1 (800) 888-LUXORA',
        currency: 'USD',
        currencySymbol: '$',
      })
    }
  });

  console.log('🎉 Luxora Database Seeding Completed Successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
