import { motion } from "motion/react";
import { ArrowLeft, MessageCircle, Phone, Mail, HelpCircle, CreditCard, MapPin, Shield } from "lucide-react";
import { useNavigate } from "react-router";
import { useState } from "react";

const faqs = [
  {
    question: "How do I book a ride?",
    answer: "Simply open the HelloRide app, enter your pickup and destination, choose your ride type, and confirm. A driver will be assigned to you within minutes."
  },
  {
    question: "What payment methods are accepted?",
    answer: "We accept cash, mobile wallets (eSewa, Khalti), and credit/debit cards. You can manage your payment methods in the app."
  },
  {
    question: "How is the fare calculated?",
    answer: "Fares are based on distance, time, and ride type. You'll see an estimated fare before confirming your booking. No hidden charges!"
  },
  {
    question: "Can I cancel a ride?",
    answer: "Yes, you can cancel a ride before the driver arrives. Cancellation fees may apply if canceled after the driver has already started heading to your location."
  },
  {
    question: "How do I contact my driver?",
    answer: "Once a driver is assigned, you can call or message them directly through the app without revealing your phone number."
  },
  {
    question: "What if I left something in the vehicle?",
    answer: "Contact our support team immediately with your ride details. We'll help you connect with the driver to recover your item."
  }
];

const categories = [
  { icon: CreditCard, title: "Payments & Billing", count: "12 articles" },
  { icon: MapPin, title: "Booking & Rides", count: "18 articles" },
  { icon: Shield, title: "Safety & Security", count: "8 articles" },
  { icon: HelpCircle, title: "Account Help", count: "15 articles" }
];

export function HelpCenter() {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white pt-24">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <motion.button
          whileHover={{ scale: 1.05, x: -5 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-gray-700 hover:text-black mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </motion.button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-6xl text-gray-900 mb-4">Help Center</h1>
          <p className="text-xl text-gray-600 mb-8">How can we help you today?</p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto"
          >
            <input
              type="text"
              placeholder="Search for help..."
              className="w-full px-6 py-4 rounded-full border-2 border-gray-200 focus:border-yellow-400 focus:outline-none text-lg"
            />
          </motion.div>
        </motion.div>

        {/* Contact Options */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid md:grid-cols-3 gap-6 mb-16"
        >
          {[
            { icon: MessageCircle, title: "Live Chat", desc: "Chat with our support team", color: "bg-blue-500" },
            { icon: Phone, title: "Call Us", desc: "+977 1-234-5678", color: "bg-green-500" },
            { icon: Mail, title: "Email", desc: "support@helloride.com", color: "bg-purple-500" }
          ].map((contact, index) => (
            <motion.div
              key={contact.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
              className="bg-white p-6 rounded-2xl shadow-lg cursor-pointer"
            >
              <div className={`w-14 h-14 ${contact.color} rounded-full flex items-center justify-center mb-4`}>
                <contact.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl text-gray-900 mb-2">{contact.title}</h3>
              <p className="text-gray-600">{contact.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Categories */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl text-gray-900 mb-8 text-center">Browse by Category</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl cursor-pointer transition-all"
              >
                <category.icon className="w-12 h-12 text-yellow-400 mb-4" />
                <h3 className="text-xl text-gray-900 mb-2">{category.title}</h3>
                <p className="text-gray-500 text-sm">{category.count}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* FAQs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl text-gray-900 mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 + index * 0.1 }}
                className="bg-white rounded-2xl shadow-md overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <span className="text-lg text-gray-900">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: openFaq === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <HelpCircle className="w-6 h-6 text-yellow-400" />
                  </motion.div>
                </button>

                <motion.div
                  initial={false}
                  animate={{
                    height: openFaq === index ? "auto" : 0,
                    opacity: openFaq === index ? 1 : 0
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 text-gray-600">
                    {faq.answer}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Still Need Help */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="mt-16 text-center bg-gradient-to-r from-yellow-400 to-orange-400 rounded-3xl p-12"
        >
          <h2 className="text-3xl text-white mb-4">Still need help?</h2>
          <p className="text-white/90 mb-6 text-lg">Our support team is available 24/7 to assist you</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-gray-900 px-8 py-4 rounded-full shadow-lg"
          >
            Contact Support
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
