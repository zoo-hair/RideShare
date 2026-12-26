import { Link } from "react-router";

export function Navigation() {
  return <nav aria-label="HelloRide navigation" className="sticky top-0 z-50 border-b border-gray-100 bg-white">
    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-3">
      <Link to="/helloride" className="text-2xl font-bold">Hello<span className="text-yellow-600">Ride</span></Link>
      <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
        <details className="relative">
          <summary className="cursor-pointer py-2">Services</summary>
          <div className="absolute right-0 z-10 grid w-40 gap-2 rounded-xl border bg-white p-3 shadow-lg">
            {["bike","car","food","parcel"].map(kind=><Link key={kind} to={`/helloride/services/${kind}`} className="capitalize hover:underline">{kind}</Link>)}
          </div>
        </details>
        <details className="relative">
          <summary className="cursor-pointer py-2">Earn with us</summary>
          <div className="absolute right-0 z-10 grid w-40 gap-2 rounded-xl border bg-white p-3 shadow-lg">
            <Link to="/helloride/earn/bike">Earn with bike</Link><Link to="/helloride/earn/car">Earn with car</Link>
          </div>
        </details>
        <Link to="/helloride#how-it-works">How it works</Link>
        <Link to="/helloride#benefits">Benefits</Link>
        <Link to="/help">Help Center</Link>
        <Link to="/" className="rounded-lg bg-yellow-400 px-3 py-2">Campus app</Link>
      </div>
    </div>
  </nav>;
}
