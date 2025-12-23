import { motion } from "framer-motion";

export function Mission() {
  return (
    <section id="about" className="py-24 bg-[#f7f8fa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto bg-gray-50 border border-gray-200 rounded-lg p-12 md:p-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-[#031A37] mb-8">
            Our Mission
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            At DataSeek Solutions, our mission is to provide strategic information management solutions and services to help businesses unlock data potential. We strive to deliver accurate, timely, and analytical ready data tailored to our clients' needs.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
