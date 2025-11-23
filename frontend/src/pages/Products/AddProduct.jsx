import { useState } from "react";
import Shell from "../../components/Shell.jsx";
import Card from "../../components/Card.jsx";
import Button from "../../components/Button.jsx";
import { createProduct } from "../../api/products.js";
import { showError, showSuccess } from "../../utils/toast.js";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {
  const [form, setForm] = useState({ name: "", sku: "", uom: "", reorderLevel: 0, costPrice: 0, sellPrice: 0 });
  const navigate = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    if (!form.name) return showError("Name is required");
    try { await createProduct(form); showSuccess("Product created"); navigate("/products"); } catch(err){ showError(err?.response?.data?.message || err.message); }
  };
  const set = (k,v)=> setForm(p=> ({...p,[k]:v}));
  return (
    <Shell>
      <Card title="New Product">
        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Product Name *</label>
            <input className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none" placeholder="Enter product name" value={form.name} onChange={(e)=>set("name", e.target.value)} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">SKU</label>
            <input className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none" placeholder="SKU (optional)" value={form.sku} onChange={(e)=>set("sku", e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Unit of Measure</label>
            <input className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none" placeholder="e.g., kg, pcs, L" value={form.uom} onChange={(e)=>set("uom", e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Reorder Level</label>
            <input type="number" step="0.001" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none" placeholder="0" value={form.reorderLevel} onChange={(e)=>set("reorderLevel", e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Cost Price</label>
            <input type="number" step="0.01" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none" placeholder="0.00" value={form.costPrice} onChange={(e)=>set("costPrice", e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Sell Price</label>
            <input type="number" step="0.01" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none" placeholder="0.00" value={form.sellPrice} onChange={(e)=>set("sellPrice", e.target.value)} />
          </div>
          <div className="col-span-1 md:col-span-2 flex justify-end">
            <Button type="submit">Create Product</Button>
          </div>
        </form>
      </Card>
    </Shell>
  );
}

