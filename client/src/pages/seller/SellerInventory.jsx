
import { useState } from "react";
import SellerLayout from "../../components/seller/SellerLayout";

const initialInventory = [
  {
    id: 1,
    name: "Cotton Kurta Set",
    category: "Traditional Wear",
    sku: "POS-001",
    stock: 25,
  },
  {
    id: 2,
    name: "Wool Blend Coat",
    category: "Winter Wear",
    sku: "POS-002",
    stock: 4,
  },
  {
    id: 3,
    name: "Linen Top",
    category: "Casual Wear",
    sku: "POS-003",
    stock: 15,
  },
  {
    id: 4,
    name: "Denim Jeans",
    category: "Bottom Wear",
    sku: "POS-004",
    stock: 2,
  },
  {
    id: 5,
    name: "Printed T-Shirt",
    category: "Casual Wear",
    sku: "POS-005",
    stock: 0,
  },
];

function SellerInventory({ onNavigate, onBack, onLogout }) {
  const [products, setProducts] = useState(initialInventory);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  function updateStock(productId, newStock) {
    const quantity = Number(newStock);

    if (!Number.isInteger(quantity) || quantity < 0) {
      return;
    }

    setProducts((previousProducts) =>
      previousProducts.map((product) =>
        product.id === productId
          ? { ...product, stock: quantity }
          : product
      )
    );
  }

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.sku.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      (filter === "Low Stock" && product.stock > 0 && product.stock <= 5) ||
      (filter === "Out of Stock" && product.stock === 0) ||
      (filter === "In Stock" && product.stock > 5);

    return matchesSearch && matchesFilter;
  });

  const lowStockCount = products.filter(
    (product) => product.stock > 0 && product.stock <= 5
  ).length;

  const outOfStockCount = products.filter(
    (product) => product.stock === 0
  ).length;

  return (
    <SellerLayout activeItem="Inventory" onNavigate={onNavigate} onBack={onBack} onLogout={onLogout}>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#783c70]">
          Inventory Management
        </h1>
        <p className="mt-2 text-gray-500">
          Monitor your product stock and update available quantities.
        </p>
      </div>

      {/* Inventory Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border bg-white p-5">
          <p className="text-sm text-gray-500">Total Products</p>
          <h2 className="mt-2 text-2xl font-bold">
            {products.length}
          </h2>
        </div>

        <div className="rounded-lg border bg-white p-5">
          <p className="text-sm text-gray-500">Low Stock Items</p>
          <h2 className="mt-2 text-2xl font-bold text-orange-600">
            {lowStockCount}
          </h2>
        </div>

        <div className="rounded-lg border bg-white p-5">
          <p className="text-sm text-gray-500">Out of Stock</p>
          <h2 className="mt-2 text-2xl font-bold text-red-600">
            {outOfStockCount}
          </h2>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="mb-6 flex flex-wrap gap-4">
        <input
          type="text"
          placeholder="Search product name or SKU..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="w-full max-w-sm rounded-md border px-4 py-3 outline-none focus:border-purple-700"
        />

        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          className="rounded-md border px-4 py-3 outline-none focus:border-purple-700"
        >
          <option value="All">All Products</option>
          <option value="In Stock">In Stock</option>
          <option value="Low Stock">Low Stock</option>
          <option value="Out of Stock">Out of Stock</option>
        </select>
      </div>

      {/* Inventory Table */}
      <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
        <table className="w-full min-w-[750px] text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-5 py-4">Product</th>
              <th className="px-5 py-4">Category</th>
              <th className="px-5 py-4">SKU</th>
              <th className="px-5 py-4">Available Stock</th>
              <th className="px-5 py-4">Stock Status</th>
              <th className="px-5 py-4">Update Stock</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.map((product) => {
              const status =
                product.stock === 0
                  ? "Out of Stock"
                  : product.stock <= 5
                  ? "Low Stock"
                  : "In Stock";

              const statusStyle =
                product.stock === 0
                  ? "bg-red-100 text-red-700"
                  : product.stock <= 5
                  ? "bg-orange-100 text-orange-700"
                  : "bg-green-100 text-green-700";

              return (
                <tr key={product.id} className="border-t hover:bg-gray-50">
                  <td className="px-5 py-4 font-medium">
                    {product.name}
                  </td>

                  <td className="px-5 py-4">{product.category}</td>

                  <td className="px-5 py-4">{product.sku}</td>

                  <td className="px-5 py-4 font-semibold">
                    {product.stock}
                  </td>

                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyle}`}>
                      {status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <input
                      type="number"
                      min="0"
                      value={product.stock}
                      onChange={(event) =>
                        updateStock(product.id, event.target.value)
                      }
                      className="w-24 rounded-md border p-2 outline-none focus:border-purple-700"
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {filteredProducts.length === 0 && (
          <p className="p-8 text-center text-gray-500">
            No products found.
          </p>
        )}
      </div>
    </SellerLayout>
  );
}

export default SellerInventory;
