import { createProduct, updateProduct, softDeleteProduct, listProducts } from "./product.service.js";

export async function createProductController(req, res, next) {
  try {
    const payload = req.body;
    const result = await createProduct({ ...payload, userId: req.user?.id });
    if (!result.success) return res.status(result.status).json(result);
    res.json(result);
  } catch (err) { next(err); }
}

export async function updateProductController(req, res, next) {
  try {
    const result = await updateProduct(req.params.id, req.body, req.user?.id);
    if (!result.success) return res.status(result.status).json(result);
    res.json(result);
  } catch (err) { next(err); }
}

export async function deleteProductController(req, res, next) {
  try {
    const result = await softDeleteProduct(req.params.id);
    if (!result.success) return res.status(result.status).json(result);
    res.json(result);
  } catch (err) { next(err); }
}

export async function listProductsController(req, res, next) {
  try {
    const result = await listProducts(req.query);
    if (!result.success) return res.status(result.status).json(result);
    res.json(result);
  } catch (err) { next(err); }
}
