import { motion } from "motion/react";
import { MapPin, Car as CarIcon, CheckCircle, ThumbsUp } from "lucide-react";
import { useInView } from "./hooks/useInView";

const steps = [
  {
    number: "01",
    icon: MapPin,
    title: "Enter Your Location",
    description: "Choose your pickup point and destination on the map or search bar.",
    position: "left" as const
  },
  {
    number: "02",
    icon: CarIcon,
    title: "Choose Your Ride",
    description: "Select the ride type that fits your needs (bike, car, etc.) and see the estimated fare.",
    position: "left" as const
  },
  {
    number: "03",
    icon: CheckCircle,
    title: "Confirm Booking",
    description: "Review your trip details and tap 'Confirm Ride' to request a driver.",
    position: "right" as const
  },
  {
    number: "04",
    icon: ThumbsUp,
    title: "Enjoy Your Ride",
    description: "Track your driver in real-time and enjoy a safe, comfortable journey.",
    position: "right" as const
  }
];

export function HowItWorksSection() {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  return (
    <section id="how-it-works" ref={ref} className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl text-gray-900 mb-6">
            HOW <span className="text-black">HELLO</span>
            <span className="text-yellow-400">RIDE</span> WORKS
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Download and install the HelloRide app. Enter your phone number and make your user account, when approved you may choose one of the two option.
          </p>
        </motion.div>

        <div className="relative flex items-center justify-center">
          {/* Center Phone */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative z-20"
          >
            <motion.div
              animate={{
                y: [0, -15, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              {/* Phone Frame */}
              <div className="relative mx-auto w-[280px] h-[560px] bg-black rounded-[3rem] p-3 shadow-2xl">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-3xl z-20" />

                {/* Screen */}
                <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
                  {/* App Interface */}
                  <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-yellow-50 to-white">
                    {/* Logo */}
                    <motion.div
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="text-3xl mb-6"
                    >
                      <span className="text-black">H</span>
                      <span className="text-yellow-400">R</span>
                    </motion.div>

                    {/* Steps List in Phone */}
                    <div className="w-full space-y-3">
                      {steps.map((step, index) => (
                        <motion.div
                          key={step.number}
                          initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                          animate={isInView ? {
                            opacity: [0, 1, 1],
                            scale: [0, 1, 1],
                            x: 0,
                            y: 0
                          } : {}}
                          transition={{
                            delay: 0.5 + index * 0.2,
                            duration: 0.4
                          }}
                          className="flex items-center gap-2 p-2 bg-white rounded-lg shadow-sm"
                        >
                          <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xs">{step.number}</span>
                          </div>
                          <div className="flex-1">
                            <div className="text-xs text-gray-900">{step.title}</div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 to-orange-400/20 blur-3xl -z-10" />
            </motion.div>
          </motion.div>

          {/* Left Steps (01, 02) */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 space-y-12 w-[35%] hidden lg:block">
            {steps.slice(0, 2).map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: 0, y: 0, scale: 1 }}
                animate={isInView ? {
                  opacity: 1,
                  x: [0, -280, -280],
                  y: [0, index === 0 ? -100 : 100, index === 0 ? -100 : 100],
                  scale: [1, 1, 1.1]
                } : {}}
                transition={{
                  delay: 0.5 + index * 0.2 + 0.8,
                  duration: 0.6,
                  times: [0, 0.7, 1]
                }}
                whileHover={{ scale: 1.15, x: -300 }}
                className="absolute left-1/2 top-1/2"
                style={{
                  originX: 0.5,
                  originY: 0.5
                }}
              >
                <div className="flex items-start gap-4 group">
                  {/* Content */}
                  <div className="flex-1 text-right">
                    <div className="flex items-center justify-end gap-2 mb-2">
                      <h3 className="text-xl text-gray-900">{step.title}</h3>
                      <span className="text-2xl text-yellow-400">{step.number}</span>
                    </div>
                    <p className="text-sm text-gray-600">{step.description}</p>
                  </div>

                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.6 }}
                    className="flex-shrink-0 w-14 h-14 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-shadow"
                  >
                    <step.icon className="w-7 h-7 text-white" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Steps (03, 04) */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 space-y-12 w-[35%] hidden lg:block">
            {steps.slice(2, 4).map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: 0, y: 0, scale: 1 }}
                animate={isInView ? {
                  opacity: 1,
                  x: [0, 280, 280],
                  y: [0, index === 0 ? -100 : 100, index === 0 ? -100 : 100],
                  scale: [1, 1, 1.1]
                } : {}}
                transition={{
                  delay: 0.5 + (index + 2) * 0.2 + 0.8,
                  duration: 0.6,
                  times: [0, 0.7, 1]
                }}
                whileHover={{ scale: 1.15, x: 300 }}
                className="absolute right-1/2 top-1/2"
                style={{
                  originX: 0.5,
                  originY: 0.5
                }}
              >
                <div className="flex items-start gap-4 group">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.6 }}
                    className="flex-shrink-0 w-14 h-14 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-shadow"
                  >
                    <step.icon className="w-7 h-7 text-white" />
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl text-yellow-400">{step.number}</span>
                      <h3 className="text-xl text-gray-900">{step.title}</h3>
                    </div>
                    <p className="text-sm text-gray-600">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Mobile view - stacked */}
          <div className="lg:hidden mt-12 space-y-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                className="flex items-start gap-4"
              >
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="flex-shrink-0 w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg"
                >
                  <step.icon className="w-6 h-6 text-white" />
                </motion.div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl text-yellow-400">{step.number}</span>
                    <h3 className="text-lg text-gray-900">{step.title}</h3>
                  </div>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 2 }}
          className="flex justify-center gap-2 mt-20"
        >
          {[0, 1, 2, 3].map((dot) => (
            <motion.div
              key={dot}
              whileHover={{ scale: 1.3 }}
              className={`w-3 h-3 rounded-full transition-all ${
                dot === 0 ? "bg-yellow-400 w-8" : "bg-gray-300"
              }`}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
