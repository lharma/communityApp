import React from 'react'
 import Link from 'next/link'
const CallToAction = () => {
  return (
    <>
        <section className="relative text-center py-24 px-8 overflow-hidden">
              <div className="pointer-events-none absolute w-[600px] h-[300px] rounded-full bg-orange-500/[0.08] blur-[80px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              <h2 className="relative font-black text-[clamp(28px,5vw,52px)] tracking-[-1.5px] mb-4">
                Ready to find<br />
                <span className="text-orange-500">your community?</span>
              </h2>
              <p className="relative text-[16px] font-light text-white/40 mb-9">
                Join thousands of people already connecting on GrandConnect.
              </p>
              <Link href="/signup" className="relative inline-block px-8 py-3.5 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 text-[15px] font-semibold shadow-[0_6px_24px_rgba(249,115,22,0.4)] hover:-translate-y-0.5 hover:shadow-[0_10px_32px_rgba(249,115,22,0.55)] transition-all">
                Create Free Account →
              </Link>
            </section>
    </>
  )
}

export default CallToAction
