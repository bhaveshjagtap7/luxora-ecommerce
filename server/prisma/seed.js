import pkg from '@prisma/client';
import bcrypt from 'bcryptjs';

const { PrismaClient } = pkg;
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting Enterprise Luxora Database Seeding...');

  // 1. Create Default Passwords
  const adminPassword = await bcrypt.hash('Admin@123', 10);
  const customerPassword = await bcrypt.hash('Customer@123', 10);

  // 2. Create Roles with Granular Permissions Matrix
  const rolesData = [
    {
      name: 'Super Admin',
      description: 'Full unmitigated enterprise platform access & configuration rights',
      permissions: JSON.stringify(['analytics:read', 'products:write', 'orders:write', 'inventory:write', 'cms:write', 'chat:write', 'roles:write', 'security:write'])
    },
    {
      name: 'Store Manager',
      description: 'Operational catalog, order fulfillment & customer support authority',
      permissions: JSON.stringify(['analytics:read', 'products:write', 'orders:write', 'chat:write'])
    },
    {
      name: 'Inventory Manager',
      description: 'Multi-vault logistics, purchase orders, transfers & barcode tracking',
      permissions: JSON.stringify(['inventory:write', 'products:write'])
    },
    {
      name: 'Support Executive',
      description: 'Client concierge live chat & support ticket resolution',
      permissions: JSON.stringify(['chat:write', 'orders:write'])
    },
    {
      name: 'Content Manager',
      description: 'Homepage visual builder, CMS banners, editorial & media library',
      permissions: JSON.stringify(['cms:write'])
    }
  ];

  const roleMap = {};
  for (const r of rolesData) {
    const createdRole = await prisma.role.upsert({
      where: { name: r.name },
      update: { permissions: r.permissions },
      create: r
    });
    roleMap[r.name] = createdRole.id;
  }
  console.log('✅ Enterprise Roles & RBAC Matrix initialized.');

  // 3. Create Default Users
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
      rewardPoints: 12500,
      walletBalance: 2500.0,
      vipTier: 'VIP',
      referralCode: 'LUX-SOVEREIGN'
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
      rewardPoints: 3400,
      walletBalance: 500.0,
      vipTier: 'GOLD',
      referralCode: 'LUX-ROSTOVA'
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
      rewardPoints: 4800,
      walletBalance: 1200.0,
      vipTier: 'PLATINUM',
      referralCode: 'GENEVIEVE-VIP'
    },
  });

  // Assign user roles
  await prisma.userRole.upsert({
    where: { userId_roleId: { userId: admin.id, roleId: roleMap['Super Admin'] } },
    update: {},
    create: { userId: admin.id, roleId: roleMap['Super Admin'] }
  });

  await prisma.userRole.upsert({
    where: { userId_roleId: { userId: manager.id, roleId: roleMap['Store Manager'] } },
    update: {},
    create: { userId: manager.id, roleId: roleMap['Store Manager'] }
  });

  console.log('✅ Default Administrative Users & VIP Clients seeded.');

  // 4. Create Address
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

  // 5. Categories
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

  // 6. Brands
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

  // 7. Collections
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

  // 8. Products & Variants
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

  const createdProductsList = [];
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
        images: { create: images },
        variants: { create: variants }
      }
    });
    createdProductsList.push(createdProduct);

    await prisma.productReview.create({
      data: {
        productId: createdProduct.id,
        userId: customer.id,
        rating: 5,
        title: 'Breathtaking Elegance',
        comment: 'The quality of craftsmanship surpasses all expectation. Prompt delivery and exquisite packaging.',
        images: JSON.stringify(['https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600&auto=format&fit=crop']),
        isApproved: true
      }
    });
  }
  console.log('✅ Products, variants, and reviews initialized.');

  // 9. Multi-Warehouse Infrastructure
  const warehousesData = [
    { name: 'Flagship Vault NYC', code: 'WH-NYC-01', address: '740 Park Avenue, Suite 100', city: 'New York', state: 'NY', country: 'United States', isMain: true },
    { name: 'Milan Distribution Hub', code: 'WH-MXP-02', address: 'Via Montenapoleone 8', city: 'Milan', state: 'Lombardy', country: 'Italy', isMain: false },
    { name: 'Paris Atelier Logistics', code: 'WH-CDG-03', address: 'Place Vendôme 15', city: 'Paris', state: 'Île-de-France', country: 'France', isMain: false }
  ];

  const warehouseMap = {};
  for (const wh of warehousesData) {
    const createdWh = await prisma.warehouse.upsert({
      where: { code: wh.code },
      update: {},
      create: wh
    });
    warehouseMap[wh.code] = createdWh.id;
  }

  // Stock Transfer
  if (createdProductsList.length > 0) {
    await prisma.stockTransfer.upsert({
      where: { transferNumber: 'TRF-2026-001' },
      update: {},
      create: {
        transferNumber: 'TRF-2026-001',
        fromWarehouseId: warehouseMap['WH-NYC-01'],
        toWarehouseId: warehouseMap['WH-MXP-02'],
        productId: createdProductsList[0].id,
        quantity: 5,
        status: 'COMPLETED',
        notes: 'Replenishing Milan boutique stock prior to Fashion Week.'
      }
    });
  }
  console.log('✅ Multi-warehouse vaults and inter-vault transfers initialized.');

  // 10. Suppliers & Purchase Orders
  let supplier = await prisma.supplier.findFirst({ where: { email: 'orders@tuscanleather.it' } });
  if (!supplier) {
    supplier = await prisma.supplier.create({
      data: {
        name: 'Tuscan Leatherworks S.p.A.',
        contactPerson: 'Marco Bellini',
        email: 'orders@tuscanleather.it',
        phone: '+39 055 987654',
        address: 'Via Chiantigiana 42, Florence, Italy'
      }
    });
  }

  if (createdProductsList.length > 2) {
    await prisma.purchaseOrder.upsert({
      where: { poNumber: 'PO-2026-8801' },
      update: {},
      create: {
        poNumber: 'PO-2026-8801',
        supplierId: supplier.id,
        warehouseId: warehouseMap['WH-NYC-01'],
        status: 'ORDERED',
        totalAmount: 18500.0,
        expectedDate: new Date('2026-09-15'),
        items: {
          create: [
            {
              productId: createdProductsList[2].id,
              productName: 'Monogram Calfskin Tote Bag',
              unitCost: 1100.0,
              quantityOrdered: 15,
              quantityReceived: 0
            }
          ]
        }
      }
    });
  }

  // 11. Support System (Tickets & Live Chat)
  await prisma.supportTicket.upsert({
    where: { ticketNumber: 'TCK-99201' },
    update: {},
    create: {
      ticketNumber: 'TCK-99201',
      userId: customer.id,
      subject: 'Custom Sizing Query for Cashmere Coat',
      message: 'Does the Sovereign Overcoat fit true to size for layering over tailored jackets?',
      category: 'Product',
      status: 'IN_PROGRESS',
      priority: 'HIGH',
      assignedTo: 'Elena Rostova',
      internalNotes: 'VIP Platinum Client. Advise recommending size M for structured layering.'
    }
  });

  const existingChat = await prisma.chatRoom.findFirst({ where: { customerEmail: customer.email } });
  if (!existingChat) {
    await prisma.chatRoom.create({
      data: {
        userId: customer.id,
        customerName: customer.name,
        customerEmail: customer.email,
        status: 'ACTIVE',
        lastMessage: 'Thank you for assisting with my Private Atelier appointment.',
        messages: {
          create: [
            { senderType: 'CUSTOMER', senderName: 'Genevieve Laurent', text: 'Hello, I would like to schedule a private styling session at the NYC Flagship.' },
            { senderType: 'ADMIN', senderName: 'Maison LUXORA Concierge', text: 'Good day Mme. Laurent. We are honored to accommodate you. Our Senior Stylist is ready for your arrival.' }
          ]
        }
      }
    });
  }

  console.log('✅ Support tickets & Live Chat rooms seeded.');

  // 12. Media Library Folders & Files
  const existingFolder = await prisma.mediaFolder.findFirst({ where: { name: 'Spring Summer 2026 Campaign' } });
  if (!existingFolder) {
    await prisma.mediaFolder.create({
      data: {
        name: 'Spring Summer 2026 Campaign',
        files: {
          create: [
            { name: 'Hero_Campaign_Beige.jpg', url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop', type: 'IMAGE', size: 2450000 },
            { name: 'Atelier_Lookbook_01.jpg', url: 'https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1200&auto=format&fit=crop', type: 'IMAGE', size: 1980000 }
          ]
        }
      }
    });
  }

  // 13. Dynamic Homepage Sections (CMS Page Builder)
  const homepageSections = [
    { sectionKey: 'HERO', title: 'The Sovereign Collection', subtitle: 'AUTUMN / WINTER 2026 COUTURE', displayOrder: 1, isEnabled: true },
    { sectionKey: 'CATEGORIES', title: 'Curated Atelier Categories', subtitle: 'Handcrafted luxury categories', displayOrder: 2, isEnabled: true },
    { sectionKey: 'PROMO_BANNER', title: 'Private Haute Couture Sale', subtitle: 'Complimentary Express Delivery', displayOrder: 3, isEnabled: true },
    { sectionKey: 'TRENDING', title: 'Trending Masterpieces', subtitle: 'Most coveted runway pieces', displayOrder: 4, isEnabled: true },
    { sectionKey: 'FEATURES', title: 'Maison Commitments', subtitle: 'Express delivery, bespoke packaging, 24/7 concierge', displayOrder: 5, isEnabled: true },
    { sectionKey: 'FEATURED_COLLECTION', title: 'Royal Heritage Collection', subtitle: 'Limited edition releases', displayOrder: 6, isEnabled: true },
    { sectionKey: 'BEST_SELLERS', title: 'Best Sellers', subtitle: 'Client favorite icons', displayOrder: 7, isEnabled: true },
    { sectionKey: 'BRAND_STORY', title: 'Heritage & Craftsmanship', subtitle: 'Centuries of Italian leatherworking', displayOrder: 8, isEnabled: true },
    { sectionKey: 'TESTIMONIALS', title: 'Client Endorsements', subtitle: 'Testimonials from VIP patrons', displayOrder: 9, isEnabled: true },
    { sectionKey: 'INSTAGRAM', title: 'Maison Feed', subtitle: '@LUXORA_COUTURE', displayOrder: 10, isEnabled: true },
    { sectionKey: 'NEWSLETTER', title: 'Private Circle Subscription', subtitle: 'Receive exclusive invitations', displayOrder: 11, isEnabled: true }
  ];

  for (const sec of homepageSections) {
    await prisma.homepageSection.upsert({
      where: { sectionKey: sec.sectionKey },
      update: sec,
      create: sec
    });
  }

  // 14. Notifications & Coupons
  await prisma.notification.create({
    data: {
      userId: customer.id,
      title: 'Private Sale Access Granted',
      message: 'As a Platinum VIP member, your exclusive early access code is LUX-VIP2026.',
      type: 'PROMO',
      targetRole: 'CUSTOMER'
    }
  });

  await prisma.coupon.upsert({
    where: { code: 'LUXORA10' },
    update: {},
    create: { code: 'LUXORA10', discountType: 'PERCENTAGE', discountValue: 10, minPurchase: 500, validUntil: new Date('2030-12-31'), usageLimit: 500 }
  });

  await prisma.coupon.upsert({
    where: { code: 'WELCOME100' },
    update: {},
    create: { code: 'WELCOME100', discountType: 'FIXED', discountValue: 100, minPurchase: 1000, validUntil: new Date('2030-12-31'), usageLimit: 1000 }
  });

  // 15. Create Realistic Sample Orders Across Countries & Payment Methods
  const orderData = [
    { orderNumber: 'ORD-2026-9001', userId: customer.id, status: 'DELIVERED', paymentMethod: 'STRIPE', paymentStatus: 'PAID', itemsPrice: 3700, taxPrice: 296, shippingPrice: 0, totalPrice: 3996, shippingAddress: JSON.stringify({ country: 'United States', city: 'New York', line1: '740 Park Ave' }) },
    { orderNumber: 'ORD-2026-9002', userId: customer.id, status: 'PROCESSING', paymentMethod: 'RAZORPAY', paymentStatus: 'PAID', itemsPrice: 2450, taxPrice: 196, shippingPrice: 0, totalPrice: 2646, shippingAddress: JSON.stringify({ country: 'United Kingdom', city: 'London', line1: '12 Mayfair Sq' }) },
    { orderNumber: 'ORD-2026-9003', userId: customer.id, status: 'PACKED', paymentMethod: 'WALLET', paymentStatus: 'PAID', itemsPrice: 4950, taxPrice: 396, shippingPrice: 0, totalPrice: 5346, shippingAddress: JSON.stringify({ country: 'France', city: 'Paris', line1: '18 Rue du Faubourg Saint-Honoré' }) },
    { orderNumber: 'ORD-2026-9004', userId: customer.id, status: 'REFUNDED', paymentMethod: 'STRIPE', paymentStatus: 'REFUNDED', itemsPrice: 1290, taxPrice: 103, shippingPrice: 0, totalPrice: 1393, shippingAddress: JSON.stringify({ country: 'United Arab Emirates', city: 'Dubai', line1: 'Downtown Burj Crown' }) }
  ];

  for (const o of orderData) {
    const createdOrder = await prisma.order.upsert({
      where: { orderNumber: o.orderNumber },
      update: {},
      create: {
        ...o,
        items: {
          create: [
            { name: createdProductsList[0].title, sku: createdProductsList[0].sku, price: createdProductsList[0].price, quantity: 1, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop' }
          ]
        },
        timeline: {
          create: [
            { status: o.status, title: `Order ${o.status}`, description: `Order status recorded as ${o.status}` }
          ]
        }
      }
    });
  }

  // 16. Audit Log Initial Entry
  await prisma.auditLog.create({
    data: {
      userId: admin.id,
      action: 'SYSTEM_BOOTSTRAP',
      entity: 'DATABASE',
      details: 'Enterprise Luxora database seeded with multi-vault inventory, CMS, RBAC, analytics & live chat capability.',
      ipAddress: '127.0.0.1'
    }
  });

  // 17. Website Settings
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

  console.log('🎉 Luxora Enterprise Database Seeding Completed Successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
