import prisma from "../../config/prisma.js";

export async function listActivity() {
  try {
    const items = await prisma.stockMove.findMany({
      orderBy: { createdAt: "desc" },
      include: { product: true, fromLocation: true, toLocation: true, performedBy: true },
    });
    return { success: true, data: items };
  } catch (err) { return { success: false, status: 500, message: err.message }; }
}
