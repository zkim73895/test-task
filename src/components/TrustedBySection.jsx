import { motion } from 'framer-motion'

const companies = [
  'FEELD',
  'bumble',
  'weewoo',
  'AppNation',
  'Aalmus',
  'impala studios',
  'HUBX',
]

function TrustedBySection() {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50 border-y border-gray-200">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <p className="text-sm text-gray-600 mb-6">
            Trusted by 15,000+ apps and the world's largest app publishers
          </p>
        </motion.div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-8 items-center justify-items-center">
          {companies.map((company, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              className="flex items-center justify-center h-12 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100"
            >
              <div className="text-center">
                <span className="text-gray-500 font-semibold text-lg hover:text-gray-900 transition-colors">
                  {company}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TrustedBySection