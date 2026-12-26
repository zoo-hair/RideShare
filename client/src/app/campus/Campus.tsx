import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { MotionConfig } from "motion/react";
import { ArrowRight, CalendarDays, CircleHelp, Home, MapPin, MessageCircle, Moon, Plus, Search, Send, Star, Sun, UserRound } from "lucide-react";
import { Action, Badge, Btn, Dialog, Empty, Field, Heading, iconButton, input, Logo, MapArt, panel, Services, soft, wrap } from "./ui";
import { defaultFilter, guest, isFutureRide, money, samples, type Application, type Booking, type Filter, type Person, type Report, type Ride, type Status } from "./model";
import { createCredential, verifyCredential, type Credential } from "./auth";
import { Food, Earn, Help, Parcel, type Basket, type Delivery } from "./extras";
import { Footer, Landing, RideCard, SearchForm, StopSelect } from "./views";

const nav = [{label:"Home",to:"/home",icon:Home},{label:"Find Ride",to:"/find",icon:Search},{label:"Post Ride",to:"/post",icon:Plus},{label:"My Rides",to:"/my-rides",icon:CalendarDays},{label:"Help",to:"/help",icon:CircleHelp}];
const states: Status[] = ["Upcoming","Ongoing","Completed","Cancelled"];
import { Auth, Post, Chat, Select, read, roleChoices, genders, responses, type Line } from "./forms";
export default function Campus() {
  const {pathname,hash}=useLocation(), go=useNavigate();
  const p=pathname.replace(/\/+$/,"")||"/";
  const [dark,setDark]=useState(false), [person,setPerson]=useState<Person>(guest), [users,setUsers]=useState<Person[]>([]);
  const [rides,setRides]=useState(samples), [filter,setFilter]=useState<Filter>(defaultFilter), [applied,setApplied]=useState<Filter>(defaultFilter);
  const [tab,setTab]=useState<Status>("Upcoming"), [toast,setToast]=useState(""), [confirm,setConfirm]=useState<Ride|null>(null);
  const [bookingByUser,setBookingByUser]=useState<Record<string,Booking[]>>({});
  const who=person.email||"guest";
  const bookings=bookingByUser[who]??[];
  const credentials=useRef<Record<string,Credential>>({});
  const saveBookings=(b:Booking[])=>setBookingByUser(prev=>({...prev,[who]:b}));
  const [messages,setMessages]=useState<Record<string,Line[]>>({});
  const [applications,setApplications]=useState<Application[]>([]), [reports,setReports]=useState<Report[]>([]);
  const [ordersByUser,setOrdersByUser]=useState<Record<string,{basket:Basket;food:Delivery|null;parcel:Delivery|null}>>({});
  const {basket,food,parcel}=ordersByUser[who]??{basket:{},food:null,parcel:null};
  const updateOrders=(patch:Partial<{basket:Basket;food:Delivery|null;parcel:Delivery|null}>)=>setOrdersByUser(prev=>({...prev,[who]:{...(prev[who]??{basket:{},food:null,parcel:null}),...patch}}));
  const setBasket=(basket:Basket)=>updateOrders({basket}),setFood=(food:Delivery)=>updateOrders({food}),setParcel=(parcel:Delivery)=>updateOrders({parcel});
  const [stars,setStars]=useState(0);
  const previousPath=useRef(p);
  useEffect(()=>{if(!toast)return;const t=window.setTimeout(()=>setToast(""),3200);return()=>clearTimeout(t);},[toast]);
  useEffect(()=>{
    const changed=previousPath.current!==p;
    previousPath.current=p;
    if(hash){const frame=requestAnimationFrame(()=>document.getElementById(hash.slice(1))?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}));return()=>cancelAnimationFrame(frame);}
    if(changed){window.scrollTo(0,0);document.querySelector<HTMLElement>("#campus-main h1")?.focus({preventScroll:true});}
  },[p,hash]);
  const savePerson=(next:Person)=>{
    const previous=users.find(u=>u.email===next.email);
    const updated={...next,femaleApproved:previous && previous.gender===next.gender ? previous.femaleApproved : false};
    setPerson(updated);
    if(updated.email)setUsers(prev=>[...prev.filter(u=>u.email!==updated.email),updated]);
  };
  async function authenticate(signup:boolean,email:string,password:string,profile:Pick<Person,"name"|"gender"|"role">) {
    const existing=users.find(u=>u.email===email);
    if(signup) {
      if(existing || credentials.current[email])return "A demo profile already exists. Log in instead.";
      const credential=await createCredential(password);
      if(credentials.current[email])return "A demo profile already exists. Log in instead.";
      credentials.current[email]=credential;
      savePerson({...profile,email,payment:"Cash",femaleApproved:false});
    } else {
      const credential=credentials.current[email];
      if(!existing || !credential || !(await verifyCredential(password,credential)))return "Email or password is incorrect.";
      setPerson(existing);
    }
    notify("Demo profile ready.");go("/home");return null;
  }
  const allowed=(r:Ride)=>!r.female || (person.gender==="Female" && person.femaleApproved===true);
  const ratings=Object.values(bookingByUser).flat().filter(b=>b.rating!==undefined);
  const ratedRides=rides.map(r=>{const scores=ratings.filter(b=>r.owner ? b.ride.owner===r.owner : b.ride.driver===r.driver).map(b=>b.rating!);if(r.rating!==undefined)scores.push(r.rating);return scores.length?{...r,rating:scores.reduce((a,b)=>a+b,0)/scores.length}:r;});
  const upcoming=ratedRides.filter(r=>allowed(r)&&isFutureRide(r.date,r.time)&&(!r.status||r.status==="Upcoming")&&r.seats>0).sort((a,b)=>`${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));
  const results=upcoming.filter(r=>(!applied.from||r.from===applied.from)&&(!applied.to||r.to===applied.to)&&(!applied.date||r.date===applied.date)&&(!applied.time||r.time>=applied.time));
  const id=p.split("/")[2];
  const selected=ratedRides.find(r=>r.id===id&&allowed(r));
  const toggle=()=>setDark(!dark);
  const matches=(r:Ride)=>bookings.find(b=>b.ride.id===r.id&&b.status!=="Cancelled");
  const search=()=>{setApplied(filter);go("/find");};
  const serviceVehicle=p.endsWith("bike")?"Bike":p.endsWith("car")?"Car":undefined;
  const grid=(list:Ride[])=>list.length?<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{list.map(r=><RideCard key={r.id} ride={r}/>)}</div>:<Empty>No rides match this view.</Empty>;
  const notify=setToast;
  const setApplication=(a:Application)=>setApplications(prev=>[...prev.filter(x=>x.owner!==a.owner||x.vehicle!==a.vehicle),a]);
  function book(r:Ride) {
    const live=rides.find(x=>x.id===r.id);
    if(!live||!allowed(live)||!isFutureRide(live.date,live.time)||live.seats<1||matches(live)||(live.status&&live.status!=="Upcoming")||live.owner===who){setConfirm(null);notify("This seat is no longer available.");return;}
    setRides(prev=>prev.map(x=>x.id===r.id?{...x,seats:x.seats-1}:x));
    saveBookings([...bookings.filter(b=>b.ride.id!==r.id),{ride:live,status:"Upcoming"}]);setConfirm(null);setTab("Upcoming");notify("Seat booked for this session.");go("/my-rides");
  }
  let view:ReactNode;
  if(p==="/") view=<Landing filter={filter} setFilter={setFilter} search={search}/>;
  else if(p==="/home") view=<><Heading tag="Your campus dashboard" title={person.email?`Hi, ${person.name.split(" ")[0]}.`:"Ready for campus?"} copy="Find a lift, share your commute, or get something delivered."/><SearchForm filter={filter} setFilter={setFilter} submit={search}/><h2 className="mt-8 mb-4 text-2xl font-extrabold">Upcoming rides</h2>{grid(upcoming.slice(0,3))}<h2 className="mt-8 mb-4 text-2xl font-extrabold">Campus services</h2><Services/></>;
  else if(p==="/find"||p==="/services/bike"||p==="/services/car") {
    const list=serviceVehicle?results.filter(r=>r.kind===serviceVehicle):results;
    view=<><Heading tag="Campus rides" title={serviceVehicle?`${serviceVehicle} Service`:"Find a Ride"} copy={serviceVehicle==="Bike"?"Quick trips on two wheels, with fares from ৳40.":serviceVehicle==="Car"?"Share a comfortable car ride to campus.":"Find a seat by route, departure date, or earliest time."}/><SearchForm filter={filter} setFilter={setFilter} submit={()=>setApplied(filter)}/><div className="my-4 flex items-center justify-between gap-3"><p aria-live="polite" className="text-sm font-bold">{list.length} {list.length===1?"ride":"rides"} available</p><button className={soft} onClick={()=>{const all={...defaultFilter,to:""};setFilter(all);setApplied(all);}}>Clear filters</button></div>{grid(list)}</>;
  } else if(p.startsWith("/rides/")) view=selected?<><Heading tag="Ride details" title={`${selected.from} → ${selected.to}`} copy="Check pickup, your driver, and available seats."/><div className="grid items-start gap-4 md:grid-cols-2"><div className={`${panel} h-72 overflow-hidden`}><MapArt origin={selected.from} destination={selected.to}/></div><RideCard ride={selected} link={false}><p className="text-sm text-quiet">Vehicle: {selected.vehicle}</p><div className="flex flex-wrap gap-2"><Btn disabled={!isFutureRide(selected.date,selected.time)||selected.seats===0||!!matches(selected)||selected.owner===who||!!selected.status&&selected.status!=="Upcoming"} onClick={()=>setConfirm(selected)}>{matches(selected)?"Already booked":"Book Seat"}</Btn><Action to={`/chat/${id}`} secondary><MessageCircle size={17}/> Chat</Action></div></RideCard></div></>:<Empty>This ride is not available for your profile. <Action to="/find">Find a ride</Action></Empty>;
  else if(p==="/post") view=<Post person={person} save={r=>{setRides([...rides,r]);setTab("Upcoming");notify("Your ride was posted.");go("/my-rides");}}/>;
  else if(p==="/my-rides") {
    const own=person.role==="Driver"?rides.filter(r=>r.owner===who&&r.status===tab):[];
    const mine=bookings.filter(b=>allowed(b.ride)&&(b.status==="Upcoming"?(rides.find(r=>r.id===b.ride.id)?.status??b.status):b.status)===tab);
    view=<><Heading tag="Trips" title="My Rides" copy="Manage bookings and track the rides you’re offering."/><div className="mb-4 flex flex-wrap gap-2">{states.map(s=><button key={s} aria-pressed={tab===s} className={`${soft} ${tab===s?"border-brand bg-panel text-brand":""}`} onClick={()=>setTab(s)}>{s}</button>)}</div>{!own.length&&!mine.length?<Empty>No {tab.toLowerCase()} rides. <Action to="/find">Find a ride</Action></Empty>:<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{own.map(r=><RideCard key={r.id} ride={r} link={false}><Badge>Driver · {tab}</Badge>{(tab==="Upcoming"||tab==="Ongoing")&&<Btn onClick={()=>{const status=tab==="Upcoming"?"Ongoing":"Completed";setRides(prev=>prev.map(x=>x.id===r.id?{...x,status}:x));setTab(status);notify(status==="Ongoing"?"Ride started.":"Ride finished.");}}>{tab==="Upcoming"?"Start Ride":"Finish Ride"}</Btn>}</RideCard>)}{mine.map(b=><RideCard key={b.ride.id} ride={b.ride} link={false}><div className="flex flex-wrap gap-2">{tab==="Upcoming"&&<><Action to={`/chat/${b.ride.id}`} secondary>Chat</Action><button className={soft} onClick={()=>{saveBookings(bookings.map(x=>x===b?{...x,status:"Cancelled"}:x));setRides(prev=>prev.map(r=>r.id===b.ride.id?{...r,seats:r.seats+1}:r));setTab("Cancelled");notify("Booking cancelled.");}}>Cancel booking</button></>}{tab==="Completed"&&(b.rating?<Badge>Rated {b.rating}/5</Badge>:<Action to={`/rate/${b.ride.id}`}>Rate driver</Action>)}</div></RideCard>)}</div>}</>;
  } else if(p.startsWith("/rate/")) {
    const b=bookings.find(x=>x.ride.id===id&&allowed(x.ride)&&(x.status==="Completed"||(x.status==="Upcoming"&&selected?.status==="Completed")));
    view=b?<><Heading tag="Feedback" title={`Rate ${b.ride.driver}`} copy="How was your ride?"/><form key={id} className={`${panel} grid max-w-lg gap-4 p-5`} onSubmit={e=>{e.preventDefault();if(!stars||b.rating)return;saveBookings(bookings.map(x=>x===b?{...x,rating:stars,comment:read(new FormData(e.currentTarget),"comment")}:x));setStars(0);notify("Thanks for rating your driver.");go("/my-rides");}}><div className="flex flex-wrap gap-2">{[1,2,3,4,5].map(n=><button type="button" key={n} aria-label={`${n} ${n===1?"star":"stars"}`} aria-pressed={(b.rating??stars)===n} disabled={!!b.rating} onClick={()=>setStars(n)} className={`${iconButton} text-brand`}><Star size={20} fill={(b.rating??stars)>=n?"currentColor":"none"}/></button>)}</div><Field label="Comment (optional)"><textarea name="comment" defaultValue={b.comment} className={input} maxLength={400} disabled={!!b.rating}/></Field><Btn type="submit" disabled={!stars||!!b.rating}>{b.rating?"Rating submitted":"Submit rating"}</Btn></form></>:<Empty>Complete a ride before rating the driver.</Empty>;
  } else if(p.startsWith("/chat/")) {
    const support=id==="support", key=`${who}:${id}`, lines=messages[key]??[];
    view=support||selected?<Chat key={key} title={support?"Support chat":`Chat with ${selected?.driver}`} support={support} messages={lines} send={text=>setMessages(prev=>({...prev,[key]:[...(prev[key]??[]),{text,self:true},{text:support?"For booking and account questions, start with the Help Center FAQs.":responses[Math.floor(lines.length/2)%2],self:false}]}))}/>:<Empty>This chat is unavailable.</Empty>;
  } else if(p==="/auth") view=<Auth authenticate={authenticate}/>;
  else if(p==="/profile") view=<><Heading tag="Your account" title={person.name} copy={person.email||"You’re using a guest demo profile. Settings reset when you reload."}/><div className="grid items-start gap-4 md:grid-cols-2"><section className={`${panel} grid gap-4 p-5`}><h2 className="text-xl font-extrabold">Profile settings</h2><Field label="Role"><Select name="role" value={person.role} change={role=>savePerson({...person,role:role as Person["role"]})} options={roleChoices}/></Field><Field label="Gender"><Select name="gender" value={person.gender||"Prefer not to say"} change={gender=>savePerson({...person,gender})} options={genders}/></Field><Field label="Demo payment method"><Select name="payment" value={person.payment} change={payment=>savePerson({...person,payment})} options={["Cash","bKash","Nagad"]}/></Field><button className={soft} onClick={toggle} aria-pressed={dark}>{dark?"Dark theme · switch to light":"Light theme · switch to dark"}</button>{person.email?<button className={soft} onClick={()=>{setPerson(guest);notify("Signed out of demo profile.");}}>Sign out</button>:<Action to="/auth">Sign up / Log in</Action>}</section><section className={`${panel} grid justify-items-start gap-3 p-5`}><h2 className="text-xl font-extrabold">Ride history</h2><p className="text-sm text-quiet">{bookings.filter(b=>allowed(b.ride)&&(b.status==="Completed"||(b.status==="Upcoming"&&rides.find(r=>r.id===b.ride.id)?.status==="Completed"))).length} completed trips</p><Badge>Driver rating: {rides.find(r=>r.owner===who&&r.rating)?.rating?.toFixed(1)??"Not rated yet"}</Badge><Action to="/my-rides" secondary>Open My Rides</Action></section></div></>;
  else if(p==="/services/food") view=<Food basket={basket} setBasket={setBasket} order={food} setOrder={setFood} notify={notify}/>;
  else if(p==="/services/parcel") view=<Parcel order={parcel} setOrder={setParcel} notify={notify}/>;
  else if((p==="/earn/bike"||p==="/earn/car")&&!person.email) view=<><Heading tag="Driver applications" title="Create a demo profile first" copy="Your application will be linked to your profile for this session."/><Action to="/auth">Create profile or log in</Action></>;
  else if(p==="/earn"||p==="/earn/bike"||p==="/earn/car") view=<Earn key={p} vehicle={serviceVehicle} application={applications.find(a=>a.owner===who&&a.vehicle===serviceVehicle)} apply={a=>{if(!person.email){notify("Create a demo profile first.");return;}setApplication({...a,owner:who});}} notify={notify}/>;
  else if(p==="/help") view=<Help report={r=>setReports(prev=>[...prev,r])} notify={notify}/>;
  else if(p==="/admin") view=<><div className="lg:hidden"><Heading tag="Admin preview" title="Desktop only" copy="Open this view on a desktop-sized viewport to see the admin tools."/></div><div className="hidden lg:block"><Heading tag="Desktop · Demo only" title="Admin overview" copy="Public demo controls for this session. Eligibility approvals simulate a review and provide no identity verification."/><div className="grid grid-cols-2 gap-4">{[
    {label:"Users",body:users.length?users.map(u=><div key={u.email} className="grid gap-2"><p className="break-all text-sm">{u.name} · {u.email} · {u.role}</p>{u.gender==="Female"&&<Btn disabled={u.femaleApproved} onClick={()=>{const updated={...u,femaleApproved:true};setUsers(prev=>prev.map(x=>x.email===u.email?updated:x));if(person.email===u.email)setPerson(updated);notify("Demo eligibility approved.");}}>{u.femaleApproved?"Eligibility approved":"Approve demo eligibility"}</Btn>}</div>):<p className="text-sm text-quiet">No demo profiles yet.</p>},
    {label:"Rides",body:rides.filter(allowed).map(r=><p key={r.id} className="text-sm">{r.from} → {r.to} · {money(r.fare)} · {r.status??"Upcoming"}</p>)},
    {label:"Driver approvals",body:applications.length?applications.map(a=><div key={a.owner+":"+a.vehicle} className="flex flex-wrap items-center gap-2 text-sm"><span>{a.owner} · {a.vehicle} · {a.status}</span>{a.status==="In review"&&<><Btn onClick={()=>setApplication({...a,status:"Approved"})}>Approve</Btn><button className={soft} onClick={()=>setApplication({...a,status:"Declined"})}>Decline</button></>}</div>):<p className="text-sm text-quiet">No applications yet.</p>},
    {label:"Reports",body:reports.length?reports.map((r,i)=><div key={i} className="grid gap-2 text-sm"><p className="break-words">{r.text}</p>{r.resolved?<Badge>Resolved</Badge>:<button className={`${soft} justify-self-start`} onClick={()=>setReports(prev=>prev.map((x,n)=>n===i?{...x,resolved:true}:x))}>Resolve</button>}</div>):<p className="text-sm text-quiet">No reports yet.</p>},
  ].map(s=><section key={s.label} className={`${panel} grid content-start gap-3 p-5`}><h2 className="text-xl font-extrabold">{s.label}</h2>{s.body}</section>)}</div></div></>;
  else view=<><Heading tag="Not found" title="That page took a detour." copy="Return to campus to keep exploring."/><Action to="/">Back to landing</Action></>;
  const navItem=(to:string,label:string)=><NavLink key={to} to={to} className={({isActive})=>`inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-bold hover:bg-panel ${isActive?"text-brand":"text-quiet"}`}>{label}</NavLink>;
  return <MotionConfig reducedMotion="user"><div data-theme={dark?"dark":"light"} className="campus min-h-screen bg-canvas pb-[72px] font-campus text-ink lg:pb-0">
    <header className="sticky top-0 z-30 border-b border-line bg-canvas"><div className={`${wrap} flex min-h-[72px] items-center justify-between gap-3`}>
      <Logo/><nav aria-label="Main navigation" className="hidden items-center gap-2 lg:flex">{nav.slice(0,3).map(n=>navItem(n.to,n.label))}<Link to="/#services" className="inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-bold text-quiet hover:bg-panel">Services</Link>{navItem("/help","Help")}</nav>
      <div className="flex items-center gap-2"><button className={iconButton} onClick={toggle} aria-label={dark?"Switch to light theme":"Switch to dark theme"} aria-pressed={dark}>{dark?<Sun size={19}/>:<Moon size={19}/>}</button><Link className={iconButton} aria-label="Profile" to="/profile"><UserRound size={19}/></Link><span className="hidden lg:block"><Link className={soft} to="/my-rides"><CalendarDays size={17}/> My Rides</Link></span></div>
    </div></header>
    <main id="campus-main" className={p==="/"?"":`${wrap} min-h-[57vh] py-8 sm:py-12`}>{view}</main><Footer/>
    <nav aria-label="Mobile navigation" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-line bg-canvas pb-[env(safe-area-inset-bottom)] lg:hidden">{nav.map(({to,label,icon:Icon})=><NavLink end={to==="/home"} key={to} to={to} className={({isActive})=>`flex min-h-[62px] flex-col items-center justify-center gap-1 text-center text-sm font-bold ${isActive||(p==="/"&&to==="/home")?"text-brand":"text-quiet"}`}><Icon size={19}/>{label}</NavLink>)}</nav>
    <div role="status" className={toast?"fixed bottom-20 left-4 z-40 max-w-[calc(100%-2rem)] rounded-xl bg-brand px-4 py-3 text-sm font-bold text-onbrand shadow-lg lg:bottom-5":""}>{toast}</div>
    {confirm&&<Dialog title="Confirm your seat" close={()=>setConfirm(null)}><p className="mb-4 flex items-center gap-2 text-sm text-quiet"><MapPin size={16}/>{confirm.from} <ArrowRight size={14}/> {confirm.to} · {money(confirm.fare)}</p><p className="mb-4 text-sm text-quiet">No payment is collected in this prototype.</p><Btn onClick={()=>book(confirm)}>Confirm booking</Btn></Dialog>}
  </div></MotionConfig>;
}
