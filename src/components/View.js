import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Package,
  DollarSign,
  Loader,
  Star,
  Tag,
  Edit,
  Trash2,
  Boxes,
  Sidebar,
} from "lucide-react";
import { useParams, useNavigate } from "react-router-dom";
import SideBar from "./SideBar";
function AdminProductView() {
  const [product, setProduct] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`http://localhost:3000/products/${id}`);
        if (!response.ok) throw new Error("Failed to fetch product");

        const text = await response.text();
        if (!text) throw new Error("Product not found");

        const data = JSON.parse(text);
        setProduct(data);
      } catch (error) {
        console.error(error);
        alert("Error fetching product: " + error.message);
        navigate("/products");
      }
    };

    fetchProduct();
  }, [id, navigate]);

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-900">
        <Loader className="w-8 h-8 text-white animate-spin" />
        <p className="ml-3 text-white">Loading product...</p>
      </div>
    );
  }

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;

    try {
      const res = await fetch(`http://localhost:3000/products/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete");

      alert("Product deleted!");
      navigate("/products");
    } catch (error) {
      console.error(error);
      alert("Failed to delete product");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <div className="flex-1 relative z-10 container mx-auto px-4 sm:px-6 md:px-8 py-12">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => window.history.back()}
            className="flex items-center justify-center w-12 h-12 bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl text-white/70 hover:text-white transition-all duration-200 backdrop-blur-sm group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Admin Product View</h2>
              <p className="text-white/60 text-sm">ID: #{product.id}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Product Image */}
          <div className="lg:col-span-1">
            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6">
              <img
                src={product.image}
                alt={product.title}
                className="max-h-80 object-contain mx-auto"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="lg:col-span-2">
            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8">
              {/* Title */}
              <h1 className="text-3xl font-bold mb-3">{product.title}</h1>
              <p className="text-purple-300 mb-6 capitalize">
                {product.category}
              </p>

              {/* Price */}
              <div className="flex items-center gap-3 mb-6">
                <DollarSign className="w-6 h-6 text-green-400" />
                <span className="text-3xl font-bold text-green-400">
                  ${product.price}
                </span>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.round(product.rating?.rate)
                        ? "text-yellow-400 fill-current"
                        : "text-gray-500"
                    }`}
                  />
                ))}
                <span className="ml-2 text-white/80">
                  {product.rating?.rate} / 5 ({product.rating?.count} reviews)
                </span>
              </div>

              {/* Description */}
              <div className="bg-white/5 rounded-2xl p-6 border border-white/10 mb-6">
                <p className="leading-relaxed">{product.description}</p>
              </div>

              {/* Quick Info */}
              <div className="grid grid-cols-2 gap-4 text-sm mb-6">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-purple-300" />
                  <span className="text-white/70">Product ID:</span>
                  <span className="font-medium">{product.id}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Boxes className="w-4 h-4 text-purple-300" />
                  <span className="text-white/70">Category:</span>
                  <span className="font-medium capitalize">
                    {product.category}
                  </span>
                </div>
              </div>

              {/* Admin Actions */}
              <div className="flex gap-4">
                <button
                  onClick={() => navigate(`/products/edit/${product.id}`)}
                  className="flex-1 flex items-center justify-center gap-3 py-4 px-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-2xl shadow-lg hover:scale-105 transition"
                >
                  <Edit className="w-6 h-6" /> Edit Product
                </button>
                <button
                  onClick={() => handleDelete(product.id)}
                  className="flex-1 flex items-center justify-center gap-3 py-4 px-6 bg-red-600/80 hover:bg-red-700 text-white font-bold rounded-2xl shadow-lg hover:scale-105 transition"
                >
                  <Trash2 className="w-6 h-6" /> Delete Product
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminProductView;
