
import SellerSidebar from "./SellerSidebar";
import SellerNavbar from "./SellerNavbar";

function SellerLayout({ children, activeItem = "Dashboard", onNavigate, onBack, onLogout }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <SellerSidebar activeItem={activeItem} onNavigate={onNavigate} />

      <div className="lg:ml-[225px]">
        <SellerNavbar
          onBack={onBack}
          onLogout={onLogout}
          onNavigate={onNavigate}
        />

        <main className="p-6 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

export default SellerLayout;
