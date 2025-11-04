import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  BookOpen, 
  Calendar,
  FileText,
  Settings,
  BarChart3,
  UserCheck,
  School,
  DollarSign,
  Bus,
  Building2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface SidebarProps {
  activeSection: string;
  userRole: string;
  onSectionChange: (section: string) => void;
}

const menuItems = {
  admin: [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'users', label: 'User Management', icon: Users },
    { id: 'academics', label: 'Academic Setup', icon: School },
    { id: 'reports', label: 'Reports & Analytics', icon: BarChart3 },
    { id: 'settings', label: 'System Settings', icon: Settings },
  ],
  teacher: [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'students', label: 'My Students', icon: GraduationCap },
    { id: 'courses', label: 'Courses', icon: BookOpen },
    { id: 'schedule', label: 'Class Schedule', icon: Calendar },
    { id: 'grades', label: 'Grades & Assessment', icon: FileText },
    { id: 'attendance', label: 'Attendance', icon: UserCheck },
  ],
  student: [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'courses', label: 'My Courses', icon: BookOpen },
    { id: 'schedule', label: 'Class Schedule', icon: Calendar },
    { id: 'grades', label: 'Grades & Transcripts', icon: FileText },
    { id: 'attendance', label: 'My Attendance', icon: UserCheck },
  ],
  administrator: [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'operations', label: 'Operations', icon: Building2 },
    { id: 'finance', label: 'Finance & Fees', icon: DollarSign },
    { id: 'transport', label: 'Transport', icon: Bus },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
  ],
};

export const Sidebar = ({ activeSection, userRole, onSectionChange }: SidebarProps) => {
  const items = menuItems[userRole as keyof typeof menuItems] || menuItems.student;

  return (
    <aside className="w-64 bg-card border-r border-border h-full">
      <div className="p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-foreground capitalize">{userRole} Portal</h2>
          <p className="text-sm text-muted-foreground">Manage your activities</p>
        </div>
        
        <nav className="space-y-2">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <Button
                key={item.id}
                variant={activeSection === item.id ? "default" : "ghost"}
                className={cn(
                  "w-full justify-start transition-all duration-200",
                  activeSection === item.id 
                    ? "bg-primary text-primary-foreground shadow-card" 
                    : "hover:bg-secondary/80"
                )}
                onClick={() => onSectionChange(item.id)}
              >
                <Icon className="mr-3 h-4 w-4" />
                {item.label}
              </Button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
};