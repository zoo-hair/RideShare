import { motion } from "motion/react";
import { Car, ArrowLeft, DollarSign, Calendar, TrendingUp, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router";

export function EarnWithCar() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white pt-24">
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
              className="mb-6"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center">
                  <Car className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-5xl text-gray-900">Earn with Car</h1>
              </div>
              <p className="text-2xl text-blue-600">Drive and prosper</p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-600 mb-8"
            >
              Partner with HelloRide as a car driver and maximize your earnings with premium rides. More comfort means higher fares and better tips.
            </motion.p>

            <div className="space-y-6 mb-8">
              {[
                { icon: DollarSign, title: "Earn NPR 1500-3000/day", desc: "Higher earnings with premium car rides" },
                { icon: Calendar, title: "Peak Hour Bonuses", desc: "Earn extra during rush hours" },
                { icon: TrendingUp, title: "Monthly Incentives", desc: "Complete targets and earn rewards" }
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  whileHover={{ x: 10 }}
                  className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all"
                >
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl text-gray-900 mb-1">{feature.title}</h3>
                    <p className="text-gray-600">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6 mb-8"
            >
              <h3 className="text-xl text-gray-900 mb-4">Requirements:</h3>
              <ul className="space-y-2">
                {[
                  "Valid driver's license (4+ wheeler)",
                  "Registered car in good condition",
                  "Smartphone with internet",
                  "Age 21 or above",
                  "Clean driving record"
                ].map((req, index) => (
                  <motion.li
                    key={req}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 + index * 0.1 }}
                    className="flex items-center gap-2 text-gray-700"
                  >
                    <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0" />
                    {req}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.button onClick={()=>navigate("/earn/car")}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-500 text-white px-8 py-4 rounded-full shadow-lg"
            >
              Open campus car application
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
              className="relative z-10 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-3xl p-12 flex items-center justify-center h-[600px]"
            >
              <div className="text-center">
                <Car className="w-48 h-48 text-blue-500 mx-auto mb-8" />
                <div className="text-6xl text-gray-900 mb-2">NPR 2,500+</div>
                <div className="text-xl text-gray-600">Per Day Earnings</div>
              </div>
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-3xl blur-3xl" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
