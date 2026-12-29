import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { Mail, Linkedin, Github, Award, Trophy, FileText, Network, Bot, BarChart3, Megaphone } from 'lucide-react'
const icons={Award,Trophy,FileText,Network,Bot,BarChart3,Megaphone}
import Nav from './Nav'
import Hero from './Hero'
import Projects from './Projects'
import { Reveal, Section, Magnetic } from './ui'
import { skills, awards, links } from './data'

function Glow() {
  const x=useMotionValue(-500), y=useMotionValue(-500), sx=useSpring(x), sy=useSpring(y)
  useEffect(()=>{const m=e=>{x.set(e.clientX-150);y.set(e.clientY-150)};addEventListener('pointermove',m);return()=>removeEventListener('pointermove',m)},[])
  return <motion.div aria-hidden style={{x:sx,y:sy}} className="pointer-events-none fixed left-0 top-0 -z-10 hidden h-[300px] w-[300px] rounded-full bg-cyan-400/15 blur-3xl md:block"/>
}
function Skills() {
  const [tab,setTab]=useState(0)
  return <Section id="skills" title="My toolkit">
    <div className="flex flex-wrap gap-3">{skills.map(([n],i)=><button key={n} aria-pressed={tab===i} onClick={()=>setTab(i)} className={`rounded-full px-5 py-2 ${tab===i?'bg-violet-600':'glass'}`}>{n}</button>)}</div>
    <ul key={tab} className="mt-8 flex min-h-44 flex-wrap content-start gap-4">{skills[tab][1].map((s,i)=><motion.li key={s} initial={{opacity:0,scale:.6}} animate={{opacity:1,scale:1}} transition={{delay:i*.06}} whileHover={{y:-8,rotate:-3}} className="glass rounded-3xl px-7 py-5 font-display text-base shadow-[0_8px_40px_#7c3aed33] md:text-xl">{s}</motion.li>)}</ul>
  </Section>
}
function Contact() {
  const [note,setNote]=useState('')
  const send=e=>{e.preventDefault()
    if(!links.email) return setNote('Email address not set up yet. Add it in src/data.js.')
    const f=new FormData(e.target)
    location.href=`mailto:${links.email}?subject=${encodeURIComponent('Portfolio message from '+f.get('name'))}&body=${encodeURIComponent(f.get('message')+'\n\nReply to: '+f.get('email'))}`
    setNote('Opening your email app. Press send there to deliver it.')}
  const socials=[['Email',Mail,links.email&&`mailto:${links.email}`],['LinkedIn',Linkedin,links.linkedin],['GitHub',Github,links.github]]
  const field='w-full rounded-2xl border border-violet-400/30 bg-black/30 px-4 py-3'
  return <Section id="contact" title={<>Have an Idea? <span className="grad">Let's Build Something Amazing.</span></>}>
    <div className="grid gap-8 md:grid-cols-2">
      <ul className="space-y-4">{socials.map(([n,Icon,url])=><li key={n}><a href={url||undefined} target={n==='Email'?undefined:'_blank'} rel="noreferrer" className="glass flex items-center gap-4 rounded-2xl p-5 transition hover:translate-x-2 hover:border-cyan-300"><Icon className="text-cyan-300"/><span>{n}<small className="block text-slate-400">{url?url.replace('mailto:',''):`Add your ${n} link`}</small></span></a></li>)}</ul>
      <form onSubmit={send} className="glass space-y-4 rounded-3xl p-6">
        <input required name="name" aria-label="Your name" placeholder="Your name" className={field}/>
        <input required type="email" name="email" aria-label="Your email" placeholder="Your email" className={field}/>
        <textarea required name="message" rows="4" aria-label="Message" placeholder="Tell me about your idea" className={field}/>
        <Magnetic primary type="submit">Send message</Magnetic>
        <p role="status" className="text-sm text-cyan-300">{note}</p>
      </form>
    </div>
  </Section>
}
export default function App() {
  return <><div className="aurora" aria-hidden/><Glow/><Nav/><main>
    <Hero/>
    <Section id="about" title="Curious by nature, practical by design">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <Reveal x={-40}><div className="glass rounded-3xl p-6 font-mono text-sm leading-8 shadow-[0_0_60px_#2563eb33]">
          <p><span className="text-violet-300">const</span> roshaun = {'{'}</p>
          {[['degree','B.E. CSE, 2023–2027'],['college','Easwari Engineering College'],['now','Developer Intern'],['loves','problem-solving']].map(([k,v])=><p key={k} className="pl-5">{k}: <span className="text-cyan-300">'{v}'</span>,</p>)}<p>{'}'}</p></div></Reveal>
        <Reveal x={40}><p className="text-lg leading-8 text-slate-200">I'm a Computer Science Engineering student passionate about building practical software, developing intelligent applications and exploring emerging technologies. My interests run from software engineering and AI to backend systems, API integration, business intelligence and solving hard problems.</p></Reveal>
      </div>
    </Section>
    <Skills/><Projects/>
    <Section id="experience" title="Experience">
      <Reveal><div className="relative border-l-2 border-violet-500 pl-8"><span className="absolute -left-[9px] top-8 h-4 w-4 animate-pulse rounded-full bg-cyan-300 shadow-[0_0_20px_#22d3ee]"/>
        <div className="glass rounded-3xl bg-gradient-to-r from-violet-600/30 to-transparent p-8"><p className="text-cyan-300">Current</p><h3 className="mt-2 text-2xl">Developer Intern</h3><p className="mt-2 text-lg">NetXD Software India Pvt. Ltd.</p></div></div></Reveal>
    </Section>
    <Section id="achievements" title="Achievements and certifications">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{awards.map(([icon,t,d],i)=>{const Icon=icons[icon];return <Reveal key={t} delay={(i%4)*.08} className={i?'':'sm:col-span-2'}><div className={`glass h-full rounded-3xl p-6 transition hover:-translate-y-2 hover:border-cyan-300 ${i?'':'bg-gradient-to-br from-violet-600/50 to-blue-600/20'}`}><Icon className="mb-5 text-cyan-300" size={30}/><h3 className="text-base">{t}</h3><p className="mt-2 text-slate-300">{d}</p></div></Reveal>})}</div>
    </Section>
    <Contact/>
  </main><footer className="border-t border-white/10 p-8 text-center text-sm text-slate-400">© {new Date().getFullYear()} Roshaun N U</footer></>
}
