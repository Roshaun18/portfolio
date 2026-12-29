import { motion, useMotionValue, useSpring } from 'framer-motion'

export function Reveal({ children, className='', delay=0, x=0 }) {
  return <motion.div className={className} initial={{opacity:0,y:x?0:36,x}} whileInView={{opacity:1,y:0,x:0}} viewport={{once:true,margin:'-60px'}} transition={{duration:.7,delay}}>{children}</motion.div>
}
export function Magnetic({ children, href, primary, ...rest }) {
  const x=useMotionValue(0), y=useMotionValue(0)
  const sx=useSpring(x), sy=useSpring(y)
  const Tag = href ? motion.a : motion.button
  return <Tag href={href} {...rest} style={{x:sx,y:sy}}
    onPointerMove={e=>{if(e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();x.set((e.clientX-r.left-r.width/2)*.25);y.set((e.clientY-r.top-r.height/2)*.25)}}
    onPointerLeave={()=>{x.set(0);y.set(0)}}
    className={`inline-block rounded-full px-7 py-3.5 font-semibold ${primary?'bg-gradient-to-r from-violet-600 to-blue-600 shadow-[0_0_35px_#7c3aed88]':'glass'}`}>{children}</Tag>
}
export const Section = ({ id, title, children }) => (
  <section id={id} className="mx-auto max-w-6xl px-5 py-20">
    <Reveal><h2 className="mb-10 text-3xl md:text-5xl">{title}</h2></Reveal>{children}
  </section>
)
