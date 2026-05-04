import CallToAction from '@/components/CallToAction'
import CommunityPreview from '@/components/CommunityPreview'
import Features from '@/components/Features'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import HowItWork from '@/components/HowItWork'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#060608] text-white font-sans overflow-x-hidden">

    {/* Hero */}

        <Hero />
      {/* ── Features ── */}
      <Features />

      {/* ── How it works ── */}
      <HowItWork />

      {/* ── Community preview ── */}
     <CommunityPreview />

      {/* ── CTA ── */}
    <CallToAction />

      {/* ── Footer ── */}
     
<Footer />
    </div>
  )
}
