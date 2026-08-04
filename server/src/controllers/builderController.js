import prisma from '../config/prisma.js';
import cache from '../utils/cacheService.js';

// Default initial homepage sections structure
const DEFAULT_SECTIONS = [
  { sectionKey: 'HERO', title: 'Grand Luxe Collection 2026', subtitle: 'Timeless Elegance & Unrivaled Craftsmanship', displayOrder: 1, isEnabled: true, contentJson: JSON.stringify({ ctaText: 'Explore Collection', ctaLink: '/shop', heroImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1600' }) },
  { sectionKey: 'CATEGORIES', title: 'Explore Curated Categories', subtitle: 'Handcrafted Perfection Across Categories', displayOrder: 2, isEnabled: true, contentJson: JSON.stringify({}) },
  { sectionKey: 'PROMO_BANNER', title: 'Exclusive Private Reserve', subtitle: 'Complimentary Concierge Shipping & Gift Packaging', displayOrder: 3, isEnabled: true, contentJson: JSON.stringify({ buttonText: 'Claim Privileges', link: '/shop' }) },
  { sectionKey: 'TRENDING', title: 'Curated Recommendations', subtitle: 'Selected By Our Master Stylists', displayOrder: 4, isEnabled: true, contentJson: JSON.stringify({}) },
  { sectionKey: 'FEATURES', title: 'The Luxora Promise', subtitle: 'Uncompromising Quality Standard', displayOrder: 5, isEnabled: true, contentJson: JSON.stringify({}) },
  { sectionKey: 'FEATURED_COLLECTION', title: 'The Royal Heritage Collection', subtitle: 'Limited Run Architectural Masterpieces', displayOrder: 6, isEnabled: true, contentJson: JSON.stringify({}) },
  { sectionKey: 'BEST_SELLERS', title: 'Iconic Bestsellers', subtitle: 'Loved By Connoisseurs Worldwide', displayOrder: 7, isEnabled: true, contentJson: JSON.stringify({}) },
  { sectionKey: 'BRAND_STORY', title: 'Maison LUXORA Heritage', subtitle: 'Crafting Modern Luxury Since 1994', displayOrder: 8, isEnabled: true, contentJson: JSON.stringify({}) },
  { sectionKey: 'TESTIMONIALS', title: 'Patron Praises', subtitle: 'Voices of Distinction', displayOrder: 9, isEnabled: true, contentJson: JSON.stringify({}) },
  { sectionKey: 'INSTAGRAM', title: '@MaisonLuxora World', subtitle: 'Follow Our Visual Diary', displayOrder: 10, isEnabled: true, contentJson: JSON.stringify({}) },
  { sectionKey: 'NEWSLETTER', title: 'Join The Private Circle', subtitle: 'Receive Exclusive Previews & Curated Edits', displayOrder: 11, isEnabled: true, contentJson: JSON.stringify({}) }
];

export const getHomepageConfig = async (req, res) => {
  try {
    let sections = await prisma.homepageSection.findMany({
      orderBy: { displayOrder: 'asc' }
    });

    if (sections.length === 0) {
      // Seed default sections
      for (const sec of DEFAULT_SECTIONS) {
        await prisma.homepageSection.create({ data: sec });
      }
      sections = await prisma.homepageSection.findMany({ orderBy: { displayOrder: 'asc' } });
    }

    res.json({ success: true, sections });
  } catch (error) {
    console.error('Get Homepage Config Error:', error);
    res.status(500).json({ success: false, message: 'Failed to retrieve homepage layout.' });
  }
};

export const updateHomepageSections = async (req, res) => {
  try {
    const { sections } = req.body; // Array of section objects

    if (!Array.isArray(sections)) {
      return res.status(400).json({ success: false, message: 'Invalid payload. Sections must be an array.' });
    }

    for (const sec of sections) {
      if (sec.id) {
        await prisma.homepageSection.update({
          where: { id: sec.id },
          data: {
            title: sec.title,
            subtitle: sec.subtitle,
            displayOrder: sec.displayOrder,
            isEnabled: sec.isEnabled,
            contentJson: typeof sec.contentJson === 'object' ? JSON.stringify(sec.contentJson) : sec.contentJson,
            scheduledStart: sec.scheduledStart ? new Date(sec.scheduledStart) : null,
            scheduledEnd: sec.scheduledEnd ? new Date(sec.scheduledEnd) : null,
          }
        });
      }
    }

    cache.delete('homepage_layout');
    res.json({ success: true, message: 'Homepage layout updated and published live!' });
  } catch (error) {
    console.error('Update Homepage Config Error:', error);
    res.status(500).json({ success: false, message: 'Failed to update homepage builder layout.' });
  }
};
