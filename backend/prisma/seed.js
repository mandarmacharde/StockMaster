import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // ======================
  // USERS
  // ======================
  const admin = await prisma.user.create({
    data: {
      name: "Admin User",
      email: "admin@example.com",
      password: "hashedpassword",
      role: "Admin"
    }
  });

  const operator = await prisma.user.create({
    data: {
      name: "Operator User",
      email: "operator@example.com",
      password: "hashedpassword",
      role: "Operator"
    }
  });

  // ======================
  // PARTNERS (Supplier + Customer)
  // ======================
  const supplier = await prisma.partner.create({
    data: {
      name: "Global Supplies Ltd",
      type: "SUPPLIER",
      email: "vendor@example.com"
    }
  });

  const customer = await prisma.partner.create({
    data: {
      name: "Retail Customer",
      type: "CUSTOMER",
      email: "customer@example.com"
    }
  });

  // ======================
  // CATEGORY
  // ======================
  const electronics = await prisma.category.create({
    data: { name: "Electronics", code: "ELEC" }
  });

  // ======================
  // PRODUCTS
  // ======================
  const p1 = await prisma.product.create({
    data: {
      name: "Bluetooth Speaker",
      sku: "SPK-1001",
      categoryId: electronics.id,
      reorderLevel: 10,
      costPrice: 1500,
      sellPrice: 2200,
      createdById: admin.id
    }
  });

  const p2 = await prisma.product.create({
    data: {
      name: "Wireless Mouse",
      sku: "MSE-2001",
      categoryId: electronics.id,
      reorderLevel: 20,
      costPrice: 400,
      sellPrice: 650,
      createdById: admin.id
    }
  });

  const p3 = await prisma.product.create({
    data: {
      name: "Keyboard",
      sku: "KEY-3001",
      categoryId: electronics.id,
      reorderLevel: 15,
      costPrice: 500,
      sellPrice: 900,
      createdById: admin.id
    }
  });

  // ======================
  // WAREHOUSES
  // ======================
  const wh1 = await prisma.warehouse.create({
    data: { name: "Main Warehouse", code: "WH1" }
  });

  const wh2 = await prisma.warehouse.create({
    data: { name: "Secondary Warehouse", code: "WH2" }
  });

  // ======================
  // LOCATIONS
  // ======================
  const locA = await prisma.location.create({
    data: { name: "Rack A1", warehouseId: wh1.id }
  });

  const locB = await prisma.location.create({
    data: { name: "Rack B1", warehouseId: wh1.id }
  });

  const locC = await prisma.location.create({
    data: { name: "Rack C1", warehouseId: wh2.id }
  });

  // ======================
  // STOCK (Per product per location)
  // ======================
  await prisma.stock.createMany({
    data: [
      { productId: p1.id, locationId: locA.id, quantity: 50 },
      { productId: p2.id, locationId: locA.id, quantity: 120 },
      { productId: p3.id, locationId: locB.id, quantity: 30 },
      { productId: p1.id, locationId: locC.id, quantity: 75 }
    ]
  });

  // ======================
  // RECEIPT + ITEMS
  // ======================
  const receipt = await prisma.receipt.create({
    data: {
      receiptNumber: "RCPT-001",
      partner: { connect: { id: supplier.id } },
      warehouse: { connect: { id: wh1.id } },
      createdById: admin.id,
      status: "Done"
    }
  });

  await prisma.receiptItem.createMany({
    data: [
      { receiptId: receipt.id, productId: p1.id, locationId: locA.id, quantity: 30 },
      { receiptId: receipt.id, productId: p2.id, locationId: locA.id, quantity: 50 }
    ]
  });

  // ======================
  // DELIVERY + ITEMS
  // ======================
  const delivery = await prisma.delivery.create({
    data: {
      deliveryNumber: "DLV-001",
      partner: { connect: { id: customer.id } },
      warehouse: { connect: { id: wh1.id } },
      createdById: admin.id,
      status: "Done"
    }
  });

  await prisma.deliveryItem.createMany({
    data: [
      { deliveryId: delivery.id, productId: p1.id, locationId: locA.id, quantity: 10 },
      { deliveryId: delivery.id, productId: p2.id, locationId: locA.id, quantity: 20 }
    ]
  });

  // ======================
  // STOCK MOVES (Ledger)
  // ======================
  await prisma.stockMove.createMany({
    data: [
      {
        productId: p1.id,
        qty: 30,
        moveType: "RECEIPT",
        toLocationId: locA.id,
        performedById: admin.id,
        referenceType: "Receipt",
        referenceId: receipt.id,
        createdAt: new Date(Date.now() - 86400000 * 2) // 2 days ago
      },
      {
        productId: p1.id,
        qty: -10,
        moveType: "DELIVERY",
        fromLocationId: locA.id,
        performedById: admin.id,
        referenceType: "Delivery",
        referenceId: delivery.id,
        createdAt: new Date(Date.now() - 86400000 * 1) // 1 day ago
      }
    ]
  });

  // ======================
  // ADJUSTMENT
  // ======================
  await prisma.adjustment.create({
    data: {
      adjustmentNumber: "ADJ-001",
      productId: p3.id,
      locationId: locB.id,
      previousQty: 30,
      countedQty: 28,
      difference: -2,
      createdById: admin.id
    }
  });

  console.log("🌱 Seed complete!");
}

main()
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect());
