import React from 'react'
import { Layers } from 'lucide-react'
const Footer = () => {
  return (
    <>
       <footer className="flex items-center justify-between px-8 py-7 border-t border-white/[0.06]">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-[6px] bg-gradient-to-br from-orange-500 to-orange-600">
            <Layers className="h-3 w-3 text-white" />
          </div>
          <span className="text-[12px] text-white/20">© 2025 GrandConnect. All rights reserved.</span>
        </div>
        <div className="flex gap-5">
          {['Privacy', 'Terms', 'GitHub'].map(l => (
            <a key={l} href="#" className="text-[12px] text-white/25 hover:text-white/60 transition-colors">{l}</a>
          ))}
        </div>
      </footer>
    </>
  )
}

export default Footer
