import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, CalendarDays, CarFront, Check, ChevronDown, Clock3, GraduationCap, Leaf, MapPin, MessageCircle, Navigation, Search, ShieldCheck, Star, Users } from "lucide-react";
import { Action, Avatar, Badge, Btn, campusStop, Field, HeroArt, InlineLink, input, panel, Phone, Services, wrap } from "./ui";
import { day, formatDate, formatTime, money, stops, type Filter, type Ride } from "./model";

export function StopSelect({ value, change, name, placeholder = "Choose a location", required = false }: {value?: string; change?: (v: string) => void; name?: string; placeholder?: string; required?: boolean}) {
  return <select className={input} name={name} {...(value === undefined ? {} : {value, onChange:(e: React.ChangeEvent<HTMLSelectElement>)=>change?.(e.target.value)})} required={required}><option value="">{placeholder}</option>{stops.map(s=><option key={s}>{s}</option>)}</select>;
}
export function SearchForm({ filter, setFilter, submit, hero = false }: {filter: Filter; setFilter: (f: Filter) => void; submit: () => void; hero?: boolean}) {
  const [error,setError] = useState("");
  const set = (key: keyof Filter, v: string) => { setFilter({...filter,[key]:v}); setError(""); };
  function search(e: FormEvent) { e.preventDefault(); if (filter.from && filter.from === filter.to) {setError("Pickup and destination must be different."); return;} submit(); }
  return <form onSubmit={search} className={`${panel} grid gap-3 p-4`}>
    {hero && <div className="flex items-center gap-2 text-base font-extrabold"><Navigation size={18} className="text-brand"/> Where to?</div>}
    <div className={`grid gap-3 ${hero ? "grid-cols-2" : "grid-cols-2 lg:grid-cols-4"}`}>
      <Field label="From"><StopSelect value={filter.from} change={v=>set("from",v)} placeholder="Select pickup"/></Field>
      <Field label="To"><StopSelect value={filter.to} change={v=>set("to",v)} placeholder="Any destination"/></Field>
      <Field label="Date"><input aria-label="Ride date" className={input} type="date" min={day()} value={filter.date} onChange={e=>set("date",e.target.value)}/></Field>
      <Field label="Time"><input aria-label="Earliest time" className={input} type="time" value={filter.time} onChange={e=>set("time",e.target.value)}/></Field>
    </div>
    {error && <p role="alert" className="text-sm font-bold text-brand">{error}</p>}
    <Btn type="submit" className={hero ? "w-full" : "justify-self-start"}><Search size={17}/> {hero ? "Find a ride" : "Search rides"}</Btn>
  </form>;
}

