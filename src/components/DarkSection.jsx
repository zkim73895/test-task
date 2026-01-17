import { motion } from 'framer-motion'

const codeExample = `// Simple integration in Swift
Adapty.showPaywall(for: placementId) { result in
    switch result {
    case .success(let paywall):
        print("Paywall shown: \\(paywall.variationId)")
    case .failure(let error):
        print("Error: \\(error)")
    }
}`

function DarkSection() {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-3 py-1 bg-purple-600 text-white rounded-full text-sm font-semibold mb-4">
              Simple Integration
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Get started in minutes
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Integrate Adapty SDK in minutes, not months. Our well-documented APIs and SDKs make it easy to get started with powerful paywall management.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                'Comprehensive documentation',
                'Multiple platform support',
                'Active developer community',
                '24/7 technical support',
                'Regular updates and improvements',
              ].map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  className="flex items-start"
                >
                  <svg className="w-6 h-6 text-green-400 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-300 text-lg">{item}</span>
                </motion.li>
              ))}
            </ul>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors"
            >
              View Documentation
            </motion.button>
          </motion.div>

          {/* Right Column - Code Example */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="relative"
          >
            <div className="bg-gray-800 rounded-lg p-6 shadow-2xl border border-gray-700">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="ml-4 text-sm text-gray-400 font-mono">swift</span>
              </div>
              <pre className="overflow-x-auto">
                <code className="text-green-400 text-sm font-mono leading-relaxed">
                  {codeExample}
                </code>
              </pre>
            </div>
            
            <div className="mt-6 text-center">
              <p className="text-gray-400 text-sm mb-4">
                Available for iOS, Android, React Native, Flutter, Unity, and more
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                {['Swift', 'Kotlin', 'React Native', 'Flutter'].map((platform, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-800 text-gray-300 text-xs font-semibold rounded-full border border-gray-700"
                  >
                    {platform}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default DarkSection
