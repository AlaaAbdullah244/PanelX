import { useEffect, useState } from "react";
import SideBar from "./SideBar";
import {
  Plus,
  Edit3,
  Trash2,
  Eye,
  Package,
  DollarSign,
  Search,
  Grid,
  List,
} from "lucide-react";

import { Link } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("grid");
  const [isLoading, setIsLoading] = useState(true);

  const storedProfile = localStorage.getItem("profileData");
  const [profileData, setProfileData] = useState(
    storedProfile ? JSON.parse(storedProfile) : null
  );

  useEffect(() => {
    setIsLoading(true);
    fetch("/db.json")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));
  }, []);

  const handleDelete = (id) => {
    // Do nothing
  };

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const LoadingSkeleton = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-6 animate-pulse"
        >
          <div className="h-4 bg-white/20 rounded mb-4"></div>
          <div className="h-6 bg-white/20 rounded mb-2"></div>
          <div className="h-4 bg-white/20 rounded w-1/2 mb-4"></div>
          <div className="flex gap-2">
            <div className="h-8 bg-white/20 rounded flex-1"></div>
            <div className="h-8 bg-white/20 rounded flex-1"></div>
            <div className="h-8 bg-white/20 rounded flex-1"></div>
          </div>
        </div>
      ))}
    </div>
  );

  const ProductCard = ({ product }) => (
    <div className="group bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 transform transition-all duration-300 hover:scale-105 hover:bg-white/15 hover:shadow-2xl">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
            <Package className="w-5 h-5 text-white" />
          </div>
          <span className="text-white/60 text-sm font-medium">
            ID: {product.id}
          </span>
        </div>
        <div className="flex items-center gap-1 bg-green-500/20 px-3 py-1 rounded-full">
          <DollarSign className="w-4 h-4 text-green-400" />
          <span className="text-green-400 font-semibold">{product.price}</span>
        </div>
      </div>

      <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-purple-200 transition-colors">
        {product.title}
      </h3>

      <p className="text-white/70 text-sm mb-6 line-clamp-3">
        {product.description || "No description available"}
      </p>
      <div className="flex flex-col sm:flex-row gap-2 flex-wrap">
        <Link
          to={`/products/${product.id}`}
          className="flex-1 sm:flex-auto flex items-center justify-center gap-2 px-3 py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 hover:text-blue-200 rounded-lg transition-all duration-200 text-sm font-medium"
        >
          <Eye className="w-4 h-4" />
          View
        </Link>
        <Link
          to={`/products/edit/${product.id}`}
          className="flex-1 sm:flex-auto flex items-center justify-center gap-2 px-3 py-2 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 hover:text-purple-200 rounded-lg transition-all duration-200 text-sm font-medium"
        >
          <Edit3 className="w-4 h-4" />
          Edit
        </Link>
        <button
          onClick={() => handleDelete(product.id)}
          className="flex-1 sm:flex-auto flex items-center justify-center gap-2 px-3 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 hover:text-red-200 rounded-lg transition-all duration-200 text-sm font-medium"
        >
          <Trash2 className="w-4 h-4" />
          Delete
        </button>
      </div>
    </div>
  );

  const ProductRow = ({ product }) => (
    <div className="group bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 flex items-center gap-4 transform transition-all duration-300 hover:scale-105 hover:bg-white/15 hover:shadow-2xl">
      <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
        <Package className="w-8 h-8 text-white" />
      </div>
      <div className="flex-1">
        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-purple-200 transition-colors">
          {product.title}
        </h3>
        <p className="text-white/70 text-sm line-clamp-1">
          {product.description || "No description available"}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 bg-green-500/20 px-3 py-1 rounded-full">
          <DollarSign className="w-4 h-4 text-green-400" />
          <span className="text-green-400 font-semibold">{product.price}</span>
        </div>
        <Link
          to={`/products/${product.id}`}
          className="flex items-center justify-center gap-2 px-3 py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 hover:text-blue-200 rounded-lg transition-all duration-200 text-sm font-medium"
        >
          <Eye className="w-4 h-4" />
        </Link>
        <Link
          to={`/products/edit/${product.id}`}
          className="flex items-center justify-center gap-2 px-3 py-2 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 hover:text-purple-200 rounded-lg transition-all duration-200 text-sm font-medium"
        >
          <Edit3 className="w-4 h-4" />
        </Link>
        <button
          onClick={() => handleDelete(product.id)}
          className="flex items-center justify-center gap-2 px-3 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 hover:text-red-200 rounded-lg transition-all duration-200 text-sm font-medium"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen w-full flex bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      <SideBar profileData={profileData} />
      <div className="flex-1 relative z-10 container mx-auto px-4 sm:px-6 md:px-8 py-12">
        {/* All your current content goes here */}{" "}
      </div>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-100 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 md:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent mb-4">
            Products Dashboard
          </h1>
          <p className="text-white/70 text-base sm:text-lg">
            Manage your product inventory with style
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-8 flex-wrap">
          <div className="flex-1 relative min-w-[200px]">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-white/40" />
            </div>
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm transition-all duration-300"
            />
          </div>

          <div className="flex bg-white/10 backdrop-blur-md rounded-2xl p-1 border border-white/20">
            <button
              onClick={() => setViewMode("grid")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 ${
                viewMode === "grid"
                  ? "bg-purple-500 text-white shadow-lg"
                  : "text-white/70 hover:text-white hover:bg-white/10"
              }`}
            >
              <Grid className="w-4 h-4" />
              Grid
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 ${
                viewMode === "list"
                  ? "bg-purple-500 text-white shadow-lg"
                  : "text-white/70 hover:text-white hover:bg-white/10"
              }`}
            >
              <List className="w-4 h-4" />
              List
            </button>
          </div>

          <Link
            to="/products/add"
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 whitespace-nowrap"
          >
            <Plus className="w-5 h-5" />
            Add Product
          </Link>
        </div>

        {isLoading ? (
          <LoadingSkeleton />
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Package className="w-12 h-12 text-white/40" />
            </div>
            <h3 className="text-2xl font-bold text-white/80 mb-2">
              No products found
            </h3>
            <p className="text-white/60 mb-8">
              {searchTerm
                ? "Try adjusting your search terms"
                : "Get started by adding your first product"}
            </p>
            {!searchTerm && (
              <Link
                to="/products/add"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-2xl hover:shadow-xl transform hover:scale-105 transition-all duration-200"
              >
                <Plus className="w-5 h-5" />
                Add Your First Product
              </Link>
            )}
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
              <p className="text-white/70">
                Showing {filteredProducts.length} of {products.length} products
              </p>
            </div>

            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredProducts.map((product) => (
                  <ProductRow key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Products;
