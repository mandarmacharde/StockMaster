import { PrismaClient } from "@prisma/client";
import { faker } from "@faker-js/faker";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const randomDate = () =>
  faker.date.between({
    from: new Date(Date.now() - 180 * 24 * 60 * 60 * 1000), // last 6 months
    to: new Date()
  });

async function main() {
  console.log("🌱 Generating BIG mock data...");

  // ------------------------------------------------------
  // USERS
  // ------------------------------------------------------
const admin = await prisma.user.create({
  data: {
    name: "Admin",
    email: "admin@example.com",
    password: await bcrypt.hash("1212", 10),
    role: "Admin"
  }
});

  // ------------------------------------------------------
  // PARTNERS (Suppliers + Customers)
  // ------------------------------------------------------
  const partners = [];
  for (let i = 0; i < 50; i++) {
    partners.push({
      name: faker.company.name(),
      type: faker.helpers.arrayElement(["SUPPLIER", "CUSTOMER", "BOTH"]),
      email: faker.internet.email(),
      phone: faker.phone.number()
    });
  }
  const partnerRecords = await prisma.partner.createMany({ data: partners });
  const partnerList = await prisma.partner.findMany();

  // ------------------------------------------------------
  // 50 Categories
  // ------------------------------------------------------
    const categoryNames = Array.from({ length: 50 }, (_, i) =>
    `Category ${i + 1}`
  );

  const categories = await prisma.category.createMany({
    data: categoryNames.map((name, idx) => ({
      name,
      code: `CAT-${idx + 1}`
    }))
  });

  const categoryList = await prisma.category.findMany();

  // ------------------------------------------------------
  // 5 Warehouses + 30 Locations
  // ------------------------------------------------------
  const warehouseData = [];
  for (let i = 1; i <= 5; i++) {
    warehouseData.push({
      name: `Warehouse ${i}`,
      code: `WH${i}`
    });
  }
  await prisma.warehouse.createMany({ data: warehouseData });
  const warehouses = await prisma.warehouse.findMany();

  // Locations (30 total)
  const locations = [];
  warehouses.forEach((wh) => {
    for (let i = 1; i <= 6; i++) {
      locations.push({
        name: `${wh.name} - Rack ${i}`,
        warehouseId: wh.id
      });
    }
  });
  await prisma.location.createMany({ data: locations });
  const locationList = await prisma.location.findMany();

  // ------------------------------------------------------
  // 500 Products
  // ------------------------------------------------------
  const products = [];
  for (let i = 1; i <= 500; i++) {
    products.push({
      name: faker.commerce.productName(),
      sku: `SKU-${1000 + i}`,
      description: faker.commerce.productDescription(),
      categoryId: faker.helpers.arrayElement(categoryList).id,
      reorderLevel: faker.number.float({ min: 10, max: 50 }),
      costPrice: faker.number.float({ min: 50, max: 2000 }),
      sellPrice: faker.number.float({ min: 100, max: 3000 }),
      createdById: admin.id
    });
  }
  await prisma.product.createMany({ data: products });
  const productList = await prisma.product.findMany();

  // ------------------------------------------------------
  // STOCK (initial stock)
  // ------------------------------------------------------
  const stockData = [];
  productList.forEach((p) => {
    // each product is stocked in 1-3 random locations
    const locs = faker.helpers.arrayElements(locationList, {
      min: 1,
      max: 3
    });

    locs.forEach((loc) => {
      stockData.push({
        productId: p.id,
        locationId: loc.id,
        quantity: faker.number.int({ min: 20, max: 200 })
      });
    });
  });

  console.log("Inserting stock...");
  const batchSize = 2000;
  for (let i = 0; i < stockData.length; i += batchSize) {
    await prisma.stock.createMany({
      data: stockData.slice(i, i + batchSize)
    });
  }

  // ------------------------------------------------------
  // RECEIPTS (200) + ITEMS
  // ------------------------------------------------------
  const receiptRecords = [];
  for (let i = 1; i <= 200; i++) {
    receiptRecords.push({
      receiptNumber: `RCPT-${i}`,
      supplierId: faker.helpers.arrayElement(partnerList).id,
      warehouseId: faker.helpers.arrayElement(warehouses).id,
      createdById: admin.id,
      status: "Done",
      createdAt: randomDate()
    });
  }
  await prisma.receipt.createMany({ data: receiptRecords });
  const receipts = await prisma.receipt.findMany();

  // Receipt Items
  const receiptItems = [];
  receipts.forEach((r) => {
    const items = faker.helpers.arrayElements(productList, {
      min: 2,
      max: 6
    });

    items.forEach((prod) => {
      receiptItems.push({
        receiptId: r.id,
        productId: prod.id,
        locationId: faker.helpers.arrayElement(locationList).id,
        quantity: faker.number.int({ min: 5, max: 40 })
      });
    });
  });

  console.log("Inserting receipt items...");
  for (let i = 0; i < receiptItems.length; i += batchSize) {
    await prisma.receiptItem.createMany({
      data: receiptItems.slice(i, i + batchSize)
    });
  }

  // ------------------------------------------------------
  // DELIVERIES (150) + ITEMS
  // ------------------------------------------------------
  const deliveryRecords = [];
  for (let i = 1; i <= 150; i++) {
    deliveryRecords.push({
      deliveryNumber: `DLV-${i}`,
      customerId: faker.helpers.arrayElement(partnerList).id,
      warehouseId: faker.helpers.arrayElement(warehouses).id,
      createdById: admin.id,
      status: "Done",
      createdAt: randomDate()
    });
  }
  await prisma.delivery.createMany({ data: deliveryRecords });
  const deliveries = await prisma.delivery.findMany();

  // Delivery items
  const deliveryItems = [];
  deliveries.forEach((d) => {
    const items = faker.helpers.arrayElements(productList, {
      min: 2,
      max: 5
    });

    items.forEach((prod) => {
      deliveryItems.push({
        deliveryId: d.id,
        productId: prod.id,
        locationId: faker.helpers.arrayElement(locationList).id,
        quantity: faker.number.int({ min: 1, max: 20 })
      });
    });
  });

  console.log("Inserting delivery items...");
  for (let i = 0; i < deliveryItems.length; i += batchSize) {
    await prisma.deliveryItem.createMany({
      data: deliveryItems.slice(i, i + batchSize)
    });
  }

  // ------------------------------------------------------
  // TRANSFERS (30)
  // ------------------------------------------------------
  const transferData = [];
  for (let i = 1; i <= 30; i++) {
    const from = faker.helpers.arrayElement(locationList);
    const to = faker.helpers.arrayElement(locationList);

    transferData.push({
      transferNumber: `TRF-${i}`,
      fromLocationId: from.id,
      toLocationId: to.id,
      createdById: admin.id,
      status: "Done",
      createdAt: randomDate()
    });
  }
  await prisma.transfer.createMany({ data: transferData });
  const transfers = await prisma.transfer.findMany();

  // Transfer items
  const transferItems = [];
  transfers.forEach((t) => {
    const items = faker.helpers.arrayElements(productList, {
      min: 1,
      max: 3
    });

    items.forEach((prod) => {
      transferItems.push({
        transferId: t.id,
        productId: prod.id,
        quantity: faker.number.int({ min: 1, max: 15 })
      });
    });
  });

  await prisma.transferItem.createMany({ data: transferItems });

  // ------------------------------------------------------
  // ADJUSTMENTS (20)
  // ------------------------------------------------------
  const adjustmentData = [];
  for (let i = 1; i <= 20; i++) {
    const prod = faker.helpers.arrayElement(productList);
    const loc = faker.helpers.arrayElement(locationList);

    const prev = faker.number.int({ min: 10, max: 80 });
    const counted = prev + faker.number.int({ min: -5, max: 5 });

    adjustmentData.push({
      adjustmentNumber: `ADJ-${i}`,
      productId: prod.id,
      locationId: loc.id,
      previousQty: prev,
      countedQty: counted,
      difference: counted - prev,
      createdById: admin.id
    });
  }
  await prisma.adjustment.createMany({ data: adjustmentData });

  // ------------------------------------------------------
  // STOCK MOVE LEDGER (bulk)
  // ------------------------------------------------------
  console.log("Generating stock moves...");
  const stockMoves = [];
  for (let i = 0; i < 3000; i++) {
    const prod = faker.helpers.arrayElement(productList);
    const loc = faker.helpers.arrayElement(locationList);
    const qtyChange = faker.number.int({ min: -10, max: 20 });

    stockMoves.push({
      productId: prod.id,
      qty: qtyChange,
      moveType: faker.helpers.arrayElement([
        "RECEIPT",
        "DELIVERY",
        "TRANSFER",
        "ADJUSTMENT"
      ]),
      toLocationId: qtyChange > 0 ? loc.id : null,
      fromLocationId: qtyChange < 0 ? loc.id : null,
      performedById: admin.id,
      createdAt: randomDate()
    });
  }

  console.log("Inserting stock moves...");
  for (let i = 0; i < stockMoves.length; i += batchSize) {
    await prisma.stockMove.createMany({
      data: stockMoves.slice(i, i + batchSize)
    });
  }

  console.log("🌱 BIG Mock Data Seed Completed!");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
