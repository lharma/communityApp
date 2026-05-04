import React from 'react'
  import {communities} from '@/constant/data'
  import {Users} from 'lucide-react'
const CommunityPreview = () => {
  return (
    <>
       <section className="max-w-[1100px] mx-auto px-8 py-20">
        <p className="text-[11px] font-medium tracking-[2px] uppercase text-orange-500 mb-3">Communities</p>
        <h2 className="font-black text-[clamp(28px,4vw,42px)] tracking-tight mb-3">Find your people</h2>
        <p className="text-[16px] font-light text-white/40 mb-12">A taste of what is waiting for you inside.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {communities.map(({ emoji, bg, name, sub, desc, members }) => (
            <div key={name} className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-5 hover:border-orange-500/20 hover:bg-orange-500/[0.03] transition-all cursor-pointer">
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-[10px] ${bg} flex items-center justify-center text-lg`}>
                  {emoji}
                </div>
                <div>
                  <h3 className="font-bold text-[14px] tracking-tight">{name}</h3>
                  <p className="text-[11.5px] text-white/35 mt-0.5">{sub}</p>
                </div>
              </div>
              <p className="text-[12.5px] font-light text-white/40 leading-relaxed mb-4">{desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-[11.5px] text-white/30 flex items-center gap-1">
                  <Users className="w-3 h-3 opacity-50" /> {members} members
                </span>
                <span className="text-[11.5px] font-semibold text-orange-500 px-3 py-1 rounded-md bg-orange-500/10 border border-orange-500/20">
                  Join →
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default CommunityPreview
