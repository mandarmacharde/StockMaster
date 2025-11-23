import { useEffect, useState } from "react";
import Shell from "../../components/Shell.jsx";
import Card from "../../components/Card.jsx";
import Table from "../../components/Table.jsx";
import Button from "../../components/Button.jsx";
import { listWarehouses } from "../../api/warehouses.js";
import { Link } from "react-router-dom";

export default function WarehouseList() {
  const [items, setItems] = useState([]);
  useEffect(() => { (async()=>{ const { data } = await listWarehouses(); setItems(data?.data || []); })(); }, []);
  return (
    <Shell>
      <Card title="Warehouses" actions={<Link to="/warehouses/new"><Button>New</Button></Link>}>
        <Table columns={[{ key: "id", title: "ID" }, { key: "name", title: "Name" }, { key: "actions", title: "Actions", render: (r)=> <Link className="text-blue-600" to={`/warehouses/${r.id}/locations`}>Locations</Link> }]} data={items} />
      </Card>
    </Shell>
  );
}

