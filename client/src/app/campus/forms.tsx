import { useState, type FormEvent } from "react";
import { ArrowRight, MapPin, Send } from "lucide-react";
import { Action, Btn, Field, Heading, input, panel, soft } from "./ui";
import { day, isFutureRide, type Person, type Ride, type Vehicle } from "./model";
import { StopSelect } from "./views";

export const roleChoices=["Passenger","Driver"];
export const genders=["Female","Male","Another identity","Prefer not to say"];
const emailPattern=/^[^\s@]+@(?:[a-z0-9-]+\.)*uiu\.ac\.bd$/i;
export const read = (f:FormData,k:string)=>String(f.get(k)??"").trim();
export function Select({ options,name,value,change }: {options:string[];name:string;value?:string;change?:(v:string)=>void}) {
  return <select className={input} name={name} {...(value===undefined?{}:{value,onChange:(e:React.ChangeEvent<HTMLSelectElement>)=>change?.(e.target.value)})}>{options.map(a=><option key={a}>{a}</option>)}</select>;
}
export function Auth({ authenticate }: {authenticate:(signup:boolean, email:string, password:string, profile:Pick<Person,"name"|"gender"|"role">)=>Promise<string|null>}) {
  const [signup,setSignup]=useState(true);
  const [busy,setBusy]=useState(false);
  const [errors,setErrors]=useState<Record<string,string>>({});
  const error=(k:string)=>errors[k]&&<span id={`auth-${k}`} role="alert" className="text-sm font-semibold text-brand">{errors[k]}</span>;
  const attrs=(k:string)=>({"aria-invalid":!!errors[k],"aria-describedby":errors[k]?`auth-${k}`:undefined});
  async function submit(e:FormEvent<HTMLFormElement>) {
    e.preventDefault();if(busy)return;const f=new FormData(e.currentTarget);const name=read(f,"name");const email=read(f,"email").toLowerCase();const password=String(f.get("password")??"");const next:Record<string,string>={};
    if(signup&&name.length<2)next.name="Enter at least two characters.";
    if(!emailPattern.test(email))next.email="Enter a valid UIU email address.";
    if(password.length<8)next.password="Use at least eight characters.";
    setErrors(next);if(Object.keys(next).length)return;
    setBusy(true);
    try {
      const message=await authenticate(signup,email,password,{name,gender:read(f,"gender"),role:read(f,"role") as Person["role"]});
      if(message)setErrors({email:message});
    } catch {
      setErrors({email:"Demo login requires a secure browser context (HTTPS or localhost)."});
    } finally {setBusy(false);}
  }
  return <div className="mx-auto max-w-lg"><Heading tag="UIU community" title={signup?"Create your profile":"Log in"} copy="This demo verifies sample passwords during this session. Use a sample password. Profiles reset on reload."/><form noValidate onSubmit={submit} className={`${panel} grid gap-4 p-5`}>
    {signup&&<Field label="Full name"><input {...attrs("name")} name="name" className={input} autoComplete="name" maxLength={60}/>{error("name")}</Field>}
    <Field label="UIU email"><input {...attrs("email")} name="email" type="email" placeholder="student@uiu.ac.bd" className={input} autoComplete="email" maxLength={100}/>{error("email")}</Field>
    <Field label="Sample password"><input {...attrs("password")} name="password" type="password" className={input} autoComplete={signup?"new-password":"current-password"}/>{error("password")}</Field>
    {signup&&<><Field label="Gender"><Select name="gender" options={["Prefer not to say",...genders.slice(0,3)]}/></Field><Field label="Role"><Select name="role" options={roleChoices}/></Field></>}
    <Btn type="submit" disabled={busy}>{busy?"Please wait…":signup?"Create demo profile":"Log in to demo"}</Btn><button type="button" disabled={busy} className={soft} onClick={()=>{setSignup(!signup);setErrors({});}}>{signup?"Already have a demo profile? Log in":"Create a demo profile instead"}</button>
  </form></div>;
}
export function Post({ person, save }: {person:Person;save:(r:Ride)=>void}) {
  const [error,setError]=useState("");
  const [kind,setKind]=useState("Car");
  if(!person.email)return <><Heading tag="Driver tools" title="Post a Ride" copy="Create a demo profile to offer a ride."/><Action to="/auth">Create profile or log in</Action></>;
  if(person.role!=="Driver")return <><Heading tag="Driver tools" title="Post a Ride" copy="Switch to Driver in your demo profile to offer a ride."/><Action to="/profile">Open profile</Action></>;
  return <><Heading tag="Driver tools" title="Post a Ride" copy="Offer a seat on your campus commute."/><form className={`${panel} grid max-w-2xl gap-4 p-5 sm:grid-cols-2`} onSubmit={e=>{
    e.preventDefault();const f=new FormData(e.currentTarget);const from=read(f,"from"),to=read(f,"to"),vehicle=read(f,"vehicle");if(from===to||!vehicle){setError(from===to?"Choose a different destination.":"Enter your vehicle details.");return;}
    if(!isFutureRide(read(f,"date"),read(f,"time"))){setError("Choose a departure time in the future (Dhaka time).");return;}
    save({id:`posted-${crypto.randomUUID?.()??Date.now()}`,owner:person.email,driver:person.name,from,to,date:read(f,"date"),time:read(f,"time"),kind:kind as Vehicle,vehicle,seats:Number(f.get("seats")),fare:Number(f.get("fare")),female:f.has("female"),status:"Upcoming"});
  }}><Field label="From"><StopSelect name="from" required/></Field><Field label="To"><StopSelect name="to" required/></Field><Field label="Date"><input name="date" type="date" min={day()} defaultValue={day(1)} className={input} required/></Field><Field label="Time"><input name="time" type="time" defaultValue="08:00" className={input} required/></Field><Field label="Ride type"><Select name="kind" value={kind} change={setKind} options={["Car","Bike"]}/></Field><Field label="Vehicle model"><input name="vehicle" className={input} placeholder="e.g. Toyota Axio" maxLength={50} required/></Field><Field label="Available seats"><input key={kind} name="seats" type="number" defaultValue={kind==="Bike"?1:2} min={1} max={kind==="Bike"?1:6} className={input} required/></Field><Field label="Fare per seat (৳)"><input name="fare" type="number" min={1} max={5000} className={input} required/></Field><label className="flex min-h-11 items-center gap-2 text-sm font-bold sm:col-span-2"><input type="checkbox" role="switch" name="female" className="size-5 accent-brand"/> Female-only ride</label>{error&&<p role="alert" className="text-sm text-brand sm:col-span-2">{error}</p>}<Btn type="submit" className="sm:col-span-2">Publish demo ride</Btn></form></>;
}

