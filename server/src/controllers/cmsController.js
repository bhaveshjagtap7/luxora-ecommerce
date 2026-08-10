import prisma from '../config/prisma.js';

// Get Public CMS Data (Banners, Blogs, FAQs, Testimonials, Website Settings)
export const getPublicCMSData = async (req, res) => {
  try {
    const [banners, blogs, faqs, testimonials, websiteSetting] = await Promise.all([
      prisma.banner.findMany({ where: { isActive: true }, orderBy: { displayOrder: 'asc' } }),
      prisma.blog.findMany({ where: { isPublished: true }, orderBy: { createdAt: 'desc' }, take: 6 }),
      prisma.fAQ.findMany({ orderBy: { displayOrder: 'asc' } }),
      prisma.testimonial.findMany({ where: { isFeatured: true }, orderBy: { createdAt: 'desc' } }),
      prisma.websiteSetting.findUnique({ where: { key: 'site_config' } })
    ]);

    let config = {};
    if (websiteSetting && websiteSetting.value) {
      try {
        config = JSON.parse(websiteSetting.value);
      } catch (e) {
        config = {};
      }
    }

    res.json({
      success: true,
      banners,
      blogs,
      faqs,
      testimonials,
      config
    });
  } catch (error) {
    console.error('getPublicCMSData Error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Website Settings CRUD
export const getWebsiteSettings = async (req, res) => {
  try {
    const setting = await prisma.websiteSetting.findUnique({ where: { key: 'site_config' } });
    const config = setting ? JSON.parse(setting.value) : {};
    res.json({ success: true, config });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateWebsiteSettings = async (req, res) => {
  try {
    const { config } = req.body;
    const valueStr = typeof config === 'string' ? config : JSON.stringify(config);

    const setting = await prisma.websiteSetting.upsert({
      where: { key: 'site_config' },
      update: { value: valueStr },
      create: { key: 'site_config', value: valueStr }
    });

    res.json({ success: true, message: 'Website settings updated successfully.', setting });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: Banners CRUD
export const getBanners = async (req, res) => {
  try {
    const banners = await prisma.banner.findMany({ orderBy: { displayOrder: 'asc' } });
    res.json({ success: true, banners });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createBanner = async (req, res) => {
  try {
    const banner = await prisma.banner.create({ data: req.body });
    res.status(201).json({ success: true, banner });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateBanner = async (req, res) => {
  try {
    const banner = await prisma.banner.update({ where: { id: req.params.id }, data: req.body });
    res.json({ success: true, banner });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteBanner = async (req, res) => {
  try {
    await prisma.banner.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Banner deleted.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: Blogs CRUD
export const getBlogs = async (req, res) => {
  try {
    const blogs = await prisma.blog.findMany({ orderBy: { createdAt: 'desc' } });
    res.json({ success: true, blogs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createBlog = async (req, res) => {
  try {
    const { title, slug, excerpt, content, coverImage, author } = req.body;
    const blog = await prisma.blog.create({
      data: {
        title,
        slug: slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        excerpt,
        content,
        coverImage,
        author: author || 'Luxora Editorial',
      },
    });
    res.status(201).json({ success: true, blog });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteBlog = async (req, res) => {
  try {
    await prisma.blog.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Blog deleted.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: FAQs CRUD
export const getFAQs = async (req, res) => {
  try {
    const faqs = await prisma.fAQ.findMany({ orderBy: { displayOrder: 'asc' } });
    res.json({ success: true, faqs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createFAQ = async (req, res) => {
  try {
    const faq = await prisma.fAQ.create({ data: req.body });
    res.status(201).json({ success: true, faq });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteFAQ = async (req, res) => {
  try {
    await prisma.fAQ.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: 'FAQ deleted.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: Testimonials CRUD
export const getTestimonials = async (req, res) => {
  try {
    const testimonials = await prisma.testimonial.findMany({ orderBy: { createdAt: 'desc' } });
    res.json({ success: true, testimonials });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createTestimonial = async (req, res) => {
  try {
    const testimonial = await prisma.testimonial.create({ data: req.body });
    res.status(201).json({ success: true, testimonial });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteTestimonial = async (req, res) => {
  try {
    await prisma.testimonial.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Testimonial deleted.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
