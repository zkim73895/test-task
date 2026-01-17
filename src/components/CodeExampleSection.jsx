import { motion } from 'framer-motion'
import { useState } from 'react'

const codeExamples = [
  {
    language: 'Swift',
    code: `Adapty.showPaywall(for: placementId) { result in
    switch result {
    case .success(let paywall):
        print("Paywall shown: \\(paywall.variationId)")
    case .failure(let error):
        print("Error: \\(error)")
    }
}`,
  },
  {
    language: 'Kotlin',
    code: `Adapty.showPaywall(
    activity = this,
    placementId = "premium_onboarding"
) { result ->
    result.onSuccess { paywall ->
        Log.d("Adapty", "Paywall shown: \${paywall.variationId}")
    }.onFailure { error ->
        Log.e("Adapty", "Error: \${error.message}")
    }
}`,
  },
  {
    language: 'React Native',
    code: `import { AdaptyPaywall } from 'react-native-adapty';

<AdaptyPaywall
  paywallId="premium_onboarding"
  onSuccess={(paywall) => {
    console.log('Paywall shown:', paywall.variationId);
  }}
  onError={(error) => {
    console.error('Error:', error);
  }}
/>`,
  },
]

function CodeExampleSection() {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Simple integration in minutes
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Add powerful paywall functionality to your app with just a few lines of code
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="flex border-b border-gray-200 bg-gray-50">
              {codeExamples.map((example, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={`px-6 py-4 font-semibold transition-colors ${
                    activeTab === index
                      ? 'text-blue-600 border-b-2 border-blue-600 bg-white'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {example.language}
                </button>
              ))}
            </div>
            <div className="p-8 bg-gray-900">
              <pre className="overflow-x-auto">
                <code className="text-green-400 text-sm font-mono leading-relaxed">
                  {codeExamples[activeTab].code}
                </code>
              </pre>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-gray-600 mb-4">Available for iOS, Android, React Native, Flutter, Unity, and more</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-blue-600 font-semibold hover:text-blue-700 transition-colors"
            >
              View documentation →
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CodeExampleSection