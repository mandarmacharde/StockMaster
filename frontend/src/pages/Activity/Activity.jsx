import { useEffect, useState } from "react";
import Shell from "../../components/Shell.jsx";
import Card from "../../components/Card.jsx";
import Table from "../../components/Table.jsx";
import { listActivity } from "../../api/activity.js";
import formatDate from "../../utils/formatDate.js";

export default function Activity() {
  const [items, setItems] = useState([]);
  useEffect(() => { (async()=>{ const { data } = await listActivity(); setItems(data?.data || []); })(); }, []);
  return (
    <Shell>
      <Card title="Activity Log">
        <Table columns={[
          { key: "createdAt", title: "Date", render: (r)=> formatDate(r.createdAt) },
          { key: "moveType", title: "Type" },
          { key: "product", title: "Product", render: (r)=> r.product?.name },
          { key: "qty", title: "Qty" },
          { key: "fromLocation", title: "From", render: (r)=> r.fromLocation?.name },
          { key: "toLocation", title: "To", render: (r)=> r.toLocation?.name },
        ]} data={items} />
      </Card>
    </Shell>
  );
}
