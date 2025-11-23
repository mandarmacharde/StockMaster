import Shell from "../../components/Shell.jsx";
import Card from "../../components/Card.jsx";
import Table from "../../components/Table.jsx";
import Button from "../../components/Button.jsx";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { listDeliveries } from "../../api/deliveries.js";
import formatDate from "../../utils/formatDate.js";

export default function DeliveryList() {
  const [items, setItems] = useState([]);
  useEffect(() => { (async()=>{ try { const { data } = await listDeliveries(); setItems(data?.data || []); } catch { setItems([]);} })(); }, []);
  return (
    <Shell>
      <Card title="Deliveries" actions={<Link to="/deliveries/new"><Button>New</Button></Link>}>
        <Table columns={[{ key: "deliveryNumber", title: "Number" }, { key: "status", title: "Status" }, { key: "createdAt", title: "Date", render: (r)=> formatDate(r.createdAt) }, { key: "actions", title: "Actions", render: (r)=> <Link to={`/deliveries/${r.id}`} className="text-blue-600">View</Link> }]} data={items} />
      </Card>
    </Shell>
  );
}

