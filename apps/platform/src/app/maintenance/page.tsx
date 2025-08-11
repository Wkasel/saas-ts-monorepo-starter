'use client';

import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@app/ui';
import { Clock, Home, Settings } from 'lucide-react';
import Link from 'next/link';

export default function MaintenancePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <Settings className="w-8 h-8 text-orange-600 dark:text-orange-400 animate-spin" />
          </div>
          <CardTitle className="text-orange-600 dark:text-orange-400">
            Under Maintenance
          </CardTitle>
          <CardDescription>
            We're performing scheduled maintenance to improve your experience.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-4">
              <Clock className="w-4 h-4" />
              <span>Expected downtime: 30 minutes</span>
            </div>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-md p-4">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              <strong>What's happening:</strong> We're upgrading our systems to
              serve you better. All your data is safe and secure.
            </p>
          </div>

          <div className="space-y-2">
            <Button asChild className="w-full">
              <Link href="/dashboard">
                <Home className="w-4 h-4 mr-2" />
                Try Dashboard
              </Link>
            </Button>
            <Button
              variant="outline"
              onClick={() => window.location.reload()}
              className="w-full"
            >
              <Settings className="w-4 h-4 mr-2" />
              Refresh Page
            </Button>
          </div>

          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              For updates, follow us on{' '}
              <a
                href="https://twitter.com/NationalAgFinance"
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                @NationalAgFinance
              </a>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
