import { useEffect, useId, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Link } from "react-router";
import { ArrowRight, Bike, CarFront, ChevronRight, CircleHelp, Coffee, GraduationCap, MapPin, Package, Route, ShieldCheck, TrendingUp, X, type LucideIcon } from "lucide-react";
import { MotionConfig, motion } from "motion/react";

export const wrap = "mx-auto w-full max-w-[1280px] px-5 sm:px-8";
export const panel = "rounded-2xl border border-line bg-canvas shadow-campus";
export const input = "min-h-11 w-full min-w-0 rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-ink";
export const button = "inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-colors";
export const solid = `${button} bg-brand text-onbrand hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60`;
export const soft = `${button} border border-line bg-canvas text-ink hover:bg-panel`;
export const iconButton = "inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-line text-ink hover:bg-panel";

export function Btn({ className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={`${solid} ${className}`} {...props} />;
}
export function Action({ to, children, secondary = false }: { to: string; children: ReactNode; secondary?: boolean }) {
  return <Link to={to} className={secondary ? soft : solid}>{children}</Link>;
}
export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="grid min-w-0 content-start gap-1.5 text-sm font-bold">{label}{children}</label>;
}
export function Badge({ children }: { children: ReactNode }) {
  return <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-line bg-panel px-2.5 py-1 text-xs font-bold text-brand">{children}</span>;
}
export function Empty({ children }: { children: ReactNode }) {
  return <div className={`${panel} grid justify-items-center gap-2 p-8 text-center text-sm text-quiet`}><CircleHelp size={24} className="text-brand"/>{children}</div>;
}
export function Heading({ tag, title, copy }: { tag: string; title: string; copy: string }) {
  return <div className="mb-7"><p className="mb-2 text-sm font-extrabold uppercase tracking-[.15em] text-brand">{tag}</p><h1 tabIndex={-1} className="text-3xl font-extrabold tracking-[-.045em] sm:text-5xl">{title}</h1><p className="mt-3 max-w-2xl leading-relaxed text-quiet">{copy}</p></div>;
}
export function Logo() {
  return <Link to="/" className="flex min-h-11 shrink-0 items-center gap-2.5" aria-label="RideShare landing page"><span className="grid size-10 place-content-center rounded-xl bg-brand text-onbrand"><Route size={22}/></span><span className="grid leading-tight"><strong className="text-xl font-extrabold tracking-[-.055em]">RideShare<span className="text-brand">.</span></strong><span className="text-xs font-bold tracking-wide text-quiet">CAMPUS CARPOOL</span></span></Link>;
}
export function Dialog({ title, children, close }: { title: string; children: ReactNode; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => { const node = ref.current; node?.showModal(); return () => node?.close(); }, []);
  return <dialog ref={ref} aria-labelledby={id} onCancel={close} className={`${panel} fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md p-6 text-ink`}><div className="mb-4 flex items-center justify-between gap-4"><h2 id={id} className="text-xl font-extrabold">{title}</h2><button type="button" className={iconButton} onClick={close} aria-label="Close dialog"><X size={19}/></button></div>{children}</dialog>;
}
export function Avatar({ name, photo }: { name: string; photo?: string }) {
  const [failed, setFailed] = useState(false);
  return <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-full bg-panel text-sm font-bold text-brand">{photo && !failed ? <img alt="" className="size-full object-cover" src={photo} onError={() => setFailed(true)}/> : name.split(" ").slice(0, 2).map(x => x[0]).join("")}</span>;
}

