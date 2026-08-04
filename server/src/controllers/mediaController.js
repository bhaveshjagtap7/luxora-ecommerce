import prisma from '../config/prisma.js';

export const getMediaFilesAndFolders = async (req, res) => {
  try {
    const { folderId, search } = req.query;

    const folderWhere = folderId ? { parentId: folderId } : { parentId: null };
    const fileWhere = folderId ? { folderId } : { folderId: null };

    if (search) {
      const files = await prisma.mediaFile.findMany({
        where: { name: { contains: search } },
        orderBy: { createdAt: 'desc' }
      });
      return res.json({ success: true, folders: [], files });
    }

    const folders = await prisma.mediaFolder.findMany({
      where: folderWhere,
      include: { _count: { select: { files: true } } },
      orderBy: { name: 'asc' }
    });

    const files = await prisma.mediaFile.findMany({
      where: fileWhere,
      orderBy: { createdAt: 'desc' }
    });

    res.json({ success: true, folders, files });
  } catch (error) {
    console.error('Media Library Error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch media assets.' });
  }
};

export const createFolder = async (req, res) => {
  try {
    const { name, parentId } = req.body;
    if (!name) return res.status(400).json({ success: false, message: 'Folder name is required.' });

    const folder = await prisma.mediaFolder.create({
      data: { name, parentId: parentId || null }
    });

    res.status(201).json({ success: true, folder, message: 'Media folder created successfully.' });
  } catch (error) {
    console.error('Create Folder Error:', error);
    res.status(500).json({ success: false, message: 'Failed to create media folder.' });
  }
};

export const uploadMediaFile = async (req, res) => {
  try {
    const { name, url, publicId, type = 'IMAGE', size = 0, folderId, width, height } = req.body;

    if (!url) return res.status(400).json({ success: false, message: 'Media URL is required.' });

    const file = await prisma.mediaFile.create({
      data: {
        name: name || 'luxora_asset_' + Date.now(),
        url,
        publicId: publicId || null,
        type,
        size: Number(size),
        width: width ? Number(width) : null,
        height: height ? Number(height) : null,
        folderId: folderId || null
      }
    });

    res.status(201).json({ success: true, file, message: 'File saved to media library.' });
  } catch (error) {
    console.error('Upload Media Error:', error);
    res.status(500).json({ success: false, message: 'Failed to save media file.' });
  }
};

export const deleteMediaFile = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.mediaFile.delete({ where: { id } });
    res.json({ success: true, message: 'Media asset deleted successfully.' });
  } catch (error) {
    console.error('Delete Media Error:', error);
    res.status(500).json({ success: false, message: 'Failed to delete media asset.' });
  }
};

export const renameMediaFile = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    const updated = await prisma.mediaFile.update({
      where: { id },
      data: { name }
    });
    res.json({ success: true, file: updated, message: 'Media asset renamed.' });
  } catch (error) {
    console.error('Rename Media Error:', error);
    res.status(500).json({ success: false, message: 'Failed to rename media asset.' });
  }
};
