import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, Menu, X } from 'lucide-react';
import { cn } from '../../lib/utils';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Food Listings', path: '/listings' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="bg-nature-600 p-2 rounded-lg">
                                <Heart className="h-6 w-6 text-white" />
                            </div>
                            <span className="text-xl font-bold text-gray-900">FoodShare+</span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={cn(
                                    "text-sm font-medium transition-colors hover:text-nature-600",
                                    isActive(link.path) ? "text-nature-700" : "text-gray-500"
                                )}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            to="/post"
                            className="bg-nature-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-nature-700 transition-colors shadow-lg shadow-nature-600/20"
                        >
                            Share Food
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <div className="flex items-center md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-500 hover:text-gray-700 p-2"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-100">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                onClick={() => setIsOpen(false)}
                                className={cn(
                                    "block px-3 py-2 rounded-md text-base font-medium",
                                    isActive(link.path)
                                        ? "bg-nature-50 text-nature-700"
                                        : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                                )}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            to="/post"
                            onClick={() => setIsOpen(false)}
                            className="block w-full text-center mt-4 bg-nature-600 text-white px-4 py-3 rounded-lg text-base font-medium hover:bg-nature-700"
                        >
                            Share Food
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
