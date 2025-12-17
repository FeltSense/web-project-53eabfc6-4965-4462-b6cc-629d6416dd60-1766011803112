import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import Collections from '@/components/Collections'
import Lookbook from '@/components/Lookbook'
import BrandStory from '@/components/BrandStory'
import SocialFeed from '@/components/SocialFeed'
import Pricing from '@/components/Pricing'
import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <Collections />
      <Lookbook />
      <BrandStory />
      <SocialFeed />
      <Pricing />
      <ContactForm />
      <Footer />
    </main>
  )
}