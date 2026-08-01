import { HeroSection } from '@/components/home/hero-section'
import { AboutSection } from '@/components/home/about-section'
import { TechstackSection } from '@/components/home/techstack-section'
import { ToolstackSection } from '@/components/home/toolstack-section'

export default function HomePage() {
  return (
    <div className='overflow-x-hidden'>
      <HeroSection />
      <AboutSection />
      <TechstackSection />
      <ToolstackSection />
    </div>
  )
}
