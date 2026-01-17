import HeroSection from './components/HeroSection'
import ValuePropositionSection from './components/ValuePropositionSection'
import FeaturesSection from './components/FeaturesSection'
import CasesSection from './components/CasesSection'
import AnalyticsSection from './components/AnalyticsSection'
import PaywallSection from './components/PaywallSection'
import DarkSection from './components/DarkSection'
import TestimonialsSection from './components/TestimonialsSection'
import TrustedBySection from './components/TrustedBySection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Dashboard */}
      <HeroSection />
      
      {/* Value Proposition - s1col #1 */}
      <ValuePropositionSection />
      
      {/* Features - gray-t10s (градиент от серого к белому) */}
      <FeaturesSection />
      
      {/* Cases - cases cases__adaptive (адаптивная сетка) */}
      <CasesSection />
      
      {/* Analytics - s2col */}
      <AnalyticsSection />
      
      {/* Paywall Builder - s2col */}
      <PaywallSection />
      
      {/* Dark Section - bg--black s-py-small */}
      <DarkSection />
      
      {/* Testimonials - s1col #3 */}
      <TestimonialsSection />
      
      {/* Trusted By - логотипы компаний */}
      <TrustedBySection />
      
      {/* Footer */}
      <Footer />
    </div>
  )
}

export default App
