import SEO from '../components/SEO'
import HeroSlider from '../components/HeroSlider'
import SmartSearch from '../components/SmartSearch'
import QuickServices from '../components/QuickServices'
import LifeEventsSection from '../components/LifeEventsSection'
import PopularDocuments from '../components/PopularDocuments'
import PortalsSection from '../components/PortalsSection'
import ServiceCategories from '../components/ServiceCategories'
import PopularServices from '../components/PopularServices'
import SchemesSection from '../components/SchemesSection'
import TrustSection from '../components/TrustSection'
import FAQSection from '../components/FAQSection'
import BlogPreview from '../components/BlogPreview'

export default function Home() {
  return (
    <>
      <SEO title="હોમ" description="સેવા ગુજરાત - ગુજરાતની સરકારી સેવાઓ, દસ્તાવેજો, યોજનાઓ અને અધિકૃત પોર્ટલ્સ માટેની સરળ માર્ગદર્શિકા" />
      <HeroSlider />
      <section className="py-8 md:py-12">
        <SmartSearch />
      </section>
      <section className="py-8 md:py-12 bg-gray-50">
        <QuickServices />
      </section>
      <section className="py-8 md:py-12">
        <LifeEventsSection />
      </section>
      <section className="py-8 md:py-12 bg-gray-50">
        <PopularDocuments />
      </section>
      <section className="py-8 md:py-12">
        <PortalsSection />
      </section>
      <section className="py-8 md:py-12 bg-gray-50">
        <div className="container-gov">
          <h2 className="text-2xl md:text-3xl font-bold text-gov-blue text-center mb-8">
            સેવાઓની શ્રેણીઓ
          </h2>
          <ServiceCategories />
        </div>
      </section>
      <section className="py-8 md:py-12">
        <div className="container-gov">
          <h2 className="text-2xl md:text-3xl font-bold text-gov-blue text-center mb-8">
            લોકપ્રિય સેવાઓ
          </h2>
          <PopularServices />
        </div>
      </section>
      <section className="py-8 md:py-12 bg-gray-50">
        <div className="container-gov">
          <h2 className="text-2xl md:text-3xl font-bold text-gov-blue text-center mb-8">
            સરકારી યોજનાઓ
          </h2>
          <SchemesSection />
        </div>
      </section>
      <section className="py-8 md:py-12">
        <TrustSection />
      </section>
      <section className="py-8 md:py-12 bg-gray-50">
        <div className="container-gov">
          <h2 className="text-2xl md:text-3xl font-bold text-gov-blue text-center mb-8">
            વારંવાર પૂછાતા પ્રશ્નો
          </h2>
          <FAQSection />
        </div>
      </section>
      <section className="py-8 md:py-12">
        <BlogPreview />
      </section>
    </>
  )
}
