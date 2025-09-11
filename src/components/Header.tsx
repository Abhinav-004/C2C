import { Link, useNavigate } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { LogOut } from "lucide-react";

const Header = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="bg-background border-b border-border px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left side - empty for now */}
        <div className="flex-1"></div>

        {/* Center - Navigation Menu */}
        <nav className="flex items-center space-x-6">
          <Link to="/dashboard">
            <Button variant="ghost" className="text-foreground hover:text-primary">
              Dashboard
            </Button>
          </Link>
          <Link to="/dashboard">
            <Button variant="ghost" className="text-foreground hover:text-primary">
              Previous Report
            </Button>
          </Link>
          <Link to="/upload">
            <Button variant="ghost" className="text-foreground hover:text-primary">
              Create New Report
            </Button>
          </Link>
          <Link to="/dashboard">
            <Button variant="ghost" className="text-foreground hover:text-primary">
              Demo Page Features
            </Button>
          </Link>
        </nav>

        {/* Right side - Profile Logo and Logout */}
        <div className="flex-1 flex justify-end items-center space-x-4">
          <Avatar>
            <AvatarImage src="/placeholder.svg" alt="Profile" />
            <AvatarFallback>PR</AvatarFallback>
          </Avatar>
          <Button
            onClick={handleLogout}
            variant="ghost"
            size="sm"
            className="text-muted-foreground hover:text-destructive"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
