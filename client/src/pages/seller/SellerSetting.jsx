
import { useState } from "react";
import SellerLayout from "../../components/seller/SellerLayout";

const initialSettings = {
  storeName: "Poshak Fashion Store",
  ownerName: "Bhupin BK",
  email: "seller@gmail.com",
  phone: "9801234567",
  address: "Kathmandu, Nepal",
  description: "Quality clothing and fashion products.",

  bankName: "",
  accountHolder: "",
  accountNumber: "",
  branchName: "",

  emailNotifications: true,
  orderNotifications: true,
  stockNotifications: true,

  shippingFee: "100",
  returnDays: "7",
  returnPolicy: "Products can be returned within 7 days.",

  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

function SellerSettings({ onNavigate, onBack, onLogout }) {
  const [activeTab, setActiveTab] = useState("Store Profile");
  const [settings, setSettings] = useState(initialSettings);
  const [message, setMessage] = useState("");

  const tabs = [
    "Store Profile",
    "Account Settings",
    "Bank & Payment",
    "Notifications",
    "Shipping & Returns",
    "Security & Privacy",
  ];

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setSettings((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));

    setMessage("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (activeTab === "Security & Privacy") {
      if (settings.newPassword !== settings.confirmPassword) {
        setMessage("New password and confirmation do not match.");
        return;
      }

      if (
        settings.newPassword &&
        settings.newPassword.length < 8
      ) {
        setMessage("New password must contain at least 8 characters.");
        return;
      }
    }

    // Frontend demonstration only.
    // Later, settings will be saved through backend APIs.
    console.log("Updated Settings:", activeTab, settings);

    setMessage(`${activeTab} updated successfully!`);
  }

  function Field({ label, name, type = "text", value, placeholder }) {
    return (
      <div>
        <label
          htmlFor={name}
          className="mb-2 block text-sm font-medium text-gray-700"
        >
          {label}
        </label>

        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={handleChange}
          placeholder={placeholder || label}
          required
          className="w-full rounded-md border border-gray-300 px-4 py-3 outline-none focus:border-[#783c70]"
        />
      </div>
    );
  }

  function renderSection() {
    switch (activeTab) {
      case "Store Profile":
        return (
          <>
            <Field label="Store Name" name="storeName" value={settings.storeName} />
            <Field label="Owner Name" name="ownerName" value={settings.ownerName} />
            <Field label="Email Address" name="email" type="email" value={settings.email} />
            <Field label="Phone Number" name="phone" type="tel" value={settings.phone} />
            <Field label="Store Address" name="address" value={settings.address} />

            <div>
              <label htmlFor="description" className="mb-2 block text-sm font-medium">
                Store Description
              </label>
              <textarea
                id="description"
                name="description"
                value={settings.description}
                onChange={handleChange}
                rows="4"
                className="w-full rounded-md border border-gray-300 px-4 py-3 outline-none focus:border-[#783c70]"
              />
            </div>
          </>
        );

      case "Account Settings":
        return (
          <>
            <Field label="Account Name" name="ownerName" value={settings.ownerName} />
            <Field label="Login Email" name="email" type="email" value={settings.email} />
            <Field label="Contact Number" name="phone" type="tel" value={settings.phone} />
          </>
        );

      case "Bank & Payment":
        return (
          <>
            <Field label="Bank Name" name="bankName" value={settings.bankName} />
            <Field label="Account Holder Name" name="accountHolder" value={settings.accountHolder} />
            <Field label="Account Number" name="accountNumber" value={settings.accountNumber} />
            <Field label="Branch Name" name="branchName" value={settings.branchName} />
            <p className="text-sm text-gray-500">
              Bank details are currently stored only in frontend state.
              Do not enter real banking information in this demo.
            </p>
          </>
        );

      case "Notifications":
        return (
          <div className="space-y-5">
            {[
              ["emailNotifications", "Email Notifications", "Receive important updates through email."],
              ["orderNotifications", "New Order Notifications", "Get notified when customers place orders."],
              ["stockNotifications", "Low Stock Notifications", "Get alerts when product stock is low."],
            ].map(([name, label, description]) => (
              <label key={name} className="flex items-start gap-3">
                <input
                  type="checkbox"
                  name={name}
                  checked={settings[name]}
                  onChange={handleChange}
                  className="mt-1 accent-[#783c70]"
                />
                <span>
                  <span className="block font-medium text-gray-800">{label}</span>
                  <span className="text-sm text-gray-500">{description}</span>
                </span>
              </label>
            ))}
          </div>
        );

      case "Shipping & Returns":
        return (
          <>
            <Field
              label="Standard Shipping Fee (Rs.)"
              name="shippingFee"
              type="number"
              value={settings.shippingFee}
            />
            <Field
              label="Return Period (Days)"
              name="returnDays"
              type="number"
              value={settings.returnDays}
            />
            <div>
              <label htmlFor="returnPolicy" className="mb-2 block text-sm font-medium">
                Return Policy
              </label>
              <textarea
                id="returnPolicy"
                name="returnPolicy"
                value={settings.returnPolicy}
                onChange={handleChange}
                rows="4"
                className="w-full rounded-md border border-gray-300 px-4 py-3 outline-none focus:border-[#783c70]"
              />
            </div>
          </>
        );

      case "Security & Privacy":
        return (
          <>
            <Field
              label="Current Password"
              name="currentPassword"
              type="password"
              value={settings.currentPassword}
            />
            <Field
              label="New Password"
              name="newPassword"
              type="password"
              value={settings.newPassword}
            />
            <Field
              label="Confirm New Password"
              name="confirmPassword"
              type="password"
              value={settings.confirmPassword}
            />
            <p className="text-sm text-gray-500">
              Password changes are a frontend demonstration.
              Real password changes must be verified by the backend.
            </p>
          </>
        );

      default:
        return null;
    }
  }

  return (
    <SellerLayout
      activeItem="Settings"
      onNavigate={onNavigate}
      onBack={onBack}
      onLogout={onLogout}
    >
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#783c70]">
          Seller Settings
        </h1>
        <p className="mt-2 text-gray-500">
          Manage your store, account, payments and preferences.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[230px_1fr]">
        {/* Settings Navigation */}
        <div className="h-fit rounded-lg border bg-white p-3">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setActiveTab(tab);
                setMessage("");
              }}
              className={`mb-1 w-full rounded-md px-3 py-3 text-left text-sm font-medium transition ${
                activeTab === tab
                  ? "bg-[#783c70] text-white"
                  : "text-gray-600 hover:bg-purple-50 hover:text-[#783c70]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Settings Form */}
        <div className="rounded-lg border bg-white p-6 md:p-8">
          <h2 className="mb-2 text-xl font-semibold text-gray-800">
            {activeTab}
          </h2>

          <p className="mb-6 text-sm text-gray-500">
            Update your {activeTab.toLowerCase()} information.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {renderSection()}

            {message && (
              <p
                role="status"
                className={`rounded-md p-3 text-sm ${
                  message.includes("successfully")
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              className="rounded-md bg-[#783c70] px-6 py-3 font-medium text-white transition hover:bg-[#612e5b]"
            >
              Save Changes
            </button>
          </form>
        </div>
      </div>
    </SellerLayout>
  );
}

export default SellerSettings;
