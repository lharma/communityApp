import React from 'react'
import {features} from '@/constant/data'
const Features = () => {
  return (
    <>
      <section className="max-w-[1100px] mx-auto px-8 py-20">
              <p className="text-[11px] font-medium tracking-[2px] uppercase text-orange-500 mb-3">Why GrandConnect</p>
              <h2 className="font-black text-[clamp(28px,4vw,42px)] tracking-tight mb-4">Everything your community needs</h2>
              <p className="text-[16px] font-light text-white/40 max-w-[500px] leading-relaxed mb-14">
                From joining niche groups to organizing large-scale events — all in one place.
              </p>
      
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {features.map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="group relative rounded-[18px] border border-white/[0.07] bg-white/[0.03] p-7 hover:border-orange-500/20 hover:-translate-y-1 transition-all overflow-hidden">
                    <div className="absolute inset-0 rounded-[18px] bg-gradient-to-br from-orange-500/[0.06] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative w-10 h-10 rounded-[10px] bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-5">
                      <Icon className="w-[18px] h-[18px] text-orange-500" />
                    </div>
                    <h3 className="relative font-bold text-[16px] tracking-tight mb-2">{title}</h3>
                    <p className="relative text-[13.5px] font-light text-white/40 leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
            </section>
    </>
  )
}

export default Features