export const services: { label: string; blurb: string; path: string; icon: LucideIcon; fg: string; bg: string; mark: string }[] = [
  {label:"Bike Service",blurb:"Quick trips from ৳40",path:"/services/bike",icon:Bike,fg:"#805500",bg:"#fff1c7",mark:"#e9aa2b"},
  {label:"Car Service",blurb:"Premium comfort",path:"/services/car",icon:CarFront,fg:"#174d9a",bg:"#e7efff",mark:"#6a9ee8"},
  {label:"Food Delivery",blurb:"30-minute delivery",path:"/services/food",icon:Coffee,fg:"#a33810",bg:"#ffeadc",mark:"#f08846"},
  {label:"Parcel Service",blurb:"Same-day delivery",path:"/services/parcel",icon:Package,fg:"#236043",bg:"#e3f3e9",mark:"#61af83"},
  {label:"Earn with us",blurb:"Drive on your terms",path:"/earn",icon:TrendingUp,fg:"#a33810",bg:"#fff0e6",mark:"#e59166"},
];
export function Services() {
  return <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">{services.map(({label,blurb,path,icon:Icon,fg,bg,mark}) => <Link to={path} key={path} style={{borderTopColor:mark}} className={`${panel} group relative flex min-w-0 flex-col items-start gap-3 border-t-[3px] p-4 transition-transform hover:shadow-md motion-safe:hover:-translate-y-1 sm:p-5`}><span style={{color:fg,background:bg}} className="grid size-11 place-items-center rounded-xl"><Icon size={22}/></span><ChevronRight size={17} className="absolute right-4 top-5 text-quiet group-hover:text-brand"/><span><strong className="block text-sm font-extrabold sm:text-base">{label}</strong><span className="mt-1 block text-sm text-quiet">{blurb}</span></span></Link>)}</div>;
}

