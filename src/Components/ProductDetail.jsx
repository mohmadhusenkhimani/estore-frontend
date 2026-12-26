import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
    ShoppingCart,
    ArrowLeft,
    ShieldCheck,
    Truck,
    RefreshCcw,
    LoaderCircle,
    Minus,
    Plus,
    Package,
    CheckCircle
} from 'lucide-react'
import axios from '../utils/axiosInstance'

const CART_KEY = 'estore_cart'

const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(Number(price) || 0)
}

const ProductDetail = () => {
    const [productDetail, setProductDetail] = useState(null)
    const [loading, setLoading] = useState(true)
    const [quantity, setQuantity] = useState(1)
    const [addingToCart, setAddingToCart] = useState(false)
    const [notice, setNotice] = useState('')
    const [error, setError] = useState('')

    const { id } = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        const fetchProductDetail = async () => {
            try {
                setLoading(true)
                setError('')
                setProductDetail(null)

                const { data } = await axios.get(
                    `/product/product-detail/${id}`
                )

                if (!data?.product) {
                    throw new Error('Product not found.')
                }

                setProductDetail(data.product)
            } catch (err) {
                console.error('Unable to fetch product details:', err)

                setError(
                    err.response?.data?.message ||
                    err.message ||
                    'Unable to load product details. Please try again.'
                )
            } finally {
                setLoading(false)
            }
        }

        fetchProductDetail()
    }, [id])

    const handleAddToCart = () => {
        if (!productDetail?._id) return

        try {
            setAddingToCart(true)
            setNotice('')

            const savedCart = JSON.parse(
                localStorage.getItem(CART_KEY) || '[]'
            )

            const cart = Array.isArray(savedCart) ? savedCart : []

            const existingProduct = cart.find(
                (item) => String(item.productId) === String(productDetail._id)
            )

            if (existingProduct) {
                existingProduct.quantity =
                    Number(existingProduct.quantity || 0) + quantity
            } else {
                cart.push({
                    productId: productDetail._id,
                    productName: productDetail.productName,
                    productDescription: productDetail.productDescription || '',
                    productPrice: Number(productDetail.productPrice) || 0,
                    productImage: productDetail.productImage || '',
                    imageUrl: productDetail.imageUrl || '',
                    category: productDetail.category || '',
                    quantity
                })
            }

            localStorage.setItem(CART_KEY, JSON.stringify(cart))

            window.dispatchEvent(new Event('cartUpdated'))

            setNotice('Product added to your cart successfully!')
            setQuantity(1)
        } catch (err) {
            console.error('Unable to add product to cart:', err)
            setNotice('Unable to add product to cart. Please try again.')
        } finally {
            setAddingToCart(false)
        }
    }

    const imageUrl = productDetail?.productImage
        ? `/uploads/${productDetail.productImage}`
        : productDetail?.imageUrl

    if (loading) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center">
                <LoaderCircle
                    size={40}
                    className="animate-spin text-blue-600"
                />

                <p className="mt-4 text-sm text-gray-500">
                    Loading product details...
                </p>
            </div>
        )
    }

    if (error || !productDetail) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-gray-400">
                    <Package size={30} />
                </div>

                <h2 className="mt-5 text-2xl font-bold text-slate-800">
                    Product Not Found
                </h2>

                <p className="mt-2 max-w-md text-sm text-gray-500">
                    {error || 'This product may no longer be available.'}
                </p>

                <Link
                    to="/product"
                    className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700 no-underline"
                >
                    <ArrowLeft size={18} />
                    Back to Shop
                </Link>
            </div>
        )
    }

    return (
        <main className="min-h-screen bg-white">

            {/* Breadcrumb */}
            <section className="border-b border-gray-100 bg-slate-50">
                <div className="mx-auto max-w-7xl px-6 py-5 lg:px-8">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Link
                            to="/"
                            className="text-gray-500 transition hover:text-blue-600 no-underline"
                        >
                            Home
                        </Link>

                        <span>/</span>

                        <Link
                            to="/product"
                            className="text-gray-500 transition hover:text-blue-600 no-underline"
                        >
                            Shop
                        </Link>

                        <span>/</span>

                        <span className="truncate font-medium text-slate-800">
                            {productDetail.productName}
                        </span>
                    </div>
                </div>
            </section>

            {/* Product Details */}
            <section className="mx-auto max-w-7xl px-6 py-12 md:py-16 lg:px-8">

                <button
                    type="button"
                    onClick={() => navigate('/product')}
                    className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition-colors hover:text-blue-600"
                >
                    <ArrowLeft size={18} />
                    Back to Products
                </button>

                <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">

                    {/* Product Image */}
                    <div className="flex min-h-[350px] items-center justify-center rounded-2xl bg-slate-50 p-6 md:min-h-[500px] md:p-10">
                        {imageUrl ? (
                            <img
                                src={imageUrl}
                                alt={productDetail.productName}
                                className="h-[350px] w-full object-contain md:h-[450px]"
                            />
                        ) : (
                            <div className="flex flex-col items-center gap-3 text-gray-400">
                                <Package size={48} />
                                <span className="text-sm">
                                    Image unavailable
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Product Information */}
                    <div className="pt-2">

                        <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-blue-600">
                            Product Details
                        </span>

                        <h1 className="mt-5 text-3xl font-bold leading-tight text-slate-800 md:text-4xl">
                            {productDetail.productName}
                        </h1>

                        <div className="mt-5">
                            <span className="text-3xl font-bold text-blue-600">
                                {formatPrice(productDetail.productPrice)}
                            </span>
                        </div>

                        <div className="my-7 border-t border-gray-100" />

                        {/* Description */}
                        <div>
                            <h2 className="mb-3 text-lg font-semibold text-slate-800">
                                Product Description
                            </h2>

                            <p className="leading-7 text-gray-500">
                                {productDetail.productDescription ||
                                    'No description is available for this product.'}
                            </p>
                        </div>

                        <div className="my-7 border-t border-gray-100" />

                        {/* Quantity and Add to Cart */}
                        <div className="flex flex-wrap items-center gap-5">

                            <div>
                                <p className="mb-3 text-sm font-semibold text-slate-700">
                                    Quantity
                                </p>

                                <div className="flex items-center overflow-hidden rounded-lg border border-gray-200">

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setQuantity((previous) =>
                                                Math.max(1, previous - 1)
                                            )
                                        }
                                        disabled={quantity <= 1}
                                        className="flex h-11 w-11 items-center justify-center text-slate-600 transition hover:bg-gray-100 disabled:opacity-40"
                                        aria-label="Decrease quantity"
                                    >
                                        <Minus size={16} />
                                    </button>

                                    <span className="w-12 text-center font-semibold text-slate-800">
                                        {quantity}
                                    </span>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setQuantity((previous) =>
                                                Math.min(10, previous + 1)
                                            )
                                        }
                                        disabled={quantity >= 10}
                                        className="flex h-11 w-11 items-center justify-center text-slate-600 transition hover:bg-gray-100 disabled:opacity-40"
                                        aria-label="Increase quantity"
                                    >
                                        <Plus size={16} />
                                    </button>

                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={handleAddToCart}
                                disabled={addingToCart}
                                className="mt-7 flex min-w-[180px] flex-1 items-center justify-center gap-3 rounded-lg bg-blue-600 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
                            >
                                {addingToCart ? (
                                    <LoaderCircle
                                        size={19}
                                        className="animate-spin"
                                    />
                                ) : (
                                    <ShoppingCart size={19} />
                                )}

                                {addingToCart ? 'Adding...' : 'Add to Cart'}
                            </button>
                        </div>

                        {/* Cart Notice */}
                        {notice && (
                            <div className="mt-5 flex items-start justify-between gap-3 rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-700">
                                <div className="flex items-start gap-2">
                                    <CheckCircle
                                        size={18}
                                        className="mt-0.5 shrink-0"
                                    />

                                    <p>{notice}</p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setNotice('')}
                                    aria-label="Dismiss message"
                                    className="font-semibold"
                                >
                                    ×
                                </button>
                            </div>
                        )}

                        {/* Product Benefits */}
                        <div className="mt-8 space-y-5 border-t border-gray-100 pt-7">

                            <div className="flex items-center gap-4">
                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                                    <Truck size={21} />
                                </div>

                                <div>
                                    <h3 className="text-sm font-semibold text-slate-800">
                                        Convenient Delivery
                                    </h3>

                                    <p className="mt-1 text-xs text-gray-500">
                                        Get your order delivered to your doorstep.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                                    <ShieldCheck size={21} />
                                </div>

                                <div>
                                    <h3 className="text-sm font-semibold text-slate-800">
                                        Secure Shopping
                                    </h3>

                                    <p className="mt-1 text-xs text-gray-500">
                                        Enjoy a convenient shopping experience.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                                    <RefreshCcw size={21} />
                                </div>

                                <div>
                                    <h3 className="text-sm font-semibold text-slate-800">
                                        Customer Support
                                    </h3>

                                    <p className="mt-1 text-xs text-gray-500">
                                        We are here to help with your questions.
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default ProductDetail