import React from 'react'
  import {steps} from '@/constant/data'
const HowItWork = () => {
  return (
    <>
      <section className="border-y border-white/[0.05] bg-white/[0.015] py-20 px-8">
              <div className="max-w-[1100px] mx-auto">
                <p className="text-[11px] font-medium tracking-[2px] uppercase text-orange-500 mb-3">How it works</p>
                <h2 className="font-black text-[clamp(28px,4vw,42px)] tracking-tight mb-14">Up and running in minutes</h2>
      
                <div className="relative grid grid-cols-2 md:grid-cols-4 gap-8">
                  {/* Connector line */}
                  <div className="hidden md:block absolute top-5 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />
                  {steps.map(({ num, title, desc }) => (
                    <div key={num} className="text-center relative">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center font-black text-[14px] mx-auto mb-5 shadow-[0_4px_16px_rgba(249,115,22,0.35)]">
                        {num}
                      </div>
                      <h3 className="font-bold text-[14px] mb-2">{title}</h3>
                      <p className="text-[12.5px] font-light text-white/38 leading-relaxed">{desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
    </>
  )
}

export default HowItWork
