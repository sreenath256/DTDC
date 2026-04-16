import Hero from './home1/components/Hero'
import AboutSection from './home1/components/AboutSection'
import ServicesSection from './home1/components/ServicesSection'
import WhyChooseSection from './home1/components/WhyChooseSection'
import BlogsSection from './home1/components/BlogsSection'
import CTASection from './home1/components/CTASection'
import Footer from './home1/components/Footer'

function App() {
  return (
    <div className="w-full">
      <Hero />
      <AboutSection />
      <ServicesSection />
      <WhyChooseSection />
      <CTASection />
      <BlogsSection />
      <Footer />
    </div>
  )
}

export default App