export const campusStop = "UIU Campus";
export function MapArt({ compact = false, origin = "Natun Bazar", destination = campusStop }: { compact?: boolean; origin?: string; destination?: string }) {
  const main = "M-20 294 C62 254 71 221 142 226 S227 261 278 203 S384 165 453 112 S536 112 652 44";
  const vertical = "M105 -30 C104 63 144 114 139 208 S185 293 203 425 M293 -28 C282 71 236 123 262 174 S350 226 322 440 M473 -15 C414 63 474 89 460 140 S394 264 464 412 M576 -28 C545 76 594 149 552 240 S521 328 565 426";
  const horizontal = "M-20 83 C88 117 171 83 227 55 S312 48 375 62 S489 62 641 11 M-30 148 C46 166 69 133 124 144 S211 194 261 166 S367 91 460 140 S518 170 652 150 M-18 361 C113 347 123 293 215 318 S347 353 398 313 S490 250 642 279";
  const minor = "M0 42L97 64 146 32 153 0 M21 90L23 181 66 211 92 265 88 345 127 399 M58 1L58 80 91 122 75 163 83 224 M157 43L171 84 196 132 219 160 201 223 243 244 233 313 269 364 271 407 M182 0L184 44 209 74 223 128 M329 1L310 46 341 97 332 130 295 160 301 203 337 248 379 258 397 307 389 401 M388 0L382 71 402 111 376 162 403 199 381 252 416 285 475 299 491 366 486 401 M511 0L499 64 520 108 501 158 483 224 508 272 493 313 M600 87L597 156 614 197 567 220 587 265 565 322 617 356";
  return <svg viewBox="0 0 620 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`Illustrated route from ${origin} to ${destination}`} className="block size-full">
    <path fill="#f3ede2" d="M0 0h620v400H0z"/>
    <path fill="#e6ecd9" d="M0 5 101 24 96 64 54 81 0 70Z M310 0 448 0 402 51 349 45Z M453 193 502 189 524 234 491 251 450 237Z M214 322 298 348 300 400 217 400Z M531 15 620 0 620 76 570 73Z M4 300 57 287 66 327 0 358Z"/>
    <path d="M-15 199C81 175 110 253 155 281S176 385 222 420 M624 183C574 199 541 188 511 209S482 261 498 283 552 312 527 336 461 344 418 420" fill="none" stroke="#cadfe5" strokeWidth="19"/>
    <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={minor} stroke="#e2d9c9" strokeWidth="6"/><path d={minor} stroke="#faf7ef" strokeWidth="4"/><path d={`${horizontal} ${vertical}`} stroke="#e5daca" strokeWidth="11"/><path d={`${horizontal} ${vertical}`} stroke="#fffdf8" strokeWidth="8"/><path d={main} stroke="#e8cbaa" strokeWidth="15"/><path d={main} stroke="#fff5e3" strokeWidth="11"/><path d="M146 226 C207 225 226 259 278 203 S362 172 416 138 L453 112" stroke="#fff" strokeWidth="12"/><path d="M146 226 C207 225 226 259 278 203 S362 172 416 138 L453 112" stroke="#d34d13" strokeWidth="6"/></g>
    <g fill="#63594d" fontFamily="system-ui" fontWeight="700" fontSize={compact ? 22 : 13} letterSpacing={compact ? 1 : 2} textAnchor="middle"><text x="201" y="117">BADDA</text><text x="371" y="95">MADANI AVENUE</text><text x="313" y="311">SATARKUL</text>{!compact && <text x="515" y="355">UNITED CITY</text>}</g>
    <circle cx="146" cy="226" r="12" fill="#fff"/><circle cx="146" cy="226" r="7" fill="#c2410c"/><circle cx="453" cy="112" r="19" fill="#c2410c" stroke="#fff" strokeWidth="4"/><circle cx="453" cy="112" r="5" fill="#fff"/>
  </svg>;
}
export function Phone({ small = false }: { small?: boolean }) {
  return <div aria-hidden="true" className={`relative mx-auto overflow-hidden rounded-[29px] border-[6px] border-[#25221f] bg-white text-[#25221f] shadow-[0_18px_45px_#351c153b] ${small ? "w-[162px]" : "w-[164px] sm:w-[192px]"}`}>
    <div className="relative flex h-7 items-center px-3 text-xs font-extrabold">9:41<span className="absolute left-1/2 top-1 h-3 w-12 -translate-x-1/2 rounded-full bg-[#25221f]"/></div><div className="h-[156px] sm:h-[186px]"><MapArt compact/></div><div className="grid gap-1 p-3"><span className="flex items-center gap-1.5 text-xs font-extrabold text-[#a5380c]"><MapPin size={13}/> NEXT STOP</span><strong className="text-sm">UIU Campus</strong><span className="text-xs text-[#5f5f5f]">United City, Dhaka</span></div>
  </div>;
}
export function HeroArt() {
  return <MotionConfig reducedMotion="user"><div className="relative isolate grid min-h-[296px] place-items-center overflow-hidden rounded-2xl border border-line bg-panel sm:min-h-[402px]">
    <div className="absolute inset-0 -z-10"><MapArt/></div>
    <div className="absolute left-3 top-3 flex items-center gap-2 rounded-full bg-[#25221f] px-3 py-2 text-xs font-bold text-white sm:left-5 sm:top-5"><span className="size-2 rounded-full bg-[#ff8a1f]"/> CAMPUS ROUTE</div>
    <motion.div initial={{x:64}} animate={{x:0}} transition={{duration:.65}} className="ml-[12%]"><div className="rotate-6"><Phone/></div></motion.div>
    <div className="absolute bottom-4 left-3 flex max-w-[65%] items-center gap-2 rounded-xl border border-[#ebdfd4] bg-white px-2.5 py-2 text-[#25221f] shadow-lg sm:bottom-6 sm:left-5 sm:gap-3 sm:p-3"><span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#fff0e2] text-[#b23a0b]"><GraduationCap size={20}/></span><span><strong className="block text-sm">UIU Campus</strong><span className="block text-xs text-[#5f5f5f]">United City, Madani Avenue</span></span></div>
    <div className="absolute right-3 top-[26%] hidden items-center gap-2 rounded-xl border border-[#ebdfd4] bg-white p-2.5 text-xs font-extrabold text-[#25221f] shadow-md sm:flex"><ShieldCheck size={16} className="text-[#b23a0b]"/> UIU community</div>
  </div></MotionConfig>;
}
export function InlineLink({ to, children }: { to: string; children: ReactNode }) {
  return <Link to={to} className="inline-flex min-h-11 items-center gap-2 text-sm font-extrabold text-brand underline-offset-4 hover:underline">{children}<ArrowRight size={16}/></Link>;
}
