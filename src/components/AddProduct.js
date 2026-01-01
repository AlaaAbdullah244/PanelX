import { useState, useEffect } from "react";
import { ArrowLeft, DollarSign, Loader, Plus, Minus } from "lucide-react";
import { useParams, useNavigate } from "react-router-dom";

function AddProduct() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    title: "",
    category: "",
    price: 0,
    description: "",
    image: "",
    stock: 0,
    rating: { rate: 0, count: 0 },
  });

  const [loading, setLoading] = useState(isEdit);

  useEffect(() => {
    if (!isEdit) return;

    const fetchProduct = async () => {
      try {
        const response = await fetch(`http://localhost:3000/products/${id}`);
        if (!response.ok) throw new Error("Failed to fetch product");
        const data = await response.json();
        setProduct({
          ...data,
          price: data.price || 0,
          stock: data.stock || 0,
          rating: {
            rate: data.rating?.rate || 0,
            count: data.rating?.count || 0,
          },
        });
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, isEdit]);

  const updateStock = (change) => {
    setProduct((prev) => ({
      ...prev,
      stock: Math.max(0, prev.stock + change),
    }));
  };

  const handleSave = async () => {
    try {
      const method = isEdit ? "PATCH" : "POST";
      const url = isEdit
        ? `http://localhost:3000/products/${id}`
        : "http://localhost:3000/products";

      await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product),
      });

      alert(isEdit ? "Product updated!" : "Product added!");
      navigate("/products");
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async () => {
    if (!isEdit) return;
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await fetch(`http://localhost:3000/products/${id}`, {
          method: "DELETE",
        });
        alert("Product deleted!");
        navigate("/products");
      } catch (error) {
        console.error(error);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-900">
        <Loader className="w-8 h-8 text-white animate-spin" />
        <p className="ml-3 text-white">Loading product...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8 flex-wrap">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center w-12 h-12 bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl text-white/70 hover:text-white transition-all duration-200 backdrop-blur-sm group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </button>
          <h2 className="text-xl font-bold">
            {isEdit ? "Edit Product" : "Add New Product"}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="space-y-2">
            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 flex flex-col items-center">
              <img
                src={
                  product.image ||
                  "https://media.canva.com/v2/files/uri:ifs%3A%2F%2FS%2F208e73c6-86e0-46ac-8970-65431beffbe4_00000019_000?csig=AAAAAAAAAAAAAAAAAAAAAFdcAlQ4bEGWPs2kEgxuFmsjOMNb3t6r6ALoSpA52Wcs&exp=1755969441&signer=assistant-rpc&token=AAIAAVMAMTIwOGU3M2M2LTg2ZTAtNDZhYy04OTcwLTY1NDMxYmVmZmJlNF8wMDAwMDAxOV8wMDAAAAAAAZjX70_Y9OP47EYpolyXuKj1dRdR9fR8_RadoeoVOdUndpIwJtk"
                }
                alt={product.title || "Product"}
                className="max-h-80 object-contain"
              />
            </div>
            <label className="block text-white font-medium">Image URL</label>
            <input
              type="text"
              placeholder="Image URL"
              value={product.image}
              onChange={(e) =>
                setProduct({ ...product, image: e.target.value })
              }
              className="w-full bg-transparent border-b border-white/20 p-2 text-white"
            />
          </div>

          {/* Product Info */}
          <div className="space-y-4 flex flex-col">
            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 flex-1 flex flex-col space-y-4">
              {/* Title */}
              <label className="block text-white font-medium">
                Product Title
              </label>
              <input
                type="text"
                placeholder="Product Title"
                value={product.title}
                onChange={(e) =>
                  setProduct({ ...product, title: e.target.value })
                }
                className="w-full text-3xl font-bold bg-transparent border-b border-white/20 p-2 text-white"
              />

              {/* Category */}
              <label className="block text-white font-medium">Category</label>
              <input
                type="text"
                placeholder="Category"
                value={product.category}
                onChange={(e) =>
                  setProduct({ ...product, category: e.target.value })
                }
                className="w-full text-purple-300 bg-transparent border-b border-white/20 p-2"
              />

              {/* Price */}
              <label className="block text-white font-medium">Price</label>
              <div className="flex items-center gap-3">
                <DollarSign className="w-6 h-6 text-green-400" />
                <input
                  type="number"
                  placeholder="Price"
                  value={product.price || ""}
                  onChange={(e) =>
                    setProduct({
                      ...product,
                      price: parseFloat(e.target.value) || 0,
                    })
                  }
                  className="text-3xl font-bold text-green-400 bg-transparent border-b border-white/20 p-1"
                />
              </div>

              {/* Description */}
              <label className="block text-white font-medium">
                Description
              </label>
              <textarea
                placeholder="Description"
                value={product.description}
                onChange={(e) =>
                  setProduct({ ...product, description: e.target.value })
                }
                className="w-full bg-white/5 rounded-2xl p-6 border border-white/10 text-white"
              />

              {/* Stock */}
              <label className="block text-white font-medium">Stock</label>
              <div className="flex items-center gap-4 flex-wrap">
                <button
                  onClick={() => updateStock(-1)}
                  className="p-3 rounded-xl bg-red-600 hover:bg-red-700"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="text-2xl font-bold">{product.stock || 0}</span>
                <button
                  onClick={() => updateStock(1)}
                  className="p-3 rounded-xl bg-green-600 hover:bg-green-700"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>

              {/* Rating */}
              <label className="block text-white font-medium">Rating</label>
              <div className="flex gap-2 flex-wrap">
                <input
                  type="number"
                  placeholder="Rating Rate"
                  value={product.rating.rate || ""}
                  onChange={(e) =>
                    setProduct({
                      ...product,
                      rating: {
                        ...product.rating,
                        rate: parseFloat(e.target.value) || 0,
                      },
                    })
                  }
                  className="w-24 p-2 bg-white/5 rounded border border-white/20"
                />
                <input
                  type="number"
                  placeholder="Rating Count"
                  value={product.rating.count || ""}
                  onChange={(e) =>
                    setProduct({
                      ...product,
                      rating: {
                        ...product.rating,
                        count: parseInt(e.target.value) || 0,
                      },
                    })
                  }
                  className="w-24 p-2 bg-white/5 rounded border border-white/20"
                />
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                <button
                  onClick={handleSave}
                  className="flex-1 py-4 px-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-2xl shadow-lg hover:scale-105 transition"
                >
                  {isEdit ? "Update Product" : "Add Product"}
                </button>

                {isEdit && (
                  <button
                    onClick={handleDelete}
                    className="flex-1 py-4 px-6 bg-red-600/80 hover:bg-red-700 text-white font-bold rounded-2xl shadow-lg hover:scale-105 transition"
                  >
                    Delete Product
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddProduct;
