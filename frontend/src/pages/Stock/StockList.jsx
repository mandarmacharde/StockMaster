import { useEffect, useState } from "react";
import Shell from "../../components/Shell.jsx";
import Card from "../../components/Card.jsx";
import Table from "../../components/Table.jsx";
import EmptyState from "../../components/EmptyState.jsx";
import Loader from "../../components/Loader.jsx";
import { lowStock } from "../../api/stock.js";

export default function StockList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { (async()=>{ try{ const { data } = await lowStock(); setItems(data?.data || []);} finally{ setLoading(false);} })(); }, []);
  return (
    <Shell>
      <Card title="Low Stock">
        {loading ? <Loader /> : items.length === 0 ? <EmptyState title="No low stock" /> : (
          <Table columns={[{ key: "product", title: "Product", render: (r)=> r.product?.name }, { key: "location", title: "Location", render: (r)=> r.location?.name }, { key: "quantity", title: "Qty" }]} data={items} />
        )}
      </Card>
    </Shell>
  );
}

