import { useEffect, useState } from "react";
import Shell from "../../components/Shell.jsx";
import Card from "../../components/Card.jsx";
import Table from "../../components/Table.jsx";
import Button from "../../components/Button.jsx";
import { listReceipts } from "../../api/receipts.js";
import { Link } from "react-router-dom";
import formatDate from "../../utils/formatDate.js";

export default function ReceiptList() {
  const [items, setItems] = useState([]);
  useEffect(() => { (async()=>{ const { data } = await listReceipts(); setItems(data?.data || []); })(); }, []);
  return (
    <Shell>
      <Card title="Receipts" actions={<Link to="/receipts/new"><Button>New</Button></Link>}>
        <Table columns={[{ key: "receiptNumber", title: "Number" }, { key: "status", title: "Status" }, { key: "createdAt", title: "Date", render: (r)=> formatDate(r.createdAt) }, { key: "actions", title: "Actions", render: (r)=> <Link to={`/receipts/${r.id}`} className="text-blue-600">View</Link> }]} data={items} />
      </Card>
    </Shell>
  );
}

