import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import TrustStrip from '../components/TrustStrip'
import Services from '../components/Services'
import Fleet from '../components/Fleet'
import About from '../components/About'
import WhyChooseUs from '../components/WhyChooseUs'
import ServiceAreas from '../components/ServiceAreas'
import Gallery from '../components/Gallery'
import HowItWorks from '../components/HowItWorks'
import Testimonials from '../components/Testimonials'
import QuoteForm from '../components/QuoteForm'
import Footer from '../components/Footer'
import FloatingActions from '../components/FloatingActions'

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="bg-amber text-charcoal font-label fixed top-3 left-3 z-[100] -translate-y-24 px-4 py-3 text-xs font-bold tracking-[0.18em] uppercase focus:translate-y-0"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <TrustStrip />
        <Services />
        <Fleet />
        <About />
        <WhyChooseUs />
        <ServiceAreas />
        <Gallery />
        <HowItWorks />
        <Testimonials />
        <QuoteForm />
      </main>
      <Footer />
      <FloatingActions />
    </>
  )
}
