import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router";
import { Navigation } from "./components/Navigation";
import { Home } from "./pages/Home";
import { BikeService } from "./pages/BikeService";
import { CarService } from "./pages/CarService";
import { FoodService } from "./pages/FoodService";
import { ParcelService } from "./pages/ParcelService";
import { EarnWithBike } from "./pages/EarnWithBike";
import { EarnWithCar } from "./pages/EarnWithCar";
import Campus from "./campus/Campus";

function HelloRideLayout() {
  return <div className="min-h-screen w-full overflow-x-hidden bg-white"><Navigation/><Outlet/></div>;
}

export default function App() {
  return <BrowserRouter><Routes>
    <Route path="/helloride" element={<HelloRideLayout/>}>
      <Route index element={<Home/>}/>
      <Route path="services/bike" element={<BikeService/>}/>
      <Route path="services/car" element={<CarService/>}/>
      <Route path="services/food" element={<FoodService/>}/>
      <Route path="services/parcel" element={<ParcelService/>}/>
      <Route path="earn/bike" element={<EarnWithBike/>}/>
      <Route path="earn/car" element={<EarnWithCar/>}/>
      <Route path="help" element={<Navigate to="/help" replace/>}/>
      <Route path="*" element={<Navigate to="/helloride" replace/>}/>
    </Route>
    <Route path="*" element={<Campus/>}/>
  </Routes></BrowserRouter>;
}
