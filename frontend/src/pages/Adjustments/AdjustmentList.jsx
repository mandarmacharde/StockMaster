import { useEffect, useState } from "react";
import Shell from "../../components/Shell.jsx";
import Card from "../../components/Card.jsx";
import Table from "../../components/Table.jsx";
import Button from "../../components/Button.jsx";
import { Link } from "react-router-dom";
import { listAdjustments } from "../../api/adjustments.js";
import formatDate from "../../utils/formatDate.js";

export default function AdjustmentList() {
  const [items, setItems] = useState([]);
  useEffect(() => { (async()=>{ try { const { data } = await listAdjustments(); setItems(data?.data || []); } catch { setItems([]);} })(); }, []);
  return (
    <Shell>
      <Card title="Adjustments" actions={<Link to="/adjustments/new"><Button>New</Button></Link>}>
        <Table columns={[{ key: "adjustmentNumber", title: "Number" }, { key: "product", title: "Product", render: (r)=> r.product?.name }, { key: "location", title: "Location", render: (r)=> r.location?.name }, { key: "difference", title: "Difference" }, { key: "createdAt", title: "Date", render: (r)=> formatDate(r.createdAt) }]} data={items} />
      </Card>
    </Shell>
  );
}

