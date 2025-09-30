import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

function ProductCard({ product }) {
    const [isHovered, setIsHovered] = useState(false);

    // Define color schemes based on category
    const getCategoryColors = (category) => {
        switch (category.toLowerCase()) {
            case 'jewelry':
                return {
                    badge: 'bg-amber-100 text-amber-800',
                    price: 'text-amber-600',
                    button: 'from-amber-500 to-amber-600'
                };
            case 'clothing':
                return {
                    badge: 'bg-indigo-100 text-indigo-800',
                    price: 'text-indigo-600',
                    button: 'from-indigo-500 to-indigo-600'
                };
            case 'accessories':
                return {
                    badge: 'bg-emerald-100 text-emerald-800',
                    price: 'text-emerald-600',
                    button: 'from-emerald-500 to-emerald-600'
                };
            default:
                return {
                    badge: 'bg-gray-100 text-gray-800',
                    price: 'text-brand-primary',
                    button: 'from-brand-primary to-brand-primary-dark'
                };
        }
    };

    const colors = getCategoryColors(product.category);

    return (
        <motion.div
            className="rounded-xl overflow-hidden shadow-lg bg-white flex flex-col h-full border border-gray-100 hover:border-gray-200"
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            layout
        >
            <div className="relative h-64 overflow-hidden">
                <Link to={`/product/${product.id}`} className="block h-full">
                    <motion.img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                        animate={{ scale: isHovered ? 1.1 : 1 }}
                        transition={{ duration: 0.5 }}
                    />
                </Link>

                {/* Quick actions overlay */}
                <motion.div
                    className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isHovered ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <div className="flex space-x-3">
                        <motion.button
                            className="p-3 bg-white/90 rounded-full shadow-md hover:bg-white transition-colors duration-200"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-800" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                                <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                            </svg>
                        </motion.button>
                        <motion.button
                            className="p-3 bg-white/90 rounded-full shadow-md hover:bg-white transition-colors duration-200"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-800" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                            </svg>
                        </motion.button>
                        <motion.button
                            className="p-3 bg-white/90 rounded-full shadow-md hover:bg-white transition-colors duration-200"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-800" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                            </svg>
                        </motion.button>
                    </div>
                </motion.div>

                {/* Category badge */}
                <div className="absolute top-3 left-3">
                    <span className={`inline-block px-3 py-1.5 text-xs font-bold rounded-full capitalize ${colors.badge}`}>
                        {product.category}
                    </span>
                </div>

                {/* Sale or new badge */}
                {product.isNew && (
                    <div className="absolute top-3 right-3">
                        <span className="inline-block px-3 py-1.5 text-xs font-bold bg-red-100 text-red-800 rounded-full">
                            New
                        </span>
                    </div>
                )}
                {product.isSale && (
                    <div className="absolute top-3 right-3">
                        <span className="inline-block px-3 py-1.5 text-xs font-bold bg-green-100 text-green-800 rounded-full">
                            Sale
                        </span>
                    </div>
                )}
            </div>

            <div className="p-5 flex flex-col flex-grow">
                <Link
                    to={`/product/${product.id}`}
                    className="text-xl font-bold text-gray-900 mb-2 hover:text-brand-primary transition-colors duration-200 line-clamp-1"
                >
                    {product.name}
                </Link>

                {/* Star rating */}
                <div className="flex items-center mb-3">
                    {[...Array(5)].map((_, i) => (
                        <svg
                            key={i}
                            xmlns="http://www.w3.org/2000/svg"
                            className={`h-4 w-4 ${i < (product.rating || 4) ? 'text-yellow-400' : 'text-gray-300'}`}
                            viewBox="0 0 20 20"
                            fill="currentColor"
                        >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                    ))}
                    <span className="text-xs text-gray-500 ml-1">({product.reviewCount || 12})</span>
                </div>

                <p className="text-gray-600 mb-4 text-sm line-clamp-2 flex-grow">{product.description}</p>

                <div className="mt-auto">
                    <div className="flex items-center justify-between mb-3">
                        <span className={`text-2xl font-extrabold ${colors.price}`}>
                            ${product.price.toFixed(2)}
                        </span>
                        {product.oldPrice && (
                            <span className="text-sm text-gray-400 line-through">
                                ${product.oldPrice.toFixed(2)}
                            </span>
                        )}
                    </div>

                    <motion.button
                        className={`w-full bg-gradient-to-r ${colors.button} text-white py-3 px-4 rounded-lg font-bold shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                        </svg>
                        Add to Cart
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
}

export default ProductCard;
