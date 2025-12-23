import { motion } from "framer-motion";
import { Database, BarChart, GitBranch, Share2 } from "lucide-react";

const services = [
  {
    title: "Master Data Management (MDM)",
    description: "Creating a single, trusted view of business-critical data to ensure accuracy and consistency across your organization.",
    icon: Database,
    highlight: true,
  },
  {
    title: "Data Analytics",
    description: "Transforming raw data into actionable insights through advanced analytics and visualization techniques.",
    icon: BarChart,
    highlight: false,
  },
  {
    title: "Custom Data Pipelines",
    description: "Building robust, scalable ETL pipelines to move and transform data efficiently between systems.",
    icon: GitBranch,
    highlight: false,
  },
  {
    title: "Analytics-Ready Data Delivery",
    description: "Preparing and structuring data specifically for consumption by analytics tools and business intelligence platforms.",
    icon: Share2,
    highlight: false,
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-display font-bold text-[#031A37]"
          >
            Our Services
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "60px" }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="h-1 bg-blue-600 mx-auto mt-4 rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`
                relative p-8 rounded-2xl transition-all duration-300 group
                ${service.highlight 
                  ? "bg-white border-2 border-blue-100 shadow-xl shadow-blue-900/5" 
                  : "bg-white shadow-lg shadow-gray-200/50 border border-gray-100"}
                hover:transform hover:-translate-y-1 hover:shadow-2xl
              `}
            >
              <div className={`
                w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-white shadow-lg
                ${service.highlight ? "bg-gradient-to-br from-blue-600 to-blue-800" : "bg-gradient-to-br from-[#031A37] to-[#052448]"}
              `}>
                <service.icon className="w-7 h-7" />
              </div>
              
              <h3 className="text-xl font-bold text-[#031A37] mb-3 group-hover:text-blue-700 transition-colors">
                {service.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
