import { motion } from 'framer-motion'

function AnalyticsSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold mb-4">
              Analytics
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Real-time insights into your revenue
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Track conversions, revenue, churn, and user behavior with comprehensive analytics dashboards. Make data-driven decisions to optimize your paywall performance.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                'Revenue tracking and forecasting',
                'Conversion funnel analysis',
                'Churn and retention metrics',
                'A/B test results and statistics',
                'Custom reports and exports',
              ].map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  className="flex items-start"
                >
                  <svg className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700 text-lg">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
              <div className="bg-white rounded-lg p-6 mb-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold text-gray-900">Revenue Overview</h3>
                  <span className="text-sm text-green-600 font-semibold">+24%</span>
                </div>
                <div className="space-y-3">
                  {[75, 60, 85, 70, 90, 80].map((height, index) => (
                    <div key={index} className="flex items-end space-x-2">
                      <div className="flex-1 bg-blue-100 rounded h-8" style={{ height: `${height}%` }}></div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">MRR</p>
                  <p className="text-2xl font-bold text-gray-900">$45.2K</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">Conversion</p>
                  <p className="text-2xl font-bold text-gray-900">12.4%</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default AnalyticsSection