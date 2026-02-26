import { Search, Bell, Menu } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type AppHeaderProps = {
  onMenuClick?: () => void;
};

const AppHeader = ({ onMenuClick }: AppHeaderProps) => {
  return (
    <header className="h-16 bg-primary flex items-center justify-between px-4 md:px-6 shadow-md gap-3">
      
      {/* Left Section */}
      <div className="flex items-center gap-3 min-w-0">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
          onClick={onMenuClick}
        >
          <Menu className="w-5 h-5" />
          <span className="sr-only">Open menu</span>
        </Button>

        <h2 className="text-primary-foreground font-semibold text-sm sm:text-base md:text-lg truncate">
          Welcome back, Admin!
        </h2>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2 md:gap-4">
        
        {/* Search Bar (Desktop Only) */}
        <div className="relative hidden lg:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search members, transactions..."
            className="pl-9 w-72 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:bg-primary-foreground/20"
          />
        </div>

        {/* Notification */}
        <button className="relative p-2 rounded-full hover:bg-primary-foreground/10 transition-colors">
          <Bell className="w-5 h-5 text-primary-foreground" />
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-destructive rounded-full text-[10px] text-primary-foreground flex items-center justify-center font-bold">
            3
          </span>
        </button>

        {/* User Info (Hidden on small screens) */}
        <div className="hidden sm:flex items-center gap-2">
          <div className="text-right">
            <p className="text-sm font-medium text-primary-foreground">
              Admin User
            </p>
            <p className="text-xs text-primary-foreground/60">
              societybank@org
            </p>
          </div>
          <div className="w-9 h-9 rounded-full bg-sidebar-active flex items-center justify-center text-sm font-bold text-primary-foreground">
            AU
          </div>
        </div>

      </div>
    </header>
  );
};

export default AppHeader;