export type Line={text:string;self:boolean};
export const responses=["Thanks! Let’s meet at the main gate near the security desk.","Sounds good. I’ll wait at the agreed pickup point."];
export function Chat({ title, support, messages, send }: {title:string;support:boolean;messages:Line[];send:(s:string)=>void}) {
  const [draft,setDraft]=useState("");
  const quick=support?["How do I book?","I need help with a ride."]:["Meet at the main gate?","I’m at the pickup point.","I’ll be there in 5 minutes."];
  return <><Heading tag="Messages" title={title} copy={support?"Demo support chat · no live agent":"Use this demo chat to agree on a pickup point."}/><section className={`${panel} grid max-w-2xl gap-4 p-5`}><div role="log" aria-label="Messages" className="grid max-h-72 gap-2 overflow-y-auto text-sm"><p className="mr-8 justify-self-start rounded-xl bg-panel p-3">{support?"Hi! What can we help you with?":"Hi! Where should we meet for pickup?"}</p>{messages.map((m,i)=><p key={i} className={`max-w-[88%] break-words rounded-xl p-3 ${m.self?"justify-self-end bg-brand text-onbrand":"justify-self-start bg-panel"}`}>{m.text}</p>)}</div><div className="flex flex-wrap gap-2">{quick.map(q=><button key={q} className={soft} onClick={()=>send(q)}>{q}</button>)}</div><form className="flex gap-2" onSubmit={e=>{e.preventDefault();if(draft.trim()){send(draft.trim());setDraft("");}}}><input aria-label="Your message" className={input} value={draft} onChange={e=>setDraft(e.target.value)} maxLength={400} placeholder="Write a message"/><Btn type="submit" disabled={!draft.trim()} aria-label="Send message"><Send size={17}/></Btn></form></section></>;
}

