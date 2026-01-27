import { useMemo, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
  NavLink,
  Outlet,
} from "react-router-dom";

import { Dashboard } from "./components/Dashboard";
import { Rooms } from "./components/Rooms";
import { Bookings } from "./components/Bookings";
import { Guests } from "./components/Guests";
import { Contracts } from "./components/Contracts";
import { FloorPlan } from "./components/FloorPlan";
import { CameraMonitoring } from "./components/CameraMonitoring";
import { Maintenance } from "./components/Maintenance";
import { PricingManagement } from "./components/PricingManagement";
import { FinancialReports } from "./components/FinancialReports";
import { StaffAccessSettings } from "./components/StaffAccessSettings";
import { LandingPage } from "./components/LandingPage";
import { Login } from "./components/Login";
import { Signup } from "./components/Signup";
// import { AppLauncher } from "./components/AppLauncher";
import { HousekeepingApp } from "./components/mobile/HousekeepingApp";
import { HousekeepingTabletApp } from "./components/tablet/HousekeepingTabletApp";

import {
  LayoutDashboard,
  Bed,
  Calendar,
  Users,
  Menu,
  X,
  FileText,
  LogOut,
  User,
  Building2,
  Video,
  Wrench,
  DollarSign,
  TrendingUp,
  Settings,
  SubscriptIcon,
  CreditCard,
} from "lucide-react";

import { Button } from "./components/ui/button";
import { Toaster } from "./components/ui/sonner";
import { PricingPage } from "./components/PricingPage";
import { SubscriptionPage } from "./components/SubscriptionPage";

type UserRole = "owner" | "receptionist" | 'housekeeping';

function ProtectedRoute({
  isAuthenticated,
  allowRoles,
  userRole,
  children,
}: {
  isAuthenticated: boolean;
  allowRoles?: UserRole[];
  userRole?: UserRole;
  children: React.ReactNode;
}) {
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (allowRoles && (!userRole || !allowRoles.includes(userRole)))
    return <Navigate to="/login" replace />;
  return <>{children}</>;
}



