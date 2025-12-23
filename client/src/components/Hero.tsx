import { motion } from "framer-motion";

export function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[#031A37]/80 z-10 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#031A37]/90 via-[#031A37]/50 to-[#031A37] z-10" />
        {/* Placeholder hero image */}
        <img
          src="https://img1.wsimg.com/isteam/getty/2195372679"
          alt="Data Background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-6 tracking-tight">
            DataSeek Solutions
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-gray-200 font-light max-w-3xl mx-auto leading-relaxed">
            Empowering businesses with a data driven mindset to foster value creation
          </p>
          <div className="mt-8">
            <span className="inline-block px-8 py-3 text-lg font-medium text-white border-2 border-white/20 rounded-full backdrop-blur-sm">
              Unlocking Data Potential
            </span>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-1 h-1 bg-white rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
