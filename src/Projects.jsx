import { motion, useMotionValue, useSpring } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'
import { Reveal, Section } from './ui'
import { projects } from './data'

function Art({type}) {
  return <svg viewBox="0 0 400 260" aria-hidden className="h-full w-full" fill="none">
    {type==='map'&&<><path d="M0 60H400M0 140H400M0 215H400M80 0V260M190 0L240 260M320 0V260" stroke="#60a5fa33" strokeWidth="10"/>
      <path className="dash" d="M80 215V140H215L205 60H320" stroke="#22d3ee" strokeWidth="4"/>
      {[[80,215],[320,60],[215,140]].map(([x,y])=><g key={x}><circle cx={x} cy={y} r="22" fill="#22d3ee33"/><circle cx={x} cy={y} r="9" fill="#fff"/></g>)}</>}
    {type==='wave'&&<>{[40,75,110].map(r=><circle key={r} cx="200" cy="130" r={r} stroke="#c084fc55"/>)}
      <motion.path d="M0 130H90l15-25 18 55 22-115 28 170 24-125 20 60 16-20h167" stroke="#f0abfc" strokeWidth="3" initial={{pathLength:0}} whileInView={{pathLength:1}} transition={{duration:2.5,repeat:Infinity}}/></>}
    {type==='graph'&&<>{[[70,50],[60,200],[130,130],[330,60],[340,190],[270,130]].map(([x,y])=><g key={x}><path className="dash" d={`M${x} ${y}L200 130`} stroke="#818cf8" strokeWidth="2"/><rect x={x-18} y={y-22} width="36" height="44" rx="6" fill="#1e1b4b" stroke="#a5b4fc"/></g>)}<circle cx="200" cy="130" r="34" fill="#7c3aed" stroke="#22d3ee" strokeWidth="3"/></>}
    {type==='chart'&&<>{[80,130,100,170,140].map((h,i)=><motion.rect key={i} x={50+i*65} width="38" rx="8" fill={i===3?'#22d3ee':'#8b5cf6'} initial={{height:0,y:220}} whileInView={{height:h,y:220-h}} viewport={{once:true}} transition={{duration:.8,delay:i*.1}}/>)}<path d="M30 221H375" stroke="#a5b4fc"/></>}
    {type==='site'&&<><rect x="60" y="35" width="280" height="190" rx="14" fill="#0f172a" stroke="#60a5fa"/><path d="M60 68H340" stroke="#60a5fa"/>{[80,96,112].map(x=><circle key={x} cx={x} cy="52" r="4" fill="#22d3ee"/>)}<rect x="85" y="90" width="150" height="16" rx="8" fill="#fff"/><rect x="85" y="118" width="100" height="10" rx="5" fill="#818cf8"/>{[85,170,255].map(x=><rect key={x} x={x} y="150" width="60" height="52" rx="8" fill="#7c3aed88"/>)}</>}
    {type==='drum'&&<>{[105,82,58].map(r=><motion.circle key={r} cx="200" cy="130" r={r} stroke="#f0abfc" strokeWidth="2" animate={{opacity:[.25,1,.25]}} transition={{duration:2,repeat:Infinity,delay:r/100}}/>)}<circle cx="200" cy="130" r="32" fill="#1e1b4b" stroke="#22d3ee" strokeWidth="5"/></>}
  </svg>
}
const bg={map:'from-blue-950 to-cyan-950',wave:'from-fuchsia-950 to-violet-950',graph:'from-indigo-950 to-slate-950',chart:'from-violet-950 to-blue-950',site:'from-sky-950 to-indigo-950',drum:'from-purple-950 to-fuchsia-950'}

function Card({p,i}) {
  const wide=i===0||i===3
  const rx=useSpring(useMotionValue(0)), ry=useSpring(useMotionValue(0))
  return <motion.article style={{rotateX:rx,rotateY:ry,transformPerspective:1400}}
    onPointerMove={e=>{if(e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();ry.set((e.clientX-r.left-r.width/2)/r.width*6);rx.set(-(e.clientY-r.top-r.height/2)/r.height*6)}}
    onPointerLeave={()=>{rx.set(0);ry.set(0)}}
    className={`glass grid overflow-hidden rounded-[2rem] ${wide?'md:grid-cols-[1.3fr_1fr]':''}`}>
    <div className={`h-64 bg-gradient-to-br ${bg[p.art]} ${wide?'md:h-full':''}`}><Art type={p.art}/></div>
    <div className="p-7">
      <h3 className="text-2xl md:text-3xl">{p.name}</h3><p className="mt-3 text-slate-300">{p.text}</p>
      <ul className="mt-5 flex flex-wrap gap-2">{p.tech.map(t=><li key={t} className="rounded-full bg-violet-500/20 px-3 py-1 text-xs">{t}</li>)}</ul>
      <div className="mt-5 flex gap-5">
        {p.github&&<a className="flex gap-2 hover:text-cyan-300" href={p.github} target="_blank" rel="noreferrer"><Github size={18}/>GitHub</a>}
        {p.demo&&<a className="flex gap-2 hover:text-cyan-300" href={p.demo} target="_blank" rel="noreferrer"><ExternalLink size={18}/>Live Demo</a>}
      </div>
    </div>
  </motion.article>
}
export default function Projects() {
  return <Section id="projects" title="Featured projects"><div className="grid gap-6 md:grid-cols-2">{projects.map((p,i)=><Reveal key={p.name} className={i===0||i===3?'md:col-span-2':''}><Card p={p} i={i}/></Reveal>)}</div></Section>
}
