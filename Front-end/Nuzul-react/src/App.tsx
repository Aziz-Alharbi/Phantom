import { useMemo, useState, useEffect } from "react";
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
import { Tasks } from "./components/Tasks";
// import { FinancialReports } from "./components/FinancialReports";
import { StaffAccessSettings } from "./components/StaffAccessSettings";
import { AccountSettingsPage } from "./components/AccountSettingsPage";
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
  PoundSterling,
  TrendingUp,
  Settings,
  SubscriptIcon,
  CreditCard,
  Ticket
} from "lucide-react";

import { Button } from "./components/ui/button";
import { Toaster } from "./components/ui/sonner";
import { PricingPage } from "./components/PricingPage";
import { SubscriptionPage } from "./components/SubscriptionPage";

type UserRole = string;


function ProtectedRoute({
  allowRoles,
  userRole,
  children,
}: {
  allowRoles?: UserRole[];
  userRole?: UserRole;
  children: React.ReactNode;
}) {

  const token = localStorage.getItem("token");

  if (!token) return <Navigate to="/login" replace />;

  if (allowRoles && (!userRole || !allowRoles.includes(userRole)))
    return <Navigate to="/login" replace />;

  return <>{children}</>;
}



function RequireSubscription({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const hotelId = localStorage.getItem("hotelId");
  const role = localStorage.getItem("role");
  const navigate = useNavigate();

  useEffect(() => {
    if (hotelId) {
      fetch(`/api/v1/subscriptions/current/${hotelId}`, {
        headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
      })
        .then(res => res.json())
        .then(data => {
          setStatus(data.status);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [hotelId]);

  if (loading) return null;

  if (status === 'EXPIRED' || status === 'CANCELLED') {
    if (role === 'OWNER') {
      return <Navigate to="/app/subscription" replace />;
    } else {
      return (
        <div className="flex items-center justify-center h-screen bg-gray-50 p-4 text-center">
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 max-w-md">
            <h2 className="text-xl font-bold text-[#0F2A44] mb-2">Service Suspended</h2>
            <p className="text-gray-600">The hotel subscription has expired. Please contact the administrator to restore access.</p>
          </div>
        </div>
      );
    }
  }

  return <>{children}</>;
}

function RequirePermission({ navId, children }: { navId: string; children: React.ReactNode }) {
  const permissions: string[] = (() => {
    try {
      return JSON.parse(localStorage.getItem("permissions") || "[]");
    } catch {
      return [];
    }
  })();
  const role = localStorage.getItem("role");
  const isAdmin = localStorage.getItem("isAdmin") === "true";
  
  if (role === "OWNER" || isAdmin || permissions.includes("*")) {
    return <>{children}</>;
  }

  const getNavigationCode = (id: string) => {
    if (id === "settings") return "PAGE_STAFF";
    if (id === "tasks") return "PAGE_TASKS";
    return `PAGE_${id.toUpperCase()}`;
  };

  if (permissions.includes(getNavigationCode(navId))) {
    return <>{children}</>;
  }

  return <Navigate to="/app/dashboard" replace />;
}

function AppLayout({
  userRole,
  isAdmin,
  onLogout,
}: {
  userRole: UserRole;
  isAdmin: boolean;
  onLogout: () => void;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const permissions: string[] = (() => {
    try {
      return JSON.parse(localStorage.getItem("permissions") || "[]");
    } catch {
      return [];
    }
  })();

  const getNavigationCode = (id: string) => {
    if (id === "settings") return "PAGE_STAFF";
    if (id === "tasks") return "PAGE_TASKS";
    return `PAGE_${id.toUpperCase()}`;
  };

  const navigation = useMemo(
    () => [
      { id: "dashboard", name: "Dashboard", icon: LayoutDashboard, to: "/app/dashboard" },
      { id: "rooms", name: "Rooms", icon: Bed, to: "/app/rooms" },
      { id: "bookings", name: "Bookings", icon: Calendar, to: "/app/bookings" },
      { id: "guests", name: "Guests", icon: Users, to: "/app/guests" },
      { id: "contracts", name: "Contracts", icon: FileText, to: "/app/contracts" },
      { id: "tasks", name: "Tasks", icon: Ticket, to: "/app/tasks" },
      // { id: "pricing", name: "Pricing Management", icon: PoundSterling, to: "/app/pricing" },
      // { id: "reports", name: "Financial Reports", icon: TrendingUp, to: "/app/reports" },
      { id: "settings", name: "Staff Access Settings", icon: Settings, to: "/app/settings" },
      { id: 'subscription', name: 'Billing & Subscription', icon: CreditCard, to: "/app/subscription" },
      { id: "account", name: "Account Settings", icon: User, to: "/app/account" },

    ],
    []
  );

  const filteredNavigation =
    userRole === "OWNER" || isAdmin || permissions.includes("*")
      ? navigation
      : navigation.filter((item) => permissions.includes(getNavigationCode(item.id)));

  const userInfo =
    userRole === "OWNER"
      ? { name: "Hotel Owner", badge: "Owner", badgeColor: "bg-blue-100 text-blue-700" }
      : isAdmin
      ? { name: "System Admin", badge: "Admin", badgeColor: "bg-purple-100 text-purple-700" }
      : {
        name: "Staff Member",
        badge: userRole,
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
            <span className="text-white font-semibold text-xl">Maskan</span>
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


  // تهيئة حالة المصادقة من localStorage عند بدء التشغيل
  const [isAuthenticated, setIsAuthenticated] = useState(() => !!localStorage.getItem("token"));
  const [userRole, setUserRole] = useState<UserRole>(() => (localStorage.getItem("role") as UserRole) || "receptionist");
  const [isAdmin, setIsAdmin] = useState(() => localStorage.getItem("isAdmin") === "true");

  // عند تحميل التطبيق أو تغيير التوكن، حدث الحالة من localStorage
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsAuthenticated(!!token);
    const role = localStorage.getItem("role") as UserRole;
    if (role) setUserRole(role);
    setIsAdmin(localStorage.getItem("isAdmin") === "true");
  }, []);


  const handleLogin = (auth: { role: string; hotelId: number | null; isAdmin?: boolean }) => {
    const role = auth.role;
    const hotelId = auth.hotelId;
    const isUserAdmin = !!auth.isAdmin;

    setIsAuthenticated(true);
    setUserRole(role);
    setIsAdmin(isUserAdmin);

    if (role === "housekeeping") return navigate("/mobile", { replace: true });

    if (hotelId == null && !isUserAdmin) return navigate("/hotel/create", { replace: true });

    navigate("/app/dashboard", { replace: true });
  };



  const handleSignupComplete = () => {
    setIsAuthenticated(true);
    setUserRole("OWNER");
    navigate("/app/dashboard", { replace: true });
  };

  const handleLogout = () => {
    // حذف جميع بيانات المستخدم من localStorage
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("role");
    localStorage.removeItem("hotelId");
    localStorage.removeItem("currency");
    localStorage.removeItem("permissions");
    localStorage.removeItem("isAdmin");
    setIsAuthenticated(false);
    setUserRole("receptionist");
    setIsAdmin(false);
    navigate("/login", { replace: true });
  };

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
            <ProtectedRoute userRole={userRole}>
              <AppLayout userRole={userRole} isAdmin={isAdmin} onLogout={handleLogout} />
            </ProtectedRoute>
          }


        >




          <Route index element={<RequireSubscription><Navigate to="/app/dashboard" replace /></RequireSubscription>} />
          <Route path="dashboard" element={<RequireSubscription><RequirePermission navId="dashboard"><Dashboard userRole={userRole as "OWNER" | "RECEPTIONIST"} /></RequirePermission></RequireSubscription>} />
          <Route path="rooms" element={<RequireSubscription><RequirePermission navId="rooms"><Rooms /></RequirePermission></RequireSubscription>} />
          <Route path="bookings" element={<RequireSubscription><RequirePermission navId="bookings"><Bookings /></RequirePermission></RequireSubscription>} />
          <Route path="guests" element={<RequireSubscription><RequirePermission navId="guests"><Guests /></RequirePermission></RequireSubscription>} />
          <Route path="contracts" element={<RequireSubscription><RequirePermission navId="contracts"><Contracts /></RequirePermission></RequireSubscription>} />
          <Route path="tasks" element={<RequireSubscription><RequirePermission navId="tasks"><Tasks /></RequirePermission></RequireSubscription>} />
          {/* <Route path="pricing" element={<RequireSubscription><RequirePermission navId="pricing"><PricingManagement /></RequirePermission></RequireSubscription>} /> */}
          {/* <Route path="reports" element={<RequireSubscription><RequirePermission navId="reports"><FinancialReports /></RequirePermission></RequireSubscription>} /> */}
          <Route path="settings" element={<RequireSubscription><RequirePermission navId="settings"><StaffAccessSettings /></RequirePermission></RequireSubscription>} />
          <Route path="subscription" element={<RequirePermission navId="subscription"><SubscriptionPage /></RequirePermission>} />
          <Route path="account" element={<RequirePermission navId="account"><AccountSettingsPage /></RequirePermission>} />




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
