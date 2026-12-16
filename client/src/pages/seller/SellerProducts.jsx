
import { useEffect, useState } from "react";
import SellerLayout from "../../components/seller/SellerLayout";

const storageKey = "poshak-seller-products";

const emptyProduct = {
  name: "",
  category: "",
  sku: "",
  price: "",
  stock: "",
  description: "",
};

function SellerProducts({ onNavigate, onBack, onLogout }) {
  const [products, setProducts] = useState(() => {
    const savedProducts = window.localStorage.getItem(storageKey);
    return savedProducts ? JSON.parse(savedProducts) : [];
  });

  const [formData, setFormData] = useState(emptyProduct);
  const [editingProductId, setEditingProductId] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(products));
  }, [products]);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSuccessMessage("");
  }

  // Add or update a product
  function handleSubmit(event) {
    event.preventDefault();

    const product = {
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock),
    };

    if (editingProductId !== null) {
      setProducts((previous) =>
        previous.map((item) =>
          item.id === editingProductId
            ? { ...item, ...product }
            : item
        )
      );

      setSuccessMessage(`${product.name} was updated successfully.`);
      setEditingProductId(null);
    } else {
      const newProduct = {
        ...product,
        id: `${Date.now()}-${formData.sku}`,
      };

      setProducts((previous) => [newProduct, ...previous]);
      setSuccessMessage(`${product.name} was added successfully.`);
    }

    setFormData(emptyProduct);
  }

  // Load product details into the form
  function handleEdit(product) {
    setFormData({
      name: product.name,
      category: product.category,
      sku: product.sku,
      price: String(product.price),
      stock: String(product.stock),
      description: product.description || "",
    });

    setEditingProductId(product.id);
    setSuccessMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  // Delete a product
  function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    setProducts((previous) =>
      previous.filter((product) => product.id !== id)
    );

    if (editingProductId === id) {
      handleCancelEdit();
    }

    setSuccessMessage("Product deleted successfully.");
  }

  // Cancel editing
  function handleCancelEdit() {
    setFormData(emptyProduct);
    setEditingProductId(null);
    setSuccessMessage("");
  }

  const inputClass =
    "mt-1 h-11 w-full rounded-md border border-gray-300 bg-white px-3 text-sm outline-none focus:border-[#9a4b82] focus:ring-2 focus:ring-[#9a4b82]/10";

  return (
    <SellerLayout
      activeItem="Product"
      onNavigate={onNavigate}
      onBack={onBack}
      onLogout={onLogout}
    >
      <div className="mb-7">
        <h1 className="text-3xl font-bold text-[#783c70]">
          {editingProductId ? "Edit Product" : "Add New Product"}
        </h1>

        <p className="mt-2 text-gray-500">
          Manage your clothing products and product information.
        </p>
      </div>

      {/* Add / Edit Product Form */}
      <form
        onSubmit={handleSubmit}
        className="mb-8 rounded-lg border border-gray-200 bg-white p-5 shadow-sm md:p-7"
      >
        <h2 className="mb-5 text-lg font-bold text-[#783c70]">
          {editingProductId ? "Update Product Details" : "Product Information"}
        </h2>

        <div className="grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2">
          <label className="text-sm font-medium text-gray-700">
            Product name *
            <input
              className={inputClass}
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Cotton Kurta Set"
              required
            />
          </label>

          <label className="text-sm font-medium text-gray-700">
            Category *
            <input
              className={inputClass}
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="e.g. Traditional Wear"
              required
            />
          </label>

          <label className="text-sm font-medium text-gray-700">
            SKU *
            <input
              className={inputClass}
              name="sku"
              value={formData.sku}
              onChange={handleChange}
              placeholder="e.g. POS-105"
              required
            />
          </label>

          <label className="text-sm font-medium text-gray-700">
            Price (NPR) *
            <input
              className={inputClass}
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              min="0.01"
              step="0.01"
              placeholder="0.00"
              required
            />
          </label>

          <label className="text-sm font-medium text-gray-700">
            Available stock *
            <input
              className={inputClass}
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              min="0"
              step="1"
              placeholder="0"
              required
            />
          </label>

          <label className="text-sm font-medium text-gray-700 sm:col-span-2">
            Description
            <textarea
              className="mt-1 min-h-24 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#9a4b82] focus:ring-2 focus:ring-[#9a4b82]/10"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Add product details..."
              rows="3"
            />
          </label>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="rounded-md bg-gradient-to-r from-[#704460] to-[#9d4b80] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:brightness-105"
          >
            {editingProductId ? "Update Product" : "Save Product"}
          </button>

          {editingProductId && (
            <button
              type="button"
              onClick={handleCancelEdit}
              className="rounded-md border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel Edit
            </button>
          )}

          {!editingProductId && (
            <button
              type="button"
              onClick={() => onNavigate?.("Dashboard")}
              className="rounded-md border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
          )}
        </div>

        {successMessage && (
          <p
            className="mt-4 text-sm font-medium text-green-700"
            role="status"
          >
            {successMessage}
          </p>
        )}
      </form>

      {/* Product List */}
      <section className="rounded-lg border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="text-lg font-bold text-[#783c70]">
            Your Products ({products.length})
          </h2>
        </div>

        {products.length === 0 ? (
          <p className="p-6 text-sm text-gray-500">
            No products yet. Add your first product using the form above.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-5 py-3">Product</th>
                  <th className="px-5 py-3">SKU</th>
                  <th className="px-5 py-3">Category</th>
                  <th className="px-5 py-3">Price</th>
                  <th className="px-5 py-3">Stock</th>
                  <th className="px-5 py-3">Actions</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-t">
                    <td className="px-5 py-4 font-medium text-[#783c70]">
                      {product.name}
                      {product.description && (
                        <p className="mt-1 max-w-xs truncate text-xs font-normal text-gray-500">
                          {product.description}
                        </p>
                      )}
                    </td>

                    <td className="px-5 py-4">{product.sku}</td>

                    <td className="px-5 py-4">{product.category}</td>

                    <td className="px-5 py-4">
                      NPR {Number(product.price).toLocaleString()}
                    </td>

                    <td className="px-5 py-4">
                      {product.stock} units
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(product)}
                          className="rounded-md bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(product.id)}
                          className="rounded-md bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </SellerLayout>
  );
}

export default SellerProducts;
