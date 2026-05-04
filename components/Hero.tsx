import React from 'react'
 import Link from 'next/link'
  import {stats} from '@/constant/data'

const Hero = () => {
  return (
    <>
      <section className="relative flex flex-col items-center justify-center min-h-[88vh] text-center px-6 py-24 overflow-hidden">
        {/* Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_50%,black_30%,transparent_100%)]" />
        {/* Blobs */}
        <div className="pointer-events-none absolute -top-32 -left-24 w-[500px] h-[500px] rounded-full bg-orange-500/15 blur-[90px] animate-pulse" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 w-[400px] h-[400px] rounded-full bg-orange-600/10 blur-[90px]" />

        {/* Badge */}
        <div className="relative mb-7 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-orange-500/30 bg-orange-500/[0.08] text-[12px] font-medium text-orange-400">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shadow-[0_0_6px_rgba(249,115,22,0.9)]" />
          Now in public beta
        </div>

        {/* Headline */}
        <h1 className="relative font-black text-[clamp(42px,7vw,76px)] leading-[1.0] tracking-[-2px] mb-6">
          Where communities<br />
          <span className="text-orange-500">come alive.</span>
          <span className="block text-white/20">Events that connect.</span>
        </h1>

        <p className="relative text-[17px] font-light text-white/45 max-w-[520px] leading-relaxed mb-10">
          Join communities built around your passions, discover events near you, and connect with people who actually get it.
        </p>

        <div className="relative flex flex-wrap gap-3 justify-center">
          <Link href="/signup" className="px-7 py-3.5 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 text-[15px] font-semibold shadow-[0_6px_24px_rgba(249,115,22,0.4)] hover:-translate-y-0.5 hover:shadow-[0_10px_32px_rgba(249,115,22,0.55)] transition-all">
            Get Started Free
          </Link>
          <Link href="/communities" className="px-7 py-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-[15px] font-medium text-white/70 hover:bg-white/[0.08] hover:text-white transition-all">
            Browse Communities
          </Link>
        </div>

        {/* Stats */}
        <div className="relative mt-16 pt-10 border-t border-white/[0.06] flex flex-wrap justify-center gap-12">
          {stats.map(({ val, label }) => (
            <div key={label} className="text-center">
              <div className="font-black text-[28px] tracking-tight">
                {val.replace(/[k+%]/g, '')}<span className="text-orange-500">{val.match(/[k+%]+/)?.[0]}</span>
              </div>
              <div className="text-[12px] text-white/35 mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default Hero
 