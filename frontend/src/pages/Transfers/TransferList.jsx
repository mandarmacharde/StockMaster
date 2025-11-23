import Shell from "../../components/Shell.jsx";
import Card from "../../components/Card.jsx";
import Table from "../../components/Table.jsx";
import Button from "../../components/Button.jsx";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { listTransfers } from "../../api/transfers.js";
import formatDate from "../../utils/formatDate.js";

export default function TransferList() {
  const [items, setItems] = useState([]);
  useEffect(() => { (async()=>{ try { const { data } = await listTransfers(); setItems(data?.data || []); } catch { setItems([]);} })(); }, []);
  return (
    <Shell>
      <Card title="Transfers" actions={<Link to="/transfers/new"><Button>New</Button></Link>}>
        <Table columns={[{ key: "transferNumber", title: "Number" }, { key: "status", title: "Status" }, { key: "createdAt", title: "Date", render: (r)=> formatDate(r.createdAt) }, { key: "actions", title: "Actions", render: (r)=> <Link to={`/transfers/${r.id}`} className="text-blue-600">View</Link> }]} data={items} />
      </Card>
    </Shell>
  );
}

