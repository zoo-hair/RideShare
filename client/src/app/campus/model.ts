import { campusStop } from "./ui";

export const stops = ["Natun Bazar", "Badda", "Rampura", "Uttara", campusStop, "Bashundhara R/A", "Gulshan 2"];
export const money = (amount: number) => `৳${amount.toLocaleString("en-BD")}`;
export function day(offset = 0) {
  const now = new Date();
  const bd = new Intl.DateTimeFormat("en", { timeZone: "Asia/Dhaka", year: "numeric", month: "numeric", day: "numeric" }).formatToParts(now);
  const n = (type: string) => Number(bd.find(p => p.type === type)?.value);
  return new Date(Date.UTC(n("year"), n("month") - 1, n("day") + offset)).toISOString().slice(0,10);
}
export const formatDate = (date: string) => new Intl.DateTimeFormat("en-GB", { weekday:"short", day:"numeric", month:"short", timeZone:"UTC" }).format(new Date(`${date}T00:00:00Z`));
export const formatTime = (time: string) => { const [h,m] = time.split(":").map(Number); return `${h % 12 || 12}:${String(m).padStart(2,"0")} ${h < 12 ? "AM" : "PM"}`; };
export type Status = "Upcoming" | "Ongoing" | "Completed" | "Cancelled";
export type Vehicle = "Bike" | "Car";
export type Person = { name: string; email: string; gender: string; role: "Passenger" | "Driver"; payment: string; femaleApproved?: boolean };
export type Ride = { id: string; from: string; to: string; date: string; time: string; driver: string; photo?: string; rating?: number; kind: Vehicle; vehicle: string; seats: number; fare: number; female: boolean; owner?: string; status?: Status };
export type Booking = { ride: Ride; status: Status; rating?: number; comment?: string };
export type Filter = { from: string; to: string; date: string; time: string };
export const defaultFilter: Filter = {from:"", to:campusStop, date:"", time:""};
export const guest: Person = {name:"Campus guest",email:"",gender:"",role:"Passenger",payment:"Cash"};
export function samples(): Ride[] {
  return [
    {id:"natun",from:"Natun Bazar",to:campusStop,date:day(1),time:"08:15",driver:"Arif Rahman",photo:"https://i.pravatar.cc/100?img=12",rating:4.9,kind:"Car",vehicle:"Toyota Axio · Silver",seats:2,fare:80,female:false},
    {id:"badda",from:"Badda",to:campusStop,date:day(1),time:"09:00",driver:"Tanvir Hasan",photo:"https://i.pravatar.cc/100?img=11",rating:4.8,kind:"Bike",vehicle:"Honda CB Hornet",seats:1,fare:40,female:false},
    {id:"rampura",from:"Rampura",to:campusStop,date:day(1),time:"09:30",driver:"Nusrat Jahan",photo:"https://i.pravatar.cc/100?img=47",rating:4.9,kind:"Car",vehicle:"Toyota Aqua · White",seats:3,fare:95,female:true},
    {id:"uttara",from:"Uttara",to:campusStop,date:day(2),time:"10:00",driver:"Sakib Ahmed",photo:"https://i.pravatar.cc/100?img=13",rating:4.7,kind:"Car",vehicle:"Honda Grace · Gray",seats:2,fare:160,female:false},
    {id:"return",from:campusStop,to:"Rampura",date:day(-1),time:"16:30",driver:"Farhan Karim",photo:"https://i.pravatar.cc/100?img=60",rating:4.8,kind:"Car",vehicle:"Toyota Axio · Black",seats:1,fare:85,female:false,status:"Completed"},
  ];
}
export type Application = { owner: string; vehicle: Vehicle; filename: string; status: "In review" | "Approved" | "Declined" };

// Ride times are entered in Dhaka local time, which has a fixed UTC+06 offset.
export function isFutureRide(date: string, time: string, now = Date.now()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) return false;
  const departure = Date.parse(`${date}T${time}:00+06:00`);
  return Number.isFinite(departure) && departure > now;
}
export type Report = { category: string; text: string; resolved: boolean };
export const faqs = [
  {group:"Rides", q:"How do I book a seat?",a:"Find a ride for your route and time, open its details, and confirm your seat. Use the ride chat to agree on a pickup point."},
  {group:"Safety",q:"Who can see female-only rides?",a:"Only profiles with gender set to Female can find or book these rides. They are hidden for male and unspecified profiles."},
  {group:"Rides",q:"Can I cancel a booking?",a:"Yes. Open My Rides and select Cancel for an upcoming booking."},
  {group:"Account",q:"Which email address should I use?",a:"Use your institutional UIU email address ending in uiu.ac.bd or a subdomain of uiu.ac.bd."},
  {group:"Delivery",q:"How can I track my delivery?",a:"After placing a food or parcel request, open the same service page to find its tracking status."},
];
