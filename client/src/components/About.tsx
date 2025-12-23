import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-50/50 -skew-x-12 transform translate-x-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-[#031A37] mb-6">
              About DataSeek Solutions
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              We strive to deliver accurate, timely, and analytical ready data tailored to our clients' needs.
            </p>
            
            <div className="space-y-4">
              {[
                "Client-Centric Approach",
                "Data Accuracy & Integrity",
                "Advanced Analytical Solutions",
                "Timely Delivery"
              ].map((item, i) => (
                <motion.div 
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (i * 0.1) }}
                  className="flex items-center space-x-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl bg-[#031A37]">
               {/* Abstract data visual placeholder */}
               <div className="w-full h-full bg-gradient-to-br from-[#031A37] to-[#1a3b66] relative p-8 flex items-center justify-center">
                 <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
                 <div className="text-center">
                   <div className="text-5xl font-bold text-white mb-2">100%</div>
                   <div className="text-blue-200">Data Integrity Focus</div>
                 </div>
               </div>
            </div>
            {/* Floating card effect */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100 max-w-xs"
            >
              <p className="text-[#031A37] font-bold text-lg">Trusted Partner</p>
              <p className="text-sm text-gray-500">Delivering value through data excellence.</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
