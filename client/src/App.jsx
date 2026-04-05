import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./contexts/AuthContext";
import Navbar from "./layouts/Navbar";

// Public Pages
import Home from "./pages/public/Home";
import About from "./pages/public/About";
import Contact from "./pages/public/Contact";
import Login from "./pages/public/Login";
import Register from "./pages/public/Register";

// User Pages
import UserDashboard from "./pages/user/UserDashboard";
import SearchParking from "./pages/user/SearchParking";
import ParkingDetails from "./pages/user/ParkingDetails";
import Booking from "./pages/user/Booking";
import BookingConfirmation from "./pages/user/BookingConfirmation";
import BookingHistory from "./pages/user/BookingHistory";
import Payment from "./pages/user/Payment";
import UserProfile from "./pages/user/UserProfile";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageLocations from "./pages/admin/ManageLocations";
import ManageSlots from "./pages/admin/ManageSlots";
import ManageBookings from "./pages/admin/ManageBookings";
import ManagePricing from "./pages/admin/ManagePricing";
import Reports from "./pages/admin/Reports";

function App() {

  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        background: "#050b18",
        color: "white"
      }}>
        Loading ParkEase...
      </div>
    );
  }

  return (
    <>

      {/* ✅ Navbar for everyone */}
      <Navbar />

      <Routes>

        {/* ================= PUBLIC ================= */}

        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* LOGIN */}

        <Route
          path="/login"
          element={
            !user ? (
              <Login />
            ) : user.role === "admin" ? (
              <Navigate to="/admin" />
            ) : (
              <Navigate to="/dashboard" />
            )
          }
        />

        {/* REGISTER */}

        <Route
          path="/register"
          element={
            !user ? (
              <Register />
            ) : user.role === "admin" ? (
              <Navigate to="/admin" />
            ) : (
              <Navigate to="/dashboard" />
            )
          }
        />

        {/* ================= USER PROTECTED ================= */}

        <Route
          path="/dashboard"
          element={
            user?.role === "user"
              ? <UserDashboard />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/search-parking"
          element={
            user?.role === "user"
              ? <SearchParking />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/parking/:id"
          element={
            user?.role === "user"
              ? <ParkingDetails />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/booking/:id"
          element={
            user?.role === "user"
              ? <Booking />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/booking-confirmation"
          element={
            user?.role === "user"
              ? <BookingConfirmation />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/booking-history"
          element={
            user?.role === "user"
              ? <BookingHistory />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/payment"
          element={
            user?.role === "user"
              ? <Payment />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/profile"
          element={
            user?.role === "user"
              ? <UserProfile />
              : <Navigate to="/login" />
          }
        />

        {/* ================= ADMIN PROTECTED ================= */}

        <Route
          path="/admin"
          element={
            user?.role === "admin"
              ? <AdminDashboard />
              : <Navigate to="/" />
          }
        />

        <Route
          path="/admin/locations"
          element={
            user?.role === "admin"
              ? <ManageLocations />
              : <Navigate to="/" />
          }
        />

        <Route
          path="/admin/slots"
          element={
            user?.role === "admin"
              ? <ManageSlots />
              : <Navigate to="/" />
          }
        />

        <Route
          path="/admin/bookings"
          element={
            user?.role === "admin"
              ? <ManageBookings />
              : <Navigate to="/" />
          }
        />

        <Route
          path="/admin/pricing"
          element={
            user?.role === "admin"
              ? <ManagePricing />
              : <Navigate to="/" />
          }
        />

        <Route
          path="/admin/reports"
          element={
            user?.role === "admin"
              ? <Reports />
              : <Navigate to="/" />
          }
        />

        {/* ================= 404 ================= */}

        <Route
          path="*"
          element={
            user
              ? (user.role === "admin"
                  ? <Navigate to="/admin" />
                  : <Navigate to="/dashboard" />)
              : <Navigate to="/" />
          }
        />

      </Routes>

    </>
  );
}

export default App;