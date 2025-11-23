import { useEffect, useState } from "react";
import Shell from "../../components/Shell.jsx";
import Card from "../../components/Card.jsx";
import Button from "../../components/Button.jsx";
import { listProducts } from "../../api/products.js";
import { listLocations } from "../../api/locations.js";
import { createTransfer } from "../../api/transfers.js";
import { showError, showSuccess } from "../../utils/toast.js";
import { useNavigate } from "react-router-dom";

export default function NewTransfer() {
  const [products, setProducts] = useState([]);
  const [fromLocationId, setFrom] = useState("");
  const [toLocationId, setTo] = useState("");
  const [items, setItems] = useState([{ productId: "", quantity: 0 }]);
  const [locations, setLocations] = useState([]);
  const navigate = useNavigate();

  useEffect(() => { (async()=>{ const { data } = await listProducts({ take: 200 }); setProducts(data?.data?.items || []); const locs = await listLocations({}); setLocations(locs?.data?.data || []); })(); }, []);
  const addRow = () => setItems(prev => [...prev, { productId: "", quantity: 0 }]);
  const setRow = (idx, k, v) => setItems(prev => prev.map((it,i)=> i===idx ? { ...it, [k]: v } : it));
  const submit = async (e) => {
    e.preventDefault();
    if (!fromLocationId || !toLocationId) return showError("From and To locations required");
    const payload = { fromLocationId: Number(fromLocationId), toLocationId: Number(toLocationId), items: items.map(it=> ({ productId: Number(it.productId), quantity: Number(it.quantity) })) };
    try { await createTransfer(payload); showSuccess("Transfer created"); navigate("/transfers"); } catch(err){ showError(err?.response?.data?.message || err.message); }
  };

  return (
    <Shell>
      <Card title="New Transfer">
        <form onSubmit={submit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">From Location *</label>
              <select className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none bg-white" value={fromLocationId} onChange={(e)=>setFrom(e.target.value)} required>
                <option value="">Select From Location</option>
                {locations.map(l=> <option key={l.id} value={l.id}>{l.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">To Location *</label>
              <select className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none bg-white" value={toLocationId} onChange={(e)=>setTo(e.target.value)} required>
                <option value="">Select To Location</option>
                {locations.map(l=> <option key={l.id} value={l.id}>{l.name}</option>)}
              </select>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Items</h3>
            <div className="space-y-4">
              {items.map((it, idx)=> (
                <div key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Product</label>
                    <select className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none bg-white" value={it.productId} onChange={(e)=>setRow(idx, "productId", e.target.value)}>
                      <option value="">Select Product</option>
                      {products.map(p=> <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                    <input type="number" step="0.001" className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none" placeholder="0.000" value={it.quantity} onChange={(e)=>setRow(idx, "quantity", e.target.value)} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Button type="button" onClick={addRow} variant="outline">+ Add Row</Button>
            </div>
          </div>
          
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button type="button" variant="secondary" onClick={() => navigate("/transfers")}>Cancel</Button>
            <Button type="submit">Create Transfer</Button>
          </div>
        </form>
      </Card>
    </Shell>
  );
}

