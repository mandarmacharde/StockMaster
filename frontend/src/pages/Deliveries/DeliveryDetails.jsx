import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Shell from "../../components/Shell.jsx";
import Card from "../../components/Card.jsx";
import Table from "../../components/Table.jsx";
import Button from "../../components/Button.jsx";
import { getDelivery, validateDelivery } from "../../api/deliveries.js";
import { showError, showSuccess } from "../../utils/toast.js";
import formatDate from "../../utils/formatDate.js";

export default function DeliveryDetails() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const fetch = async () => { try { const { data } = await getDelivery(id); setData(data?.data || null); } catch { setData(null);} };
  useEffect(() => { fetch(); }, [id]);
  const validate = async () => { try { await validateDelivery(id); showSuccess("Validated"); fetch(); } catch(err){ showError(err?.response?.data?.message || err.message); } };
  if (!data) return <Shell><Card title="Delivery"><div>Loading...</div></Card></Shell>;
  return (
    <Shell>
      <Card title={`Delivery ${data.deliveryNumber || id}`} actions={<Button onClick={validate} disabled={data.status === "Done"}>Validate</Button>}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>Status: {data.status}</div>
          <div>Date: {formatDate(data.createdAt)}</div>
        </div>
        <Table columns={[{ key: "product", title: "Product", render: (r)=> r.product?.name }, { key: "location", title: "Location", render: (r)=> r.location?.name }, { key: "quantity", title: "Qty" }]} data={data.items || []} />
      </Card>
    </Shell>
  );
}

