import prisma from '../config/prisma.js';

// Get Website Setting by Key
export const getSetting = async (req, res) => {
  try {
    const { key } = req.params;
    const setting = await prisma.websiteSetting.findUnique({ where: { key } });
    if (!setting) {
      return res.json({ success: true, value: null });
    }
    res.json({ success: true, value: JSON.parse(setting.value) });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update Website Setting by Key
export const updateSetting = async (req, res) => {
  try {
    const { key } = req.params;
    const { value } = req.body;

    const setting = await prisma.websiteSetting.upsert({
      where: { key },
      update: { value: JSON.stringify(value) },
      create: { key, value: JSON.stringify(value) },
    });

    res.json({ success: true, message: `Setting '${key}' updated successfully.`, setting });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
