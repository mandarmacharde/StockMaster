import { useState } from "react";
import Shell from "../../components/Shell.jsx";
import Card from "../../components/Card.jsx";
import Button from "../../components/Button.jsx";
import { createWarehouse } from "../../api/warehouses.js";
import { showError, showSuccess } from "../../utils/toast.js";
import { useNavigate } from "react-router-dom";

export default function AddWarehouse() {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const navigate = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    if (!name) return showError("Name required");
    try { await createWarehouse({ name, code }); showSuccess("Warehouse created"); navigate("/warehouses"); } catch(err){ showError(err?.response?.data?.message || err.message); }
  };
  return (
    <Shell>
      <Card title="New Warehouse">
        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input className="border rounded px-3 py-2" placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)} />
          <input className="border rounded px-3 py-2" placeholder="Code" value={code} onChange={(e)=>setCode(e.target.value)} />
          <div className="col-span-1 md:col-span-2"><Button type="submit">Create</Button></div>
        </form>
      </Card>
    </Shell>
  );
}

