import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ShoppingBag } from 'lucide-react'

const CART_KEY = 'estore_cart'

const navigation = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Shop', path: '/product' },
    { name: 'Contact', path: '/contact' }
]

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    const [cartCount, setCartCount] = useState(0)

    useEffect(() => {
        const updateCartCount = () => {
            try {
                const cart = JSON.parse(
                    localStorage.getItem(CART_KEY) || '[]'
                )

                const total = Array.isArray(cart)
                    ? cart.reduce(
                        (sum, item) => sum + Number(item.quantity || 0),
                        0
                    )
                    : 0

                setCartCount(total)
            } catch {
                setCartCount(0)
            }
        }

        updateCartCount()

        window.addEventListener('cartUpdated', updateCartCount)
        window.addEventListener('storage', updateCartCount)

        return () => {
            window.removeEventListener('cartUpdated', updateCartCount)
            window.removeEventListener('storage', updateCartCount)
        }
    }, [])

    const closeMenu = () => setMenuOpen(false)

    const linkClass = ({ isActive }) =>
        `text-[15px] font-medium transition-colors duration-200 ${
            isActive
                ? 'text-[#1455b8]'
                : 'text-[#34495e] hover:text-[#1455b8]'
        }`

    const CartIcon = () => (
        <span className="relative inline-flex">
            <ShoppingBag size={22} />

            {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                    {cartCount > 99 ? '99+' : cartCount}
                </span>
            )}
        </span>
    )

    return (
        <header className="sticky top-0 z-50 border-b border-gray-100 bg-white">
            <div className="mx-auto flex min-h-[82px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">

                {/* Logo */}
                <Link
                    to="/"
                    onClick={closeMenu}
                    className="text-[29px] font-bold tracking-tight text-[#30495e] no-underline"
                >
                    eStore<span className="text-[#1455b8]">.</span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden items-center gap-9 md:flex">
                    {navigation.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={linkClass}
                        >
                            {item.name}
                        </NavLink>
                    ))}
                </nav>

                {/* Desktop Actions */}
                <div className="hidden items-center gap-3 md:flex">

                    {/* Shopping Cart */}
                    <Link
                        to="/add-to-cart"
                        aria-label={`Shopping Cart, ${cartCount} items`}
                        title="Shopping Cart"
                        className="relative flex h-11 w-11 items-center justify-center rounded-full text-[#34495e] transition hover:bg-blue-50 hover:text-[#1455b8]"
                    >
                        <CartIcon />
                    </Link>

                    {/* Login */}
                    <Link
                        to="/login"
                        className="rounded-full border border-[#1455b8] px-6 py-2.5 text-sm font-semibold text-[#1455b8] transition hover:bg-[#1455b8] hover:text-white no-underline"
                    >
                        Login
                    </Link>

                    {/* Register */}
                    <Link
                        to="/register"
                        className="rounded-full bg-[#1455b8] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#10438f] no-underline"
                    >
                        Register
                    </Link>
                </div>

                {/* Mobile Actions */}
                <div className="flex items-center gap-2 md:hidden">

                    {/* Mobile Shopping Cart */}
                    <Link
                        to="/add-to-cart"
                        onClick={closeMenu}
                        aria-label={`Shopping Cart, ${cartCount} items`}
                        title="Shopping Cart"
                        className="flex h-10 w-10 items-center justify-center rounded-full text-[#34495e] transition hover:bg-blue-50 hover:text-[#1455b8]"
                    >
                        <CartIcon />
                    </Link>

                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="rounded-lg p-2 text-[#30495e] transition hover:bg-gray-100"
                        aria-label="Toggle navigation"
                        aria-expanded={menuOpen}
                    >
                        {menuOpen ? (
                            <X size={25} />
                        ) : (
                            <Menu size={25} />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation Menu */}
            {menuOpen && (
                <div className="border-t border-gray-100 bg-white px-6 py-5 md:hidden">

                    <nav className="flex flex-col gap-5">
                        {navigation.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={linkClass}
                                onClick={closeMenu}
                            >
                                {item.name}
                            </NavLink>
                        ))}
                    </nav>

                    {/* Mobile Login and Register */}
                    <div className="mt-6 flex gap-3">
                        <Link
                            to="/login"
                            onClick={closeMenu}
                            className="flex-1 rounded-full border border-[#1455b8] py-2.5 text-center text-sm font-semibold text-[#1455b8] transition hover:bg-blue-50 no-underline"
                        >
                            Login
                        </Link>

                        <Link
                            to="/register"
                            onClick={closeMenu}
                            className="flex-1 rounded-full bg-[#1455b8] py-2.5 text-center text-sm font-semibold text-white transition hover:bg-[#10438f] no-underline"
                        >
                            Register
                        </Link>
                    </div>
                </div>
            )}
        </header>
    )
}

export default Navbar