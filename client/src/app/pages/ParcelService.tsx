import { motion } from "motion/react";
import { Package, ArrowLeft, Shield, Zap, MapPin } from "lucide-react";
import { useNavigate } from "react-router";

export function ParcelService() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white pt-24">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <motion.button
          whileHover={{ scale: 1.05, x: -5 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/helloride')}
          className="flex items-center gap-2 text-gray-700 hover:text-black mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </motion.button>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
                <Package className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-5xl text-gray-900">Parcel Delivery</h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-600 mb-8"
            >
              Send packages safely and quickly anywhere in Nepal with our reliable parcel delivery service.
            </motion.p>

            <div className="space-y-6">
              {[
                { icon: Zap, title: "Same-Day Delivery", desc: "Express delivery within the city" },
                { icon: Shield, title: "Secure Handling", desc: "Your parcels are in safe hands" },
                { icon: MapPin, title: "Door-to-Door", desc: "Pickup and delivery at your location" }
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  whileHover={{ x: 10 }}
                  className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all"
                >
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl text-gray-900 mb-1">{feature.title}</h3>
                    <p className="text-gray-600">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.button onClick={()=>navigate("/services/parcel")}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(34, 197, 94, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              className="mt-8 bg-green-500 text-white px-8 py-4 rounded-full shadow-lg"
            >
              Open campus parcel demo
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 bg-gradient-to-br from-green-400/20 to-emerald-400/20 rounded-3xl p-12 flex items-center justify-center h-[500px]"
            >
              <Package className="w-64 h-64 text-green-500" />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 to-emerald-400/10 rounded-3xl blur-3xl" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
