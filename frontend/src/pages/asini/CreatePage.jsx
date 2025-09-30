import { ArrowLeftIcon, LucideSlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import api from "../lib/axios";
import FooterP from "../components/FooterP";
import HeaderP from "../components/HeaderP";

const CreatePage = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [brand, setBrand] = useState("");
  const [image, setImage] = useState(null);
  const [price, setPrice] = useState(0);
  const [quantity, setQuantity] = useState(0);
  const [category, setCategory] = useState("");
  const [discount, setDiscount] = useState(0);
  const [unitPrice, setUnitPrice] = useState(0);
const [reorderLevel, setReorderLevel] = useState(0);
  const navigate = useNavigate();

  const [sizes, setSizes] = useState([{ label: "", quantity: 0 }]);
  const [colors, setColors] = useState([{ name: "", sizes: [{ label: "", quantity: 0 }] }]);

  const textOnlyRegex = /^[a-zA-Z ]*$/; // Letters, numbers, spaces only

  // Color & Size helpers
  const addColor = () => setColors([...colors, { name: "", sizes: [{ label: "", quantity: 0 }] }]);
  const removeColor = (index) => setColors(colors.filter((_, i) => i !== index));
  
  const handleColorSizeChange = (colorIndex, sizeIndex, field, value) => {
    const newColors = [...colors];
    newColors[colorIndex].sizes[sizeIndex][field] = value;
    setColors(newColors);
  };

  const addSizeToColor = (colorIndex) => {
    const newColors = [...colors];
    newColors[colorIndex].sizes.push({ label: "", quantity: 0 });
    setColors(newColors);
  };

  const removeSizeFromColor = (colorIndex, sizeIndex) => {
    const newColors = [...colors];
    newColors[colorIndex].sizes.splice(sizeIndex, 1);
    setColors(newColors);
  };

  const addSize = () => setSizes([...sizes, { label: "", quantity: 0 }]);
  
  const handleSizeChange = (index, field, value) => {
    const newSizes = [...sizes];
    newSizes[index][field] = value;
    setSizes(newSizes);
  };

  const removeSize = (index) => setSizes(sizes.filter((_, i) => i !== index));

  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validations
    if (!title.trim()) return toast.error("Product name is required");
    if (!brand.trim()) return toast.error("Brand is required");
    if (!category.trim()) return toast.error("Category is required");
    if (!image) return toast.error("Product image is required");
    if (isNaN(unitPrice) || unitPrice <= 0) return toast.error("Unit price must be greater than 0");
    if (isNaN(price) || price <= 0) return toast.error("Price must be greater than 0");
    if (parseFloat(price) < parseFloat(unitPrice)) return toast.error("Selling price cannot be less than unit price");

    // Non-clothing products: quantity >= 10
    if (category.toLowerCase() !== "clothing") {
      if (isNaN(quantity) || quantity < 10) {
        return toast.error("Quantity must be at least 10 for non-clothing products");
      }
    }

    // Clothing products: colors & sizes
    if (category.toLowerCase() === "clothing") {
      if (colors.length === 0 || colors.every((c) => !c.name.trim())) {
        return toast.error("At least one color is required for clothing items");
      }
      for (const color of colors) {
        if (!color.name.trim()) return toast.error("Color name cannot be empty");
        if (color.sizes.length === 0) return toast.error(`At least one size is required for color "${color.name}"`);
        for (const size of color.sizes) {
          if (!size.label.trim()) return toast.error(`Size label is required for color "${color.name}"`);
          if (isNaN(size.quantity) || size.quantity < 10) return toast.error(`Quantity must be at least 10 for size "${size.label}" of color "${color.name}"`);
        }
      }
    }

    // API call
    setLoading(true);
    try {
      let imageBase64 = null;
      if (image) imageBase64 = await convertToBase64(image);

      const payload = {
        title,
        content,
        category,
        brand,
        price: parseFloat(price),
        image: imageBase64,
        discount: parseInt(discount),
        unitPrice: parseFloat(unitPrice),
         reorderLevel: parseInt(reorderLevel),
      };

      if (category.toLowerCase() === "clothing") {
        payload.colors = colors;
      } else {
        payload.quantity = parseInt(quantity);
      }

      const res = await api.post("/products", payload);

      if (res.status === 201) {
        toast.success("Product created successfully!");
        navigate("/");
      }
    } catch (error) {
      console.log("Full creation error:", error);
      if (error.response?.status === 429) {
        toast.error("Slow down! You're creating products too fast");
      } else {
        toast.error("Failed to create product! Check console for details.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200">
      <HeaderP />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="card bg-base-100">
            <div className="card-body">
              <h2 className="card-title text-2xl mb-4">Add New Item</h2>
              <form onSubmit={handleSubmit}>
                {/* Product Name */}
                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text">Name</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Product Name"
                    className="input input-bordered"
                    value={title}
                    onChange={(e) => {
                      const value = e.target.value;
                      if (textOnlyRegex.test(value)) setTitle(value);
                    }}
                  />
                </div>

                {/* Content */}
                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text">Content</span>
                  </label>
                  <textarea
                    placeholder="Write product content here..."
                    className="textarea textarea-bordered h-32"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                  />
                </div>

                {/* Brand */}
                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text">Brand</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Product brand"
                    className="input input-bordered"
                    value={brand}
                    onChange={(e) => {
                      const value = e.target.value;
                      if (textOnlyRegex.test(value)) setBrand(value);
                    }}
                  />
                </div>

                {/* Category */}
                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text">Category</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Product category"
                    className="input input-bordered"
                    value={category}
                    onChange={(e) => {
                      const value = e.target.value;
                      if (textOnlyRegex.test(value)) setCategory(value);
                    }}
                  />
                </div>

                {/* Image */}
                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text">Image</span>
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    className="input input-bordered"
                    onChange={(e) => setImage(e.target.files[0])}
                  />
                </div>

                {/* Unit Price */}
                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text">Unit Price:</span>
                  </label>
                  <input
                    type="number"
                    placeholder="Product unit price"
                    className="input input-bordered"
                    value={unitPrice}
                    min={0}
                    onKeyDown={(e) => {
                      if (e.key === "-" || e.key === "e") e.preventDefault();
                    }}
                    onChange={(e) =>
                      setUnitPrice(Math.max(0, parseInt(e.target.value) || 0))
                    }
                  />
                </div>

                {/* Non-Clothing Quantity */}
                {category.toLowerCase() !== "clothing" && (
                  <div className="form-control mb-4">
                    <label className="label">
                      <span className="label-text">Quantity</span>
                    </label>
                    <input
                      type="number"
                      placeholder="Product Quantity"
                      className="input input-bordered"
                      value={quantity}
                      min={0}
                      onKeyDown={(e) => {
                        if (e.key === "-" || e.key === "e") e.preventDefault();
                      }}
                      onChange={(e) =>
                        setQuantity(Math.max(0, parseInt(e.target.value) || 0))
                      }
                    />
                  </div>
                )}

                {/* Price */}
                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text">Price</span>
                  </label>
                  <input
                    type="number"
                    placeholder="Product Price"
                    className="input input-bordered"
                    value={price}
                    min={0}
                    onKeyDown={(e) => {
                      if (e.key === "-" || e.key === "e") e.preventDefault();
                    }}
                    onChange={(e) =>
                      setPrice(Math.max(0, parseInt(e.target.value) || 0))
                    }
                  />
                </div>

                {/* Discount */}
                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text">Discount</span>
                  </label>
                  <input
                    type="number"
                    placeholder="Product discount"
                    className="input input-bordered"
                    value={discount}
                    min={0}
                    onKeyDown={(e) => {
                      if (e.key === "-" || e.key === "e") e.preventDefault();
                    }}
                    onChange={(e) =>
                      setDiscount(Math.max(0, parseInt(e.target.value) || 0))
                    }
                  />
                </div>


                 <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text">Re-Order level</span>
                  </label>
                  <input
                    type="number"
                    placeholder="Product discount"
                    className="input input-bordered"
                    value={reorderLevel}
                    min={0}
                    onKeyDown={(e) => {
                      if (e.key === "-" || e.key === "e") e.preventDefault();
                    }}
                    onChange={(e) =>
                      setReorderLevel(Math.max(0, parseInt(e.target.value) || 0))
                    }
                  />
                </div>

                {/* Clothing Colors & Sizes */}
                {category.toLowerCase() === "clothing" && (
                  <div className="form-control mb-4">
                    <label className="label">
                      <span className="label-text">Colors & Sizes</span>
                    </label>
                    {colors.map((color, colorIndex) => (
                      <div key={colorIndex} className="mb-4 border p-2 rounded">
                        <div className="flex items-center gap-2 mb-2">
                          <input
                            type="text"
                            placeholder="Color Name"
                            className="input input-bordered flex-1"
                            value={color.name}
                            onChange={(e) => {
                              const value = e.target.value;
                              if (textOnlyRegex.test(value)) {
                                const newColors = [...colors];
                                newColors[colorIndex].name = value;
                                setColors(newColors);
                              }
                            }}
                          />
                          <button
                            type="button"
                            className="btn btn-error btn-sm"
                            onClick={() => removeColor(colorIndex)}
                          >
                            ✕ Color
                          </button>
                        </div>

                        {color.sizes.map((size, sizeIndex) => (
                          <div key={sizeIndex} className="flex items-center gap-2 mb-2">
                            <input
                              type="text"
                              placeholder="Size Label (S, M, L)"
                              className="input input-bordered flex-1"
                              value={size.label}
                              onChange={(e) => {
                                const value = e.target.value;
                                if (textOnlyRegex.test(value)) {
                                  handleColorSizeChange(colorIndex, sizeIndex, "label", value);
                                }
                              }}
                            />
                            <input
                              type="number"
                              placeholder="Quantity"
                              className="input input-bordered w-28"
                              value={size.quantity}
                              min={0}
                              onKeyDown={(e) => {
                                if (e.key === "-" || e.key === "e") e.preventDefault();
                              }}
                              onChange={(e) =>
                                handleColorSizeChange(
                                  colorIndex,
                                  sizeIndex,
                                  "quantity",
                                  Math.max(0, parseInt(e.target.value) || 0)
                                )
                              }
                            />
                            <button
                              type="button"
                              className="btn btn-error btn-sm"
                              onClick={() => removeSizeFromColor(colorIndex, sizeIndex)}
                            >
                              ✕ Size
                            </button>
                          </div>
                        ))}

                        <button
                          type="button"
                          className="btn btn-outline btn-sm mt-2"
                          onClick={() => addSizeToColor(colorIndex)}
                        >
                          + Add Size
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      className="btn btn-outline btn-sm mt-2"
                      onClick={addColor}
                    >
                      + Add Color
                    </button>
                  </div>
                )}

                <div className="card-action justify-end">
                  <button type="submit" className="btn btn-primary bg-black" disabled={loading}>
                    {loading ? "Creating..." : "Create Products"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      <FooterP />
    </div>
  );
};

export default CreatePage;
