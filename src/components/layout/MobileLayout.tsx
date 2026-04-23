import { Outlet, NavLink } from "react-router-dom";
import { Home, MessageSquare, PlusCircle, Heart, User } from "lucide-react";
import { cn } from "../../lib/utils";

export default function MobileLayout() {
  const navItems = [
    { icon: Home, label: "الرئيسية", path: "/" },
    { icon: MessageSquare, label: "الرسائل", path: "/messages" },
    { icon: PlusCircle, label: "أضف إعلان", path: "/post", isPrimary: true },
    { icon: Heart, label: "المفضلة", path: "/favorites" },
    { icon: User, label: "حسابي", path: "/profile" },
  ];

  return (
    <div className="mx-auto max-w-md bg-brand-50 min-h-screen relative shadow-2xl overflow-hidden flex flex-col">
      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-24 scrollbar-hide">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.05)] px-6 py-4 flex justify-between items-center z-50">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  "flex flex-col items-center gap-1 transition-all",
                  item.isPrimary ? "-mt-8" : "",
                  isActive ? "text-brand-500" : "text-gray-400 hover:text-brand-300"
                )
              }
            >
              {({ isActive }) => (
                <>
                  <div
                    className={cn(
                      "flex items-center justify-center transition-all",
                      item.isPrimary
                        ? "bg-brand-500 text-white rounded-full p-4 shadow-lg shadow-brand-500/30"
                        : "p-1"
                    )}
                  >
                    <Icon
                      size={item.isPrimary ? 28 : 22}
                      strokeWidth={isActive || item.isPrimary ? 2.5 : 2}
                      className={cn(!item.isPrimary && isActive && "fill-brand-500/20")}
                    />
                  </div>
                  {!item.isPrimary && (
                    <span className={cn("text-[10px] font-semibold", isActive ? "text-brand-500" : "")}>
                      {item.label}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}
