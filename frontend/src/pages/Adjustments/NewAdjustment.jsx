import { useEffect, useState } from "react";
import Shell from "../../components/Shell.jsx";
import Card from "../../components/Card.jsx";
import Button from "../../components/Button.jsx";
import { listProducts } from "../../api/products.js";
import { listLocations } from "../../api/locations.js";
import { createAdjustment } from "../../api/adjustments.js";
import { showError, showSuccess } from "../../utils/toast.js";
import { useNavigate } from "react-router-dom";

export default function NewAdjustment() {
  const [products, setProducts] = useState([]);
  const [locations, setLocations] = useState([]);
  const [productId, setProduct] = useState("");
  const [locationId, setLocation] = useState("");
  const [countedQty, setQty] = useState(0);
  const [reason, setReason] = useState("");
  const navigate = useNavigate();

  useEffect(() => { (async()=>{ const [p, l] = await Promise.all([listProducts({ take: 200 }), listLocations({})]); setProducts(p?.data?.data?.items || []); setLocations(l?.data?.data || []); })(); }, []);
  const submit = async (e) => {
    e.preventDefault();
    if (!productId || !locationId) return showError("Product and Location required");
    const payload = { productId: Number(productId), locationId: Number(locationId), countedQty: Number(countedQty), reason };
    try { await createAdjustment(payload); showSuccess("Adjustment created"); navigate("/adjustments"); } catch(err){ showError(err?.response?.data?.message || err.message); }
  };

  return (
    <Shell>
      <Card title="New Adjustment">
        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Product *</label>
            <select className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none bg-white" value={productId} onChange={(e)=>setProduct(e.target.value)} required>
              <option value="">Select Product</option>
              {products.map(p=> <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Location *</label>
            <select className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none bg-white" value={locationId} onChange={(e)=>setLocation(e.target.value)} required>
              <option value="">Select Location</option>
              {locations.map(l=> <option key={l.id} value={l.id}>{l.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Counted Quantity *</label>
            <input type="number" step="0.001" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none" placeholder="0.000" value={countedQty} onChange={(e)=>setQty(e.target.value)} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Reason</label>
            <input className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none" placeholder="Optional reason" value={reason} onChange={(e)=>setReason(e.target.value)} />
          </div>
          <div className="col-span-1 md:col-span-2 flex justify-end gap-3 pt-4 border-t">
            <Button type="button" variant="secondary" onClick={() => navigate("/adjustments")}>Cancel</Button>
            <Button type="submit">Create Adjustment</Button>
          </div>
        </form>
      </Card>
    </Shell>
  );
}

