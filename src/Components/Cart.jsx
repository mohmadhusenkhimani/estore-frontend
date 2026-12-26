import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    ShoppingBag,
    Trash2,
    Plus,
    Minus,
    ArrowLeft,
    ShieldCheck,
    Truck,
    ShoppingCart,
    Package
} from 'lucide-react'

const CART_KEY = 'estore_cart'

const formatPrice = (price) =>
    new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(Number(price) || 0)

const getImageUrl = (item) => {
    const image = item.productImage || item.imageUrl || ''

    if (!image) return ''

    if (
        image.startsWith('http://') ||
        image.startsWith('https://') ||
        image.startsWith('data:') ||
        image.startsWith('/')
    ) {
        return image
    }

    return `/uploads/${image}`
}

const Cart = () => {
    const [items, setItems] = useState([])
    const [notice, setNotice] = useState('')

    const fetchCart = () => {
        try {
            const savedCart = JSON.parse(
                localStorage.getItem(CART_KEY) || '[]'
            )

            const validCart = Array.isArray(savedCart)
                ? savedCart.filter((item) => item && item.productId)
                : []

            setItems(validCart)
        } catch (error) {
            console.error('Unable to load cart:', error)
            setItems([])
        }
    }

    useEffect(() => {
        fetchCart()

        const handleCartUpdate = () => fetchCart()

        window.addEventListener('cartUpdated', handleCartUpdate)
        window.addEventListener('storage', handleCartUpdate)

        return () => {
            window.removeEventListener('cartUpdated', handleCartUpdate)
            window.removeEventListener('storage', handleCartUpdate)
        }
    }, [])

    const saveCart = (updatedItems) => {
        try {
            localStorage.setItem(CART_KEY, JSON.stringify(updatedItems))
            setItems(updatedItems)

            window.dispatchEvent(new Event('cartUpdated'))
        } catch (error) {
            console.error('Unable to save cart:', error)
            setNotice('Unable to update your cart. Please try again.')
        }
    }

    const updateQuantity = (productId, change) => {
        const updatedItems = items.map((item) => {
            if (String(item.productId) !== String(productId)) {
                return item
            }

            const currentQuantity = Math.max(
                1,
                Number(item.quantity) || 1
            )

            const newQuantity = Math.max(
                1,
                Math.min(99, currentQuantity + change)
            )

            return {
                ...item,
                quantity: newQuantity
            }
        })

        saveCart(updatedItems)
    }

    const removeItem = (productId) => {
        const updatedItems = items.filter(
            (item) => String(item.productId) !== String(productId)
        )

        saveCart(updatedItems)
        setNotice('Product removed from your cart.')
    }

    const clearCart = () => {
        saveCart([])
        setNotice('Your cart has been cleared.')
    }

    const totalQuantity = items.reduce(
        (total, item) => total + Math.max(0, Number(item.quantity) || 0),
        0
    )

    const totalAmount = items.reduce(
        (total, item) =>
            total +
            (Math.max(0, Number(item.productPrice) || 0) *
                Math.max(0, Number(item.quantity) || 0)),
        0
    )

    if (items.length === 0) {
        return (
            <section className="flex min-h-[65vh] items-center justify-center bg-[#f8fafc] px-5 py-16">
                <div className="max-w-md text-center">
                    <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-blue-50 text-[#1455b8]">
                        <ShoppingBag size={42} />
                    </div>

                    <h1 className="mt-7 text-3xl font-bold text-slate-800">
                        Your cart is empty
                    </h1>

                    <p className="mt-3 leading-7 text-slate-500">
                        You haven't added any products yet. Explore our
                        collection and find something you love.
                    </p>

                    <Link
                        to="/product"
                        className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#1455b8] px-7 py-3 font-semibold text-white transition hover:bg-[#10438f] no-underline"
                    >
                        Start Shopping
                        <ArrowLeft size={18} className="rotate-180" />
                    </Link>
                </div>
            </section>
        )
    }

    return (
        <main className="min-h-screen bg-[#f8fafc] px-5 py-12 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-7xl">

                {/* Page Header */}
                <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-wider text-[#1455b8]">
                            Your Shopping Cart
                        </p>

                        <h1 className="mt-2 text-3xl font-bold text-slate-800 sm:text-4xl">
                            Shopping Cart
                        </h1>

                        <p className="mt-2 text-slate-500">
                            {items.length}{' '}
                            {items.length === 1 ? 'product' : 'products'} in
                            your cart
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={clearCart}
                        className="text-left text-sm font-semibold text-red-500 transition hover:text-red-700"
                    >
                        Clear Cart
                    </button>
                </div>

                {/* Notification */}
                {notice && (
                    <div
                        role="status"
                        className="mb-6 flex items-center justify-between rounded-xl border border-blue-100 bg-blue-50 px-5 py-4 text-sm text-blue-700"
                    >
                        <span>{notice}</span>

                        <button
                            type="button"
                            onClick={() => setNotice('')}
                            aria-label="Close notification"
                            className="font-bold"
                        >
                            ×
                        </button>
                    </div>
                )}

                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">

                    {/* Cart Products */}
                    <section className="space-y-4 lg:col-span-2">
                        {items.map((item) => {
                            const imageUrl = getImageUrl(item)
                            const quantity = Math.max(
                                1,
                                Number(item.quantity) || 1
                            )
                            const price = Math.max(
                                0,
                                Number(item.productPrice) || 0
                            )

                            return (
                                <article
                                    key={item.productId}
                                    className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6"
                                >
                                    <div className="flex flex-col gap-5 sm:flex-row">

                                        {/* Product Image */}
                                        <div className="flex h-36 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-50 sm:w-36">
                                            {imageUrl ? (
                                                <img
                                                    src={imageUrl}
                                                    alt={item.productName || 'Product'}
                                                    className="h-full w-full object-contain p-3"
                                                    onError={(event) => {
                                                        event.currentTarget.style.display = 'none'
                                                    }}
                                                />
                                            ) : (
                                                <Package
                                                    size={38}
                                                    className="text-gray-300"
                                                />
                                            )}
                                        </div>

                                        {/* Product Information */}
                                        <div className="flex flex-1 flex-col justify-between gap-4">
                                            <div>
                                                {item.category && (
                                                    <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-blue-600">
                                                        {String(item.category).replaceAll('-', ' ')}
                                                    </p>
                                                )}

                                                <h2 className="text-lg font-semibold text-slate-800">
                                                    {item.productName || 'Product'}
                                                </h2>

                                                <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">
                                                    {item.productDescription ||
                                                        'No description available.'}
                                                </p>

                                                <p className="mt-3 text-lg font-bold text-[#1455b8]">
                                                    {formatPrice(price)}
                                                </p>
                                            </div>

                                            {/* Quantity and Price */}
                                            <div className="flex flex-wrap items-center justify-between gap-4">
                                                <div className="flex items-center rounded-full border border-gray-200">
                                                    <button
                                                        type="button"
                                                        disabled={quantity <= 1}
                                                        onClick={() =>
                                                            updateQuantity(
                                                                item.productId,
                                                                -1
                                                            )
                                                        }
                                                        className="flex h-9 w-10 items-center justify-center text-slate-600 transition hover:text-[#1455b8] disabled:cursor-not-allowed disabled:opacity-40"
                                                        aria-label="Decrease quantity"
                                                    >
                                                        <Minus size={16} />
                                                    </button>

                                                    <span className="min-w-9 text-center text-sm font-semibold text-slate-800">
                                                        {quantity}
                                                    </span>

                                                    <button
                                                        type="button"
                                                        disabled={quantity >= 99}
                                                        onClick={() =>
                                                            updateQuantity(
                                                                item.productId,
                                                                1
                                                            )
                                                        }
                                                        className="flex h-9 w-10 items-center justify-center text-slate-600 transition hover:text-[#1455b8] disabled:cursor-not-allowed disabled:opacity-40"
                                                        aria-label="Increase quantity"
                                                    >
                                                        <Plus size={16} />
                                                    </button>
                                                </div>

                                                <div className="flex items-center gap-4">
                                                    <span className="font-bold text-slate-800">
                                                        {formatPrice(price * quantity)}
                                                    </span>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            removeItem(item.productId)
                                                        }
                                                        className="inline-flex items-center gap-2 text-sm font-medium text-red-500 transition hover:text-red-700"
                                                    >
                                                        <Trash2 size={17} />
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </article>
                            )
                        })}
                    </section>

                    {/* Order Summary */}
                    <aside className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:sticky lg:top-28">
                        <h2 className="text-xl font-bold text-slate-800">
                            Order Summary
                        </h2>

                        <div className="mt-6 space-y-4 border-b border-gray-100 pb-6">
                            <div className="flex justify-between text-sm text-slate-500">
                                <span>Products</span>
                                <span>{items.length}</span>
                            </div>

                            <div className="flex justify-between text-sm text-slate-500">
                                <span>Total Quantity</span>
                                <span>{totalQuantity}</span>
                            </div>

                            <div className="flex justify-between text-sm text-slate-500">
                                <span>Subtotal</span>
                                <span>{formatPrice(totalAmount)}</span>
                            </div>

                            <div className="flex justify-between text-sm text-slate-500">
                                <span>Delivery</span>
                                <span className="font-medium text-green-600">
                                    Free
                                </span>
                            </div>
                        </div>

                        <div className="flex items-center justify-between py-6">
                            <span className="font-semibold text-slate-700">
                                Total Amount
                            </span>

                            <span className="text-2xl font-bold text-[#1455b8]">
                                {formatPrice(totalAmount)}
                            </span>
                        </div>

                        {/* Checkout */}
                        <button
                            type="button"
                            disabled
                            className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-gray-300 px-6 py-3.5 font-semibold text-gray-600"
                        >
                            <ShoppingCart size={19} />
                            Checkout Coming Soon
                        </button>

                        <p className="mt-3 text-center text-xs text-gray-400">
                            Checkout will be available after backend integration.
                        </p>

                        {/* Benefits */}
                        <div className="mt-6 space-y-4 border-t border-gray-100 pt-6">
                            <div className="flex items-center gap-3 text-sm text-slate-500">
                                <ShieldCheck
                                    size={20}
                                    className="shrink-0 text-green-600"
                                />
                                Shopping cart saved on your device
                            </div>

                            <div className="flex items-center gap-3 text-sm text-slate-500">
                                <Truck
                                    size={20}
                                    className="shrink-0 text-[#1455b8]"
                                />
                                Convenient shopping experience
                            </div>
                        </div>

                        <Link
                            to="/product"
                            className="mt-6 flex items-center justify-center gap-2 text-sm font-semibold text-[#1455b8] no-underline hover:text-[#10438f]"
                        >
                            <ArrowLeft size={17} />
                            Continue Shopping
                        </Link>
                    </aside>
                </div>
            </div>
        </main>
    )
}

export default Cart