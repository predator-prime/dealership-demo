"use client"

import { useState } from "react"

const ContactUs = () => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [success, setSuccess] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name || !email || !message) {
      alert("Please fill out all fields.")
      return
    }
    // Normally, send form data to your API or email service
    console.log({ name, email, message })
    setSuccess(true)
    setName("")
    setEmail("")
    setMessage("")
  }

  return (
    <section className="w-full min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-4xl w-full bg-white shadow-lg rounded-xl p-8 sm:p-12">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-6">
          Contact Us
        </h2>
        <p className="text-center text-gray-600 mb-8">
          Have questions or inquiries? Send us a message and we’ll get back to you shortly.
        </p>

        {success && (
          <div className="bg-green-100 text-green-700 px-4 py-3 rounded mb-6 text-center">
            Your message has been sent successfully!
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <textarea
            placeholder="Your Message"
            rows={5}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 resize-none"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button
            type="submit"
            className="w-full bg-yellow-500 text-black font-semibold py-3 rounded-lg hover:bg-yellow-600 hover:shadow-lg transition"
          >
            Send Message
          </button>
        </form>

        <div className="mt-12 flex flex-col md:flex-row md:justify-between text-gray-700">
          <div className="mb-4 md:mb-0">
            <h3 className="font-semibold text-lg">Email</h3>
            <p>info@yourcompany.com</p>
          </div>
          <div className="mb-4 md:mb-0">
            <h3 className="font-semibold text-lg">Phone</h3>
            <p>+234 800 000 0000</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg">Address</h3>
            <p>123 Luxury Drive, Port Harcourt, Nigeria</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactUs
