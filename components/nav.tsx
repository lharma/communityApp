'use client'
import Link from 'next/link'
import { usePathname,useRouter } from 'next/navigation'
import { auth } from '@/lib/auth/server';
import { Users, CalendarCheck, Layers } from 'lucide-react'


export default  function Navbar() {
  const  router = useRouter()
  const pathname = usePathname()
  const paths = ["/auth/SignIn","/auth/SignUp"]
  const navLinks = [
    { href: '/communities', label: 'Communities', icon: Users },
    { href: '/events',      label: 'Events',      icon: CalendarCheck },
  ]
  // const handleAuthCheck = async ()=>{
  //   const { data: session } = await auth.getSession();
  //      if(session.user){
      
  //      }
  // }

  if (!paths.includes(pathname)) {
    return (
      <nav className="sticky top-0 z-50 flex items-center justify-between h-[60px] px-8 bg-[#060608] border-b border-white/[0.07] backdrop-blur-md">

      {/* Logo */}
      <Link href="/" className="flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-gradient-to-br from-orange-500 to-orange-600 shadow-[0_4px_14px_rgba(249,115,22,0.35)]">
          <Layers className="h-[17px] w-[17px] text-white" />
        </div>
        <span className="text-[15px] font-bold tracking-tight text-white">
          Grand<span className="text-orange-500">Connect</span>
        </span>
      </Link>

      {/* Center links */}
     {navLinks.map(({ href, label, icon: Icon }, i) => (
  <div key={href} className="flex items-center">
    {i > 0 && (
      <span className="mx-1 h-1.5 w-1.5 rounded-full bg-white/10" />
    )}
    <Link
      href={href}
      className={`flex items-center gap-1.5 rounded-[10px] px-3.5 py-1.5 text-[13.5px] font-medium transition-all
        ${pathname === href
          ? 'bg-orange-500/10 text-orange-500'
          : 'text-white/55 hover:bg-white/[0.06] hover:text-white'
        }`}
    >
      <Icon className="h-[15px] w-[15px]" />
      {label}
    </Link>
  </div>
))}

      {/* Auth buttons */}
      <div className="flex items-center gap-2">
        <button className="rounded-[10px] border border-white/[0.12] px-4 py-1.5 text-[13px] font-medium text-white/70 transition-all hover:border-white/30 hover:text-white">
          Join Event 
        </button>
        <Link
          href="/auth/SignUp"
          className="rounded-[10px] bg-gradient-to-br from-orange-500 to-orange-600 px-4 py-1.5 text-[13px] font-semibold text-white shadow-[0_4px_14px_rgba(249,115,22,0.3)] transition-all hover:opacity-90 hover:shadow-[0_6px_20px_rgba(249,115,22,0.45)]"
        >
          Sign Up
        </Link>
      </div>

    </nav>
  )
    
  } else {
    return null
  }
}