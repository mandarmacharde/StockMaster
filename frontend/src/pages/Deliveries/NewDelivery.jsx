import { useEffect, useState } from "react";
import Shell from "../../components/Shell.jsx";
import Card from "../../components/Card.jsx";
import Button from "../../components/Button.jsx";
import Loader from "../../components/Loader.jsx";
import { listProducts } from "../../api/products.js";
import { listWarehouses } from "../../api/warehouses.js";
import { listLocations } from "../../api/locations.js";
import { createDelivery } from "../../api/deliveries.js";
import { showError, showSuccess } from "../../utils/toast.js";
import { useNavigate } from "react-router-dom";

export default function NewDelivery() {
  const [products, setProducts] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [locations, setLocations] = useState([]);
  const [warehouseId, setWarehouseId] = useState("");
  const [customerId, setCustomerId] = useState("");
  const [notes, setNotes] = useState("");
  const [items, setItems] = useState([{ productId: "", locationId: "", quantity: 0 }]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const [p, w] = await Promise.all([listProducts({ take: 200 }), listWarehouses()]);
        setProducts(p?.data?.data?.items || []);
        setWarehouses(w?.data?.data || []);
      } catch (err) {
        showError(err?.response?.data?.message || "Failed to load data");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  useEffect(() => {
    if (!warehouseId) {
      setLocations([]);
      return;
    }
    (async () => {
      try {
        const { data } = await listLocations({ warehouseId });
        setLocations(data?.data || []);
      } catch (err) {
        showError(err?.response?.data?.message || "Failed to load locations");
      }
    })();
  }, [warehouseId]);

  const addRow = () => setItems(prev => [...prev, { productId: "", locationId: "", quantity: 0 }]);
  const setRow = (idx, k, v) => setItems(prev => prev.map((it,i)=> i===idx ? { ...it, [k]: v } : it));
  const submit = async (e) => {
    e.preventDefault();
    if (!warehouseId) return showError("Warehouse required");
    const payload = { warehouseId: Number(warehouseId), customerId: customerId ? Number(customerId) : null, notes, items: items.map(it=> ({ productId: Number(it.productId), locationId: Number(it.locationId), quantity: Number(it.quantity) })) };
    try { await createDelivery(payload); showSuccess("Delivery created"); navigate("/deliveries"); } catch(err){ showError(err?.response?.data?.message || err.message); }
  };

  if (loading) {
    return (
      <Shell>
        <Card title="New Delivery">
          <Loader />
        </Card>
      </Shell>
    );
  }

  return (
    <Shell>
      <Card title="New Delivery">
        <form onSubmit={submit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Warehouse *</label>
              <select className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none bg-white" value={warehouseId} onChange={(e)=>setWarehouseId(e.target.value)} required>
                <option value="">Select Warehouse</option>
                {warehouses.map(w=> <option key={w.id} value={w.id}>{w.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Customer ID</label>
              <input className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none" placeholder="Optional" value={customerId} onChange={(e)=>setCustomerId(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
              <input className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none" placeholder="Optional notes" value={notes} onChange={(e)=>setNotes(e.target.value)} />
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Items</h3>
            <div className="space-y-4">
              {items.map((it, idx)=> (
                <div key={idx} className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Product</label>
                    <select className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none bg-white" value={it.productId} onChange={(e)=>setRow(idx, "productId", e.target.value)}>
                      <option value="">Select Product</option>
                      {products.map(p=> <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                    <select className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none bg-white" value={it.locationId} onChange={(e)=>setRow(idx, "locationId", e.target.value)}>
                      <option value="">Select Location</option>
                      {locations.map(l=> <option key={l.id} value={l.id}>{l.name}</option>)}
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
            <Button type="button" variant="secondary" onClick={() => navigate("/deliveries")}>Cancel</Button>
            <Button type="submit">Create Delivery</Button>
          </div>
        </form>
      </Card>
    </Shell>
  );
}

