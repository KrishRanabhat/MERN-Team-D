
import { useState } from "react";
import SellerLayout from "../../components/seller/SellerLayout";

const initialOrders = [
  {
    id: "ORD-25391",
    customer: "Sita Karki",
    product: "Cotton Kurta Set",
    date: "14 Dec 2026",
    total: 4000,
    status: "To pack",
  },
  {
    id: "ORD-25390",
    customer: "Anil Shrestha",
    product: "Wool Blend Coat",
    date: "13 Dec 2026",
    total: 1500,
    status: "Shipped",
  },
  {
    id: "ORD-25388",
    customer: "Maya Gurung",
    product: "Linen Top",
    date: "12 Dec 2026",
    total: 2400,
    status: "Delivered",
  },
  {
    id: "ORD-25385",
    customer: "Ramesh Thapa",
    product: "Denim Jeans",
    date: "11 Dec 2026",
    total: 3200,
    status: "Return requested",
  },
];

function SellerOrders({ onNavigate, onBack, onLogout }) {
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  function updateStatus(orderId, newStatus) {
    setOrders((previousOrders) =>
      previousOrders.map((order) =>
        order.id === orderId
          ? { ...order, status: newStatus }
          : order
      )
    );
  }

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.customer.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || order.status === filter;

    return matchesSearch && matchesFilter;
  });

  const statusStyle = {
    "To pack": "bg-pink-100 text-pink-800",
    Shipped: "bg-blue-100 text-blue-800",
    Delivered: "bg-green-100 text-green-800",
    "Return requested": "bg-red-100 text-red-800",
  };

  return (
    <SellerLayout activeItem="Orders" onNavigate={onNavigate} onBack={onBack} onLogout={onLogout}>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#783c70]">
          Order Management
        </h1>
        <p className="mt-2 text-gray-500">
          View and manage your customer orders.
        </p>
      </div>

      {/* Search and Filter */}
      <div className="mb-6 flex flex-wrap gap-4">
        <input
          type="text"
          placeholder="Search order ID or customer..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="w-full max-w-sm rounded-md border px-4 py-3 outline-none focus:border-purple-700"
        />

        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          className="rounded-md border px-4 py-3 outline-none focus:border-purple-700"
        >
          <option value="All">All Orders</option>
          <option value="To pack">To pack</option>
          <option value="Shipped">Shipped</option>
          <option value="Delivered">Delivered</option>
          <option value="Return requested">Return requested</option>
        </select>
      </div>

      {/* Orders Table */}
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="w-full min-w-[850px] text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-5 py-4">Order ID</th>
              <th className="px-5 py-4">Customer</th>
              <th className="px-5 py-4">Product</th>
              <th className="px-5 py-4">Date</th>
              <th className="px-5 py-4">Total</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Update Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredOrders.map((order) => (
              <tr key={order.id} className="border-t hover:bg-gray-50">
                <td className="px-5 py-4 font-semibold text-[#783c70]">
                  #{order.id}
                </td>
                <td className="px-5 py-4">{order.customer}</td>
                <td className="px-5 py-4">{order.product}</td>
                <td className="px-5 py-4">{order.date}</td>
                <td className="px-5 py-4">
                  NPR {order.total.toLocaleString()}
                </td>
                <td className="px-5 py-4">
                  <span className={`rounded-full px-3 py-1 text-xs ${statusStyle[order.status]}`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <select
                    value={order.status}
                    onChange={(event) =>
                      updateStatus(order.id, event.target.value)
                    }
                    className="rounded-md border p-2 text-xs"
                  >
                    <option>To pack</option>
                    <option>Shipped</option>
                    <option>Delivered</option>
                    <option>Return requested</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredOrders.length === 0 && (
          <p className="p-8 text-center text-gray-500">
            No orders found.
          </p>
        )}
      </div>
    </SellerLayout>
  );
}

export default SellerOrders;
