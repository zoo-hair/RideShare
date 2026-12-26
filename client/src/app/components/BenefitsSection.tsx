import { motion } from "motion/react";
import { Clock, DollarSign, Headphones } from "lucide-react";
import { useInView } from "./hooks/useInView";

const benefits = [
  {
    number: "01",
    icon: Clock,
    title: "Fast & Easy Booking",
    description: "Book a ride in seconds with just a few taps—no waiting, no hassle.",
    color: "from-yellow-400 to-yellow-500"
  },
  {
    number: "02",
    icon: DollarSign,
    title: "Affordable Rides",
    description: "Get fair, transparent pricing with no hidden charges.",
    color: "from-green-400 to-green-500"
  },
  {
    number: "03",
    icon: Headphones,
    title: "Customer Services",
    description: "We prioritize your safety and ensure every concern is handled with care and transparency.",
    color: "from-yellow-400 to-yellow-500"
  }
];

export function BenefitsSection() {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  return (
    <section id="benefits" ref={ref} className="py-32 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl text-gray-900 mb-4">
            <span className="text-black">Hello</span>
            <span className="text-yellow-400">Ride</span> Benefits
          </h2>
        </motion.div>

        {/* Benefits Cards */}
        <div className="space-y-8 max-w-4xl mx-auto">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.number}
              initial={{
                opacity: 0,
                x: index === 1 ? 100 : -100
              }}
              animate={isInView ? {
                opacity: 1,
                x: 0
              } : {}}
              transition={{
                duration: 0.8,
                delay: index * 0.2,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{
                scale: 1.02,
                boxShadow: "0 20px 60px rgba(250, 204, 21, 0.2)"
              }}
              className="bg-white rounded-3xl p-8 shadow-lg border border-yellow-100 transition-all"
            >
              <div className="flex flex-col md:flex-row items-center gap-8">
                {/* Left - Number and Icon */}
                <div className="flex items-center gap-6">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="text-6xl text-yellow-400"
                  >
                    {benefit.number}
                  </motion.div>

                  {/* Icon Container */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    className="relative"
                  >
                    {benefit.number === "02" ? (
                      // Money Bag Illustration
                      <div className="w-24 h-24 relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-green-200 to-green-300 rounded-3xl transform rotate-6" />
                        <div className="absolute inset-2 bg-gradient-to-br from-yellow-300 to-yellow-400 rounded-3xl flex items-center justify-center">
                          <DollarSign className="w-12 h-12 text-green-700" />
                        </div>
                      </div>
                    ) : (
                      // Regular Icon Circle
                      <div className={`w-24 h-24 bg-gradient-to-br ${benefit.color} rounded-full flex items-center justify-center shadow-xl`}>
                        <benefit.icon className="w-12 h-12 text-white" />
                      </div>
                    )}
                  </motion.div>
                </div>

                {/* Right - Content */}
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-2xl md:text-3xl text-gray-900 mb-3">{benefit.title}</h3>
                  <p className="text-gray-600 text-lg">{benefit.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Decorative Elements */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-20 right-20 w-32 h-32 bg-yellow-400/5 rounded-full blur-2xl"
        />
      </div>
    </section>
  );
}