function AppLayout({
  userRole,
  onLogout,
}: {
  userRole: UserRole;
  onLogout: () => void;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const receptionistAccessiblePages = useMemo(
    () => ["dashboard", "rooms", "bookings", "guests", 
    //  "floorplan", 
      "maintenance"],
    []
  );

  const navigation = useMemo(
    () => [
      { id: "dashboard", name: "Dashboard", icon: LayoutDashboard, to: "/app/dashboard" },
      { id: "rooms", name: "Rooms", icon: Bed, to: "/app/rooms" },
      { id: "bookings", name: "Bookings", icon: Calendar, to: "/app/bookings" },
      { id: "guests", name: "Guests", icon: Users, to: "/app/guests" },
      { id: "contracts", name: "Contracts", icon: FileText, to: "/app/contracts" },
      // { id: "floorplan", name: "Floor Plan", icon: Building2, to: "/app/floorplan" },
      { id: "cameras", name: "Camera Monitoring", icon: Video, to: "/app/cameras" },
      { id: "maintenance", name: "Maintenance", icon: Wrench, to: "/app/maintenance" },
      { id: "pricing", name: "Pricing Management", icon: DollarSign, to: "/app/pricing" },
      { id: "reports", name: "Financial Reports", icon: TrendingUp, to: "/app/reports" },
      { id: "settings", name: "Staff Access Settings", icon: Settings, to: "/app/settings" },
      { id: 'subscription', name: 'Billing & Subscription', icon: CreditCard, to: "/app/subscription" }, 

    ],
    []
  );

  const filteredNavigation =
    userRole === "owner"
      ? navigation
      : navigation.filter((item) => receptionistAccessiblePages.includes(item.id));

  const userInfo =
    userRole === "owner"
      ? { name: "Hotel Owner", badge: "Owner", badgeColor: "bg-blue-100 text-blue-700" }
      : {
          name: "Receptionist",
          badge: "Receptionist",
          badgeColor: "bg-green-100 text-green-700",
        };

  return (
    <div className="flex h-screen bg-neutral-50">
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-64 bg-[#0F2A44] border-r border-[#1a3a5a]
        transform transition-transform duration-200 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        flex flex-col
      `}
      >
        <div className="flex items-center justify-between p-6 border-b border-[#1a3a5a] flex-shrink-0">
          <div className="flex items-center gap-2">
            <Bed className="w-8 h-8 text-white" />
            <span className="text-white font-semibold text-xl">Nuzul</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden text-white hover:bg-[#1a3a5a]"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="p-4 mx-4 mt-4 mb-2 bg-[#1a3a5a] rounded-lg border border-[#2a4a6a]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#E8EEF4] rounded-full flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white truncate">{userInfo.name}</p>
                <span className={`inline-block px-2 py-0.5 rounded text-xs ${userInfo.badgeColor} mt-1`}>
                  {userInfo.badge}
                </span>
              </div>
            </div>
          </div>

          <nav className="p-4 space-y-2">
            {filteredNavigation.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.id}
                  to={item.to}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) => `
                    w-full flex items-center gap-3 px-4 py-3 rounded-lg
                    transition-colors
                    ${isActive
                      ? "bg-[#1a3a5a] text-white hover:text-white"
                      : "text-white/80 hover:bg-[#1a3a5a] hover:text-white"
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-[#1a3a5a] bg-[#0F2A44] flex-shrink-0">
          <Button
            variant="outline"
            className="w-full justify-start bg-[#0F2A44] text-white hover:bg-[#1a3a5a] hover:text-white border-[#1a3a5a]"

            onClick={onLogout}
          >
            <LogOut className="w-5 h-5 mr-3" />
            Sign Out
          </Button>
        </div>
      </aside>

      <main className="flex-1 overflow-auto">
        <div className="lg:hidden bg-white border-b border-neutral-200 p-4">
          <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(true)}>
            <Menu className="w-5 h-5" />
          </Button>
        </div>

        <div className="container-grid py-8 lg:py-12">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

function AppRoutes() {
  const navigate = useNavigate();

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<UserRole>("receptionist"); // default

const handleLogin = (role: UserRole) => {
  setIsAuthenticated(true);
  setUserRole(role);

  if (role === "housekeeping") {
    navigate("/mobile", { replace: true });
    return;
  }

  // owner + receptionist
  navigate("/app/dashboard", { replace: true });
};


  const handleSignupComplete = () => {
    setIsAuthenticated(true);
    setUserRole("owner");
    navigate("/app/dashboard", { replace: true });
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    navigate("/login", { replace: true });
  };

  // const handleLauncherSelect = (app: "desktop" | "mobile" | "tablet" | "landing" | "launcher") => {
  //   if (app === "mobile") return navigate("/mobile");
  //   if (app === "tablet") return navigate("/tablet");
  //   if (app === "desktop") {
  //     return navigate(isAuthenticated ? "/app/dashboard" : "/login");
  //   }
  //   // لا نسمح بالرجوع للـ marketing من launcher
  //   return navigate("/launcher");
  // };

  return (
    <>
      <Routes>
        {/* Marketing */}
        <Route
          path="/"
          // element={<LandingPage onGetStarted={() => navigate("/launcher")} />}
          element={<LandingPage onGetStarted={() => navigate("/login")} />}
        />


        <Route path="/pricing" element={<PricingPage onPricing={() => navigate("/signup")} />} />



          <Route
          path="/"
          element={<PricingPage onPricing={() => navigate("/login")} />}
        />

        <Route
          path="/"
          // element={<LandingPage onPricing={() => navigate("/launcher")} />}
        />

        {/* Launcher */}
        {/* <Route
          path="/launcher"
          element={<AppLauncher onSelectApp={handleLauncherSelect} />}
        /> */}

        {/* Auth */}
        <Route
          path="/login"
          element={
            <Login
              onLogin={handleLogin}
              onPricing={() => navigate("/")}
              onSignupClick={() => navigate("/signup")}
            />
          }
        />

        <Route
          path="/signup"
          element={
            <Signup
              onComplete={handleSignupComplete}
              onPricing={() => navigate("/")}
              onBackToLogin={() => navigate("/login")}
            />
          }
        />

{/* Mobile / Tablet (Protected) */}

<Route
  path="/mobile"
  element={
    <ProtectedRoute
      isAuthenticated={isAuthenticated}
      userRole={userRole}
      allowRoles={["housekeeping"]}
    >
      <HousekeepingApp />
    </ProtectedRoute>
  }
/>

<Route
  path="/tablet"
  element={
    <ProtectedRoute
      isAuthenticated={isAuthenticated}
      userRole={userRole}
      allowRoles={["housekeeping"]}
    >
      <HousekeepingTabletApp />
    </ProtectedRoute>
  }
/>
        

          <Route
path="/app"
  element={
    <ProtectedRoute isAuthenticated={isAuthenticated} userRole={userRole} allowRoles={["owner","receptionist"]}>
  <AppLayout userRole={userRole} onLogout={handleLogout} />
</ProtectedRoute>
  }
  

>

  


          <Route index element={<Navigate to="/app/dashboard" replace />} />
          {/* <Route path="dashboard" element={<Dashboard userRole={userRole} />} /> */}
          <Route path="dashboard" element={<Dashboard userRole={userRole as "owner" | "receptionist"} />} />
          <Route path="rooms" element={<Rooms />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="guests" element={<Guests />} />
          <Route path="contracts" element={<Contracts />} />
          {/* <Route path="floorplan" element={<FloorPlan />} /> */}
          <Route path="cameras" element={<CameraMonitoring />} />
          <Route path="maintenance" element={<Maintenance />} />
          <Route path="pricing" element={<PricingManagement />} />
          <Route path="reports" element={<FinancialReports />} />
          <Route path="settings" element={<StaffAccessSettings />} />
          <Route path="subscription" element={<SubscriptionPage />} />



        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>

      <Toaster />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
