import { useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { LogOut, Menu, DoorOpen, X, KeyRound, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { getInitials } from "@/lib/format";
import { useAuth } from "@/context/AuthContext";
import { NAV_ITEMS, ACCOUNT_NAV } from "@/constants/navigation";
import { ROLE_LABELS, ROLES } from "@/constants/roles";
import ThemeToggle from "@/components/common/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const ALL_ITEMS = [...Object.values(NAV_ITEMS).flat(), ...ACCOUNT_NAV];
const pageTitle = (pathname) =>
  ALL_ITEMS.find((item) => item.to === pathname)?.label ?? (pathname === "/unauthorized" ? "Access denied" : "");

function NavItem({ item, onNavigate }) {
  const Icon = item.icon;
  return (
    <NavLink
      to={item.to}
      end={item.end}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-200 ease-out",
          isActive
            ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm"
            : "text-sidebar-muted hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
        )
      }
    >
      {({ isActive }) => (
        <>
          <span
            className={cn(
              "absolute top-2 bottom-2 -left-3 w-1 origin-center rounded-r-full bg-sidebar-primary transition-transform duration-300 ease-out",
              isActive ? "scale-y-100" : "scale-y-0",
            )}
          />
          <Icon className={cn("size-[18px] transition-all duration-200 group-hover:scale-110", isActive ? "text-sidebar-primary" : "")} />
          <span className="flex-1">{item.label}</span>
          <ChevronRight className={cn("size-3.5 transition-all duration-200", isActive ? "translate-x-0 opacity-60" : "-translate-x-1 opacity-0")} />
        </>
      )}
    </NavLink>
  );
}

function SectionLabel({ children }) {
  return <p className="px-3 pb-1 text-[10px] font-semibold tracking-[0.14em] text-sidebar-muted/70 uppercase">{children}</p>;
}

function Sidebar({ user, mustChangePassword, onNavigate, onLogout }) {
  // While a temporary password is active, only the change-password page is reachable
  const items = mustChangePassword ? [] : NAV_ITEMS[user.role] ?? [];
  return (
    <div className="flex h-full flex-col bg-sidebar px-3 py-5 text-sidebar-foreground">
      <div className="flex items-center gap-3 px-3 pb-6">
        <div className="flex size-10 items-center justify-center rounded-xl bg-brand-gradient shadow-md shadow-black/10 ring-1 ring-white/15">
          <DoorOpen className="size-5 text-white" />
        </div>
        <div className="leading-tight">
          <p className="font-heading text-[15px] font-bold tracking-tight">Exit Management</p>
          <p className="text-xs text-sidebar-muted">{ROLE_LABELS[user.role]} workspace</p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {items.length > 0 && <SectionLabel>Menu</SectionLabel>}
        {items.map((item) => (
          <NavItem key={item.to} item={item} onNavigate={onNavigate} />
        ))}
        {user.role === ROLES.HR && (
          <>
            <div className="mt-6" />
            <SectionLabel>Account</SectionLabel>
            {ACCOUNT_NAV.map((item) => (
              <NavItem key={item.to} item={item} onNavigate={onNavigate} />
            ))}
          </>
        )}
      </nav>

      <div className="mt-4 flex items-center gap-3 rounded-xl border border-sidebar-border bg-sidebar-accent/40 p-3">
        <Avatar className="size-9 ring-2 ring-sidebar-primary/40">
          <AvatarFallback className="bg-sidebar-primary text-xs font-semibold text-sidebar-primary-foreground">
            {getInitials(user.name)}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1 leading-tight">
          <p className="truncate text-sm font-semibold">{user.name}</p>
          <p className="truncate text-xs text-sidebar-muted">{user.email}</p>
        </div>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={onLogout}
              className="text-sidebar-muted hover:bg-sidebar-accent hover:text-sidebar-foreground"
              aria-label="Log out"
            >
              <LogOut />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="right">Log out</TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
}

export default function AppLayout() {
  const { user, mustChangePassword, signOut } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);

  const openLogoutModal = () => {
    setMobileOpen(false);
    setLogoutOpen(true);
  };

  const handleLogout = () => {
    setLogoutOpen(false);
    signOut();
    navigate("/login", { replace: true });
  };

  const sidebarProps = { user, mustChangePassword, onLogout: openLogoutModal };

  return (
    <div className="flex min-h-svh bg-background">
      {/* Desktop sidebar */}
      <aside className="hidden w-[264px] shrink-0 bg-sidebar md:block">
        <div className="sticky top-0 h-svh">
          <Sidebar {...sidebarProps} />
        </div>
      </aside>

      {/* Mobile sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 animate-in bg-black/50 backdrop-blur-sm duration-200 fade-in" onClick={() => setMobileOpen(false)} />
          <aside className="relative h-full w-[264px] animate-in duration-300 ease-out slide-in-from-left">
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-5 right-3 z-10 text-sidebar-muted hover:bg-sidebar-accent hover:text-sidebar-foreground"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <X />
            </Button>
            <Sidebar {...sidebarProps} onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b bg-background/80 px-4 backdrop-blur-xl md:px-8">
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileOpen(true)} aria-label="Open menu">
            <Menu />
          </Button>
          <div className="hidden items-center gap-2 text-sm sm:flex">
            <span className="text-muted-foreground">{ROLE_LABELS[user.role]}</span>
            <ChevronRight className="size-3.5 text-muted-foreground/60" />
            <span className="font-semibold">{pageTitle(pathname)}</span>
          </div>
          <div className="flex-1" />
          <ThemeToggle />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-10 gap-2.5 rounded-full pr-3 pl-1">
                <Avatar className="size-8">
                  <AvatarFallback className="bg-primary/12 text-xs font-semibold text-primary">
                    {getInitials(user.name)}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden text-sm font-medium sm:inline">{user.name.split(" ")[0]}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-60">
              <DropdownMenuLabel className="flex items-center gap-3 py-2">
                <Avatar className="size-9">
                  <AvatarFallback className="bg-primary/12 text-xs font-semibold text-primary">
                    {getInitials(user.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{user.name}</p>
                  <p className="truncate text-xs font-normal text-muted-foreground">{user.email}</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {user.role === ROLES.HR && (
                <DropdownMenuItem onClick={() => navigate("/change-password")}>
                  <KeyRound /> Change password
                </DropdownMenuItem>
              )}
              <DropdownMenuItem variant="destructive" onClick={openLogoutModal}>
                <LogOut /> Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 md:px-8 md:py-8">
          {/* Keyed by path so the enter animation replays on every navigation */}
          <div key={pathname} className="stagger">
            <Outlet />
          </div>
        </main>
      </div>

      <Dialog open={logoutOpen} onOpenChange={setLogoutOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Log out?</DialogTitle>
            <DialogDescription>Are you sure you want to log out of your account?</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setLogoutOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleLogout}>
              <LogOut /> Log out
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
