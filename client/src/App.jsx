
import { useEffect, useRef, useState } from "react";
import SellerDashboard from "./pages/seller/SellerDashboard";
import SellerOrders from "./pages/seller/SellerOrders";
import SellerProducts from "./pages/seller/SellerProducts";
import SellerRegistration from "./pages/seller/SellerRegistration"; 
import SellerInventory from "./pages/seller/SellerInventory";
import SellerCustomers from "./pages/seller/SellerCustomer";
import SellerReviews from "./pages/seller/SellerReview";
import SellerSettings from "./pages/seller/SellerSetting";
import SellerLogin from "./pages/seller/SellerLogin";

const appPages = new Set([
  "Login",
  "Registration",
  "Dashboard",
  "Orders",
  "Product",
  "Inventory",
  "Customers",
  "Reviews",
  "Settings",
]);

function getHistoryState(page) {
  return { poshakSellerApp: true, page };
}

function App() {
  const [activePage, setActivePage] = useState("Login");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const isAuthenticatedRef = useRef(false);

  useEffect(() => {
    window.history.replaceState(
      getHistoryState("Login"),
      "",
      window.location.href
    );

    function handlePopState(event) {
      const historyPage = event.state?.poshakSellerApp
        ? event.state.page
        : "Login";
      const nextPage = appPages.has(historyPage) ? historyPage : "Login";
      const isPublicPage = nextPage === "Login" || nextPage === "Registration";

      if (!isAuthenticatedRef.current && !isPublicPage) {
        window.history.replaceState(
          getHistoryState("Login"),
          "",
          window.location.href
        );
        setActivePage("Login");
        return;
      }

      setActivePage(nextPage);
    }

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  function navigateTo(page, replace = false) {
    if (!appPages.has(page) || page === activePage) return;

    const historyState = getHistoryState(page);
    if (replace) {
      window.history.replaceState(historyState, "", window.location.href);
    } else {
      window.history.pushState(historyState, "", window.location.href);
    }
    setActivePage(page);
  }

  function handleBack() {
    window.history.back();
  }

  function handleLogin() {
    isAuthenticatedRef.current = true;
    setIsAuthenticated(true);
    navigateTo("Dashboard", true);
  }

  function handleLogout() {
    isAuthenticatedRef.current = false;
    setIsAuthenticated(false);
    navigateTo("Login", true);
  }

  if (!isAuthenticated) {
    if (activePage === "Registration") {
      return <SellerRegistration onNavigate={navigateTo} />;
    }

    return (
      <SellerLogin
        onLogin={handleLogin}
        onRegister={() => navigateTo("Registration")}
      />
    );
  }

  if (activePage === "Orders") {
    return <SellerOrders onNavigate={navigateTo} onLogout={handleLogout} onBack={handleBack} />;
  }
  if (activePage === "Product") {
    return <SellerProducts onNavigate={navigateTo} onLogout={handleLogout} onBack={handleBack} />;
  }
  if (activePage === "Registration") {
    return <SellerRegistration onNavigate={navigateTo} />;
  }
  if (activePage === "Inventory") {
    return <SellerInventory onNavigate={navigateTo} onLogout={handleLogout} onBack={handleBack} />;
  }
  if (activePage === "Customers") {
    return <SellerCustomers onNavigate={navigateTo} onLogout={handleLogout} onBack={handleBack} />;
  }
  if (activePage === "Reviews") {
    return <SellerReviews onNavigate={navigateTo} onLogout={handleLogout} onBack={handleBack} />;
  }
  if (activePage === "Settings") {
    return <SellerSettings onNavigate={navigateTo} onLogout={handleLogout} onBack={handleBack} />;
  }

  return <SellerDashboard onNavigate={navigateTo} onLogout={handleLogout} />;
}

export default App;
