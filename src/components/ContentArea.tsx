import { DashboardCards } from './DashboardCards';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Calendar,
  Clock,
  BookOpen,
  Users,
  FileText,
  TrendingUp,
  Plus
} from 'lucide-react';

interface ContentAreaProps {
  activeSection: string;
  userRole: string;
}

export const ContentArea = ({ activeSection, userRole }: ContentAreaProps) => {
  if (activeSection === 'dashboard') {
    return (
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="bg-gradient-hero rounded-lg p-6 text-primary-foreground">
          <h2 className="text-2xl font-bold mb-2">
            Welcome back! 
          </h2>
          <p className="text-primary-foreground/80">
            Here's what's happening with your {userRole === 'admin' ? 'institution' : userRole === 'teacher' ? 'classes' : userRole === 'student' ? 'studies' : 'operations'} today.
          </p>
        </div>

        {/* Dashboard Cards */}
        <DashboardCards userRole={userRole} />

        {/* Quick Actions & Recent Activity */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <Card className="lg:col-span-1 shadow-card">
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
              <CardDescription>Frequently used features</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {userRole === 'teacher' && (
                <>
                  <Button variant="outline" className="w-full justify-start">
                    <Plus className="mr-2 h-4 w-4" />
                    Create Assignment
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Users className="mr-2 h-4 w-4" />
                    Take Attendance
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <FileText className="mr-2 h-4 w-4" />
                    Grade Submissions
                  </Button>
                </>
              )}
              {userRole === 'student' && (
                <>
                  <Button variant="outline" className="w-full justify-start">
                    <BookOpen className="mr-2 h-4 w-4" />
                    View Assignments
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Calendar className="mr-2 h-4 w-4" />
                    Check Schedule
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <FileText className="mr-2 h-4 w-4" />
                    Download Transcripts
                  </Button>
                </>
              )}
              {userRole === 'admin' && (
                <>
                  <Button variant="outline" className="w-full justify-start">
                    <Users className="mr-2 h-4 w-4" />
                    Manage Users
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <TrendingUp className="mr-2 h-4 w-4" />
                    View Reports
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <FileText className="mr-2 h-4 w-4" />
                    System Backup
                  </Button>
                </>
              )}
              {userRole === 'administrator' && (
                <>
                  <Button variant="outline" className="w-full justify-start">
                    <FileText className="mr-2 h-4 w-4" />
                    Generate Reports
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Calendar className="mr-2 h-4 w-4" />
                    Schedule Events
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Resources
                  </Button>
                </>
              )}
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="lg:col-span-2 shadow-card">
            <CardHeader>
              <CardTitle className="text-lg">Recent Activity</CardTitle>
              <CardDescription>Latest updates and notifications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start space-x-3 p-3 rounded-lg bg-secondary/50">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">New student enrollment completed</p>
                    <p className="text-xs text-muted-foreground">Emily Johnson joined Computer Science batch</p>
                    <div className="flex items-center mt-1">
                      <Clock className="h-3 w-3 text-muted-foreground mr-1" />
                      <span className="text-xs text-muted-foreground">2 hours ago</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 p-3 rounded-lg bg-secondary/50">
                  <div className="w-2 h-2 bg-success rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Assignment submission reminder</p>
                    <p className="text-xs text-muted-foreground">Database Systems project due tomorrow</p>
                    <div className="flex items-center mt-1">
                      <Clock className="h-3 w-3 text-muted-foreground mr-1" />
                      <span className="text-xs text-muted-foreground">4 hours ago</span>
                      <Badge variant="secondary" className="ml-2 text-xs">Pending</Badge>
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3 rounded-lg bg-secondary/50">
                  <div className="w-2 h-2 bg-warning rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Grade entry completed</p>
                    <p className="text-xs text-muted-foreground">Mathematics midterm grades published</p>
                    <div className="flex items-center mt-1">
                      <Clock className="h-3 w-3 text-muted-foreground mr-1" />
                      <span className="text-xs text-muted-foreground">1 day ago</span>
                      <Badge variant="outline" className="ml-2 text-xs">Completed</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Placeholder content for other sections
  return (
    <div className="space-y-6">
      <div className="bg-gradient-card rounded-lg p-8 shadow-card">
        <h2 className="text-2xl font-bold text-foreground mb-4 capitalize">
          {activeSection.replace(/([A-Z])/g, ' $1').trim()}
        </h2>
        <p className="text-muted-foreground mb-6">
          This section is under development. The {activeSection} functionality will include comprehensive tools for managing {activeSection.toLowerCase()} related activities.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="bg-secondary/20 shadow-card">
              <CardHeader>
                <CardTitle className="text-base">Feature {i}</CardTitle>
                <CardDescription>
                  Coming soon - Advanced {activeSection} management tools
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" disabled className="w-full">
                  Under Development
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};