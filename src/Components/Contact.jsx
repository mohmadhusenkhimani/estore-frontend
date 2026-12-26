
import React, { useState } from 'react'
import {
    MapPin,
    Mail,
    Phone,
    Headphones,
    Send,
    MessageCircle,
    Clock,
    LoaderCircle,
    CheckCircle2
} from 'lucide-react'
import axios from './utils/axiosInstance'

const Contact = () => {
    const [email, setEmail] = useState('')
    const [fullname, setFullName] = useState('')
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)
    const [notice, setNotice] = useState(null)

    const handleContact = async (e) => {
        e.preventDefault()

        try {
            setLoading(true)
            setNotice(null)

            const { data } = await axios.post('/api/contact', {
                email,
                fullname,
                message
            })

            setNotice({
                type: 'success',
                text: data.message || 'Your message has been sent successfully.'
            })

            setEmail('')
            setFullName('')
            setMessage('')
        } catch (error) {
            console.error('Contact form submission failed:', error)

            setNotice({
                type: 'error',
                text: error.response?.data?.message ||
                    'Unable to send your message. Please try again.'
            })
        } finally {
            setLoading(false)
        }
    }

    const contactDetails = [
        {
            icon: MapPin,
            title: 'Our Location',
            value: 'Ahmedabad, Gujarat, India'
        },
        {
            icon: Mail,
            title: 'Email Address',
            value: 'support@estore.com'
        },
        {
            icon: Phone,
            title: 'Phone Number',
            value: '+91 98765 43210'
        }
    ]

    return (
        <main className="bg-white min-h-screen">
            <section className="bg-slate-50 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 text-center">
                    <span className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-5">
                        <MessageCircle size={16} />
                        We'd Love to Hear From You
                    </span>

                    <h1 className="text-4xl md:text-5xl font-bold text-slate-800">
                        Contact Us
                    </h1>

                    <p className="text-gray-500 max-w-xl mx-auto mt-5 leading-7">
                        Have a question, suggestion or need help with your order?
                        Get in touch with our team. We're happy to help.
                    </p>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 lg:px-8 py-14 md:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">
                    <div className="lg:col-span-2">
                        <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
                            Get In Touch
                        </span>

                        <h2 className="text-3xl font-bold text-slate-800 mt-3">
                            Let's Start a Conversation
                        </h2>

                        <p className="text-gray-500 leading-7 mt-4">
                            Whether you have questions about products, orders
                            or anything else, feel free to contact us.
                        </p>

                        <div className="space-y-6 mt-9">
                            {contactDetails.map((item) => {
                                const Icon = item.icon

                                return (
                                    <div
                                        key={item.title}
                                        className="flex items-start gap-4"
                                    >
                                        <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                                            <Icon size={22} />
                                        </div>

                                        <div>
                                            <h3 className="font-semibold text-slate-800">
                                                {item.title}
                                            </h3>
                                            <p className="text-gray-500 text-sm mt-1">
                                                {item.value}
                                            </p>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>

                        <div className="mt-10 bg-slate-50 rounded-2xl p-6">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                                    <Headphones size={21} />
                                </div>

                                <h3 className="text-lg font-bold text-slate-800">
                                    Customer Support
                                </h3>
                            </div>

                            <p className="text-gray-500 text-sm leading-7">
                                Need assistance? Send us your questions or
                                feedback through the contact form. Our team
                                will get back to you.
                            </p>
                        </div>

                        <div className="flex items-center gap-3 mt-6 text-gray-500 text-sm">
                            <Clock size={18} className="text-blue-600" />
                            We're happy to hear from you.
                        </div>
                    </div>

                    <div className="lg:col-span-3">
                        <div className="bg-white border border-gray-100 shadow-lg shadow-slate-100 rounded-2xl p-6 md:p-9">
                            <div className="mb-7">
                                <h2 className="text-2xl font-bold text-slate-800">
                                    Send Us a Message
                                </h2>

                                <p className="text-gray-500 text-sm mt-2">
                                    Fill in the details below and we'll receive
                                    your message.
                                </p>
                            </div>

                            {notice && (
                                <div
                                    className={`flex items-start gap-3 p-4 rounded-lg mb-6 text-sm ${
                                        notice.type === 'success'
                                            ? 'bg-green-50 border border-green-100 text-green-700'
                                            : 'bg-red-50 border border-red-100 text-red-700'
                                    }`}
                                >
                                    <CheckCircle2 size={19} className="shrink-0 mt-0.5" />
                                    <p>{notice.text}</p>
                                </div>
                            )}

                            <form onSubmit={handleContact} className="space-y-5">
                                <div>
                                    <label
                                        htmlFor="fullname"
                                        className="block text-sm font-semibold text-slate-700 mb-2"
                                    >
                                        Full Name
                                    </label>

                                    <input
                                        id="fullname"
                                        type="text"
                                        placeholder="Enter your full name"
                                        value={fullname}
                                        onChange={(e) => setFullName(e.target.value)}
                                        required
                                        maxLength={100}
                                        autoComplete="name"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 outline-none text-sm text-slate-800 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="email"
                                        className="block text-sm font-semibold text-slate-700 mb-2"
                                    >
                                        Email Address
                                    </label>

                                    <input
                                        id="email"
                                        type="email"
                                        placeholder="Enter your email address"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        maxLength={254}
                                        autoComplete="email"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 outline-none text-sm text-slate-800 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="message"
                                        className="block text-sm font-semibold text-slate-700 mb-2"
                                    >
                                        Your Message
                                    </label>

                                    <textarea
                                        id="message"
                                        rows={6}
                                        placeholder="Write your message here..."
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        required
                                        maxLength={2000}
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 outline-none text-sm text-slate-800 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all resize-none"
                                    />

                                    <p className="text-xs text-gray-400 text-right mt-2">
                                        {message.length}/2000 characters
                                    </p>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-8 py-3.5 rounded-lg font-semibold transition-colors"
                                >
                                    {loading ? (
                                        <>
                                            <LoaderCircle size={19} className="animate-spin" />
                                            Sending Message...
                                        </>
                                    ) : (
                                        <>
                                            <Send size={18} />
                                            Send Message
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-16">
                <div className="bg-blue-600 rounded-2xl px-7 py-10 md:px-12 md:py-12 text-center">
                    <h2 className="text-2xl md:text-3xl font-bold text-white">
                        Thank You for Choosing eStore
                    </h2>

                    <p className="text-blue-100 mt-3 max-w-xl mx-auto leading-7">
                        Your feedback and questions help us improve your
                        shopping experience.
                    </p>
                </div>
            </section>
        </main>
    )
}

export default Contact
