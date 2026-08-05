import prisma from '../config/prisma.js';

export const getInventoryOverview = async (req, res) => {
  try {
    let warehouses = await prisma.warehouse.findMany({
      include: { _count: { select: { inventoryLogs: true } } }
    });

    if (warehouses.length === 0) {
      await prisma.warehouse.createMany({
        data: [
          { name: 'Maison LUXORA Flagship Vault', code: 'WH-MAIN-NY', address: 'Fifth Avenue 742', city: 'New York', state: 'NY', country: 'United States', isMain: true },
          { name: 'Geneva Luxury Distribution', code: 'WH-EU-GVA', address: 'Rue du Rhône 42', city: 'Geneva', state: 'Geneva', country: 'Switzerland', isMain: false },
          { name: 'Paris Haute Couture Hub', code: 'WH-EU-PAR', address: 'Place Vendôme 18', city: 'Paris', state: 'Île-de-France', country: 'France', isMain: false }
        ]
      });
      warehouses = await prisma.warehouse.findMany();
    }

    const stockTransfers = await prisma.stockTransfer.findMany({
      include: {
        fromWarehouse: { select: { name: true } },
        toWarehouse: { select: { name: true } },
        product: { select: { title: true, sku: true } }
      },
      orderBy: { createdAt: 'desc' },
      take: 20
    });

    const inventoryLogs = await prisma.inventoryLog.findMany({
      include: {
        product: { select: { title: true, sku: true } },
        warehouse: { select: { name: true } },
        user: { select: { name: true } }
      },
      orderBy: { createdAt: 'desc' },
      take: 30
    });

    const purchaseOrders = await prisma.purchaseOrder.findMany({
      include: {
        supplier: { select: { name: true } },
        items: true
      },
      orderBy: { createdAt: 'desc' },
      take: 20
    });

    const suppliers = await prisma.supplier.findMany({
      orderBy: { name: 'asc' }
    });

    res.json({
      success: true,
      warehouses,
      stockTransfers,
      inventoryLogs,
      purchaseOrders,
      suppliers
    });
  } catch (error) {
    console.error('Inventory Overview Error:', error);
    res.status(500).json({ success: false, message: 'Failed to load inventory management data.' });
  }
};

export const createStockTransfer = async (req, res) => {
  try {
    const { fromWarehouseId, toWarehouseId, productId, quantity, notes } = req.body;

    if (!fromWarehouseId || !toWarehouseId || !productId || !quantity) {
      return res.status(400).json({ success: false, message: 'Missing required transfer fields.' });
    }

    const transferNumber = `TRF-${Date.now()}`;

    const transfer = await prisma.stockTransfer.create({
      data: {
        transferNumber,
        fromWarehouseId,
        toWarehouseId,
        productId,
        quantity: Number(quantity),
        notes: notes || null,
        status: 'COMPLETED'
      }
    });

    await prisma.inventoryLog.create({
      data: {
        productId,
        warehouseId: toWarehouseId,
        changeQty: Number(quantity),
        newStock: Number(quantity),
        reason: 'STOCK_TRANSFER',
        userId: req.user?.id || null
      }
    });

    res.status(201).json({ success: true, transfer, message: 'Stock transfer initiated and completed.' });
  } catch (error) {
    console.error('Stock Transfer Error:', error);
    res.status(500).json({ success: false, message: 'Failed to process stock transfer.' });
  }
};

export const createSupplier = async (req, res) => {
  try {
    const { name, contactPerson, email, phone, address } = req.body;
    const supplier = await prisma.supplier.create({
      data: { name, contactPerson, email, phone, address }
    });
    res.status(201).json({ success: true, supplier, message: 'Supplier created.' });
  } catch (error) {
    console.error('Create Supplier Error:', error);
    res.status(500).json({ success: false, message: 'Failed to create supplier.' });
  }
};

export const createPurchaseOrder = async (req, res) => {
  try {
    const { supplierId, warehouseId, totalAmount, expectedDate, items } = req.body;
    const poNumber = `PO-${Math.floor(100000 + Math.random() * 900000)}`;

    const po = await prisma.purchaseOrder.create({
      data: {
        poNumber,
        supplierId,
        warehouseId: warehouseId || null,
        totalAmount: Number(totalAmount),
        expectedDate: expectedDate ? new Date(expectedDate) : null,
        status: 'ORDERED',
        items: {
          create: (items || []).map(item => ({
            productId: item.productId || null,
            productName: item.productName || 'Luxury Item',
            unitCost: Number(item.unitCost),
            quantityOrdered: Number(item.quantityOrdered)
          }))
        }
      },
      include: { items: true }
    });

    res.status(201).json({ success: true, purchaseOrder: po, message: 'Purchase Order generated.' });
  } catch (error) {
    console.error('Create PO Error:', error);
    res.status(500).json({ success: false, message: 'Failed to create purchase order.' });
  }
};

export const generateSKUCode = async (req, res) => {
  try {
    const { categoryCode = 'LUX', brandCode = 'AT' } = req.query;
    const random = Math.floor(1000 + Math.random() * 9000);
    const sku = `${categoryCode.toUpperCase()}-${brandCode.toUpperCase()}-${random}`;
    res.json({ success: true, sku });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
