'use client';

import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Progress,
} from '@app/ui';
import { AuthWrapper } from '@/components/auth-wrapper';
import { DashboardLayout } from '@/components/dashboard-layout';
import { useAuth } from '@app/utils/auth';
import {
  Activity,
  DollarSign,
  Settings,
  TrendingUp,
  Users,
} from 'lucide-react';
import Link from 'next/link';

function DashboardContent() {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <DashboardLayout user={user} onLogout={logout}>
      <div className="space-y-4 sm:space-y-6">
        {/* Welcome Header */}
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
            Welcome back, {user.firstName || 'User'}!
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
            Here's an overview of your activity and projects.
          </p>
        </div>

        {/* Quick Stats - Mobile optimized grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <Card className="dark:bg-gray-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Projects
              </CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">
                +2 from last month
              </p>
            </CardContent>
          </Card>

          <Card className="dark:bg-gray-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Active Users
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24</div>
              <p className="text-xs text-muted-foreground">+4 new this week</p>
            </CardContent>
          </Card>

          <Card className="dark:bg-gray-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$12,450</div>
              <p className="text-xs text-muted-foreground">
                +18% from last month
              </p>
            </CardContent>
          </Card>

          <Card className="dark:bg-gray-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Growth Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+23%</div>
              <p className="text-xs text-muted-foreground">Monthly growth</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity - Mobile optimized */}
        <Card className="dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="text-lg sm:text-xl">
              Recent Activity
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">
              Latest updates from your projects
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Activity 1 */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg dark:border-gray-700 space-y-3 sm:space-y-0">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center flex-shrink-0">
                    <Activity className="w-5 h-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-medium text-gray-900 dark:text-white">
                      New project created
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Marketing Campaign Q1 • 2 hours ago
                    </p>
                  </div>
                </div>
                <Badge
                  variant="secondary"
                  className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
                >
                  Completed
                </Badge>
              </div>

              {/* Activity 2 */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg dark:border-gray-700 space-y-3 sm:space-y-0">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-medium text-gray-900 dark:text-white">
                      Team member added
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Sarah Johnson joined Development Team • 1 day ago
                    </p>
                  </div>
                </div>
                <Badge
                  variant="secondary"
                  className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400"
                >
                  Team Update
                </Badge>
              </div>

              {/* Activity 3 */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg dark:border-gray-700 space-y-3 sm:space-y-0">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center flex-shrink-0">
                    <Settings className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-medium text-gray-900 dark:text-white">
                      Settings updated
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      API limits increased • 3 days ago
                    </p>
                  </div>
                </div>
                <Badge
                  variant="secondary"
                  className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400"
                >
                  Configuration
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Project Progress */}
        <Card className="dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="text-lg sm:text-xl">
              Project Progress
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">
              Track your active projects
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Website Redesign</span>
                  <span className="text-sm text-gray-500">75%</span>
                </div>
                <Progress value={75} className="h-2" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Mobile App</span>
                  <span className="text-sm text-gray-500">40%</span>
                </div>
                <Progress value={40} className="h-2" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">API Integration</span>
                  <span className="text-sm text-gray-500">90%</span>
                </div>
                <Progress value={90} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions - Mobile optimized */}
        <Card className="dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="text-lg sm:text-xl">Quick Actions</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">
              Common tasks and next steps
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Button
                asChild
                className="h-auto p-4 bg-blue-600 hover:bg-blue-700"
              >
                <Link
                  href="/settings"
                  className="flex flex-col items-center space-y-2"
                >
                  <Settings className="w-6 h-6" />
                  <span className="text-center">Manage Settings</span>
                </Link>
              </Button>
              <Button variant="outline" asChild className="h-auto p-4">
                <Link
                  href="/profile"
                  className="flex flex-col items-center space-y-2"
                >
                  <Users className="w-6 h-6" />
                  <span className="text-center">View Profile</span>
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

export default function DashboardPage() {
  const { user, loading } = useAuth();

  return (
    <AuthWrapper user={user} loading={loading}>
      <DashboardContent />
    </AuthWrapper>
  );
}
