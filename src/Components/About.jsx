
import React from 'react'
import { Link } from 'react-router-dom'
import {
    ArrowRight,
    ArrowUpRight,
    Award,
    Heart,
    ShieldCheck,
    ShoppingBag,
    Truck,
    Headphones,
    CheckCircle2
} from 'lucide-react'

const About = () => {
    const benefits = [
        {
            icon: Award,
            title: 'Quality Products',
            description: 'We focus on bringing you carefully selected products for your everyday needs.'
        },
        {
            icon: ShieldCheck,
            title: 'Secure Shopping',
            description: 'Enjoy a smooth shopping experience with a focus on safety and reliability.'
        },
        {
            icon: Heart,
            title: 'Customer First',
            description: 'Your satisfaction matters to us. We always aim to make shopping enjoyable.'
        }
    ]

    const services = [
        {
            icon: Truck,
            title: 'Fast Delivery',
            description: 'Get your favourite products delivered conveniently to your doorstep.'
        },
        {
            icon: Headphones,
            title: 'Customer Support',
            description: 'We are here to help you with your shopping questions and concerns.'
        },
        {
            icon: ShoppingBag,
            title: 'Easy Shopping',
            description: 'Explore different categories and find products with ease.'
        }
    ]

    return (
        <main className="bg-white">
            <section className="bg-slate-50 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
                    <div className="text-center max-w-2xl mx-auto">
                        <span className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-5">
                            About eStore
                        </span>

                        <h1 className="text-4xl md:text-5xl font-bold text-slate-800 leading-tight">
                            Shopping Made
                            <span className="text-blue-600"> Simple</span>
                        </h1>

                        <p className="text-gray-500 leading-7 mt-5">
                            Discover a better way to shop. We bring quality products,
                            convenient shopping and a smooth online experience together
                            in one place.
                        </p>

                        <div className="flex flex-wrap justify-center gap-3 mt-8">
                            <Link
                                to="/product"
                                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors no-underline"
                            >
                                Explore Products
                                <ArrowRight size={18} />
                            </Link>

                            <Link
                                to="/contact"
                                className="inline-flex items-center gap-2 border border-gray-300 hover:border-blue-600 hover:text-blue-600 text-slate-700 px-6 py-3 rounded-lg font-semibold transition-colors no-underline"
                            >
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    <div className="relative">
                        <div className="rounded-2xl overflow-hidden bg-gray-100">
                            <img
                                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000&auto=format&fit=crop"
                                alt="eStore shopping experience"
                                className="w-full h-[350px] md:h-[480px] object-cover"
                            />
                        </div>

                        <div className="absolute -bottom-6 right-5 md:right-8 bg-white shadow-xl rounded-xl p-5 border border-gray-100">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                                    <ShoppingBag size={24} />
                                </div>
                                <div>
                                    <p className="text-slate-800 font-bold text-lg">
                                        eStore
                                    </p>
                                    <p className="text-gray-500 text-sm">
                                        Your shopping destination
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="pt-5 lg:pt-0">
                        <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
                            Who We Are
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mt-3 leading-tight">
                            Welcome to eStore, Your Everyday Shopping Partner
                        </h2>

                        <p className="text-gray-500 leading-7 mt-6">
                            eStore is your online shopping destination for quality
                            products at affordable prices. We aim to make shopping
                            simple, convenient and enjoyable for everyone.
                        </p>

                        <p className="text-gray-500 leading-7 mt-4">
                            From exploring the latest collections to discovering
                            products across different categories, our goal is to
                            provide a comfortable shopping experience from the
                            convenience of your home.
                        </p>

                        <div className="space-y-4 mt-7">
                            {[
                                'A variety of products in one place',
                                'Simple and convenient shopping experience',
                                'A customer-focused approach'
                            ].map((item) => (
                                <div key={item} className="flex items-center gap-3">
                                    <CheckCircle2
                                        size={20}
                                        className="text-blue-600 shrink-0"
                                    />
                                    <span className="text-slate-700 text-sm md:text-base">
                                        {item}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <Link
                            to="/product"
                            className="inline-flex items-center gap-2 text-blue-600 font-semibold mt-8 hover:gap-3 transition-all no-underline"
                        >
                            Start Shopping
                            <ArrowUpRight size={19} />
                        </Link>
                    </div>
                </div>
            </section>

            <section className="bg-slate-50 py-16 lg:py-20">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
                            What We Believe
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mt-3">
                            What Makes eStore Different?
                        </h2>

                        <p className="text-gray-500 leading-7 mt-4">
                            We believe online shopping should be easy, reliable
                            and accessible to everyone.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {benefits.map((benefit) => {
                            const Icon = benefit.icon

                            return (
                                <div
                                    key={benefit.title}
                                    className="bg-white border border-gray-100 rounded-2xl p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                                >
                                    <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                                        <Icon size={27} />
                                    </div>

                                    <h3 className="text-xl font-bold text-slate-800 mb-3">
                                        {benefit.title}
                                    </h3>

                                    <p className="text-gray-500 leading-7 text-sm">
                                        {benefit.description}
                                    </p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
                        Our Commitment
                    </span>

                    <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mt-3">
                        Shopping That Works for You
                    </h2>

                    <p className="text-gray-500 leading-7 mt-4">
                        Every part of eStore is designed to make your shopping
                        journey more convenient.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service) => {
                        const Icon = service.icon

                        return (
                            <div
                                key={service.title}
                                className="text-center px-5"
                            >
                                <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-5">
                                    <Icon size={28} />
                                </div>

                                <h3 className="text-lg font-bold text-slate-800 mb-3">
                                    {service.title}
                                </h3>

                                <p className="text-gray-500 text-sm leading-7">
                                    {service.description}
                                </p>
                            </div>
                        )
                    })}
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-16 lg:pb-24">
                <div className="bg-blue-600 rounded-3xl px-7 py-12 md:px-14 md:py-16 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">
                        Ready to Explore eStore?
                    </h2>

                    <p className="text-blue-100 leading-7 max-w-xl mx-auto mt-4">
                        Discover our collection and find products that fit
                        your everyday needs.
                    </p>

                    <Link
                        to="/product"
                        className="inline-flex items-center gap-2 bg-white text-blue-600 hover:bg-blue-50 px-7 py-3.5 rounded-lg font-semibold mt-8 transition-colors no-underline"
                    >
                        Shop Now
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </section>
        </main>
    )
}

export default About
