import prisma from '../config/prisma.js';

export const advancedSearch = async (req, res) => {
  try {
    const { q, sku, category, brand, minPrice, maxPrice, rating } = req.query;

    const whereConditions = { isPublished: true };

    if (q) {
      whereConditions.OR = [
        { title: { contains: q } },
        { description: { contains: q } },
        { sku: { contains: q } },
        { tags: { contains: q } }
      ];
    }

    if (sku) {
      whereConditions.sku = { contains: sku };
    }

    if (category) {
      whereConditions.category = { name: { contains: category } };
    }

    if (brand) {
      whereConditions.brand = { name: { contains: brand } };
    }

    if (minPrice || maxPrice) {
      whereConditions.price = {};
      if (minPrice) whereConditions.price.gte = Number(minPrice);
      if (maxPrice) whereConditions.price.lte = Number(maxPrice);
    }

    const products = await prisma.product.findMany({
      where: whereConditions,
      include: {
        images: true,
        category: { select: { name: true } },
        brand: { select: { name: true } }
      },
      take: 20
    });

    // Autocomplete & Smart Suggestions
    const popularSearches = ['Diamond Riviera Necklace', 'Swiss Sapphire Chronograph', 'Silk Evening Gown', 'Velvet Blazer', 'Gold Signet Ring'];
    const categories = await prisma.category.findMany({ select: { name: true, slug: true }, take: 6 });
    const brands = await prisma.brand.findMany({ select: { name: true, slug: true }, take: 6 });

    res.json({
      success: true,
      query: q || '',
      resultsCount: products.length,
      products,
      suggestions: popularSearches.filter(s => !q || s.toLowerCase().includes(q.toLowerCase())),
      popularSearches,
      categories,
      brands
    });
  } catch (error) {
    console.error('Advanced Search Error:', error);
    res.status(500).json({ success: false, message: 'Advanced search service failed.' });
  }
};
