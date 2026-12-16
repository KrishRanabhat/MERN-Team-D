
import SellerSidebar from "../../components/seller/SellerSidebar";
import SellerNavbar from "../../components/seller/SellerNavbar";

function SellerDashboard({ onNavigate, onLogout }) {
  const stats = [
    { label: "Total Orders", value: "128", change: "+12% from last month", positive: true },
    { label: "Total Revenue", value: "NPR 245,800", change: "+18% from last month", positive: true },
    { label: "Customers", value: "432", change: "+9% from last month", positive: true },
    { label: "Avg. Rating", value: "4.7 / 5", change: "+0.2 from last month", positive: false },
  ];

  const orders = [
    ["#ORD-25391", "Sita Karki", "Rs. 4,000", "To pack", "purple"],
    ["#ORD-25390", "Anil Shrestha", "Rs. 1,500", "Shipped", "blue"],
    ["#ORD-25388", "Maya Gurung", "Rs. 2,400", "Deliverd", "green"],
    ["#ORD-25385", "Ramesh Thapa", "Rs. 3,200", "Return requested", "red"],
  ];

  const statusStyles = {
    purple: "bg-[#dfb5d5] text-[#6f4770]",
    blue: "bg-[#c9dff1] text-[#4b6d91]",
    green: "bg-[#cae7cf] text-[#557e60]",
    red: "bg-[#f1bbc1] text-[#944b58]",
  };

  return (
    <div className="min-h-screen bg-white font-serif text-[#4e4549]">
      <SellerSidebar activeItem="Dashboard" onNavigate={onNavigate} />

      <div className="lg:ml-[225px]">
        <SellerNavbar onLogout={onLogout} onNavigate={onNavigate} />

        <main className="px-5 pb-16 pt-8 lg:px-11">
          <div className="mb-5 flex items-center justify-between">
            <h1 className="text-[24px] font-bold text-[#9a4383]">Welcome Back</h1>
            <button
              type="button"
              onClick={() => onNavigate?.("Product")}
              className="rounded-[3px] bg-gradient-to-r from-[#704460] to-[#9d4b80] px-4 py-2.5 text-[11px] font-bold text-white shadow-sm"
            >
              + Add New Product
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <section
                key={stat.label}
                className="rounded-[5px] border border-[#eee8eb] px-5 py-4 shadow-[0_2px_8px_rgba(80,50,65,0.04)]"
              >
                <p className="text-[13px] font-bold text-[#8a807f]">{stat.label}</p>
                <p className="mt-1 text-[22px] font-bold leading-tight text-[#74405f]">{stat.value}</p>
                <p className={`mt-1 text-[11px] ${stat.positive ? "text-[#8b4a7c]" : "text-[#b18a58]"}`}>
                  {stat.change}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,3fr)_minmax(220px,1fr)]">
            <section className="rounded-[5px] border border-[#eee8eb] px-5 py-5 shadow-[0_2px_8px_rgba(80,50,65,0.04)]">
              <h2 className="mb-4 text-[17px] font-bold text-[#74405f]">Recent Orders</h2>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] border-collapse text-left text-[12px]">
                  <thead>
                    <tr className="border-b border-[#eee8eb] text-[#77706f]">
                      <th className="pb-2 font-bold">Order</th>
                      <th className="pb-2 font-bold">Customer</th>
                      <th className="pb-2 font-bold">Total</th>
                      <th className="pb-2 font-bold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map(([order, customer, total, status, style]) => (
                      <tr key={order} className="border-b border-[#eee8eb] last:border-b-0">
                        <td className="py-2.5 text-[#9b477f]">{order}</td>
                        <td className="py-2.5 text-[#9b477f]">{customer}</td>
                        <td className="py-2.5 text-[#9b477f]">{total}</td>
                        <td className="py-2.5">
                          <span className={`rounded-full px-2 py-1 text-[10px] ${statusStyles[style]}`}>
                            {status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="rounded-[5px] border border-[#eee8eb] px-5 py-5 shadow-[0_2px_8px_rgba(80,50,65,0.04)]">
              <h2 className="mb-4 text-[17px] font-bold text-[#74405f]">Low Stock</h2>
              <div className="space-y-3 text-[12px]">
                <p className="flex justify-between gap-2 text-[#9b477f]">
                  <span>Wool Blend Coat</span>
                  <span className="text-[#bd6c58]">3 left</span>
                </p>
                <p className="flex justify-between gap-2 text-[#9b477f]">
                  <span>Cotton Kurta Set</span>
                  <span className="text-[#bd6c58]">6 left</span>
                </p>
                <p className="flex justify-between gap-2 text-[#9b477f]">
                  <span>Linen Top</span>
                  <span className="text-[#bd6c58]">8 left</span>
                </p>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}

export default SellerDashboard;
