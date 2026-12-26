import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Download } from "lucide-react";

export function HeroSection() {
  const navigate=useNavigate();
  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-white via-yellow-50/30 to-white min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-5xl md:text-6xl lg:text-7xl text-gray-900 mb-6 leading-tight"
            >
              Ride Anywhere in{" "}
              <span className="block">Nepal, Anytime.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-xl text-gray-600 mb-8 max-w-lg"
            >
              Getting around is now even easier. What are you waiting for? Let's ride together.
            </motion.p>

            <motion.button onClick={()=>navigate('/find')}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 20px 50px rgba(0,0,0,0.2)"
              }}
              whileTap={{ scale: 0.95 }}
              className="bg-black text-white px-8 py-4 rounded-lg flex items-center gap-3 shadow-xl hover:bg-gray-900 transition-colors group"
            >
              <Download className="w-5 h-5 group-hover:animate-bounce" />
              Explore campus rides
            </motion.button>

            {/* Floating decoration elements */}
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotate: [0, 5, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute top-20 right-0 w-32 h-32 bg-yellow-400/10 rounded-full blur-3xl"
            />
          </motion.div>

          {/* Right Content - Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 200 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4, type: "spring", stiffness: 80 }}
            className="relative"
          >
            <motion.div
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative z-10"
            >
              {/* Phone Frame */}
              <div className="relative mx-auto w-[300px] h-[600px] bg-black rounded-[3rem] p-3 shadow-2xl">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-black rounded-b-3xl z-20" />

                {/* Screen */}
                <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
                  {/* Realistic Map Background */}
                  <div className="w-full h-full relative bg-[#E5E3DF]">
                    {/* Map streets */}
                    <svg className="absolute inset-0 w-full h-full opacity-40">
                      <line x1="0" y1="100" x2="300" y2="100" stroke="#C5C3BF" strokeWidth="2"/>
                      <line x1="0" y1="200" x2="300" y2="200" stroke="#C5C3BF" strokeWidth="3"/>
                      <line x1="0" y1="350" x2="300" y2="350" stroke="#C5C3BF" strokeWidth="2"/>
                      <line x1="0" y1="450" x2="300" y2="450" stroke="#C5C3BF" strokeWidth="2"/>
                      <line x1="100" y1="0" x2="100" y2="600" stroke="#C5C3BF" strokeWidth="2"/>
                      <line x1="180" y1="0" x2="180" y2="600" stroke="#C5C3BF" strokeWidth="3"/>
                      <line x1="250" y1="0" x2="250" y2="600" stroke="#C5C3BF" strokeWidth="2"/>
                    </svg>

                    {/* Green park areas */}
                    <div className="absolute top-20 left-10 w-24 h-24 bg-green-200/40 rounded-lg" />
                    <div className="absolute bottom-32 right-10 w-20 h-20 bg-green-200/40 rounded-full" />

                    {/* Location Pins with Animation */}
                    <motion.div
                      initial={{ scale: 0, y: -50 }}
                      animate={{ scale: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 1.2, type: "spring" }}
                      className="absolute top-[30%] left-[35%]"
                    >
                      <div className="relative">
                        <div className="w-8 h-8 bg-red-500 rounded-full shadow-lg flex items-center justify-center">
                          <div className="w-3 h-3 bg-white rounded-full" />
                        </div>
                        <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-8 border-transparent border-t-red-500" />
                        <motion.div
                          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="absolute inset-0 bg-red-500 rounded-full"
                        />
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ scale: 0, y: -50 }}
                      animate={{ scale: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 1.4, type: "spring" }}
                      className="absolute top-[55%] right-[25%]"
                    >
                      <div className="relative">
                        <div className="w-8 h-8 bg-yellow-400 rounded-full shadow-lg flex items-center justify-center">
                          <div className="w-3 h-3 bg-white rounded-full" />
                        </div>
                        <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-8 border-transparent border-t-yellow-400" />
                        <motion.div
                          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                          className="absolute inset-0 bg-yellow-400 rounded-full"
                        />
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ scale: 0, y: -50 }}
                      animate={{ scale: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 1.6, type: "spring" }}
                      className="absolute bottom-[25%] left-[50%]"
                    >
                      <div className="relative">
                        <div className="w-8 h-8 bg-green-500 rounded-full shadow-lg flex items-center justify-center">
                          <div className="w-3 h-3 bg-white rounded-full" />
                        </div>
                        <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-8 border-transparent border-t-green-500" />
                        <motion.div
                          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                          className="absolute inset-0 bg-green-500 rounded-full"
                        />
                      </div>
                    </motion.div>

                    {/* Route line */}
                    <motion.svg className="absolute inset-0 w-full h-full" style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))" }}>
                      <motion.path
                        d="M 105 180 Q 120 250, 180 330 T 150 430"
                        stroke="#FBBF24"
                        strokeWidth="4"
                        fill="none"
                        strokeDasharray="12 8"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 2, delay: 1.8 }}
                      />
                    </motion.svg>

                    {/* Top bar */}
                    <div className="absolute top-0 left-0 right-0 bg-white/95 backdrop-blur-sm p-3 shadow-sm z-10">
                      <div className="text-center text-sm">
                        <span className="text-gray-900">Hello</span>
                        <span className="text-yellow-400">Ride</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 to-purple-400/20 blur-3xl -z-10" />
            </motion.div>

            {/* Floating background shapes */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 90, 0]
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute top-0 -left-20 w-64 h-64 bg-yellow-400/10 rounded-full blur-3xl"
            />
            <motion.div
              animate={{
                scale: [1.2, 1, 1.2],
                rotate: [90, 0, 90]
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -bottom-20 -right-20 w-64 h-64 bg-purple-400/10 rounded-full blur-3xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
