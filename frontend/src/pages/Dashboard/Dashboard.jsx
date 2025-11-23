import { useEffect, useState } from "react";
import Shell from "../../components/Shell.jsx";
import Card from "../../components/Card.jsx";
import Table from "../../components/Table.jsx";
import Loader from "../../components/Loader.jsx";
import EmptyState from "../../components/EmptyState.jsx";
import Chart from "../../components/Chart.jsx";

import { listProducts } from "../../api/products.js";
import { listWarehouses } from "../../api/warehouses.js";
import { lowStock, stockByWarehouse } from "../../api/stock.js";
import { listReceipts } from "../../api/receipts.js";
import { listDeliveries } from "../../api/deliveries.js";
import { exportProducts, exportStock, exportLedger } from "../../api/export.js";
import formatDate from "../../utils/formatDate.js";

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [low, setLow] = useState([]);
  const [stockValue, setStockValue] = useState(0);
  const [movements, setMovements] = useState([]);
  const [seriesIn, setSeriesIn] = useState([]);
  const [seriesOut, setSeriesOut] = useState([]);
  const [warehouseLevels, setWarehouseLevels] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const [{ data: p }, { data: w }, { data: l }] = await Promise.all([
          listProducts({ take: 100 }),
          listWarehouses(),
          lowStock(),
        ]);

        setProducts(p?.data?.items || []);
        setWarehouses(w?.data || []);
        setLow(l?.data || []);

        // Calculate stock value
        let total = 0;
        for (const wh of w?.data || []) {
          const { data } = await stockByWarehouse(wh.id);
          const items = data?.data || [];
          for (const it of items) {
            const qty = Number(it.quantity);
            const cost = Number(it.product?.costPrice || 0);
            total += qty * cost;
          }
        }
        setStockValue(total);

        // Recent movements
        const rec = await listReceipts().catch(() => ({ data: { data: [] } }));
        const del = await listDeliveries().catch(() => ({ data: { data: [] } }));

        const recent = [];
        (rec?.data?.data || []).slice(0, 5).forEach((r) =>
          recent.push({ type: "Receipt", ref: r.receiptNumber, at: r.createdAt })
        );
        (del?.data?.data || []).slice(0, 5).forEach((d) =>
          recent.push({ type: "Delivery", ref: d.deliveryNumber, at: d.createdAt })
        );
        setMovements(recent.sort((a, b) => new Date(b.at) - new Date(a.at)));

        // Chart data
        const dayKey = (iso) => new Date(iso).toISOString().slice(0, 10);
        const inAgg = {};
        const outAgg = {};

        (rec?.data?.data || []).forEach((r) => {
          const k = dayKey(r.createdAt);
          inAgg[k] =
            (inAgg[k] || 0) +
            (r.items?.reduce((s, i) => s + Number(i.quantity || 0), 0) || 0);
        });

        (del?.data?.data || []).forEach((d) => {
          const k = dayKey(d.createdAt);
          outAgg[k] =
            (outAgg[k] || 0) +
            (d.items?.reduce((s, i) => s + Number(i.quantity || 0), 0) || 0);
        });

        const keys = Array.from(
          new Set([...Object.keys(inAgg), ...Object.keys(outAgg)])
        ).sort();

        setSeriesIn(keys.map((k, i) => ({ x: i, y: inAgg[k] || 0 })));
        setSeriesOut(keys.map((k, i) => ({ x: i, y: outAgg[k] || 0 })));

        // Warehouse levels
        const levels = [];
        for (const wh of w?.data || []) {
          const { data } = await stockByWarehouse(wh.id);
          const items = data?.data || [];
          const sum = items.reduce((s, it) => s + Number(it.quantity || 0), 0);
          levels.push({ name: wh.name, qty: sum });
        }
        setWarehouseLevels(levels);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <Shell>
      {loading ? (
        <Loader />
      ) : (
        <div className="space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
            <p className="text-gray-600">Overview of your inventory</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Products</p>
                  <div className="text-4xl font-bold">{products.length}</div>
                </div>
                <div className="text-5xl opacity-20">📦</div>
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Warehouses</p>
                  <div className="text-4xl font-bold">{warehouses.length}</div>
                </div>
                <div className="text-5xl opacity-20">🏭</div>
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white border-0">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-yellow-100 text-sm">Low Stock</p>
                  <div className="text-4xl font-bold">{low.length}</div>
                </div>
                <div className="text-5xl opacity-20">⚠️</div>
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm">Stock Value</p>
                  <div className="text-4xl font-bold">${stockValue.toFixed(2)}</div>
                </div>
                <div className="text-5xl opacity-20">💰</div>
              </div>
            </Card>
          </div>

          {/* Recent Movements */}
          <Card title="Recent Movements">
            {movements.length === 0 ? (
              <EmptyState title="No recent movements" />
            ) : (
              <Table
                columns={[
                  { key: "type", title: "Type" },
                  { key: "ref", title: "Reference" },
                  {
                    key: "at",
                    title: "Date",
                    render: (r) => formatDate(r.at),
                  },
                ]}
                data={movements}
              />
            )}
          </Card>

          {/* Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card title="Incoming vs Outgoing">
              <div className="space-y-3">
                <Chart data={seriesIn} />
                <Chart data={seriesOut} />
              </div>
            </Card>

            <Card title="Stock per Warehouse">
              <div className="space-y-2">
                {warehouseLevels.map((l, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-24 text-sm">{l.name}</div>
                    <div className="flex-1 h-3 bg-gray-200 rounded">
                      <div
                        className="h-3 bg-blue-600 rounded"
                        style={{ width: `${Math.min(100, l.qty)}%` }}
                      />
                    </div>
                    <div className="text-sm">{l.qty}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Exports */}
          <Card title="Exports">
            <div className="flex gap-3">
              <button
                className="px-3 py-2 bg-gray-800 text-white rounded"
                onClick={async () => {
                  const { data } = await exportProducts();
                  const url = URL.createObjectURL(
                    new Blob([data], { type: "text/csv" })
                  );
                  const a = document.createElement("a");
                  a.href = url;
                  a.download = "products.csv";
                  a.click();
                  URL.revokeObjectURL(url);
                }}
              >
                Products CSV
              </button>

              <button
                className="px-3 py-2 bg-gray-800 text-white rounded"
                onClick={async () => {
                  const { data } = await exportStock();
                  const url = URL.createObjectURL(
                    new Blob([data], { type: "text/csv" })
                  );
                  const a = document.createElement("a");
                  a.href = url;
                  a.download = "stock.csv";
                  a.click();
                  URL.revokeObjectURL(url);
                }}
              >
                Stock CSV
              </button>

              <button
                className="px-3 py-2 bg-gray-800 text-white rounded"
                onClick={async () => {
                  const { data } = await exportLedger();
                  const url = URL.createObjectURL(
                    new Blob([data], { type: "text/csv" })
                  );
                  const a = document.createElement("a");
                  a.href = url;
                  a.download = "ledger.csv";
                  a.click();
                  URL.revokeObjectURL(url);
                }}
              >
                Ledger CSV
              </button>
            </div>
          </Card>
        </div>
      )}
    </Shell>
  );
}
