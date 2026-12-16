
import { useState } from "react";

const steps = [
  "Business Information",
  "Documents",
  "Bank & Payout",
  "Review",
  "Done",
];

function SellerRegistration({ onNavigate }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    businessName: "",
    businessType: "",
    ownerName: "",
    email: "",
    phone: "",
    storeName: "",
    address: "",
    city: "",
    panVat: "",
    description: "",
    registrationDocument: null,
    panDocument: null,
    bankName: "",
    accountHolder: "",
    accountNumber: "",
    branchName: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));

    setError("");
  };

  const validateStep = () => {
    if (currentStep === 1) {
      const requiredFields = [
        "businessName",
        "businessType",
        "ownerName",
        "email",
        "phone",
        "storeName",
        "address",
        "city",
        "panVat",
      ];

      const missingField = requiredFields.some(
        (field) => !formData[field].trim()
      );

      if (missingField) {
        setError("Please fill in all required business information.");
        return false;
      }

      if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
        setError("Please enter a valid email address.");
        return false;
      }

      return true;
    }

    if (currentStep === 2) {
      if (!formData.registrationDocument || !formData.panDocument) {
        setError("Please upload both required documents.");
        return false;
      }

      return true;
    }

    if (currentStep === 3) {
      const requiredFields = [
        "bankName",
        "accountHolder",
        "accountNumber",
        "branchName",
      ];

      if (requiredFields.some((field) => !formData[field].trim())) {
        setError("Please complete all bank and payout fields.");
        return false;
      }

      return true;
    }

    return true;
  };

  const handleNext = () => {
    if (!validateStep()) return;

    setError("");
    setCurrentStep((prev) => Math.min(prev + 1, 4));
  };

  const handleBack = () => {
    setError("");
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Frontend demonstration only.
    // We will connect this form to MongoDB through the backend later.
    console.log("Seller Registration Data:", formData);

    setCurrentStep(5);
    setError("");
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#783c70] focus:ring-1 focus:ring-[#783c70]";

  const labelClass = "mb-2 block text-sm font-medium text-gray-700";

  const renderInput = (label, name, type = "text", required = true) => (
    <div>
      <label htmlFor={name} className={labelClass}>
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        id={name}
        name={name}
        value={formData[name]}
        onChange={handleChange}
        required={required}
        className={inputClass}
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#faf7f9] px-4 py-10">
      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-6 shadow-md md:p-10">

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-[#783c70]">
            POSHAK
          </h1>
          <h2 className="mt-3 text-2xl font-semibold text-gray-800">
            Seller Registration
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Register your business and start selling with POSHAK.
          </p>
        </div>

        {/* Step Indicator */}
        <div className="mb-10 flex items-start justify-between">
          {steps.map((step, index) => {
            const stepNumber = index + 1;
            const completed = currentStep > stepNumber;
            const active = currentStep === stepNumber;

            return (
              <div
                key={step}
                className="flex flex-1 flex-col items-center text-center"
              >
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold ${
                    completed
                      ? "bg-green-600 text-white"
                      : active
                      ? "bg-[#783c70] text-white"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {completed ? "✓" : stepNumber}
                </div>

                <p className="mt-2 hidden text-xs text-gray-600 sm:block">
                  {step}
                </p>
              </div>
            );
          })}
        </div>

        {error && (
          <div className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-600" role="alert">
            {error}
          </div>
        )}

        {/* Step 1: Business Information */}
        {currentStep === 1 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleNext();
            }}
          >
            <h3 className="mb-6 text-xl font-semibold text-gray-800">
              Business Information
            </h3>

            <div className="grid gap-5 md:grid-cols-2">
              {renderInput("Business Name", "businessName")}

              <div>
                <label htmlFor="businessType" className={labelClass}>
                  Business Type *
                </label>
                <select
                  id="businessType"
                  name="businessType"
                  value={formData.businessType}
                  onChange={handleChange}
                  className={inputClass}
                  required
                >
                  <option value="">Select business type</option>
                  <option value="Individual">Individual</option>
                  <option value="Partnership">Partnership</option>
                  <option value="Company">Company</option>
                </select>
              </div>

              {renderInput("Owner Name", "ownerName")}
              {renderInput("Email Address", "email", "email")}
              {renderInput("Phone Number", "phone", "tel")}
              {renderInput("Store Name", "storeName")}
              {renderInput("City", "city")}
              {renderInput("PAN / VAT Number", "panVat")}
            </div>

            <div className="mt-5">
              {renderInput("Business Address", "address")}
            </div>

            <div className="mt-5">
              <label htmlFor="description" className={labelClass}>
                Business Description
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                className={inputClass}
                placeholder="Tell us about your clothing business..."
              />
            </div>

            <div className="mt-8 flex justify-end">
              <button
                type="submit"
                className="rounded-lg bg-[#783c70] px-7 py-3 font-semibold text-white hover:bg-[#63305c]"
              >
                Continue
              </button>
            </div>
          </form>
        )}

        {/* Step 2: Documents */}
        {currentStep === 2 && (
          <div>
            <h3 className="mb-6 text-xl font-semibold text-gray-800">
              Upload Business Documents
            </h3>

            <div className="space-y-6">
              <div>
                <label htmlFor="registrationDocument" className={labelClass}>
                  Business Registration Certificate *
                </label>
                <input
                  type="file"
                  id="registrationDocument"
                  name="registrationDocument"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleChange}
                  className={inputClass}
                />
                {formData.registrationDocument && (
                  <p className="mt-2 text-sm text-green-600">
                    Selected: {formData.registrationDocument.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="panDocument" className={labelClass}>
                  PAN / VAT Certificate *
                </label>
                <input
                  type="file"
                  id="panDocument"
                  name="panDocument"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleChange}
                  className={inputClass}
                />
                {formData.panDocument && (
                  <p className="mt-2 text-sm text-green-600">
                    Selected: {formData.panDocument.name}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-8 flex justify-between">
              <button
                type="button"
                onClick={handleBack}
                className="rounded-lg border border-gray-300 px-7 py-3 text-gray-700"
              >
                Back
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="rounded-lg bg-[#783c70] px-7 py-3 font-semibold text-white hover:bg-[#63305c]"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Bank and Payout */}
        {currentStep === 3 && (
          <div>
            <h3 className="mb-6 text-xl font-semibold text-gray-800">
              Bank and Payout Information
            </h3>

            <div className="grid gap-5 md:grid-cols-2">
              {renderInput("Bank Name", "bankName")}
              {renderInput("Account Holder Name", "accountHolder")}
              {renderInput("Account Number", "accountNumber")}
              {renderInput("Branch Name", "branchName")}
            </div>

            <div className="mt-8 flex justify-between">
              <button
                type="button"
                onClick={handleBack}
                className="rounded-lg border border-gray-300 px-7 py-3 text-gray-700"
              >
                Back
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="rounded-lg bg-[#783c70] px-7 py-3 font-semibold text-white hover:bg-[#63305c]"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Review */}
        {currentStep === 4 && (
          <div>
            <h3 className="mb-6 text-xl font-semibold text-gray-800">
              Review Your Application
            </h3>

            <div className="space-y-6">
              <section className="rounded-lg bg-gray-50 p-5">
                <h4 className="mb-4 font-semibold text-[#783c70]">
                  Business Information
                </h4>

                {[
                  ["Business Name", formData.businessName],
                  ["Business Type", formData.businessType],
                  ["Owner Name", formData.ownerName],
                  ["Email", formData.email],
                  ["Phone", formData.phone],
                  ["Store Name", formData.storeName],
                  ["Address", formData.address],
                  ["City", formData.city],
                  ["PAN / VAT", formData.panVat],
                  ["Description", formData.description || "Not provided"],
                ].map(([label, value]) => (
                  <p key={label} className="mb-2 text-sm text-gray-700">
                    <strong>{label}:</strong> {value}
                  </p>
                ))}
              </section>

              <section className="rounded-lg bg-gray-50 p-5">
                <h4 className="mb-4 font-semibold text-[#783c70]">
                  Documents
                </h4>
                <p className="mb-2 text-sm text-gray-700">
                  <strong>Registration:</strong>{" "}
                  {formData.registrationDocument?.name}
                </p>
                <p className="text-sm text-gray-700">
                  <strong>PAN / VAT:</strong>{" "}
                  {formData.panDocument?.name}
                </p>
              </section>

              <section className="rounded-lg bg-gray-50 p-5">
                <h4 className="mb-4 font-semibold text-[#783c70]">
                  Bank Information
                </h4>
                <p className="mb-2 text-sm text-gray-700">
                  <strong>Bank:</strong> {formData.bankName}
                </p>
                <p className="mb-2 text-sm text-gray-700">
                  <strong>Account Holder:</strong> {formData.accountHolder}
                </p>
                <p className="mb-2 text-sm text-gray-700">
                  <strong>Account Number:</strong>{" "}
                  {"•".repeat(Math.max(0, formData.accountNumber.length - 4))}
                  {formData.accountNumber.slice(-4)}
                </p>
                <p className="text-sm text-gray-700">
                  <strong>Branch:</strong> {formData.branchName}
                </p>
              </section>
            </div>

            <div className="mt-8 flex justify-between">
              <button
                type="button"
                onClick={handleBack}
                className="rounded-lg border border-gray-300 px-7 py-3 text-gray-700"
              >
                Back
              </button>

              <button
                type="button"
                onClick={handleSubmit}
                className="rounded-lg bg-[#783c70] px-7 py-3 font-semibold text-white hover:bg-[#63305c]"
              >
                Submit Application
              </button>
            </div>
          </div>
        )}

        {/* Step 5: Done */}
        {currentStep === 5 && (
          <div className="py-10 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl text-green-600">
              ✓
            </div>

            <h3 className="mt-6 text-2xl font-bold text-gray-800">
              Application Submitted!
            </h3>

            <p className="mx-auto mt-3 max-w-lg text-gray-600">
              Thank you for registering with POSHAK. Your seller
              application is ready for review. You will be able to
              access seller features after approval.
            </p>

            <p className="mt-4 font-semibold text-[#783c70]">
              Application Status: Pending Review
            </p>

            <button
              type="button"
              onClick={() => onNavigate?.("Login")}
              className="mt-8 rounded-lg bg-[#783c70] px-7 py-3 font-semibold text-white hover:bg-[#63305c]"
            >
              Return to Seller Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default SellerRegistration;
