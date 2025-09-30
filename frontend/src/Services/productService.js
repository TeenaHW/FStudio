// Product Service to handle product-related API calls

// Mock product data
const mockProducts = [
    {
        id: 1,
        name: "Diamond Necklace",
        price: 1299.99,
        oldPrice: 1499.99,
        category: "jewelry",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=2187&ixlib=rb-4.0.3",
        description: "Elegant diamond necklace with 24K gold chain. Features brilliant-cut diamonds in a classic setting.",
        rating: 5,
        reviewCount: 24,
        isNew: false,
        isSale: true
    },
    {
        id: 2,
        name: "Gold Earrings",
        price: 499.99,
        category: "jewelry",
        image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&q=80&w=1887&ixlib=rb-4.0.3",
        description: "Beautiful gold earrings with pearl accents. Perfect for special occasions and elegant events.",
        rating: 4,
        reviewCount: 18,
        isNew: true,
        isSale: false
    },
    {
        id: 3,
        name: "Designer Suit",
        price: 799.99,
        oldPrice: 999.99,
        category: "clothing",
        image: "https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?auto=format&fit=crop&q=80&w=1802&ixlib=rb-4.0.3",
        description: "Premium designer suit for formal occasions. Made from high-quality Italian wool with perfect tailoring.",
        rating: 5,
        reviewCount: 32,
        isNew: false,
        isSale: true
    },
    {
        id: 4,
        name: "Casual Dress",
        price: 89.99,
        category: "clothing",
        image: "https://images.unsplash.com/photo-1612722432474-b971cdcea546?auto=format&fit=crop&q=80&w=1927&ixlib=rb-4.0.3",
        description: "Comfortable and stylish casual dress. Perfect for everyday wear with breathable fabric.",
        rating: 4,
        reviewCount: 42,
        isNew: true,
        isSale: false
    },
    {
        id: 5,
        name: "Luxury Watch",
        price: 2499.99,
        oldPrice: 2999.99,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&q=80&w=2080&ixlib=rb-4.0.3",
        description: "Premium luxury watch with Swiss movement. Features a sapphire crystal face and genuine leather band.",
        rating: 5,
        reviewCount: 16,
        isNew: false,
        isSale: true
    },
    {
        id: 6,
        name: "Designer Handbag",
        price: 1299.99,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&q=80&w=2071&ixlib=rb-4.0.3",
        description: "Elegant designer handbag for any occasion. Crafted with premium leather and signature hardware.",
        rating: 4,
        reviewCount: 29,
        isNew: true,
        isSale: false
    },
    {
        id: 7,
        name: "Silver Bracelet",
        price: 299.99,
        category: "jewelry",
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=1970&ixlib=rb-4.0.3",
        description: "Delicate silver bracelet with custom engraving. Adjustable sizing and hypoallergenic material.",
        rating: 4,
        reviewCount: 21,
        isNew: false,
        isSale: false
    },
    {
        id: 8,
        name: "Summer Dress",
        price: 69.99,
        oldPrice: 89.99,
        category: "clothing",
        image: "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?auto=format&fit=crop&q=80&w=1887&ixlib=rb-4.0.3",
        description: "Light and breezy summer dress with floral pattern. Made from breathable cotton blend fabric.",
        rating: 4,
        reviewCount: 37,
        isNew: false,
        isSale: true
    },
    {
        id: 9,
        name: "Diamond Ring",
        price: 3499.99,
        category: "jewelry",
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=2070&ixlib=rb-4.0.3",
        description: "Stunning diamond engagement ring with platinum band. Features a 1.5 carat center stone with halo setting.",
        rating: 5,
        reviewCount: 19,
        isNew: true,
        isSale: false
    },
    {
        id: 10,
        name: "Designer Sunglasses",
        price: 249.99,
        oldPrice: 299.99,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=2080&ixlib=rb-4.0.3",
        description: "Stylish designer sunglasses with UV protection. Polarized lenses with durable and lightweight frame.",
        rating: 4,
        reviewCount: 28,
        isNew: false,
        isSale: true
    },
    {
        id: 11,
        name: "Formal Shoes",
        price: 189.99,
        category: "clothing",
        image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&q=80&w=2070&ixlib=rb-4.0.3",
        description: "Premium leather formal shoes for special occasions. Hand-crafted with genuine leather uppers and cushioned insoles.",
        rating: 4,
        reviewCount: 24,
        isNew: true,
        isSale: false
    },
    {
        id: 12,
        name: "Pearl Necklace",
        price: 599.99,
        oldPrice: 699.99,
        category: "jewelry",
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=1970&ixlib=rb-4.0.3",
        description: "Classic pearl necklace with sterling silver clasp. Features AAA-grade freshwater pearls with natural luster.",
        rating: 5,
        reviewCount: 31,
        isNew: false,
        isSale: true
    }
];

class ProductService {
    // Get all products
    getAllProducts() {
        return new Promise((resolve) => {
            // Simulate API delay
            setTimeout(() => {
                resolve(mockProducts);
            }, 800);
        });
    }

    // Get products by category
    getProductsByCategory(category) {
        return new Promise((resolve) => {
            // Simulate API delay
            setTimeout(() => {
                const filteredProducts = mockProducts.filter(
                    (product) => product.category === category
                );
                resolve(filteredProducts);
            }, 600);
        });
    }

    // Get product by ID
    getProductById(productId) {
        return new Promise((resolve, reject) => {
            // Simulate API delay
            setTimeout(() => {
                const product = mockProducts.find((p) => p.id === productId);
                if (product) {
                    resolve(product);
                } else {
                    reject(new Error("Product not found"));
                }
            }, 400);
        });
    }

    // Search products
    searchProducts(query) {
        return new Promise((resolve) => {
            // Simulate API delay
            setTimeout(() => {
                const searchResults = mockProducts.filter(
                    (product) =>
                        product.name.toLowerCase().includes(query.toLowerCase()) ||
                        product.description.toLowerCase().includes(query.toLowerCase()) ||
                        product.category.toLowerCase().includes(query.toLowerCase())
                );
                resolve(searchResults);
            }, 600);
        });
    }
}

export const productService = new ProductService();
export default productService;
