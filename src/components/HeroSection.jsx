import { motion } from 'framer-motion'
import { useState } from 'react'

function HeroSection() {
  const [email, setEmail] = useState('')

  return (
    <section className="relative overflow-hidden bg-gray-50 pt-12 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left Column - Hero Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="pt-8"
          >
            {/* Ebook Badge */}
            <div className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold hover:bg-purple-200 transition-colors cursor-pointer">
                <span>Ebook</span>
                <span>$100K playbook</span>
                <span>|</span>
                <span>download</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </div>
            
            {/* Main Headline with Gradient */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-b from-blue-900 via-purple-600 to-blue-400 bg-clip-text text-transparent">
                Revenue<br />
                management<br />
                for in-app<br />
                purchases
              </span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-gray-700 mb-10 leading-relaxed max-w-xl">
              Save months on integrating subscriptions and double your app revenue with paywall management.
            </p>
            
            {/* CTA Block */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 text-gray-900 placeholder-gray-400"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                Start for free
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.button>
            </div>
            
            <motion.a
              href="#"
              whileHover={{ x: 4 }}
              className="inline-flex items-center gap-2 text-gray-700 font-semibold hover:text-gray-900 transition-colors"
            >
              Book a demo
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.a>
          </motion.div>

          {/* Right Column - Dashboard Overview */}
          <DashboardOverview />
        </div>
      </div>
    </section>
  )
}

function DashboardOverview() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.2, duration: 0.6 }}
      className="relative"
    >
      {/* Overview Header */}
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-gray-900">Overview</h2>
      </div>

      {/* Mobile UI Card */}
      <div className="relative mb-6 z-10">
        <div className="bg-gray-900 rounded-3xl p-2 shadow-2xl max-w-[280px] mx-auto lg:mx-0">
          <div className="bg-white rounded-2xl p-4">
            {/* App Image Placeholder */}
            <div className="bg-gradient-to-br from-purple-100 to-blue-100 rounded-xl h-48 mb-3 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-purple-500 rounded-full mx-auto mb-2 flex items-center justify-center">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-xs text-gray-600">Yoga Practice</p>
              </div>
            </div>
            
            {/* App Info */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-gray-900">FIRSTPOSE</span>
              <span className="px-2 py-0.5 bg-purple-600 text-white text-xs font-semibold rounded">PRO</span>
            </div>
            
            <h3 className="text-lg font-bold text-gray-900 mb-1">Breathe, Bend, Begin</h3>
            <p className="text-xs text-gray-600 mb-3 leading-relaxed">
              3-day free trial, 24.99 US/year billed annually upon trial period of the products.
            </p>
            
            {/* Stars */}
            <div className="flex gap-0.5 mb-3">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            
            {/* Testimonial */}
            <p className="text-xs text-gray-700 mb-4 leading-relaxed italic">
              "Perfect for beginners! The guided sessions are easy to follow and I love the progress tracking feature. It's become part of my daily routine!"
            </p>
            <p className="text-xs text-gray-600 mb-4">-Emily R.</p>
            
            {/* CTA Button */}
            <button className="w-full py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors text-sm mb-2">
              Start with trial
            </button>
            <p className="text-xs text-center text-gray-500">
              No commitment, cancel anytime before your trial ends without being charged.
            </p>
          </div>
        </div>
      </div>

      {/* Analytics Dashboard Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {/* Revenue Card */}
        <DashboardCard
          title="Revenue"
          value="$351,4K"
          chart={<RevenueChart />}
        />
        
        {/* MRR Card */}
        <DashboardCard
          title="MRR"
          value="$113.7K"
          chart={<LineChart />}
        />
        
        {/* ARR Card */}
        <DashboardCard
          title="ARR"
          value={
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-gray-900">$1,364,646</span>
              <span className="text-sm text-gray-600">$981,706</span>
              <span className="text-sm text-green-600 font-semibold">+39%</span>
            </div>
          }
          chart={<BarChart />}
        />
        
        {/* Country Filter Card */}
        <DashboardCard
          title=""
          value={<CountryFilter />}
          fullWidth
        />
        
        {/* New Subscriptions Card */}
        <DashboardCard
          title="New subscriptions"
          value="7K"
          chart={<DonutChart />}
          list={['• iOS 4.8K', '• Android 2.2K']}
        />
        
        {/* ARPPU Card */}
        <DashboardCard
          title="ARPPU"
          value="$24.74"
          chart={<StackedBarChart />}
          list={['• IOS']}
        />
        
        {/* ARPAS Card */}
        <DashboardCard
          title="ARPAS"
          value="$16.4"
          chart={<LineChart />}
        />
        
        {/* Active Trials Card */}
        <DashboardCard
          title="Active trials"
          value="789"
          chart={<BarChartPurple />}
        />
      </div>
    </motion.div>
  )
}

