import { motion } from 'framer-motion'

const cases = [
  {
    id: 1,
    company: 'Fitness App',
    logo: '💪',
    metric: { value: '+250%', label: 'Revenue increase' },
    testimonial: 'Adapty helped us increase our subscription revenue by 250% in just 3 months. The paywall builder is incredibly easy to use.',
    author: 'Sarah Johnson, CEO',
    category: 'Health & Fitness',
  },
  {
    id: 2,
    company: 'Meditation Platform',
    logo: '🧘',
    metric: { value: '+180%', label: 'Conversion rate' },
    testimonial: 'The A/B testing features allowed us to optimize our paywalls and dramatically improve our conversion rates. Highly recommend!',
    author: 'Michael Chen, Founder',
    category: 'Wellness',
  },
  {
    id: 3,
    company: 'Language Learning',
    logo: '📚',
    metric: { value: '+320%', label: 'MRR growth' },
    testimonial: 'Adapty transformed our subscription business. The analytics dashboard gives us insights we never had before.',
    author: 'Emma Williams, CTO',
    category: 'Education',
  },
  {
    id: 4,
    company: 'Productivity Tool',
    logo: '⚡',
    metric: { value: '+145%', label: 'User retention' },
    testimonial: 'The targeting and segmentation features help us show the right paywall to the right user at the perfect time.',
    author: 'David Martinez, Product Lead',
    category: 'Productivity',
  },
  {
    id: 5,
    company: 'Music Streaming',
    logo: '🎵',
    metric: { value: '+210%', label: 'Trial conversion' },
    testimonial: 'Switching to Adapty was the best decision we made. Integration was smooth and results came quickly.',
    author: 'Lisa Anderson, Head of Growth',
    category: 'Entertainment',
  },
  {
    id: 6,
    company: 'News App',
    logo: '📰',
    metric: { value: '+190%', label: 'Subscription growth' },
    testimonial: 'The paywall management system is robust and reliable. We\'ve seen consistent growth since implementing Adapty.',
    author: 'Robert Taylor, VP Revenue',
    category: 'Media',
  },
]

function CasesSection() {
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
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Customer Success Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See how companies are growing their revenue with Adapty
          </p>
        </motion.div>

        {/* Адаптивная сетка: 1 колонка на mobile, 2 на tablet, 3 на desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cases.map((caseItem, index) => (
            <CaseCard key={caseItem.id} caseItem={caseItem} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function CaseCard({ caseItem, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow group"
    >
      {/* Логотип и категория */}
      <div className="p-6 border-b border-gray-100 bg-gradient-to-br from-gray-50 to-white">
        <div className="flex items-center justify-between mb-2">
          <div className="text-4xl">{caseItem.logo}</div>
          <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full">
            {caseItem.category}
          </span>
        </div>
        <h3 className="text-xl font-bold text-gray-900">{caseItem.company}</h3>
      </div>

      {/* Метрика */}
      <div className="p-6">
        <div className="mb-4">
          <div className="text-3xl font-bold text-purple-600 mb-1">
            {caseItem.metric.value}
          </div>
          <div className="text-sm text-gray-600">{caseItem.metric.label}</div>
        </div>

        {/* Отзыв */}
        <p className="text-gray-700 mb-4 italic leading-relaxed">
          "{caseItem.testimonial}"
        </p>

        {/* Автор */}
        <div className="flex items-center pt-4 border-t border-gray-100">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full flex items-center justify-center text-white font-semibold mr-3">
            {caseItem.author.charAt(0)}
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-900">
              {caseItem.author.split(',')[0]}
            </div>
            <div className="text-xs text-gray-500">
              {caseItem.author.split(',')[1]}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default CasesSection
