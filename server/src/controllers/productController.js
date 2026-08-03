import prisma from '../config/prisma.js';

// Get All Products with Search, Filters, Sorting & Pagination
export const getProducts = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      search,
      category,
      brand,
      collection,
      minPrice,
      maxPrice,
      rating,
      color,
      size,
      inStock,
      isFeatured,
      isNewArrival,
      isBestSeller,
      isFlashSale,
      sort = 'newest',
    } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const take = parseInt(limit);

    const where = { isPublished: true };

    if (search) {
      where.OR = [
        { title: { contains: search } },
        { description: { contains: search } },
        { tags: { contains: search } },
        { sku: { contains: search } },
      ];
    }

    if (category) {
      where.category = { slug: category };
    }

    if (brand) {
      where.brand = { slug: brand };
    }

    if (collection) {
      where.collection = { slug: collection };
    }

    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = parseFloat(minPrice);
      if (maxPrice) where.price.lte = parseFloat(maxPrice);
    }

    if (inStock === 'true') {
      where.stock = { gt: 0 };
    }

    if (isFeatured === 'true') where.isFeatured = true;
    if (isNewArrival === 'true') where.isNewArrival = true;
    if (isBestSeller === 'true') where.isBestSeller = true;
    if (isFlashSale === 'true') where.isFlashSale = true;

    if (color || size) {
      where.variants = {
        some: {
          ...(color && { color: { contains: color } }),
          ...(size && { size: size }),
        },
      };
    }

    let orderBy = { createdAt: 'desc' };
    if (sort === 'price-asc') orderBy = { price: 'asc' };
    if (sort === 'price-desc') orderBy = { price: 'desc' };
    if (sort === 'popular') orderBy = { reviews: { _count: 'desc' } };
    if (sort === 'title') orderBy = { title: 'asc' };

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take,
        orderBy,
        include: {
          images: { orderBy: { displayOrder: 'asc' } },
          variants: true,
          category: { select: { name: true, slug: true } },
          brand: { select: { name: true, slug: true } },
          collection: { select: { name: true, slug: true } },
          reviews: { select: { rating: true } },
        },
      }),
      prisma.product.count({ where }),
    ]);

    // Calculate avg rating for each product
    const formattedProducts = products.map((p) => {
      const avgRating =
        p.reviews.length > 0
          ? p.reviews.reduce((acc, r) => acc + r.rating, 0) / p.reviews.length
          : 5.0;
      return {
        ...p,
        rating: Math.round(avgRating * 10) / 10,
        reviewsCount: p.reviews.length,
      };
    });

    res.json({
      success: true,
      products: formattedProducts,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit),
        limit: take,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Single Product by Slug or ID
export const getProductBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const product = await prisma.product.findFirst({
      where: {
        OR: [{ slug }, { id: slug }],
      },
      include: {
        images: { orderBy: { displayOrder: 'asc' } },
        variants: true,
        category: true,
        brand: true,
        collection: true,
        reviews: {
          where: { isApproved: true },
          include: { user: { select: { name: true, avatar: true } } },
          orderBy: { createdAt: 'desc' },
        },
        questions: {
          include: { user: { select: { name: true } } },
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    // Related Products
    const relatedProducts = await prisma.product.findMany({
      where: {
        categoryId: product.categoryId,
        id: { not: product.id },
        isPublished: true,
      },
      take: 4,
      include: { images: true },
    });

    res.json({ success: true, product, relatedProducts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: Create Product
export const createProduct = async (req, res) => {
  try {
    const {
      title,
      slug,
      sku,
      barcode,
      description,
      richDetails,
      price,
      compareAtPrice,
      costPrice,
      stock,
      lowStockAlert,
      categoryId,
      brandId,
      collectionId,
      isFeatured,
      isNewArrival,
      isBestSeller,
      isFlashSale,
      flashSalePrice,
      weight,
      dimensions,
      tags,
      metaTitle,
      metaDescription,
      images,
      variants,
    } = req.body;

    const generatedSlug = slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    const product = await prisma.product.create({
      data: {
        title,
        slug: generatedSlug,
        sku: sku || `SKU-${Date.now()}`,
        barcode,
        description,
        richDetails,
        price: parseFloat(price),
        compareAtPrice: compareAtPrice ? parseFloat(compareAtPrice) : null,
        costPrice: costPrice ? parseFloat(costPrice) : null,
        stock: parseInt(stock || 0),
        lowStockAlert: parseInt(lowStockAlert || 5),
        categoryId,
        brandId,
        collectionId,
        isFeatured: Boolean(isFeatured),
        isNewArrival: Boolean(isNewArrival),
        isBestSeller: Boolean(isBestSeller),
        isFlashSale: Boolean(isFlashSale),
        flashSalePrice: flashSalePrice ? parseFloat(flashSalePrice) : null,
        weight: weight ? parseFloat(weight) : null,
        dimensions,
        tags,
        metaTitle,
        metaDescription,
        images: images && images.length > 0 ? { create: images } : undefined,
        variants: variants && variants.length > 0 ? { create: variants } : undefined,
      },
      include: { images: true, variants: true, category: true, brand: true },
    });

    res.status(201).json({ success: true, message: 'Product created successfully.', product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: Update Product
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };

    delete updateData.images;
    delete updateData.variants;

    if (updateData.price) updateData.price = parseFloat(updateData.price);
    if (updateData.compareAtPrice) updateData.compareAtPrice = parseFloat(updateData.compareAtPrice);
    if (updateData.stock) updateData.stock = parseInt(updateData.stock);

    const product = await prisma.product.update({
      where: { id },
      data: updateData,
      include: { images: true, variants: true },
    });

    res.json({ success: true, message: 'Product updated successfully.', product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: Delete Product
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.product.delete({ where: { id } });
    res.json({ success: true, message: 'Product deleted successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Add Review
export const addProductReview = async (req, res) => {
  try {
    const { productId } = req.params;
    const { rating, title, comment } = req.body;

    const review = await prisma.productReview.create({
      data: {
        productId,
        userId: req.user.id,
        rating: parseInt(rating),
        title,
        comment,
        isApproved: true,
      },
      include: { user: { select: { name: true, avatar: true } } },
    });

    res.status(201).json({ success: true, message: 'Review submitted successfully.', review });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Add Question
export const addProductQuestion = async (req, res) => {
  try {
    const { productId } = req.params;
    const { question } = req.body;

    const q = await prisma.productQuestion.create({
      data: {
        productId,
        userId: req.user.id,
        question,
      },
    });

    res.status(201).json({ success: true, message: 'Question submitted.', question: q });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
