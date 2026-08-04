import prisma from '../config/prisma.js';

const DEFAULT_ROLES = [
  { name: 'Super Admin', description: 'Full un-restricted system access', permissions: JSON.stringify(['*']) },
  { name: 'Manager', description: 'Operations & store oversight', permissions: JSON.stringify(['analytics:*', 'products:*', 'orders:*', 'customers:*', 'cms:*', 'inventory:*']) },
  { name: 'Sales Manager', description: 'Order & sales management', permissions: JSON.stringify(['analytics:read', 'orders:*', 'customers:read', 'coupons:*']) },
  { name: 'Inventory Manager', description: 'Stock, warehouse & purchase orders', permissions: JSON.stringify(['inventory:*', 'products:read', 'products:write']) },
  { name: 'Support Executive', description: 'Live chat & ticket support', permissions: JSON.stringify(['chat:*', 'support:*', 'customers:read', 'orders:read']) },
  { name: 'Content Manager', description: 'Homepage builder, blogs & media library', permissions: JSON.stringify(['cms:*', 'media:*']) }
];

export const getRoles = async (req, res) => {
  try {
    let roles = await prisma.role.findMany({
      include: { _count: { select: { userRoles: true } } },
      orderBy: { createdAt: 'asc' }
    });

    if (roles.length === 0) {
      for (const r of DEFAULT_ROLES) {
        await prisma.role.create({ data: r });
      }
      roles = await prisma.role.findMany({ include: { _count: { select: { userRoles: true } } } });
    }

    res.json({ success: true, roles });
  } catch (error) {
    console.error('Get Roles Error:', error);
    res.status(500).json({ success: false, message: 'Failed to retrieve roles.' });
  }
};

export const createRole = async (req, res) => {
  try {
    const { name, description, permissions } = req.body;

    if (!name) return res.status(400).json({ success: false, message: 'Role name is required.' });

    const role = await prisma.role.create({
      data: {
        name,
        description: description || null,
        permissions: Array.isArray(permissions) ? JSON.stringify(permissions) : (permissions || '[]')
      }
    });

    res.status(201).json({ success: true, role, message: 'Role created.' });
  } catch (error) {
    console.error('Create Role Error:', error);
    res.status(500).json({ success: false, message: 'Failed to create role.' });
  }
};

export const updateRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, permissions } = req.body;

    const role = await prisma.role.update({
      where: { id },
      data: {
        name,
        description,
        permissions: Array.isArray(permissions) ? JSON.stringify(permissions) : permissions
      }
    });

    res.json({ success: true, role, message: 'Role updated successfully.' });
  } catch (error) {
    console.error('Update Role Error:', error);
    res.status(500).json({ success: false, message: 'Failed to update role permissions.' });
  }
};
