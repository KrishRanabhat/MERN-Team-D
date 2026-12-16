
import { useEffect, useState } from "react";

const notifications = [
  {
    id: "new-order",
    title: "New order received",
    message: "Order #ORD-25391 is ready to pack.",
    page: "Orders",
  },
  {
    id: "low-stock",
    title: "Low stock alert",
    message: "Wool Blend Coat has 3 units remaining.",
    page: "Inventory",
  },
  {
    id: "new-review",
    title: "New customer review",
    message: "A customer recently reviewed one of your products.",
    page: "Reviews",
  },
];

const helpTopics = [
  { title: "Add a product", page: "Product" },
  { title: "Manage orders", page: "Orders" },
  { title: "Update product stock", page: "Inventory" },
  { title: "Change store settings", page: "Settings" },
];

function SellerNavbar({ onBack, onLogout, onNavigate }) {
  const [openPanel, setOpenPanel] = useState(null);
  const [readNotificationIds, setReadNotificationIds] = useState(() => {
    const savedIds = window.localStorage.getItem("poshak-read-notifications");
    return savedIds ? savedIds.split(",") : [];
  });

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === "Escape") setOpenPanel(null);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const unreadCount = notifications.filter(
    (notification) => !readNotificationIds.includes(notification.id)
  ).length;

  function saveReadNotificationIds(notificationIds) {
    setReadNotificationIds(notificationIds);
    window.localStorage.setItem(
      "poshak-read-notifications",
      notificationIds.join(",")
    );
  }

  function markAsRead(notificationId) {
    if (!readNotificationIds.includes(notificationId)) {
      saveReadNotificationIds([...readNotificationIds, notificationId]);
    }
  }

  function openNotification(notification) {
    markAsRead(notification.id);
    setOpenPanel(null);
    onNavigate?.(notification.page);
  }

  function openHelpTopic(page) {
    setOpenPanel(null);
    onNavigate?.(page);
  }

  return (
    <header className="flex h-[74px] items-center justify-between border-b border-[#eee8eb] bg-white px-7">
      <div className="flex items-center gap-4">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="rounded border border-[#eee8eb] px-3 py-2 text-sm font-medium text-[#6b4c62] hover:bg-[#faf7f9]"
            aria-label="Go back to the previous page"
          >
            ← Back
          </button>
        )}
        <div className="font-serif text-[26px] font-bold text-[#9f4385]">Poshak</div>
      </div>

      <div className="flex items-center gap-3 text-[11px] text-[#9a477f]">
        <div className="relative">
          <button
            type="button"
            onClick={() =>
              setOpenPanel((currentPanel) =>
                currentPanel === "notifications" ? null : "notifications"
              )
            }
            aria-expanded={openPanel === "notifications"}
            aria-controls="seller-notifications-panel"
            className="rounded px-2 py-2 hover:bg-[#faf7f9]"
          >
            Notifications
            {unreadCount > 0 && (
              <span className="ml-1 rounded-full bg-[#783c70] px-1.5 py-0.5 text-[10px] text-white">
                {unreadCount}
              </span>
            )}
          </button>
          {openPanel === "notifications" && (
            <section
              id="seller-notifications-panel"
              aria-labelledby="seller-notifications-title"
              className="absolute right-0 top-full z-50 mt-3 w-[min(90vw,24rem)] rounded-lg border border-[#eee8eb] bg-white p-4 text-left text-gray-700 shadow-xl"
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <h2
                  id="seller-notifications-title"
                  className="text-sm font-bold text-[#783c70]"
                >
                  Notifications
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    saveReadNotificationIds(notifications.map(({ id }) => id))
                  }
                  disabled={unreadCount === 0}
                  className="text-xs font-medium text-[#783c70] hover:underline disabled:text-gray-400 disabled:no-underline"
                >
                  Mark all read
                </button>
              </div>

              <ul className="space-y-2">
                {notifications.map((notification) => {
                  const isRead = readNotificationIds.includes(notification.id);

                  return (
                    <li key={notification.id}>
                      <button
                        type="button"
                        onClick={() => openNotification(notification)}
                        className={`w-full rounded-md p-3 text-left hover:bg-[#faf7f9] ${
                          isRead ? "bg-white" : "bg-[#faf7f9]"
                        }`}
                      >
                        <span className="flex items-center justify-between gap-2 text-sm font-semibold">
                          {notification.title}
                          {!isRead && (
                            <span
                              className="h-2 w-2 shrink-0 rounded-full bg-[#9a4383]"
                              aria-label="Unread"
                            />
                          )}
                        </span>
                        <span className="mt-1 block text-xs text-gray-600">
                          {notification.message}
                        </span>
                        <span className="mt-2 block text-[10px] text-[#783c70]">
                          View {notification.page.toLowerCase()}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <p className="mt-3 text-[10px] text-gray-500">
                Sample notifications for the frontend demo.
              </p>
            </section>
          )}
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() =>
              setOpenPanel((currentPanel) =>
                currentPanel === "help" ? null : "help"
              )
            }
            aria-expanded={openPanel === "help"}
            aria-controls="seller-help-panel"
            className="rounded px-2 py-2 hover:bg-[#faf7f9]"
          >
            Help
          </button>
          {openPanel === "help" && (
            <section
              id="seller-help-panel"
              aria-labelledby="seller-help-title"
              className="absolute right-0 top-full z-50 mt-3 w-[min(90vw,20rem)] rounded-lg border border-[#eee8eb] bg-white p-4 text-left text-gray-700 shadow-xl"
            >
              <h2
                id="seller-help-title"
                className="text-sm font-bold text-[#783c70]"
              >
                Seller help
              </h2>
              <p className="mt-1 text-xs text-gray-600">
                Choose a task to open the relevant dashboard section.
              </p>
              <ul className="mt-3 space-y-1">
                {helpTopics.map((topic) => (
                  <li key={topic.page}>
                    <button
                      type="button"
                      onClick={() => openHelpTopic(topic.page)}
                      className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-[#faf7f9] hover:text-[#783c70]"
                    >
                      {topic.title}
                    </button>
                  </li>
                ))}
              </ul>
              <p className="mt-3 border-t border-[#eee8eb] pt-3 text-[10px] text-gray-500">
                This demo help panel provides navigation shortcuts. Contact
                support will be connected later.
              </p>
            </section>
          )}
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="rounded border border-[#9a477f] px-3 py-1.5 font-semibold hover:bg-[#faf7f9]"
        >
          Log out
        </button>
      </div>
    </header>
  );
}

export default SellerNavbar;
