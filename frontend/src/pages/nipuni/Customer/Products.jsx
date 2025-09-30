import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Card from '../../Components/Card';
import ProductCard from '../../Components/ProductCard';
import { productService } from '../../Services/productService';

function Products() {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [activeFilter, setActiveFilter] = useState('all');
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [isSearching, setIsSearching] = useState(false);

    // Fetch products using productService
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await productService.getAllProducts();
                setProducts(data);
                setFilteredProducts(data);
                setIsLoading(false);
            } catch (error) {
                console.error("Error fetching products:", error);
                setIsLoading(false);
            }
        };

        fetchProducts();
    }, []);

    // Filter products by category
    const handleFilterChange = async (category) => {
        setActiveFilter(category);
        setIsLoading(true);

        try {
            if (category === 'all') {
                const allProducts = await productService.getAllProducts();
                setFilteredProducts(allProducts);
            } else {
                const filteredProducts = await productService.getProductsByCategory(category);
                setFilteredProducts(filteredProducts);
            }
        } catch (error) {
            console.error("Error filtering products:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Navigation Bar */}
            <header className="shadow-md sticky top-0 z-50 backdrop-blur-lg bg-white/90">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-4">
                        <div className="flex items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5 }}
                            >
                                <Link to="/" className="flex items-center">
                                    <div className="bg-gradient-to-r from-brand-primary to-brand-primary-dark p-2 rounded-lg mr-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h1 className="text-2xl font-bold text-gray-900">FASHION <span className="text-brand-primary">STUDIO</span></h1>
                                        <p className="text-xs text-gray-500 -mt-1">Premium Collections</p>
                                    </div>
                                </Link>
                            </motion.div>
                        </div>

                        <div className="hidden md:flex items-center space-x-1">
                            <motion.div
                                className="flex space-x-1"
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delayChildren: 0.1 }}
                            >
                                {['Home', 'Products', 'Categories', 'New Arrivals', 'Sale'].map((item, index) => (
                                    <motion.a
                                        key={item}
                                        href={`#${item.toLowerCase().replace(' ', '-')}`}
                                        className="text-gray-600 hover:text-brand-primary font-medium px-4 py-2 rounded-md hover:bg-gray-50 transition-all duration-200"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        {item}
                                    </motion.a>
                                ))}
                            </motion.div>
                        </div>

                        <div className="flex items-center space-x-2">
                            <motion.div
                                className="hidden md:flex space-x-2"
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, staggerChildren: 0.2 }}
                            >
                                <motion.button
                                    className="text-gray-600 hover:text-brand-primary p-2 rounded-full hover:bg-gray-100"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </motion.button>
                                <motion.button
                                    className="text-gray-600 hover:text-brand-primary p-2 rounded-full hover:bg-gray-100 relative"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                    </svg>
                                    <span className="absolute -top-1 -right-1 bg-brand-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span>
                                </motion.button>
                                <motion.button
                                    className="text-gray-600 hover:text-brand-primary p-2 rounded-full hover:bg-gray-100"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                    </svg>
                                </motion.button>
                            </motion.div>

                            <motion.div
                                className="flex items-center space-x-2"
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, stiffness: 150 }}
                            >
                                <Link to="/login" className="text-gray-700 hover:text-brand-primary font-medium px-4 py-2 rounded-md hover:bg-gray-50 transition-all duration-200">
                                    Sign In
                                </Link>
                                <Link to="/register" className="bg-gradient-to-r from-brand-primary to-brand-primary-dark text-white px-5 py-2 rounded-lg font-medium transition-all duration-300 hover:shadow-lg hover:shadow-brand-primary/20">
                                    Sign Up
                                </Link>
                            </motion.div>

                            <motion.button
                                className="block md:hidden text-gray-700 p-2 rounded-md hover:bg-gray-100 focus:outline-none"
                                whileTap={{ scale: 0.9 }}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            </motion.button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <div className="relative overflow-hidden">
                {/* Background with overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/90 to-indigo-600/90 z-0">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')] mix-blend-overlay opacity-30 bg-cover bg-center"></div>
                    {/* Animated shapes */}
                    <div className="absolute -top-24 -right-24 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
                    <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative z-10">
                    <div className="text-center md:text-left md:flex md:items-center md:justify-between">
                        <div className="md:w-1/2">
                            <motion.h2
                                className="text-4xl md:text-6xl font-extrabold text-white mb-6"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                            >
                                <span className="block">Discover</span>
                                <span className="text-yellow-300">Premium Collections</span>
                            </motion.h2>
                            <motion.p
                                className="max-w-2xl mx-auto md:mx-0 text-xl text-white/80 mb-8"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                            >
                                Explore our exclusive selection of jewelry, clothing, and accessories designed for the modern lifestyle.
                            </motion.p>
                            <motion.div
                                className="flex flex-wrap gap-4 justify-center md:justify-start"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.4 }}
                            >
                                <a href="#products" className="inline-block bg-white hover:bg-gray-100 text-brand-primary font-medium px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                                    Shop Now
                                </a>
                                <a href="#" className="inline-block bg-transparent hover:bg-white/10 text-white border-2 border-white/30 font-medium px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                                    Learn More
                                </a>
                            </motion.div>
                        </div>

                        {/* Hero image */}
                        <motion.div
                            className="hidden md:block md:w-2/5"
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                        >
                            <img
                                src="https://images.unsplash.com/photo-1571757767119-68b8dbed8c97?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
                                alt="Fashion Collection"
                                className="rounded-xl shadow-2xl transform -rotate-3 hover:rotate-0 transition-all duration-500"
                            />
                        </motion.div>
                    </div>
                </div>

                {/* Wave shape divider */}
                <div className="absolute bottom-0 left-0 right-0">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 100" className="fill-white w-full h-auto">
                        <path d="M0,0L48,16C96,32,192,64,288,64C384,64,480,32,576,21.3C672,11,768,21,864,37.3C960,53,1056,75,1152,69.3C1248,64,1344,32,1392,16L1440,0L1440,100L1392,100C1344,100,1248,100,1152,100C1056,100,960,100,864,100C768,100,672,100,576,100C480,100,384,100,288,100C192,100,96,100,48,100L0,100Z"></path>
                    </svg>
                </div>
            </div>

            {/* Products Section */}
            <div id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-12"
                >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                        <div className="relative">
                            <div className="absolute -z-10 -left-6 -top-6 w-20 h-20 bg-brand-primary/10 rounded-full blur-lg"></div>
                            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 relative">
                                Our <span className="text-brand-primary">Collections</span>
                            </h2>
                            <div className="h-1 w-20 bg-brand-primary rounded-full mt-2"></div>
                        </div>

                        {/* Search Bar */}
                        <div className="mt-6 md:mt-0">
                            <div className="relative max-w-md w-full">
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full px-5 py-3 pl-12 pr-14 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent shadow-sm hover:shadow-md transition-all duration-300"
                                />
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </div>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center"
                                    onClick={async () => {
                                        if (searchQuery.trim()) {
                                            setIsSearching(true);
                                            try {
                                                const results = await productService.searchProducts(searchQuery);
                                                setFilteredProducts(results);
                                                setActiveFilter('search');
                                            } catch (error) {
                                                console.error("Error searching products:", error);
                                            } finally {
                                                setIsSearching(false);
                                            }
                                        }
                                    }}
                                >
                                    {isSearching ? (
                                        <div className="h-6 w-6 border-2 border-t-brand-primary border-r-transparent border-b-brand-primary border-l-transparent rounded-full animate-spin"></div>
                                    ) : (
                                        <div className="bg-brand-primary text-white p-1 rounded-full">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </div>
                                    )}
                                </motion.button>
                            </div>
                        </div>
                    </div>

                    {/* Category Filters */}
                    <motion.div
                        className="flex flex-wrap items-center gap-3 md:gap-4 mt-8"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.2 }}
                    >
                        <motion.button
                            className={`px-5 py-2.5 rounded-full font-medium shadow-sm border border-transparent ${activeFilter === 'all' ? 'bg-gradient-to-r from-brand-primary to-brand-primary-dark text-white border-transparent shadow-md' : 'bg-white text-gray-700 hover:bg-gray-50 border-gray-200'} transition-all duration-300`}
                            onClick={() => handleFilterChange('all')}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <span className="flex items-center text-black">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                                </svg>
                                All Products
                            </span>
                        </motion.button>
                        <motion.button
                            className={`px-5 py-2.5 rounded-full font-medium shadow-sm border border-transparent ${activeFilter === 'jewelry' ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white border-transparent shadow-md' : 'bg-white text-gray-700 hover:bg-gray-50 border-gray-200'} transition-all duration-300`}
                            onClick={() => handleFilterChange('jewelry')}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <span className="flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                                </svg>
                                Jewelry
                            </span>
                        </motion.button>
                        <motion.button
                            className={`px-5 py-2.5 rounded-full font-medium shadow-sm border border-transparent ${activeFilter === 'clothing' ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-transparent shadow-md' : 'bg-white text-gray-700 hover:bg-gray-50 border-gray-200'} transition-all duration-300`}
                            onClick={() => handleFilterChange('clothing')}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <span className="flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                                </svg>
                                Clothing
                            </span>
                        </motion.button>
                        <motion.button
                            className={`px-5 py-2.5 rounded-full font-medium shadow-sm border border-transparent ${activeFilter === 'accessories' ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white border-transparent shadow-md' : 'bg-white text-gray-700 hover:bg-gray-50 border-gray-200'} transition-all duration-300`}
                            onClick={() => handleFilterChange('accessories')}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <span className="flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                                Accessories
                            </span>
                        </motion.button>
                    </motion.div>
                </motion.div>

                {/* Products Grid */}
                {isLoading ? (
                    <div className="flex flex-col justify-center items-center h-80 bg-white/50 rounded-2xl shadow-sm border border-gray-100">
                        <div className="relative w-24 h-24">
                            <div className="absolute inset-0 rounded-full border-t-4 border-b-4 border-brand-primary animate-spin"></div>
                            <div className="absolute inset-3 rounded-full border-r-4 border-l-4 border-purple-400 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
                            <div className="absolute inset-6 rounded-full border-2 border-amber-400 animate-pulse"></div>
                        </div>
                        <p className="mt-6 text-lg font-medium text-gray-600">Loading amazing products...</p>
                    </div>
                ) : filteredProducts.length === 0 ? (
                    <motion.div
                        className="text-center py-16 px-6 bg-white rounded-2xl shadow-sm border border-gray-100"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="inline-block p-4 bg-gray-100 rounded-full mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-700 mb-2">No products found</h3>
                        <p className="text-gray-500 mb-6">We couldn't find any products in this category. Try another one!</p>
                        <button
                            onClick={() => handleFilterChange('all')}
                            className="inline-flex items-center px-5 py-3 bg-brand-primary text-white rounded-lg shadow-md hover:bg-brand-primary-dark transition-colors duration-300"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                            View All Products
                        </button>
                    </motion.div>
                ) : (
                    <>
                        <div className="flex justify-between items-center mb-6">
                            <p className="text-gray-600 font-medium">
                                Showing <span className="text-brand-primary font-bold">{filteredProducts.length}</span> products
                            </p>
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-gray-500">Sort by:</span>
                                <select className="py-2 px-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent text-sm">
                                    <option value="newest">Newest</option>
                                    <option value="price-low">Price: Low to High</option>
                                    <option value="price-high">Price: High to Low</option>
                                    <option value="popular">Popularity</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
                            {filteredProducts.map((product, index) => (
                                <motion.div
                                    key={product.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: index * 0.1 }}
                                    layout
                                >
                                    <ProductCard product={product} />
                                </motion.div>
                            ))}
                        </div>

                        {filteredProducts.length > 8 && (
                            <div className="flex justify-center mt-12">
                                <motion.button
                                    className="group relative inline-flex items-center px-8 py-3 overflow-hidden bg-white border-2 border-brand-primary rounded-full shadow-md font-bold text-brand-primary hover:text-white transition-all duration-300"
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.98 }}
                                    animate={{
                                        scale: [1, 1.02, 1],
                                        transition: {
                                            duration: 2,
                                            repeat: Infinity,
                                            repeatType: "reverse"
                                        }
                                    }}
                                    onClick={(e) => {
                                        const button = e.currentTarget;
                                        const loadMoreText = button.querySelector('.load-more-text');
                                        const loadMoreIcon = button.querySelector('.load-more-icon');

                                        // Apply animation and color change
                                        button.classList.add("bg-brand-primary", "text-white");
                                        button.querySelector(".btn-background").classList.add("h-full", "top-0");

                                        // Animate icon
                                        loadMoreIcon.classList.add("rotate-180", "transition-transform", "duration-500");

                                        // Show loading state
                                        loadMoreText.textContent = "Loading...";

                                        // Reset after animation completes
                                        setTimeout(() => {
                                            button.classList.remove("bg-brand-primary", "text-white");
                                            button.querySelector(".btn-background").classList.remove("h-full", "top-0");
                                            loadMoreIcon.classList.remove("rotate-180");
                                            loadMoreText.textContent = "Load More Products";
                                        }, 1500);
                                    }}
                                >
                                    <span className="btn-background absolute left-0 block w-full h-0 transition-all bg-brand-primary opacity-100 group-hover:h-full top-1/2 group-hover:top-0 duration-300 ease"></span>
                                    <span className="relative flex items-center">
                                        <span className="load-more-text">Load More Products</span>
                                        <svg xmlns="http://www.w3.org/2000/svg" className="load-more-icon h-5 w-5 ml-2 transition-all duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </span>
                                </motion.button>
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Newsletter Section */}
            <div className="relative overflow-hidden py-20">
                {/* Background with pattern and gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/90 to-purple-700/90 z-0">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                    {/* Animated blob */}
                    <div className="absolute top-1/4 -right-48 w-96 h-96 bg-pink-400/30 rounded-full blur-3xl animate-pulse-slow"></div>
                    <div className="absolute bottom-1/4 -left-48 w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="md:flex md:items-center md:justify-between">
                        <div className="md:w-1/2 mb-10 md:mb-0">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6 }}
                            >
                                <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Stay Updated with Our Latest Collections</h2>
                                <p className="text-white/80 text-lg mb-6 md:pr-12">Subscribe to our newsletter and be the first to know about new arrivals, exclusive offers, and fashion tips tailored just for you.</p>
                                <div className="flex space-x-4">
                                    <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                                        </svg>
                                    </div>
                                </div>
                            </motion.div>
                        </div>

                        <motion.div
                            className="md:w-1/2"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-xl">
                                <h3 className="text-xl font-bold text-white mb-4">Join Our Newsletter</h3>
                                <form className="space-y-4">
                                    <div>
                                        <label className="text-white/80 block text-sm font-medium mb-2">Full Name</label>
                                        <input
                                            type="text"
                                            placeholder="Your name"
                                            className="px-4 py-3 w-full rounded-lg bg-white/20 backdrop-blur-md border border-white/10 focus:outline-none focus:ring-2 focus:ring-white/50 text-white placeholder-white/50"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-white/80 block text-sm font-medium mb-2">Email Address</label>
                                        <input
                                            type="email"
                                            placeholder="your.email@example.com"
                                            className="px-4 py-3 w-full rounded-lg bg-white/20 backdrop-blur-md border border-white/10 focus:outline-none focus:ring-2 focus:ring-white/50 text-white placeholder-white/50"
                                        />
                                    </div>
                                    <div className="pt-2">
                                        <motion.button
                                            type="submit"
                                            className="w-full bg-white hover:bg-gray-100 text-brand-primary font-bold px-6 py-3 rounded-lg shadow-lg transition-colors duration-300"
                                            whileHover={{ scale: 1.03 }}
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            Subscribe Now
                                        </motion.button>
                                    </div>
                                    <p className="text-xs text-white/60 text-center mt-4">
                                        By subscribing, you agree to our Privacy Policy and consent to receive updates from our company.
                                    </p>
                                </form>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-gray-800 text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div>
                            <h3 className="text-xl font-bold mb-4">FASHION STUDIO</h3>
                            <p className="text-gray-300 mb-4">Your one-stop shop for premium fashion items, jewelry, and accessories.</p>
                            <div className="flex space-x-4">
                                <a href="#" className="text-gray-300 hover:text-white">
                                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                        <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                                    </svg>
                                </a>
                                <a href="#" className="text-gray-300 hover:text-white">
                                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                        <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                                    </svg>
                                </a>
                                <a href="#" className="text-gray-300 hover:text-white">
                                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                            <ul className="space-y-2">
                                <li><a href="#" className="text-gray-300 hover:text-white">Home</a></li>
                                <li><a href="#" className="text-gray-300 hover:text-white">Products</a></li>
                                <li><a href="#" className="text-gray-300 hover:text-white">About Us</a></li>
                                <li><a href="#" className="text-gray-300 hover:text-white">Contact</a></li>
                                <li><a href="#" className="text-gray-300 hover:text-white">FAQ</a></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
                            <address className="not-italic text-gray-300 space-y-2">
                                <p>123 Fashion Street</p>
                                <p>New York, NY 10001</p>
                                <p>Email: info@fashionhub.com</p>
                                <p>Phone: (123) 456-7890</p>
                            </address>
                        </div>
                    </div>
                    <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-400">
                        <p>&copy; 2025 FASHION STUDIO. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default Products;
