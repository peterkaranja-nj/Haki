import { Hero } from '@/components/sections/Hero'
import { SituationsSection } from '@/components/sections/SituationsSection'
import { GuidesSection } from '@/components/sections/GuidesSection'
import { ToolsSection } from '@/components/sections/ToolsSection'

export default function HomePage() {
  return (
    <>
      <Hero />
      <SituationsSection />
      <GuidesSection />
      <ToolsSection />
    </>
  )
}
