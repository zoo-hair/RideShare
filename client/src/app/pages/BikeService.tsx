import { motion } from "motion/react";
import { Bike, ArrowLeft, Clock, DollarSign, Shield } from "lucide-react";
import { useNavigate } from "react-router";

export function BikeService() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-white pt-24">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Back Button */}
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
          {/* Left Content */}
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
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center">
                <Bike className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-5xl text-gray-900">Bike Rides</h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-600 mb-8"
            >
              Quick, affordable, and eco-friendly bike rides for navigating through traffic with ease.
            </motion.p>

            {/* Features */}
            <div className="space-y-6">
              {[
                { icon: Clock, title: "Fastest Route", desc: "Beat traffic and reach faster" },
                { icon: DollarSign, title: "Most Affordable", desc: "Starting from NPR 50" },
                { icon: Shield, title: "Verified Riders", desc: "All riders are background-checked" }
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  whileHover={{ x: 10 }}
                  className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all"
                >
                  <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl text-gray-900 mb-1">{feature.title}</h3>
                    <p className="text-gray-600">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.button onClick={()=>navigate("/services/bike")}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(250, 204, 21, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              className="mt-8 bg-yellow-400 text-gray-900 px-8 py-4 rounded-full shadow-lg"
            >
              Explore campus bike rides
            </motion.button>
          </motion.div>

          {/* Right Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 bg-gradient-to-br from-yellow-400/20 to-orange-400/20 rounded-3xl p-12 flex items-center justify-center h-[500px]"
            >
              <Bike className="w-64 h-64 text-yellow-400" />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 to-orange-400/10 rounded-3xl blur-3xl" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
