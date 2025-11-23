import { useEffect, useState } from "react";
import Shell from "../../components/Shell.jsx";
import Card from "../../components/Card.jsx";
import Table from "../../components/Table.jsx";
import Button from "../../components/Button.jsx";
import EmptyState from "../../components/EmptyState.jsx";
import Loader from "../../components/Loader.jsx";
import { listProducts, deleteProduct } from "../../api/products.js";
import { Link } from "react-router-dom";
import { showError, showSuccess } from "../../utils/toast.js";

export default function ProductList() {
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);
  const [q, setQ] = useState("");

  const fetchData = async () => {
    setLoading(true);
    try {
      const { data } = await listProducts({ q, take: 200 });
      setItems(data?.data?.items || []);
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchData(); }, []);

  const remove = async (id) => {
    if (!confirm("Soft delete this product?")) return;
    try { await deleteProduct(id); showSuccess("Deleted"); fetchData(); } catch(err){ showError(err?.response?.data?.message || err.message); }
  };

  return (
    <Shell>
      <Card title="Products" actions={<div className="flex gap-2"><input className="border rounded px-2 py-1" placeholder="Search" value={q} onChange={(e)=>setQ(e.target.value)} /><Button onClick={fetchData}>Search</Button><Link to="/products/new"><Button>New</Button></Link></div>}>
        {loading ? <Loader /> : items.length === 0 ? <EmptyState title="No products" /> : (
          <Table columns={[
            { key: "id", title: "ID" },
            { key: "name", title: "Name" },
            { key: "sku", title: "SKU" },
            { key: "sellPrice", title: "Sell Price" },
            { key: "actions", title: "Actions", render: (r)=> (
              <div className="flex gap-2">
                <Link to={`/products/${r.id}/edit`} state={{ product: r }} className="text-blue-600">Edit</Link>
                <button onClick={()=>remove(r.id)} className="text-red-600">Delete</button>
                <Link to={`/stock/product/${r.id}`} className="text-gray-700">Stock</Link>
              </div>
            ) },
          ]} data={items} />
        )}
      </Card>
    </Shell>
  );
}

