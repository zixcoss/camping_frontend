import Layout from "@/layouts/Layout";
import LayoutAdmin from "@/layouts/LayoutAdmin";
import About from "@/pages/About";
import Camping from "@/pages/admin/Camping";
import Dashboard from "@/pages/admin/Dashboard";
import Management from "@/pages/admin/Management";
import Home from "@/pages/Home";
import NotFound from "@/pages/NotFound";
import Profile from "@/pages/user/Profile";
import { BrowserRouter, Routes, Route } from "react-router";
import ProtectRoute from "./ProtectRoute";
import CampingDetail from "@/pages/user/CampingDetail";
import Checkout from "@/pages/user/Checkout";
import CheckoutComplete from "@/pages/user/CheckoutComplete";
import MyOrders from "@/pages/user/MyOrders";
import MyFavorite from "@/pages/user/MyFavorite";
import MyReservations from "@/pages/user/MyReservations";
import MyCamping from "@/pages/user/MyCamping";

const ApplicationRoute = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes*/}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
        </Route>

        {/* Private User routes */}
        <Route path="user" element={<Layout />}>
          <Route path="profile" element={<Profile />} />
          <Route path="camping/:code" element={<CampingDetail />} />
          <Route path="checkout/:code" element={<Checkout />} />
          <Route path="complete/:session" element={<CheckoutComplete />} />
          <Route path="my-orders" element={<MyOrders />} />
          <Route path="my-camping" element={<MyCamping />} />
          <Route path="my-favorite" element={<MyFavorite />} />
          <Route path="my-reservations" element={<MyReservations />} />
        </Route>

        {/* Private Admin routes*/}
        <Route path="admin" element={<ProtectRoute el={<LayoutAdmin />} />}>
          <Route index element={<Dashboard />} />
          <Route path="management" element={<Management />} />
          <Route path="camping" element={<Camping />} />
        </Route>

        {/* Fallback route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default ApplicationRoute;
