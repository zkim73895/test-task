import { motion } from 'framer-motion'

function ValuePropositionSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Save months on integration time
          </h2>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto">
            Build production-ready paywalls in minutes, not months. No need to code payment flows, manage subscriptions, or build analytics from scratch.
          </p>

          {/* Statistics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="text-center"
            >
              <div className="text-4xl sm:text-5xl font-bold text-purple-600 mb-2">
                15,000+
              </div>
              <div className="text-gray-600 text-lg">Apps using Adapty</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-center"
            >
              <div className="text-4xl sm:text-5xl font-bold text-purple-600 mb-2">
                90%
              </div>
              <div className="text-gray-600 text-lg">Time saved on integration</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-center"
            >
              <div className="text-4xl sm:text-5xl font-bold text-purple-600 mb-2">
                2x
              </div>
              <div className="text-gray-600 text-lg">Average revenue increase</div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ValuePropositionSection
