import { useState, type FormEvent } from "react";
import { Bike, CarFront, Check, ChefHat, Clock3, MessageCircle, Package, Plus, Search } from "lucide-react";
import { Action, Badge, Btn, Empty, Field, Heading, input, panel, soft } from "./ui";
import { faqs, money, type Application, type Report, type Vehicle } from "./model";
import { Accordion, CheckList, StopSelect } from "./views";

const restaurants = [
  {name:"Madani Avenue Kitchen",type:"Bengali · 20–30 min",menu:[["Chicken khichuri",160],["Beef tehari",220],["Lemon tea",35]]},
  {name:"United City Café",type:"Café · 15–25 min",menu:[["Chicken sandwich",145],["Vegetable roll",85],["Iced coffee",130]]},
  {name:"Satarkul Bites",type:"Snacks · 20–30 min",menu:[["Chicken shawarma",140],["Fuchka",90],["Mango lassi",100]]},
] as const;
export type Delivery = { label: string; price: number; step: number };
export type Basket = Record<string, number>;
const fee = 30;
function Tracking({ title, record, stages, advance }: {title:string; record:Delivery; stages:string[]; advance:()=>void}) {
  return <section className={`${panel} grid gap-3 p-5`}><h2 className="text-xl font-extrabold">{title}</h2><p className="text-sm text-quiet">{record.label} · {money(record.price)}</p><ol className="grid gap-2">{stages.map((s,i)=><li key={s} aria-current={i===record.step?"step":undefined} className={`flex items-center gap-2 text-sm ${i<=record.step?"font-bold text-brand":"text-quiet"}`}>{i<record.step?<Check size={17}/>:<span className="grid size-[17px] place-items-center rounded-full border border-current text-xs">{i+1}</span>}{s}</li>)}</ol><button className={`${soft} justify-self-start disabled:opacity-60`} type="button" onClick={advance} disabled={record.step>=stages.length-1}>Simulate next update</button></section>;
}
export function Food({ basket, setBasket, order, setOrder, notify }: {basket:Basket;setBasket:(b:Basket)=>void;order:Delivery|null;setOrder:(o:Delivery)=>void;notify:(s:string)=>void}) {
  const [restaurant,setRestaurant] = useState(0);
  const menu = restaurants[restaurant];
  const lines = restaurants.flatMap(r=>r.menu.map(([name,price])=>({name,price,qty:basket[name]??0}))).filter(x=>x.qty>0);
  const subtotal = lines.reduce((sum,line)=>sum+line.price*line.qty,0);
  const pending = !!order && order.step<3;
  return <><Heading tag="Campus services" title="Food Delivery" copy="Explore kitchens near United City and order a meal to campus."/>
    <div className="mb-5 grid gap-3 sm:grid-cols-3">{restaurants.map((r,i)=><button type="button" aria-pressed={restaurant===i} onClick={()=>setRestaurant(i)} className={`${panel} min-h-20 p-3 text-left text-sm hover:bg-panel ${restaurant===i?"border-brand bg-panel":""}`} key={r.name}><ChefHat size={19} className="mb-2 text-brand"/><strong className="block">{r.name}</strong><span className="text-quiet">{r.type}</span></button>)}</div>
    <div className="grid items-start gap-4 md:grid-cols-[1.35fr_1fr]"><section className={`${panel} p-5`}><h2 className="text-xl font-extrabold">{menu.name} menu</h2>{menu.menu.map(([name,price])=><div key={name} className="flex items-center justify-between gap-3 border-b border-line py-3 last:border-b-0"><div className="text-sm font-bold">{name}<p className="text-quiet">{money(price)}</p></div><button className={soft} onClick={()=>setBasket({...basket,[name]:(basket[name]??0)+1})} aria-label={`Add ${name}`}><Plus size={16}/> Add</button></div>)}</section>
    <div className="grid gap-4"><section className={`${panel} grid gap-3 p-5`}><h2 className="text-xl font-extrabold">Your cart</h2>{lines.length ? <><ul>{lines.map(l=><li key={l.name} className="flex items-center justify-between gap-2 text-sm"><span>{l.qty} × {l.name}</span><button className={soft} onClick={()=>setBasket({...basket,[l.name]:l.qty-1})} aria-label={`Remove one ${l.name}`}>Remove</button></li>)}</ul><p className="text-sm text-quiet">Delivery: {money(fee)}</p><p className="font-bold">Total: {money(subtotal+fee)}</p></>:<p className="text-sm text-quiet">Add a dish to start your order.</p>}<Btn disabled={!lines.length || pending} onClick={()=>{setOrder({label:lines.map(l=>`${l.qty} × ${l.name}`).join(", "),price:subtotal+fee,step:0});setBasket({});notify("Demo food order placed.");}}>Place demo order</Btn>{pending&&<p className="text-sm text-quiet">Finish tracking the current order before placing another.</p>}</section>
    {order && <Tracking title="Order tracking" record={order} stages={["Order received","Preparing","Out for delivery","Delivered"]} advance={()=>setOrder({...order,step:order.step+1})}/>}</div></div></>;
}
const sizes = [{name:"Small",price:60},{name:"Medium",price:95},{name:"Large",price:150}];
export function Parcel({ order, setOrder, notify }: {order:Delivery|null;setOrder:(o:Delivery)=>void;notify:(s:string)=>void}) {
  const [from,setFrom]=useState("");
  const [to,setTo]=useState("");
  const [size,setSize]=useState("Small");
  const [error,setError]=useState("");
  const cost = (sizes.find(s=>s.name===size)?.price??60)+(from==="Uttara"||to==="Uttara"?40:0);
  const pending = !!order && order.step<3;
  return <><Heading tag="Campus services" title="Parcel Service" copy="Send books, documents, and essentials around campus and nearby Dhaka neighborhoods."/>
    <div className="grid items-start gap-4 md:grid-cols-2"><form className={`${panel} grid gap-4 p-5`} onSubmit={e=>{e.preventDefault();if(pending)return;if(from===to){setError("Choose different pickup and drop-off locations.");return;}setError("");setOrder({label:`${size} parcel · ${from} → ${to}`,price:cost,step:0});notify("Demo parcel pickup requested.");}}><Field label="Pickup"><StopSelect value={from} change={v=>{setFrom(v);setError("");}} required/></Field><Field label="Drop-off"><StopSelect value={to} change={v=>{setTo(v);setError("");}} required/></Field><Field label="Parcel size"><select className={input} value={size} onChange={e=>setSize(e.target.value)}>{sizes.map(s=><option key={s.name}>{s.name}</option>)}</select></Field><p className="flex items-center gap-2 font-extrabold text-brand"><Package size={20}/> Estimated fare: {money(cost)}</p>{error&&<p role="alert" className="text-sm text-brand">{error}</p>}<Btn type="submit" disabled={pending}>Request demo pickup</Btn>{pending&&<p className="text-sm text-quiet">Finish tracking the current parcel before requesting another.</p>}</form>{order?<Tracking title="Parcel tracking" record={order} stages={["Pickup requested","Collected","In transit","Delivered"]} advance={()=>setOrder({...order,step:order.step+1})}/>:<Empty>No parcel to track yet.</Empty>}</div></>;
}
const earnInfo = [
  {kind:"Bike" as const, range:"৳400–1,200/day",icon:Bike},
  {kind:"Car" as const, range:"৳1,200–2,500/day",icon:CarFront},
];
export function Earn({ vehicle, application, apply, notify }: {vehicle?:Vehicle;application?:Application;apply:(a:Omit<Application,"owner">)=>void;notify:(s:string)=>void}) {
  const data=earnInfo.find(r=>r.kind===vehicle);
  const [filename,setFilename]=useState("");
  const [error,setError]=useState("");
  if(!data) return <><Heading tag="Earn with us" title="Drive on your terms." copy="Turn your regular commute into a way to share costs. Choose a vehicle to see requirements."/><div className="grid gap-4 sm:grid-cols-2">{earnInfo.map(i=><article className={`${panel} grid justify-items-start gap-3 p-6`} key={i.kind}><i.icon size={25} className="text-brand"/><h2 className="text-xl font-extrabold">Earn with {i.kind}</h2><p className="text-quiet">{i.range} estimated · not guaranteed</p><Action to={`/earn/${i.kind.toLowerCase()}`}>View requirements</Action></article>)}</div></>;
  function submit(e:FormEvent<HTMLFormElement>) {e.preventDefault();if(!data || application?.status==="Approved" || application?.status==="In review")return;if(!filename){setError("Choose a sample document before applying.");return;}apply({vehicle:data.kind,filename,status:"In review"});setFilename("");notify("Demo driver application submitted.");}
  return <><Heading tag="Earn with us" title={`Earn with ${data.kind}`} copy={`${data.range} estimated earnings. Actual earnings vary with route and demand.`}/><div className="grid items-start gap-4 md:grid-cols-2"><section className={`${panel} grid gap-3 p-5`}><h2 className="text-xl font-extrabold">Benefits & requirements</h2><CheckList items={["Set your own schedule","Share your commute with UIU riders","Valid driving licence and vehicle registration","Government ID and institutional UIU email",data.kind==="Car"?"Seat belts for all passengers":"A helmet for the passenger"]}/></section><form className={`${panel} grid gap-3 p-5`} onSubmit={submit}><h2 className="text-xl font-extrabold">Driver application</h2>{application&&<><Badge>{application.status}</Badge><p className="break-all text-sm text-quiet">{application.filename}</p></>}{(!application||application.status==="Declined")&&<><p className="text-sm text-quiet">Use a sample file, not real identification. Only the filename is kept for this session.</p><Field label="Sample document (PDF, JPG or PNG)"><input className={input} type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={e=>{const name=e.target.files?.[0]?.name??"";if(name&&!/\.(pdf|jpe?g|png)$/i.test(name)){setError("Choose a PDF, JPG or PNG file.");setFilename("");}else{setError("");setFilename(name);}}}/></Field>{error&&<p role="alert" className="text-sm text-brand">{error}</p>}<Btn type="submit">Submit demo application</Btn></>}</form></div></>;
}
export function Help({ report, notify }: {report:(r:Report)=>void;notify:(s:string)=>void}) {
  const [query,setQuery]=useState("");
  const [category,setCategory]=useState("All");
  const categories=["All","Rides","Safety","Account","Delivery"];
  const shown=faqs.filter(f=>(category==="All"||f.group===category)&&`${f.q} ${f.a}`.toLowerCase().includes(query.trim().toLowerCase()));
  return <><Heading tag="Support" title="How can we help?" copy="Find answers about rides, accounts, and deliveries, or try the demo support chat."/><div className="grid items-start gap-5 md:grid-cols-[1.5fr_1fr]"><section className="grid gap-4"><Field label="Search frequently asked questions"><span className="relative"><Search className="pointer-events-none absolute left-3 top-3 text-brand" size={18}/><input type="search" className={`${input} pl-10`} placeholder="Try “book a seat”" value={query} onChange={e=>setQuery(e.target.value)}/></span></Field><div className="flex flex-wrap gap-2">{categories.map(c=><button type="button" aria-pressed={category===c} className={category===c?`${soft} border-brand bg-panel text-brand`:soft} key={c} onClick={()=>setCategory(c)}>{c}</button>)}</div>{shown.length?<Accordion items={shown}/>:<Empty>No matching answers. Try another search.</Empty>}</section><aside className={`${panel} grid justify-items-start gap-3 p-5`}><h2 className="text-xl font-extrabold">Contact support</h2><Action to="/chat/support"><MessageCircle size={17}/> Open support chat</Action><p className="flex gap-2 text-sm text-quiet"><Clock3 size={17}/> Simulated replies only</p><form className="grid w-full gap-3 border-t border-line pt-3" onSubmit={e=>{e.preventDefault();const form=e.currentTarget;const text=String(new FormData(form).get("report")).trim();if(!text)return;report({category:"Support",text,resolved:false});form.reset();notify("Demo report submitted.");}}><Field label="Describe an issue"><textarea name="report" className={input} required minLength={3} maxLength={400}/></Field><Btn type="submit">Send demo report</Btn></form></aside></div></>;
}
