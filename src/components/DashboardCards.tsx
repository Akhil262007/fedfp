import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  UserCheck,
  TrendingUp,
  Calendar,
  FileText,
  DollarSign
} from 'lucide-react';

interface DashboardCardsProps {
  userRole: string;
}

const dashboardData = {
  admin: [
    { title: 'Total Students', value: '2,486', icon: GraduationCap, trend: '+12%', color: 'text-primary' },
    { title: 'Faculty Members', value: '156', icon: Users, trend: '+3%', color: 'text-success' },
    { title: 'Active Courses', value: '89', icon: BookOpen, trend: '+8%', color: 'text-warning' },
    { title: 'Today\'s Attendance', value: '92%', icon: UserCheck, trend: '+2%', color: 'text-accent' },
  ],
  teacher: [
    { title: 'My Students', value: '128', icon: GraduationCap, trend: '+5%', color: 'text-primary' },
    { title: 'Active Courses', value: '6', icon: BookOpen, trend: '0%', color: 'text-success' },
    { title: 'Classes This Week', value: '18', icon: Calendar, trend: '+2%', color: 'text-warning' },
    { title: 'Pending Grades', value: '23', icon: FileText, trend: '-15%', color: 'text-accent' },
  ],
  student: [
    { title: 'Enrolled Courses', value: '8', icon: BookOpen, trend: '0%', color: 'text-primary' },
    { title: 'Attendance Rate', value: '95%', icon: UserCheck, trend: '+3%', color: 'text-success' },
    { title: 'Upcoming Exams', value: '4', icon: FileText, trend: '+1%', color: 'text-warning' },
    { title: 'Current GPA', value: '3.8', icon: TrendingUp, trend: '+0.2', color: 'text-accent' },
  ],
  administrator: [
    { title: 'Monthly Revenue', value: '$24,680', icon: DollarSign, trend: '+8%', color: 'text-primary' },
    { title: 'Pending Fees', value: '$12,340', icon: FileText, trend: '-12%', color: 'text-success' },
    { title: 'Transport Routes', value: '12', icon: Calendar, trend: '0%', color: 'text-warning' },
    { title: 'Facility Usage', value: '87%', icon: TrendingUp, trend: '+5%', color: 'text-accent' },
  ],
};

export const DashboardCards = ({ userRole }: DashboardCardsProps) => {
  const cards = dashboardData[userRole as keyof typeof dashboardData] || dashboardData.student;

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <Card key={index} className="bg-gradient-card shadow-card hover:shadow-hover transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {card.title}
              </CardTitle>
              <Icon className={`h-5 w-5 ${card.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{card.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className={card.trend.startsWith('+') ? 'text-success' : card.trend.startsWith('-') ? 'text-destructive' : 'text-muted-foreground'}>
                  {card.trend}
                </span>
                {' '}from last month
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};