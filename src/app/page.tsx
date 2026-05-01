import { Navbar } from '@/components/Navbar'
import { HeroSection } from '@/components/HeroSection'
import { ProductsSection } from '@/components/ProductsSection'
import { AboutSection } from '@/components/AboutSection'
import { GallerySection, Footer } from '@/components/GallerySection'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ProductsSection />
        <GallerySection />
        <AboutSection />
      </main>
      <Footer />
    </>
  )
}
