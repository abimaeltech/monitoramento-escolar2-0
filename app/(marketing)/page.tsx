import { Header } from './components/header'
import { Hero } from './components/hero'
import { BentoFeatures } from './components/bento-features'
import { ParentsSection } from './components/parents-section'
import { ManagementSection } from './components/management-section'
import { Footer } from './components/footer'

export default async function IndexPage() {
  return (
    <>
      <Header />
      <Hero />
      <BentoFeatures />
      <ParentsSection />
      <ManagementSection />
      <Footer />
    </>
  )
}
