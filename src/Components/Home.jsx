
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Truck,
  ShieldCheck,
  RefreshCcw,
  Headphones,
  Heart,
  Star,
  PiggyBank,
  Percent,
  ShoppingBag,
  CheckCircle2,
  LoaderCircle,
} from 'lucide-react'

const API_URL = 'https://dummyjson.com/products?limit=100'

const benefits = [
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'Enjoy free shipping on eligible orders with a smooth delivery experience.',
  },
  {
    icon: PiggyBank,
    title: 'Money Back Guarantee',
    description: 'Shop confidently with our simple money-back guarantee.',
  },
  {
    icon: Percent,
    title: 'Discount Offers',
    description: 'Discover exciting offers and great deals on selected products.',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Our support team is here whenever you need assistance.',
  },
]

const formatPrice = (price) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(price)

const Home = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [wishlist, setWishlist] = useState([])
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    const fetchProducts = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(API_URL, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error('Unable to load products. Please try again.')
        }

        const data = await response.json()
        setProducts(data.products || [])
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Something went wrong.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchProducts()

    return () => controller.abort()
  }, [])

  const categories = useMemo(() => {
    const categoryMap = new Map()

    products.forEach((product) => {
      if (!categoryMap.has(product.category)) {
        categoryMap.set(product.category, product)
      }
    })

    return Array.from(categoryMap.entries()).slice(0, 6).map(([name, product]) => ({
      name,
      image: product.thumbnail,
      count: products.filter((item) => item.category === name).length,
    }))
  }, [products])

  const bestSellers = useMemo(
    () => [...products].sort((a, b) => b.rating - a.rating).slice(0, 4),
    [products],
  )

  const featuredProducts = useMemo(
    () => [...products].sort((a, b) => b.discountPercentage - a.discountPercentage).slice(0, 8),
    [products],
  )

  const heroProduct = products[0]

  const toggleWishlist = (productId) => {
    setWishlist((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId],
    )
  }

  const handleSubscribe = (event) => {
    event.preventDefault()

    if (email.trim()) {
      setSubscribed(true)
      setEmail('')
    }
  }

  const ProductCard = ({ product }) => (
    <article className="group overflow-hidden rounded-xl bg-white shadow-[0_5px_25px_rgba(31,55,80,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(31,55,80,0.12)]">
      <div className="relative flex h-[270px] items-center justify-center overflow-hidden bg-[#f7f8fa] p-5">
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
        />

        {product.discountPercentage > 10 && (
          <span className="absolute left-4 top-4 rounded-full bg-[#1455b8] px-3 py-1 text-xs font-semibold text-white">
            Sale
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label="Toggle wishlist"
          className="absolute right-4 top-4 rounded-full bg-white p-2.5 text-[#30495e] shadow-sm transition hover:text-red-500"
        >
          <Heart
            size={18}
            fill={wishlist.includes(product.id) ? 'currentColor' : 'none'}
            className={wishlist.includes(product.id) ? 'text-red-500' : ''}
          />
        </button>

        <Link
          to={`/product-detail/${product.id}`}
          className="absolute bottom-4 left-4 right-4 translate-y-3 rounded-full bg-[#1455b8] py-3 text-center text-sm font-semibold text-white opacity-0 transition duration-300 hover:bg-[#10438f] group-hover:translate-y-0 group-hover:opacity-100"
        >
          View Product
        </Link>
      </div>

      <div className="p-5">
        <p className="mb-2 text-xs font-medium capitalize text-gray-400">
          {product.category}
        </p>

        <Link
          to={`/product-detail/${product.id}`}
          className="line-clamp-1 text-base font-semibold text-[#30495e] hover:text-[#1455b8]"
        >
          {product.title}
        </Link>

        <div className="mt-3 flex items-center gap-1 text-sm text-amber-400">
          <Star size={15} fill="currentColor" />
          <span className="font-medium text-[#30495e]">{product.rating.toFixed(1)}</span>
          <span className="text-gray-400">({product.stock} available)</span>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-[#1455b8]">
              {formatPrice(product.price)}
            </span>
            {product.discountPercentage > 0 && (
              <span className="text-xs text-gray-400 line-through">
                {formatPrice(product.price / (1 - product.discountPercentage / 100))}
              </span>
            )}
          </div>

          <Link
            to={`/product-detail/${product.id}`}
            aria-label={`View ${product.title}`}
            className="rounded-full bg-[#f0f4fa] p-2.5 text-[#1455b8] transition hover:bg-[#1455b8] hover:text-white"
          >
            <ArrowUpRight size={19} />
          </Link>
        </div>
      </div>
    </article>
  )

  return (
    <main className="overflow-hidden bg-white">
      <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-10 sm:px-8 lg:px-12 lg:pb-24 lg:pt-16">
        <div className="grid min-h-[570px] items-center gap-10 rounded-2xl bg-[#f4f7fb] px-7 py-12 md:px-12 lg:grid-cols-2 lg:px-16">
          <div className="relative z-10">
            <span className="inline-flex items-center rounded-full bg-[#dce9f8] px-5 py-2.5 text-sm font-semibold text-[#1455b8]">
              New Collection 2026
            </span>

            <h1 className="mt-8 max-w-[650px] text-4xl font-semibold leading-[1.16] tracking-tight text-[#30495e] sm:text-5xl lg:text-[60px]">
              Discover Stylish
              <span className="block text-[#1455b8]">Fashion</span>
              For Every Season
            </h1>

            <p className="mt-6 max-w-[590px] text-base leading-8 text-[#687787] sm:text-lg">
              Explore our latest collection of quality products. Discover your
              favourite styles, enjoy amazing offers and make every shopping
              experience special.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/product"
                className="inline-flex items-center gap-3 rounded-md bg-[#1455b8] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#10438f]"
              >
                Shop Now <ArrowRight size={18} />
              </Link>

              <Link
                to="/about"
                className="inline-flex items-center gap-3 rounded-md border border-gray-300 bg-white px-7 py-4 text-sm font-semibold text-[#30495e] transition hover:border-[#1455b8] hover:text-[#1455b8]"
              >
                View Collection
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 text-sm font-medium text-[#30495e]">
              <span className="flex items-center gap-2">
                <Truck size={20} className="text-[#1455b8]" /> Free Shipping
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck size={20} className="text-[#1455b8]" /> Secure Payment
              </span>
              <span className="flex items-center gap-2">
                <RefreshCcw size={20} className="text-[#1455b8]" /> Easy Returns
              </span>
            </div>
          </div>

          <div className="relative flex min-h-[330px] items-center justify-center lg:min-h-[480px]">
            {heroProduct ? (
              <>
                <div className="absolute right-4 top-8 flex h-20 w-20 items-center justify-center rounded-full bg-[#1455b8] text-center text-white shadow-lg sm:right-10">
                  <span className="text-lg font-bold leading-tight">
                    {Math.round(heroProduct.discountPercentage)}%
                    <span className="block text-xs">OFF</span>
                  </span>
                </div>

                <img
                  src={heroProduct.images?.[0] || heroProduct.thumbnail}
                  alt={heroProduct.title}
                  className="relative z-10 max-h-[450px] w-full object-contain drop-shadow-xl"
                />

                <div className="absolute bottom-5 left-0 z-20 rounded-xl bg-white px-5 py-4 shadow-lg sm:left-2">
                  <p className="text-sm font-medium text-[#30495e]">
                    {heroProduct.title}
                  </p>
                  <p className="mt-1 font-bold text-[#1455b8]">
                    {formatPrice(heroProduct.price)}
                  </p>
                </div>
              </>
            ) : (
              <div className="flex h-80 w-full items-center justify-center rounded-xl bg-white">
                {loading ? (
                  <LoaderCircle className="animate-spin text-[#1455b8]" size={36} />
                ) : (
                  <ShoppingBag size={90} className="text-[#d7e1ef]" />
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="border-y border-gray-100 bg-[#f7f9fc] py-12">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-9 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-12">
          {benefits.map(({ icon: Icon, title, description }) => (
            <div key={title} className="text-center">
              <Icon size={38} strokeWidth={1.5} className="mx-auto text-[#30495e]" />
              <h3 className="mt-5 text-lg font-semibold text-[#30495e]">{title}</h3>
              <p className="mx-auto mt-2 max-w-[260px] text-sm leading-6 text-[#74808c]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1455b8]">
              Explore our collection
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[#30495e] sm:text-4xl">
              Shop By Category
            </h2>
          </div>

          <Link
            to="/product"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1455b8] hover:gap-3"
          >
            View All <ArrowRight size={17} />
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <LoaderCircle className="animate-spin text-[#1455b8]" size={35} />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={`/product?category=${encodeURIComponent(category.name)}`}
                className="group relative flex min-h-[230px] items-center overflow-hidden rounded-xl bg-[#f5f7fa] p-7"
              >
                <div className="relative z-10 max-w-[55%]">
                  <p className="text-xs font-medium text-gray-500">
                    {category.count} Products
                  </p>
                  <h3 className="mt-3 text-xl font-semibold capitalize text-[#30495e]">
                    {category.name.replaceAll('-', ' ')}
                  </h3>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#1455b8]">
                    Explore <ArrowUpRight size={17} />
                  </span>
                </div>

                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="absolute right-0 h-full w-[55%] object-contain p-4 transition duration-500 group-hover:scale-110"
                />
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="bg-[#f7f9fc] py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1455b8]">
              Customer favourites
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[#30495e] sm:text-4xl">
              Best Sellers
            </h2>
            <p className="mt-4 text-sm text-[#74808c] sm:text-base">
              Discover some of our highest-rated products.
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center py-16">
              <LoaderCircle className="animate-spin text-[#1455b8]" size={35} />
            </div>
          ) : error ? (
            <div className="rounded-xl bg-white p-8 text-center text-red-600">
              {error}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {bestSellers.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <div className="mt-12 text-center">
            <Link
              to="/product"
              className="inline-flex items-center gap-3 rounded-md bg-[#1455b8] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#10438f]"
            >
              Explore All Products <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12">
        <div className="grid items-center gap-10 overflow-hidden rounded-2xl bg-[#eaf1fa] p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1455b8]">
              Special shopping offers
            </span>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-[#30495e] sm:text-4xl lg:text-5xl">
              Upgrade Your Style With Amazing Deals.
            </h2>
            <p className="mt-5 max-w-lg leading-7 text-[#687787]">
              Find your favourite products at attractive prices. Explore our
              latest collections and discover something special.
            </p>
            <Link
              to="/product"
              className="mt-8 inline-flex items-center gap-3 rounded-md bg-[#1455b8] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#10438f]"
            >
              Shop Now <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {featuredProducts.slice(0, 4).map((product) => (
              <Link
                key={product.id}
                to={`/product-detail/${product.id}`}
                className="flex h-40 items-center justify-center rounded-xl bg-white p-4 shadow-sm transition hover:-translate-y-1"
              >
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1455b8]">
              Why shop with us
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[#30495e] sm:text-4xl">
              A Better Shopping Experience
            </h2>
            <p className="mt-4 text-[#74808c]">
              Everything you need for convenient and confident shopping.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: 'Quality Products',
                description: 'Explore carefully selected products for your everyday needs.',
              },
              {
                icon: Percent,
                title: 'Great Prices',
                description: 'Find excellent deals and value across our product collections.',
              },
              {
                icon: Headphones,
                title: 'Customer Support',
                description: 'Get help and assistance whenever you need it.',
              },
            ].map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-xl border border-gray-100 p-8 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#edf3fc] text-[#1455b8]">
                  <Icon size={30} />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-[#30495e]">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#74808c]">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f0f4fc] px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1455b8]">
            Stay updated
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-[#30495e] sm:text-4xl">
            Join Our Newsletter
          </h2>
          <p className="mt-4 text-sm leading-7 text-[#74808c] sm:text-base">
            Subscribe to receive updates about new arrivals, special offers and exclusive deals.
          </p>

          <form
            onSubmit={handleSubscribe}
            className="mx-auto mt-8 flex max-w-xl flex-col gap-3 rounded-full bg-white p-2 shadow-sm sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                setSubscribed(false)
              }}
              placeholder="Your email address"
              className="min-w-0 flex-1 rounded-full px-5 py-3 text-sm text-[#30495e] outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-[#1455b8] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#10438f]"
            >
              Subscribe
            </button>
          </form>

          {subscribed && (
            <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-green-700">
              <CheckCircle2 size={17} /> Thank you for subscribing!
            </p>
          )}
        </div>
      </section>
    </main>
  )
}

export default Home
  