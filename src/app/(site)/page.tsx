import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Marquee } from "@/components/portfolio/marquee";
import { getSiteSettings } from "@/lib/content";
import { getFeaturedProjects } from "@/lib/content";
import { PersonJsonLd } from "@/components/seo/json-ld";
import { featuredSkills } from "@/lib/data/skills";
import { aboutContent } from "@/lib/data/site";

const tools = ["RSVPs", "budget", "tasks", "calendar", "vendor inbox"];
const rowData = [
  { n: "01", name: "Data Engineering", proof: "BYU OIT", copy: "I build and optimize ETL pipelines that keep core university systems moving accurate, reliable data.", chips: ["Python", "SQL", "ETL"] },
  { n: "02", name: "AI & ML", proof: "Piper in Together", copy: "I led the team that put an AI planning assistant into Together to make wedding planning more useful and personal.", chips: ["Claude API", "Machine Learning"] },
  { n: "03", name: "Full-Stack", proof: "Together Wedding Planner", copy: "I build complete products, from data and authentication through to the experience people use.", chips: ["Next.js", "React", "TypeScript", "Supabase"] },
];

export default async function HomePage() {
  const [site, projects] = await Promise.all([getSiteSettings(), getFeaturedProjects(3)]);
  const together = projects.find((p) => p.slug === "together-wedding-planner");
  const maAndPa = projects.find((p) => p.slug === "ma-and-pa-app");
  return <>
    <PersonJsonLd site={site} />
    <section className="hero-dots border-b-2 border-border">
      <Container className="grid min-h-[640px] items-center gap-12 py-16 md:grid-cols-[1.35fr_.8fr] md:py-20">
        <div>
          <span className="tag mb-7 inline-flex bg-lime px-3 py-2">● &nbsp; Available for opportunities</span>
          <h1 className="display-name">CALEB<br /><span>RASMUSSEN</span></h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed">{site.tagline}. {site.bio.split(" Building real ETL")[0]}</p>
          <p className="mt-4 max-w-xl text-muted">I love applying what I learn, understanding new tech, and I&apos;m entrepreneurial minded.</p>
          <div className="mt-8 flex flex-wrap gap-4"><a className="button button-blue" href="#work">See the work <ArrowDown size={18}/></a><Link className="button" href="/resume">Resume</Link></div>
        </div>
        <Reveal className="relative mx-auto w-full max-w-[360px]">
          <div className="portrait-frame"><Image src="/caleb-portrait.jpg" alt={`${site.fullName} smiling outdoors`} fill priority sizes="(min-width: 768px) 360px, 85vw" className="object-cover object-[8%_25%]" /></div>
        </Reveal>
      </Container>
    </section>
    <Marquee items={featuredSkills} />
    <Container className="py-16 md:py-20"><Reveal><div className="facts-grid">
      <Fact figure="3" text="person hackathon team I led to ship Together" />
      <Fact figure="5" text={`planning tools in one plan: ${tools.join(", ")}`} />
      <Fact figure="Live" text="at togetherwed.com" />
    </div></Reveal></Container>
    <section id="work" className="scroll-mt-20 py-12 md:py-16"><Container>
      <Heading eyebrow="Selected work" title="Built, shipped, in use." />
      {together && <Reveal><article className="project-feature mt-10"><div className="project-visual"><div className="browser-bar"><i/> <i/> <i/> <span>togetherwed.com</span></div><div className="browser-shot"><Image src="/projects/together-wedding-planner.png" alt="Together wedding planner website" fill sizes="(min-width: 900px) 45vw, 90vw" className="object-cover object-top"/></div></div><div className="project-copy"><div className="flex flex-wrap gap-2"><Tag>Deployed</Tag><Tag>Full stack</Tag><Tag>Hackathon team lead</Tag></div><h3>{together.title}</h3><p>{together.problem} {together.solution}</p><ul>{together.features.map((f)=><li key={f}>{f}</li>)}</ul><Chips items={together.technologies}/><div className="mt-6 flex flex-wrap gap-3"><a className="button button-blue" href={together.liveUrl ?? "https://togetherwed.com"} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={16}/></a><Link className="button" href={`/projects/${together.slug}`}>Case study</Link></div></div></article></Reveal>}
      {maAndPa && <Reveal><article className="project-feature project-reverse mt-10"><div className="project-copy"><div className="flex flex-wrap gap-2"><Tag>In development</Tag><Tag>Mobile</Tag></div><h3>Ma and Pa App</h3><p>{maAndPa.problem} {maAndPa.solution}</p><ul>{maAndPa.features.slice(0,3).map((f)=><li key={f}>{f}</li>)}</ul><Chips items={maAndPa.technologies}/><div className="mt-6"><Link className="button" href={`/projects/${maAndPa.slug}`}>Case study <ArrowUpRight size={16}/></Link></div></div><div className="ma-cover"><div className="awning"/><div className="phone-frame"><div className="phone-shot"><Image src="/projects/ma-and-pa-app.jpg" alt="Ma and Pa app home screen with Owner of the Week and owners near you" fill sizes="260px" className="object-cover object-top"/></div></div><span className="cover-sticker">iOS · coming soon</span></div></article></Reveal>}
      <div className="mt-8 text-right"><Link className="button" href="/projects">All projects <ArrowRight size={16}/></Link></div>
    </Container></section>
    <section id="what-i-do" className="scroll-mt-20 py-16"><Container><Heading eyebrow="What I do" title="A few ways I make things work."/><div className="mt-8 border-t-2 border-border">{rowData.map(r=><Reveal key={r.n}><article className="skill-row"><b>{r.n}</b><h3>{r.name}</h3><div><span className="tag">Proof: {r.proof}</span><p>{r.copy}</p><Chips items={r.chips}/></div></article></Reveal>)}</div></Container></section>
    <section id="about" className="scroll-mt-20 py-16"><Container className="grid gap-8 md:grid-cols-[1.4fr_.8fr]"><div><Heading eyebrow="About" title="Good software starts with people."/><p className="mt-6 max-w-2xl leading-relaxed">{aboutContent.intro}</p><Chips items={["Spanish", "AI in Business Club", "AI Association", "Sports analytics"]}/></div><aside className="mission-card"><span className="tag">Beyond code</span><h3>Learn about my mission experience</h3><p>Before I wrote software full-time, I spent a formative period serving others in a new place and culture. It taught me discipline, empathy, and how to keep going when things get hard.</p><Link className="button" href="/mission">Read the story <ArrowRight size={16}/></Link></aside></Container></section>
    <section className="contact-band"><Container className="flex flex-col items-start gap-8 py-16 md:flex-row md:items-end md:justify-between md:py-24"><h2>LET&apos;S BUILD SOMETHING<br/><span>TOGETHER.</span></h2><div className="flex gap-3"><Link className="button" href="/contact">Email me</Link><a className="button" href={site.linkedinUrl ?? "#"} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16}/></a></div></Container></section>
  </>;
}
function Fact({figure,text}:{figure:string;text:string}){return <div className="fact"><strong>{figure}</strong><p>{text}</p></div>}
function Heading({eyebrow,title}:{eyebrow:string;title:string}){return <div><p className="eyebrow">{eyebrow}</p><h2 className="section-title">{title}</h2></div>}
function Tag({children}:{children:React.ReactNode}){return <span className="tag">{children}</span>}
function Chips({items}:{items:string[]}){return <div className="mt-4 flex flex-wrap gap-2">{items.map(x=><span className="chip" key={x}>{x}</span>)}</div>}
