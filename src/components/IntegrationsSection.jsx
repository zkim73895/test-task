import { motion } from 'framer-motion'

const integrations = [
  { name: 'App Store', icon: '📱' },
  { name: 'Google Play', icon: '📲' },
  { name: 'Stripe', icon: '💳' },
  { name: 'RevenueCat', icon: '💰' },
  { name: 'Firebase', icon: '🔥' },
  { name: 'Amplitude', icon: '📊' },
  { name: 'Mixpanel', icon: '📈' },
  { name: 'Segment', icon: '🔀' },
]

function IntegrationsSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm font-semibold mb-4">
            Integrations
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Connect with your favorite tools
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Seamlessly integrate with payment processors, analytics platforms, and marketing tools
          </p>
        </motion.div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {integrations.map((integration, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              whileHover={{ scale: 1.05 }}
              className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-center cursor-pointer"
            >
              <div className="text-4xl mb-3">{integration.icon}</div>
              <p className="font-semibold text-gray-900">{integration.name}</p>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-white border-2 border-gray-200 text-gray-900 font-semibold rounded-lg hover:border-gray-300 transition-colors"
          >
            View all integrations →
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default IntegrationsSection