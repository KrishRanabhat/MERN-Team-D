
const menuItems = [
  "Dashboard",
  "Product",
  "Orders",
  "Inventory",
  "Customers",
  "Reviews",
  "Settings",
];

function SellerSidebar({ activeItem = "Dashboard", onNavigate }) {
  return (
    <aside className="fixed left-0 top-0 hidden h-screen w-[225px] border-r border-[#eee8eb] bg-white pt-[116px] lg:block">
      <nav className="flex flex-col">
        {menuItems.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onNavigate?.(item)}
            className={`flex h-12 w-full items-center pl-[68px] text-left text-[20px] font-serif tracking-[0.04em] transition-colors ${
              item === activeItem
                ? "bg-[#6f3767] text-white"
                : "text-[#6b4c62] hover:bg-[#faf7f9]"
            }`}
          >
            {item}
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default SellerSidebar;
