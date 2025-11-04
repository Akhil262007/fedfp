import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Shield, 
  GraduationCap, 
  UserCog, 
  Users 
} from 'lucide-react';

interface RoleSelectorProps {
  onRoleSelect: (role: string, name: string) => void;
}

const roles = [
  {
    id: 'admin',
    title: 'Administrator',
    description: 'Configure ERP settings, manage user roles, and oversee system operations',
    icon: Shield,
    userName: 'Dr. Sarah Johnson',
    color: 'text-primary',
  },
  {
    id: 'teacher',
    title: 'Teacher',
    description: 'Manage student records, grade assignments, and schedule classes',
    icon: Users,
    userName: 'Prof. Michael Chen',
    color: 'text-success',
  },
  {
    id: 'student',
    title: 'Student',
    description: 'Access academic records, track attendance, and interact with teachers',
    icon: GraduationCap,
    userName: 'Emily Rodriguez',
    color: 'text-warning',
  },
  {
    id: 'administrator',
    title: 'Staff Administrator',
    description: 'Oversee institutional operations, manage resources, and generate reports',
    icon: UserCog,
    userName: 'James Wilson',
    color: 'text-accent',
  },
];

export const RoleSelector = ({ onRoleSelect }: RoleSelectorProps) => {
  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-6">
      <div className="w-full max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-primary-foreground mb-4">
            KL ERP - University Management System
          </h1>
          <p className="text-xl text-primary-foreground/80 mb-2">
            Streamlined institution management for modern education
          </p>
          <p className="text-primary-foreground/60">
            Select your role to access the system
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <Card 
                key={role.id} 
                className="bg-card/95 backdrop-blur-sm border-primary/20 shadow-card hover:shadow-hover transition-all duration-300 hover:scale-105 cursor-pointer flex flex-col h-full"
                onClick={() => onRoleSelect(role.id, role.userName)}
              >
                <CardHeader className="text-center flex-shrink-0">
                  <div className={`mx-auto mb-4 w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center ${role.color}`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-lg font-semibold text-foreground">
                    {role.title}
                  </CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">
                    Login as {role.userName}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col flex-grow">
                  <p className="text-sm text-muted-foreground text-center mb-4 flex-grow">
                    {role.description}
                  </p>
                  <Button 
                    className="w-full bg-primary hover:bg-primary-hover mt-auto"
                    onClick={(e) => {
                      e.stopPropagation();
                      console.log('Button clicked for role:', role.id);
                      onRoleSelect(role.id, role.userName);
                    }}
                  >
                    Access Portal
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-12 text-primary-foreground/60">
          <p className="text-sm">
            Demo Environment • All data is simulated for demonstration purposes
          </p>
        </div>
      </div>
    </div>
  );
};