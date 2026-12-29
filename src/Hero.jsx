import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useScroll, useTransform } from 'framer-motion'
import { Code2, BrainCircuit, Database } from 'lucide-react'
import { Magnetic } from './ui'

const roles=['Full Stack Developer','AI Enthusiast','Software Engineer']

export function Core() {
  const rx=useSpring(useMotionValue(0)), ry=useSpring(useMotionValue(0))
  const chips=[[Code2,'React','left-0 top-6'],[BrainCircuit,'Machine Learning','right-0 top-1/3'],[Database,'Go and APIs','left-6 bottom-8']]
  return <motion.div aria-hidden className="stage relative h-[380px] md:h-[460px]" style={{rotateX:rx,rotateY:ry,transformPerspective:1000}}
    onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();ry.set((e.clientX-r.left-r.width/2)/18);rx.set(-(e.clientY-r.top-r.height/2)/18)}}
    onPointerLeave={()=>{rx.set(0);ry.set(0)}}>
    <div className="ring"/>
    <div className="cube">{['rotateY(0deg)','rotateY(90deg)','rotateY(180deg)','rotateY(270deg)','rotateX(90deg)','rotateX(-90deg)'].map(t=><i key={t} style={{transform:`${t} translateZ(75px)`}}/>)}</div>
    {chips.map(([Icon,label,pos],i)=><motion.div key={label} className={`glass absolute flex items-center gap-2 rounded-2xl px-4 py-3 text-sm ${pos}`} animate={{y:[0,-14,0]}} transition={{duration:4+i,repeat:Infinity}}><Icon size={18} className="text-cyan-300"/>{label}</motion.div>)}
  </motion.div>
}
export default function Hero() {
  const [i,setI]=useState(0)
  const {scrollY}=useScroll()
  const y=useTransform(scrollY,[0,700],[0,90])
  useEffect(()=>{const t=setInterval(()=>setI(n=>(n+1)%3),2500);return()=>clearInterval(t)},[])
  return <header id="home" className="mx-auto grid min-h-screen max-w-6xl items-center gap-6 px-5 pb-12 pt-28 lg:grid-cols-[1.15fr_1fr]">
    <div>
      <h1 className="text-[clamp(2.5rem,7vw,5rem)] leading-[1.05]">
        {["Hey, I'm",'Roshaun.'].map((w,n)=><span key={w} className="block overflow-hidden pb-2"><motion.span className={`block ${n?'grad':''}`} initial={{y:'110%'}} animate={{y:0}} transition={{duration:.9,delay:n*.15}}>{w}</motion.span></span>)}
      </h1>
      <p className="mt-3 max-w-xl font-display text-lg md:text-2xl">I Build Digital Experiences That Make an Impact.</p>
      <p className="mt-4 max-w-lg text-slate-300">I'm a Computer Science Engineering student and developer who turns ideas into practical web and AI-powered applications.</p>
      <div className="mt-5 h-7 text-cyan-300"><AnimatePresence mode="wait"><motion.p key={i} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}}>{roles[i]}</motion.p></AnimatePresence></div>
      <div className="mt-6 flex flex-wrap gap-4"><Magnetic primary href="#projects">Explore My Work</Magnetic><Magnetic href="#contact">Let's Connect</Magnetic></div>
    </div>
    <motion.div style={{y}}><Core/></motion.div>
  </header>
}
