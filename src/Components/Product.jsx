
import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import {
    ShoppingCart,
    Eye,
    Search,
    SlidersHorizontal,
    Star,
    Package,
    LoaderCircle,
    ArrowRight,
    CheckCircle2
} from 'lucide-react'
import axios from '../utils/axiosInstance'

const CART_KEY = 'estore_cart'

const formatPrice = (price) =>
    new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(price || 0)

const Product = () => {
    const [productList, setProductList] = useState([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('all')
    const [sortBy, setSortBy] = useState('default')
    const [notice, setNotice] = useState('')
    const [addingProduct, setAddingProduct] = useState('')
    const [addedProduct, setAddedProduct] = useState('')
    const [searchParams] = useSearchParams()

    const navigate = useNavigate()

    const fetchDummyProducts = async () => {
        try {
            const response = await fetch('https://dummyjson.com/products?limit=100')

            if (!response.ok) {
                throw new Error('Unable to load products')
            }

            const data = await response.json()

            const products = data.products.map((item) => ({
                _id: `demo-${item.id}`,
                productName: item.title,
                productDescription: item.description,
                productPrice: Math.round(item.price * 85),
                imageUrl: item.thumbnail,
                category: item.category,
                rating: item.rating,
                isDemo: true
            }))

            setProductList(products)
        } catch (error) {
            console.error('Unable to load demo products:', error)
            setProductList([])
        }
    }

    const fetchProduct = async () => {
        try {
            const { data } = await axios.get('/product/list')

            if (data.productList?.length > 0) {
                setProductList(data.productList)
            } else {
                await fetchDummyProducts()
            }
        } catch (error) {
            console.error('Unable to fetch store products:', error)
            await fetchDummyProducts()
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchProduct()
    }, [])

    useEffect(() => {
        const category = searchParams.get('category')
        setSelectedCategory(category || 'all')
    }, [searchParams])

    const categories = useMemo(() => {
        return [
            ...new Set(
                productList
                    .map((item) => item.category)
                    .filter(Boolean)
            )
        ]
    }, [productList])

    const filteredProducts = useMemo(() => {
        let products = [...productList]

        if (search.trim()) {
            products = products.filter((item) =>
                item.productName?.toLowerCase().includes(search.toLowerCase())
            )
        }

        if (selectedCategory !== 'all') {
            products = products.filter(
                (item) => item.category === selectedCategory
            )
        }

        if (sortBy === 'low-high') {
            products.sort((a, b) => a.productPrice - b.productPrice)
        } else if (sortBy === 'high-low') {
            products.sort((a, b) => b.productPrice - a.productPrice)
        } else if (sortBy === 'name') {
            products.sort((a, b) =>
                a.productName.localeCompare(b.productName)
            )
        }

        return products
    }, [productList, search, selectedCategory, sortBy])

    const handleAddToCart = (item) => {
        try {
            setAddingProduct(item._id)
            setNotice('')
            setAddedProduct('')

            const savedCart = JSON.parse(localStorage.getItem(CART_KEY) || '[]')

            const existingProduct = savedCart.find(
                (product) => product.productId === item._id
            )

            if (existingProduct) {
                existingProduct.quantity += 1
            } else {
                savedCart.push({
                    productId: item._id,
                    productName: item.productName,
                    productDescription: item.productDescription,
                    productPrice: Number(item.productPrice) || 0,
                    productImage: item.productImage || '',
                    imageUrl: item.imageUrl || '',
                    category: item.category || '',
                    quantity: 1
                })
            }

            localStorage.setItem(CART_KEY, JSON.stringify(savedCart))

            setAddedProduct(item._id)
            setNotice(`${item.productName} added to your cart successfully.`)

            window.dispatchEvent(new Event('cartUpdated'))
        } catch (error) {
            console.error('Unable to add product:', error)
            setNotice('Unable to add this product. Please try again.')
        } finally {
            setAddingProduct('')
        }
    }

    const handleProductDetail = (item) => {
        if (item.isDemo || String(item._id).startsWith('demo-')) {
            setNotice('Detailed product information is not available for preview products.')
            return
        }

        navigate(`/product/${item._id}`)
    }

    return (
        <main className="min-h-screen bg-white">
            <section className="border-b border-gray-100 bg-slate-50">
                <div className="mx-auto max-w-7xl px-6 py-14 text-center lg:px-8 md:py-16">
                    <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600">
                        <ShoppingCart size={16} />
                        Explore Our Collection
                    </span>

                    <h1 className="text-4xl font-bold text-slate-800 md:text-5xl">
                        Our Shop
                    </h1>

                    <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-500">
                        Discover our latest collection and find the products
                        you love at eStore.
                    </p>

                    <div className="mt-7 flex justify-center gap-6 text-sm text-gray-500">
                        <span className="flex items-center gap-2">
                            <Package size={17} className="text-blue-600" />
                            Quality Products
                        </span>
                        <span className="flex items-center gap-2">
                            <ShoppingCart size={17} className="text-blue-600" />
                            Easy Shopping
                        </span>
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8 md:py-16">
                <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 md:text-3xl">
                            Browse Products
                        </h2>
                        <p className="mt-2 text-sm text-gray-500">
                            Find something perfect for you.
                        </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">
                        <div className="relative">
                            <Search
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                            />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search products..."
                                className="w-full rounded-lg border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-64"
                            />
                        </div>

                        <div className="relative">
                            <SlidersHorizontal
                                size={17}
                                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                            />
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="w-full cursor-pointer appearance-none rounded-lg border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-700 outline-none focus:border-blue-500 sm:w-48"
                            >
                                <option value="default">Default Sorting</option>
                                <option value="low-high">Price: Low to High</option>
                                <option value="high-low">Price: High to Low</option>
                                <option value="name">Name: A to Z</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="mb-8 flex flex-wrap gap-2">
                    <button
                        onClick={() => setSelectedCategory('all')}
                        className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                            selectedCategory === 'all'
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-600'
                        }`}
                    >
                        All Products
                    </button>

                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`rounded-full px-5 py-2.5 text-sm font-medium capitalize transition-colors ${
                                selectedCategory === category
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-600'
                            }`}
                        >
                            {category.replaceAll('-', ' ')}
                        </button>
                    ))}
                </div>

                {notice && (
                    <div className="mb-6 flex items-center justify-between gap-4 rounded-lg border border-green-100 bg-green-50 px-4 py-3 text-sm text-green-700">
                        <div className="flex items-center gap-2">
                            <CheckCircle2 size={18} className="shrink-0" />
                            <p>{notice}</p>
                        </div>

                        <button
                            onClick={() => setNotice('')}
                            className="font-semibold hover:text-green-900"
                            aria-label="Dismiss message"
                        >
                            ×
                        </button>
                    </div>
                )}

                <div className="mb-6 flex items-center justify-between">
                    <p className="text-sm text-gray-500">
                        {loading
                            ? 'Loading products...'
                            : `Showing ${filteredProducts.length} products`}
                    </p>

                    {!loading && (
                        <p className="text-xs text-gray-400">
                            eStore Collection
                        </p>
                    )}
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-24">
                        <LoaderCircle size={38} className="animate-spin text-blue-600" />
                        <p className="mt-4 text-sm text-gray-500">
                            Loading our latest products...
                        </p>
                    </div>
                ) : filteredProducts.length === 0 ? (
                    <div className="rounded-2xl bg-slate-50 py-20 text-center">
                        <ShoppingCart size={28} className="mx-auto text-gray-400" />

                        <h3 className="mt-5 text-xl font-bold text-slate-800">
                            No Products Found
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            Try changing your search or selected category.
                        </p>

                        <button
                            onClick={() => {
                                setSearch('')
                                setSelectedCategory('all')
                                setSortBy('default')
                            }}
                            className="mt-6 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                        >
                            Clear Filters
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {filteredProducts.map((item) => (
                            <article
                                key={item._id}
                                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                            >
                                <div className="relative h-64 overflow-hidden bg-slate-50 p-5">
                                    <img
                                        src={
                                            item.imageUrl ||
                                            (item.productImage
                                                ? `/uploads/${item.productImage}`
                                                : '')
                                        }
                                        alt={item.productName}
                                        loading="lazy"
                                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                                    />

                                    {item.isDemo && (
                                        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-gray-500 shadow-sm">
                                            Preview
                                        </span>
                                    )}

                                    <button
                                        onClick={() => handleProductDetail(item)}
                                        aria-label={`View ${item.productName}`}
                                        className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-700 shadow-md transition-colors hover:bg-blue-600 hover:text-white"
                                    >
                                        <Eye size={18} />
                                    </button>
                                </div>

                                <div className="p-5">
                                    {item.category && (
                                        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-blue-600">
                                            {item.category.replaceAll('-', ' ')}
                                        </p>
                                    )}

                                    <h3 className="truncate text-base font-semibold text-slate-800">
                                        {item.productName}
                                    </h3>

                                    <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-gray-500">
                                        {item.productDescription}
                                    </p>

                                    {item.rating && (
                                        <div className="mt-3 flex items-center gap-1 text-amber-500">
                                            <Star size={15} fill="currentColor" />
                                            <span className="text-sm font-semibold text-slate-700">
                                                {item.rating}
                                            </span>
                                            <span className="text-xs text-gray-400">
                                                Customer rating
                                            </span>
                                        </div>
                                    )}

                                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-gray-100 pt-4">
                                        <span className="text-xl font-bold text-slate-800">
                                            {formatPrice(item.productPrice)}
                                        </span>

                                        <button
                                            onClick={() => handleAddToCart(item)}
                                            disabled={addingProduct === item._id}
                                            className={`flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition-colors disabled:opacity-60 ${
                                                addedProduct === item._id
                                                    ? 'bg-green-600'
                                                    : 'bg-blue-600 hover:bg-blue-700'
                                            }`}
                                        >
                                            {addingProduct === item._id ? (
                                                <LoaderCircle size={17} className="animate-spin" />
                                            ) : addedProduct === item._id ? (
                                                <CheckCircle2 size={17} />
                                            ) : (
                                                <ShoppingCart size={17} />
                                            )}

                                            {addedProduct === item._id ? 'Added' : 'Add to Cart'}
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>

            <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-8">
                <div className="flex flex-col items-center justify-between gap-6 rounded-2xl bg-slate-50 px-6 py-10 md:flex-row md:px-12 md:py-12">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">
                            Find Your Next Favourite Product
                        </h2>
                        <p className="mt-2 text-sm text-gray-500">
                            Explore the eStore collection and enjoy shopping.
                        </p>
                    </div>

                    <button
                        onClick={() => navigate('/')}
                        className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                    >
                        Back to Home
                        <ArrowRight size={18} />
                    </button>
                </div>
            </section>
        </main>
    )
}

export default Product
