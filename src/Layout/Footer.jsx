
import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail } from 'lucide-react'

const Footer = () => {
    const currentYear = new Date().getFullYear()

    const shopLinks = [
        { name: 'All Products', path: '/product' },
        { name: 'Clothing', path: '/product?category=clothing' },
        { name: 'Accessories', path: '/product?category=accessories' },
        { name: 'Electronics', path: '/product?category=electronics' },
        { name: 'Shopping Cart', path: '/add-to-cart' }
    ]

    const supportLinks = [
        { name: 'Help Center', path: '/contact' },
        { name: 'Order Status', path: '/order' },
        { name: 'Shipping Information', path: '/contact' },
        { name: 'Returns & Exchanges', path: '/contact' },
        { name: 'Contact Us', path: '/contact' }
    ]

    const companyLinks = [
        { name: 'About Us', path: '/about' },
        { name: 'Contact', path: '/contact' },
        { name: 'My Account', path: '/login' },
        { name: 'Create Account', path: '/register' }
    ]

    const socialLinks = [
        { name: 'f', label: 'Facebook' },
        { name: '◎', label: 'Instagram' },
        { name: 'X', label: 'Twitter' },
        { name: '▶', label: 'YouTube' }
    ]

    const renderLinks = (links) => (
        <ul className="space-y-4 text-sm">
            {links.map((item) => (
                <li key={item.name}>
                    <Link
                        to={item.path}
                        className="text-gray-500 hover:text-blue-600 no-underline transition-colors duration-200"
                    >
                        {item.name}
                    </Link>
                </li>
            ))}
        </ul>
    )

    return (
        <footer className="bg-white border-t border-gray-200">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">

                    <div>
                        <Link
                            to="/"
                            className="text-3xl font-bold text-slate-800 no-underline"
                        >
                            eStore<span className="text-blue-600">.</span>
                        </Link>

                        <p className="text-gray-500 text-sm leading-7 mt-5">
                            Discover the latest fashion and quality products.
                            Enjoy a simple and convenient shopping experience
                            with eStore.
                        </p>

                        <div className="space-y-4 mt-6 text-sm text-gray-600">
                            <div className="flex items-start gap-3">
                                <MapPin size={19} className="text-blue-600 shrink-0 mt-1" />
                                <span>Ahmedabad, Gujarat, India</span>
                            </div>

                            <div className="flex items-center gap-3">
                                <Phone size={19} className="text-blue-600 shrink-0" />
                                <span>+91 98765 43210</span>
                            </div>

                            <div className="flex items-center gap-3">
                                <Mail size={19} className="text-blue-600 shrink-0" />
                                <span>support@estore.com</span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold text-slate-800 mb-6">
                            Shop
                        </h3>
                        {renderLinks(shopLinks)}
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold text-slate-800 mb-6">
                            Support
                        </h3>
                        {renderLinks(supportLinks)}
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold text-slate-800 mb-6">
                            Company
                        </h3>
                        {renderLinks(companyLinks)}
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold text-slate-800 mb-6">
                            Follow Us
                        </h3>

                        <p className="text-sm text-gray-500 leading-6 mb-5">
                            Follow us for the latest collections, products
                            and exclusive offers.
                        </p>

                        <div className="flex items-center gap-3">
                            {socialLinks.map((social) => (
                                <span
                                    key={social.label}
                                    title={social.label}
                                    aria-label={social.label}
                                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-slate-700 font-semibold text-lg hover:bg-blue-600 hover:text-white transition-colors duration-200 cursor-pointer"
                                >
                                    {social.name}
                                </span>
                            ))}
                        </div>
                    </div>

                </div>
            </div>

            <div className="border-t border-gray-200">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-sm text-gray-500 text-center">
                        © {currentYear}{' '}
                        <span className="font-semibold text-slate-800">
                            eStore
                        </span>
                        . All Rights Reserved.
                    </p>

                    <p className="text-sm text-gray-500 text-center">
                        Designed with care for a better shopping experience.
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
