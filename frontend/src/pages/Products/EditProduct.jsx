import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Shell from "../../components/Shell.jsx";
import Card from "../../components/Card.jsx";
import Button from "../../components/Button.jsx";
import { listProducts, updateProduct } from "../../api/products.js";
import { showError, showSuccess } from "../../utils/toast.js";

export default function EditProduct() {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const [form, setForm] = useState(state?.product || null);
  useEffect(() => {
    (async () => {
      if (!form) {
        const { data } = await listProducts({ take: 200 });
        const p = (data?.data?.items || []).find(i => String(i.id) === String(id));
        setForm(p);
      }
    })();
  }, [id]);
  if (!form) return <Shell><Card title="Edit Product"><div>Loading...</div></Card></Shell>;
  const set = (k,v)=> setForm(prev => ({...prev, [k]: v}));
  const submit = async (e) => {
    e.preventDefault();
    try { await updateProduct(id, form); showSuccess("Product updated"); navigate("/products"); } catch(err){ showError(err?.response?.data?.message || err.message); }
  };
  return (
    <Shell>
      <Card title="Edit Product">
        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Product Name *</label>
            <input className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none" placeholder="Enter product name" value={form.name || ""} onChange={(e)=>set("name", e.target.value)} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">SKU</label>
            <input className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none" placeholder="SKU" value={form.sku || ""} onChange={(e)=>set("sku", e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Unit of Measure</label>
            <input className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none" placeholder="e.g., kg, pcs, L" value={form.uom || ""} onChange={(e)=>set("uom", e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Reorder Level</label>
            <input type="number" step="0.001" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none" placeholder="0" value={form.reorderLevel || 0} onChange={(e)=>set("reorderLevel", e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Cost Price</label>
            <input type="number" step="0.01" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none" placeholder="0.00" value={form.costPrice || 0} onChange={(e)=>set("costPrice", e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Sell Price</label>
            <input type="number" step="0.01" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none" placeholder="0.00" value={form.sellPrice || 0} onChange={(e)=>set("sellPrice", e.target.value)} />
          </div>
          <div className="col-span-1 md:col-span-2 flex justify-end gap-3 pt-4 border-t">
            <Button type="button" variant="secondary" onClick={() => navigate("/products")}>Cancel</Button>
            <Button type="submit">Update Product</Button>
          </div>
        </form>
      </Card>
    </Shell>
  );
}