function DashboardCard({ title, value, chart, list, fullWidth = false }) {
  return (
    <div className={`bg-white rounded-lg p-3 shadow-sm border border-gray-100 ${fullWidth ? 'col-span-full sm:col-span-2 lg:col-span-3' : ''}`}>
      {title && <h3 className="text-xs font-semibold text-gray-700 mb-2">{title}</h3>}
      {typeof value === 'string' ? (
        <div className="text-xl font-bold text-gray-900 mb-2">{value}</div>
      ) : (
        <div className="mb-2">{value}</div>
      )}
      {list && (
        <ul className="text-xs text-gray-600 mb-2 space-y-0.5">
          {list.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      )}
      {chart && <div className="h-20">{chart}</div>}
    </div>
  )
}

function RevenueChart() {
  return (
    <div className="relative h-full">
      <div className="absolute bottom-5 left-0 right-0 flex items-end justify-between h-full px-2">
        {[40, 55, 45, 60, 50, 65].map((height, i) => (
          <div key={i} className="flex-1 mx-0.5 flex flex-col items-center">
            <div
              className="w-full bg-blue-500 rounded-t"
              style={{ height: `${height}%` }}
            ></div>
          </div>
        ))}
      </div>
      <div className="absolute bottom-0 left-2 text-xs text-gray-500">
        <div className="text-blue-600 font-medium">$245K</div>
        <div className="text-gray-400">$106.4K</div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-400 px-2">
        <span>1 Aug</span>
        <span>1 Feb</span>
      </div>
    </div>
  )
}

function LineChart() {
  return (
    <div className="relative h-full">
      <div className="absolute bottom-5 left-0 right-0 flex items-end justify-between h-full px-2">
        {[35, 48, 40, 52, 45, 58].map((height, i) => (
          <div key={i} className="flex-1 mx-0.5">
            <div
              className="w-full bg-purple-500 rounded-t"
              style={{ height: `${height}%` }}
            ></div>
          </div>
        ))}
      </div>
      <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-400 px-2">
        <span>1 Aug</span>
        <span>1 Feb</span>
      </div>
    </div>
  )
}

function BarChart() {
  return (
    <div className="relative h-full">
      <div className="absolute bottom-5 left-0 right-0 flex items-end justify-between h-full px-2 gap-1">
        {[30, 35, 40, 45, 50, 55].map((height, i) => (
          <div key={i} className="flex-1">
            <div
              className="w-full bg-gradient-to-t from-purple-700 via-purple-500 to-purple-300 rounded-t"
              style={{ height: `${height}%` }}
            ></div>
          </div>
        ))}
      </div>
      <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-400 px-2">
        <span>1 Aug</span>
        <span>1 Feb</span>
      </div>
    </div>
  )
}

function BarChartPurple() {
  return (
    <div className="relative h-full">
      <div className="absolute bottom-5 left-0 right-0 flex items-end justify-between h-full px-2 gap-1">
        {[45, 50, 40, 55, 48, 60].map((height, i) => (
          <div key={i} className="flex-1">
            <div
              className="w-full bg-purple-600 rounded-t"
              style={{ height: `${height}%` }}
            ></div>
          </div>
        ))}
      </div>
      <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-400 px-2">
        <span>1 Aug</span>
        <span>1 Feb</span>
      </div>
    </div>
  )
}

function DonutChart() {
  return (
    <div className="relative h-full flex items-center justify-center">
      <div className="relative w-20 h-20">
        <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 36 36">
          <circle
            cx="18"
            cy="18"
            r="16"
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="3"
          />
          <circle
            cx="18"
            cy="18"
            r="16"
            fill="none"
            stroke="#9333ea"
            strokeWidth="3"
            strokeDasharray={`${69 * 100.53 / 100} ${100.53}`}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-semibold text-gray-900">69%</span>
        </div>
      </div>
    </div>
  )
}

function StackedBarChart() {
  return (
    <div className="relative h-full">
      <div className="absolute bottom-5 left-0 right-0 h-full px-2">
        <div className="h-full flex items-end">
          <div className="w-full h-3/4 bg-gray-200 rounded relative overflow-hidden">
            <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-purple-600"></div>
            <div className="absolute top-0 left-0 right-0 h-1/3 bg-gray-300"></div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-400 px-2">
        <span>1 Aug</span>
        <span>1 Feb</span>
      </div>
      <div className="absolute -bottom-4 left-2 text-xs text-gray-600">
        <span className="text-purple-600 font-medium">66%</span> / <span className="text-gray-400">34%</span>
      </div>
    </div>
  )
}

function CountryFilter() {
  const [search, setSearch] = useState('')
  const countries = [
    { name: 'United States', checked: true },
    { name: 'Mexico', checked: true },
    { name: 'Ukraine', checked: true },
    { name: 'Turkey', checked: true },
    { name: 'Chile', checked: true },
  ]

  return (
    <div>
      <div className="mb-3">
        <div className="relative">
          <input
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-purple-500"
          />
          <svg className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <div className="mt-2 text-xs text-gray-500">207/207</div>
      </div>
      <div className="space-y-2">
        <label className="flex items-center text-sm text-gray-700 cursor-pointer">
          <input type="checkbox" defaultChecked className="mr-2 w-4 h-4 text-purple-600 rounded" />
          Select all
        </label>
        {countries.map((country) => (
          <label key={country.name} className="flex items-center text-sm text-gray-700 cursor-pointer">
            <input type="checkbox" defaultChecked={country.checked} className="mr-2 w-4 h-4 text-purple-600 rounded" />
            {country.name}
          </label>
        ))}
      </div>
    </div>
  )
}

export default HeroSection