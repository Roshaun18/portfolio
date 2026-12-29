import { useEffect, useState } from 'react'
import { motion, useScroll } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { nav } from './data'

export default function Nav() {
  const [active,setActive]=useState(''), [open,setOpen]=useState(false)
  const {scrollYProgress}=useScroll()
  useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setActive(e.target.id)),{rootMargin:'-45% 0px -50% 0px'})
    document.querySelectorAll('header[id],section[id]').forEach(s=>o.observe(s));return()=>o.disconnect()},[])
  return <nav className="fixed inset-x-3 top-3 z-50 mx-auto max-w-6xl rounded-3xl glass bg-[#0c0a14]/70">
    <div className="flex items-center justify-between px-5 py-3">
      <a href="#home" className="font-display">Roshaun<span className="text-cyan-300"> N U</span></a>
      <button className="md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      <ul className={`${open?'flex':'hidden'} absolute inset-x-0 top-full mt-2 flex-col rounded-3xl border border-violet-400/30 bg-[#141022] p-3 md:static md:mt-0 md:flex md:flex-row md:border-0 md:bg-transparent md:p-0`}>
        {nav.map(n=>{const id=n.toLowerCase();return <li key={id}><a href={`#${id}`} onClick={()=>setOpen(false)} className="relative block px-4 py-2 text-sm">
          {active===id&&<motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-violet-600/50"/>}<span className="relative">{n}</span></a></li>})}
      </ul>
    </div>
    <motion.div style={{scaleX:scrollYProgress}} className="mx-6 h-px origin-left bg-cyan-300"/>
  </nav>
}
