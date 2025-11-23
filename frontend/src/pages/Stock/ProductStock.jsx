import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Shell from "../../components/Shell.jsx";
import Card from "../../components/Card.jsx";
import Table from "../../components/Table.jsx";
import { stockByProduct } from "../../api/stock.js";

export default function ProductStock() {
  const { id } = useParams();
  const [items, setItems] = useState([]);
  useEffect(() => { (async()=>{ const { data } = await stockByProduct(id); setItems(data?.data || []); })(); }, [id]);
  return (
    <Shell>
      <Card title={`Stock for Product #${id}`}>
        <Table columns={[{ key: "location", title: "Location", render: (r)=> r.location?.name }, { key: "quantity", title: "Qty" }]} data={items} />
      </Card>
    </Shell>
  );
}

