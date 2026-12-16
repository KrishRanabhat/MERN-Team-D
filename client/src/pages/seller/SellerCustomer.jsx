
import { useState } from "react";
import SellerLayout from "../../components/seller/SellerLayout";

const initialCustomers = [
  {
    id: 1,
    name: "Sita Karki",
    email: "sita.karki@gmail.com",
    phone: "9801234567",
    orders: 5,
    totalSpent: 12500,
    lastOrder: "14 Dec 2026",
  },
  {
    id: 2,
    name: "Anil Shrestha",
    email: "anil.shrestha@gmail.com",
    phone: "9812345678",
    orders: 3,
    totalSpent: 8500,
    lastOrder: "13 Dec 2026",
  },
  {
    id: 3,
    name: "Maya Gurung",
    email: "maya.gurung@gmail.com",
    phone: "9823456789",
    orders: 7,
    totalSpent: 18700,
    lastOrder: "12 Dec 2026",
  },
  {
    id: 4,
    name: "Ramesh Thapa",
    email: "ramesh.thapa@gmail.com",
    phone: "9845678901",
    orders: 2,
    totalSpent: 4200,
    lastOrder: "11 Dec 2026",
  },
  {
    id: 5,
    name: "Nisha Adhikari",
    email: "nisha.adhikari@gmail.com",
    phone: "9861234567",
    orders: 4,
    totalSpent: 9600,
    lastOrder: "10 Dec 2026",
  },
];

function SellerCustomers({ onNavigate, onBack, onLogout }) {
  const [customers] = useState(initialCustomers);
  const [search, setSearch] = useState("");

  const filteredCustomers = customers.filter((customer) => {
    const searchText = search.toLowerCase();

    return (
      customer.name.toLowerCase().includes(searchText) ||
      customer.email.toLowerCase().includes(searchText) ||
      customer.phone.includes(searchText)
    );
  });

  const totalOrders = customers.reduce(
    (total, customer) => total + customer.orders,
    0
  );

  const totalRevenue = customers.reduce(
    (total, customer) => total + customer.totalSpent,
    0
  );

  return (
    <SellerLayout activeItem="Customers" onNavigate={onNavigate} onBack={onBack} onLogout={onLogout}>
      {/* Page Heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#783c70]">
          Customer Management
        </h1>

        <p className="mt-2 text-gray-500">
          View and manage customers who purchased from your store.
        </p>
      </div>

      {/* Customer Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border bg-white p-5">
          <p className="text-sm text-gray-500">Total Customers</p>
          <h2 className="mt-2 text-2xl font-bold">
            {customers.length}
          </h2>
        </div>

        <div className="rounded-lg border bg-white p-5">
          <p className="text-sm text-gray-500">Total Orders</p>
          <h2 className="mt-2 text-2xl font-bold text-blue-700">
            {totalOrders}
          </h2>
        </div>

        <div className="rounded-lg border bg-white p-5">
          <p className="text-sm text-gray-500">Customer Revenue</p>
          <h2 className="mt-2 text-2xl font-bold text-green-700">
            NPR {totalRevenue.toLocaleString()}
          </h2>
        </div>
      </div>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          aria-label="Search customers by name, email or phone"
          placeholder="Search customer by name, email or phone..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="w-full max-w-md rounded-md border px-4 py-3 outline-none focus:border-purple-700"
        />
      </div>

      {/* Customers Table */}
      <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-5 py-4">Customer</th>
              <th className="px-5 py-4">Contact</th>
              <th className="px-5 py-4">Phone</th>
              <th className="px-5 py-4">Total Orders</th>
              <th className="px-5 py-4">Total Spent</th>
              <th className="px-5 py-4">Last Order</th>
            </tr>
          </thead>

          <tbody>
            {filteredCustomers.map((customer) => (
              <tr
                key={customer.id}
                className="border-t hover:bg-gray-50"
              >
                <td className="px-5 py-4 font-semibold text-[#783c70]">
                  {customer.name}
                </td>

                <td className="px-5 py-4">
                  {customer.email}
                </td>

                <td className="px-5 py-4">
                  {customer.phone}
                </td>

                <td className="px-5 py-4">
                  {customer.orders}
                </td>

                <td className="px-5 py-4 font-medium">
                  NPR {customer.totalSpent.toLocaleString()}
                </td>

                <td className="px-5 py-4">
                  {customer.lastOrder}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredCustomers.length === 0 && (
          <p className="p-8 text-center text-gray-500">
            No customers found.
          </p>
        )}
      </div>
    </SellerLayout>
  );
}

export default SellerCustomers;