const steps = [
  {title:"Find your route", detail:"Pick your neighborhood and when you want to get to campus.", icon:MapPin},
  {title:"Choose a ride", detail:"Compare fares, available seats and driver ratings.", icon:CarFront},
  {title:"Book your seat", detail:"Confirm a seat and message your driver about pickup.", icon:MessageCircle},
  {title:"Ride together", detail:"Split the commute and make more of your campus day.", icon:Users},
];
const benefits = [
  {title:"A campus-first community",detail:"Ride with fellow UIU students and staff, with UIU email validation in the prototype.",icon:GraduationCap},
  {title:"More control over your ride",detail:"Check driver ratings and choose a female-only ride when eligible.",icon:ShieldCheck},
  {title:"Less fuel, lower fares",detail:"Share the cost of the commute and put fewer vehicles on Dhaka’s roads.",icon:Leaf},
];
export function Landing({ filter, setFilter, search }: { filter: Filter; setFilter:(f: Filter)=>void; search:()=>void }) {
  return <>
    <section className="border-b border-line bg-panel">
      <div className={`${wrap} grid items-center gap-8 py-8 md:grid-cols-[.94fr_1fr] md:gap-10 md:py-11 lg:gap-14 lg:py-12`}>
        <div className="min-w-0">
          <Badge><GraduationCap size={15}/> BUILT FOR UIU, DHAKA</Badge>
          <h1 tabIndex={-1} className="mt-4 text-[clamp(2.9rem,5.65vw,5.2rem)] leading-[1.02] font-extrabold tracking-[-.075em]">Your campus.<br/><span className="text-brand">Your ride.</span></h1>
          <p className="mt-4 mb-5 max-w-[465px] text-base leading-[1.65] text-quiet sm:text-[17px]">A smarter commute for UIU students and staff. Share the ride, split the fare, and beat Dhaka traffic together.</p>
          <SearchForm filter={filter} setFilter={setFilter} submit={search} hero/>
        </div>
        <HeroArt/>
      </div>
    </section>
    <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-5 gap-y-3 py-4 text-sm font-bold text-quiet`}>
      <span className="flex items-center gap-2"><ShieldCheck size={17} className="text-brand"/> Made for the UIU community</span>
      <span className="hidden items-center gap-2 sm:flex"><Leaf size={17} className="text-brand"/> Less fuel, more shared rides</span>
      <div className="flex flex-wrap gap-x-5"><a href="#how-it-works" className="inline-flex min-h-11 items-center gap-2 text-brand hover:underline">How it works <ArrowDownRight size={16}/></a><a href="#benefits" className="inline-flex min-h-11 items-center gap-2 text-brand hover:underline">Benefits <ArrowDownRight size={16}/></a></div>
    </div>
    <section id="services" className={`${wrap} scroll-mt-24 pt-5 pb-16`}>
      <p className="text-sm font-extrabold uppercase tracking-[.17em] text-brand">On & around campus</p>
      <h2 className="mt-2 text-3xl font-extrabold tracking-[-.05em] sm:text-4xl">More than a ride.</h2>
      <p className="mt-2 mb-6 text-sm text-quiet sm:text-base">Five ways to make campus life easier.</p>
      <Services/>
    </section>
    <section id="how-it-works" className="scroll-mt-24 overflow-hidden border-y border-line bg-panel">
      <div className={`${wrap} py-14`}>
        <div className="mb-8 text-center"><p className="text-sm font-extrabold uppercase tracking-[.17em] text-brand">Four simple steps</p><h2 className="mt-2 text-3xl font-extrabold tracking-[-.05em] sm:text-4xl">How RideShare works</h2></div>
        <div className="grid items-center gap-4 md:grid-cols-[1fr_185px_1fr] md:grid-rows-2 md:gap-6">
          <div className="mb-4 md:col-start-2 md:row-span-2 md:row-start-1 md:mb-0"><Phone small/></div>
          {steps.map(({title,detail,icon:Icon},i)=><motion.article key={title} initial={{x:i<2?20:-20, scale:.97}} whileInView={{x:0,scale:1}} viewport={{once:true,amount:.2}} transition={{delay:i*.15,duration:.35}} className={`${panel} flex items-start gap-4 p-5 ${i<2?"md:col-start-1":"md:col-start-3"} ${i%2?"md:row-start-2":"md:row-start-1"}`}><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-panel text-brand"><Icon size={20}/></span><div><p className="text-xs font-bold text-brand">STEP 0{i+1}</p><h3 className="font-extrabold">{title}</h3><p className="mt-1 text-sm text-quiet">{detail}</p></div></motion.article>)}
        </div>
      </div>
    </section>
    <section id="benefits" className={`${wrap} scroll-mt-24 overflow-hidden py-14`}>
      <p className="text-sm font-extrabold uppercase tracking-[.17em] text-brand">Why share a ride?</p>
      <h2 className="mt-2 mb-6 text-3xl font-extrabold tracking-[-.05em] sm:text-4xl">A better way to get to UIU.</h2>
      <div className="grid gap-4 md:grid-cols-3">{benefits.map(({title,detail,icon:Icon},i)=><motion.article key={title} initial={{x:i===1?24:-24}} whileInView={{x:0}} viewport={{once:true,amount:.2}} transition={{delay:i*.12,duration:.38}} className={`${panel} p-5 transition-transform hover:shadow-md motion-safe:hover:-translate-y-1`}><Icon size={25} className="mb-3 text-brand"/><h3 className="font-extrabold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-quiet">{detail}</p></motion.article>)}</div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-[#28221f] p-6 text-white sm:p-8"><div><p className="text-sm font-bold text-[#ffad72]">EARN ON YOUR COMMUTE</p><h2 className="mt-2 text-2xl font-extrabold">Empty seat? Make it count.</h2><p className="mt-2 text-sm text-[#ece1d9]">Offer a ride to campus and help cover your travel costs.</p></div><Action to="/earn">Become a driver <ArrowUpRight size={16}/></Action></div>
    </section>
  </>;
}

export function RideCard({ ride, children, link = true }: {ride: Ride; children?: ReactNode; link?: boolean}) {
  return <article className={`${panel} flex min-w-0 flex-col gap-4 p-5`}>
    <div className="flex items-start justify-between gap-3"><div className="flex min-w-0 items-center gap-3"><Avatar name={ride.driver} photo={ride.photo}/><div className="min-w-0"><h3 className="wrap-break-word font-extrabold">{ride.driver}</h3><p className="flex items-center gap-1 text-sm text-quiet"><Star size={14} className="text-brand"/>{ride.rating?.toFixed(1) ?? "New driver"} · {ride.kind}</p></div></div>{ride.female && <Badge>Female only</Badge>}</div>
    <p className="flex items-center gap-2 text-sm font-bold"><MapPin size={15} className="shrink-0 text-brand"/>{ride.from} <ArrowRight className="shrink-0" size={14}/> {ride.to}</p>
    <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-quiet"><span className="flex items-center gap-1.5"><CalendarDays size={15}/>{formatDate(ride.date)}</span><span className="flex items-center gap-1.5"><Clock3 size={15}/>{formatTime(ride.time)}</span><span className="flex items-center gap-1.5"><Users size={15}/>{ride.seats} free {ride.seats===1?"seat":"seats"}</span></div>
    <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3"><strong className="text-xl font-extrabold text-brand">{money(ride.fare)} <span className="text-sm font-semibold text-quiet">/ seat</span></strong>{link && <InlineLink to={`/rides/${ride.id}`}>View ride</InlineLink>}</div>
    {children}
  </article>;
}

export function Accordion({ items }: {items: {q:string;a:string}[]}) {
  return <div className="grid gap-3">{items.map(({q,a})=><details className={`${panel} group px-4`} key={q}><summary className="flex min-h-11 list-none items-center justify-between gap-4 py-3 text-sm font-extrabold">{q}<ChevronDown size={17} className="shrink-0 group-open:rotate-180"/></summary><p className="border-t border-line py-3 text-sm leading-relaxed text-quiet">{a}</p></details>)}</div>;
}
export function CheckList({ items }: {items: string[]}) {
  return <ul className="grid gap-2">{items.map(i=><li className="flex gap-2 text-sm text-quiet" key={i}><Check size={17} className="shrink-0 text-brand"/>{i}</li>)}</ul>;
}
export function Footer() {
  return <footer className="border-t border-[#3c342f] bg-[#221e1b] text-[#f8f3ee]"><div className={`${wrap} flex flex-wrap justify-between gap-6 py-8`}><div><Link to="/" className="inline-flex min-h-11 items-center text-xl font-extrabold tracking-tight">RideShare<span className="text-[#ffab70]">.</span></Link><p className="text-sm text-[#e2d6cb]">Campus Carpool · United International University, Dhaka</p></div><div className="flex flex-wrap items-center gap-x-5 text-sm font-bold"><Link className="inline-flex min-h-11 items-center hover:underline" to="/help">Help Center</Link><Link className="inline-flex min-h-11 items-center hover:underline" to="/earn">Earn with us</Link><Link className="hidden min-h-11 items-center hover:underline lg:inline-flex" to="/admin">Admin preview</Link><span>Web- R Project</span></div></div><div className={`${wrap} border-t border-[#514539] py-5 text-sm text-[#e2d6cb]`}>© {new Date().getFullYear()} RideShare · Campus prototype, not a live transport service.</div></footer>;
}
