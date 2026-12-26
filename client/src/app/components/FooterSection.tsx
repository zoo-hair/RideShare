import { Link } from "react-router";

export function FooterSection() {
  return <footer className="bg-black px-6 py-10 text-white">
    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
      <Link to="/helloride" className="text-2xl font-bold">Hello<span className="text-yellow-400">Ride</span></Link>
      <div className="flex flex-wrap gap-4">
        <Link to="/">Campus app</Link><Link to="/find">Find rides</Link><Link to="/help">Help center</Link>
      </div>
      <p className="text-sm text-gray-400">HelloRide preview</p>
    </div>
  </footer>;
}
