import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Shell from "../../components/Shell.jsx";
import Card from "../../components/Card.jsx";
import Table from "../../components/Table.jsx";
import { listLocations } from "../../api/locations.js";

export default function Locations() {
  const { id } = useParams();
  const [items, setItems] = useState([]);
  useEffect(() => { (async()=>{ const { data } = await listLocations({ warehouseId: id }); setItems(data?.data || []); })(); }, [id]);
  return (
    <Shell>
      <Card title={`Locations in Warehouse #${id}`} actions={<Link to={`/warehouses/${id}/locations/new`} className="text-blue-600">Add Location</Link>}>
        <Table columns={[{ key: "id", title: "ID" }, { key: "name", title: "Name" }, { key: "code", title: "Code" }]} data={items} />
      </Card>
    </Shell>
  );
}

