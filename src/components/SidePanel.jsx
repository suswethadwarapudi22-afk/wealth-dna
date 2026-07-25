import { motion } from "framer-motion";

export default function SidePanel() {
  return (
    <motion.div
      initial={{ x: 200, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-3xl shadow-xl p-8 mt-16"
    >
      <h2 className="text-3xl font-bold mb-6">
        Financial Insights
      </h2>

      <div className="space-y-5">

        <div className="bg-blue-50 p-5 rounded-2xl">
          <h3 className="font-bold">Investment Advice</h3>
          <p>Your investments grew by 12% this year.</p>
        </div>

        <div className="bg-green-50 p-5 rounded-2xl">
          <h3 className="font-bold">Emergency Fund</h3>
          <p>Excellent! You reached your target.</p>
        </div>

        <div className="bg-orange-50 p-5 rounded-2xl">
          <h3 className="font-bold">Next Goal</h3>
          <p>Save ₹3,00,000 more to purchase your car.</p>
        </div>

      </div>

    </motion.div>
  );
}