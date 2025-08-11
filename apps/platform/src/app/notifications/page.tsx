'use client';

import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Switch,
} from '@app/ui';
import { AuthWrapper } from '@/components/auth-wrapper';
import { DashboardLayout } from '@/components/dashboard-layout';
import { useAuth } from '@app/utils/auth';
import {
  Bell,
  BellOff,
  CheckCircle,
  FileText,
  Info,
  Mail,
  Settings,
  Trash2,
  User,
  XCircle,
} from 'lucide-react';
import React, { useState } from 'react';

interface Notification {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  category: 'application' | 'system' | 'account' | 'document';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
  actionText?: string;
}

function NotificationsContent() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'all' | 'unread' | 'settings'>(
    'all',
  );
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'success',
      category: 'application',
      title: 'Application Approved',
      message:
        'Your loan application APP-001 has been approved for $150,000. Next steps will be sent via email.',
      timestamp: '2024-01-15T10:30:00Z',
      read: false,
      actionUrl: '/loans/APP-001',
      actionText: 'View Application',
    },
    {
      id: '2',
      type: 'info',
      category: 'document',
      title: 'Document Upload Required',
      message:
        'Please upload your December 2023 bank statements to complete your application.',
      timestamp: '2024-01-14T15:45:00Z',
      read: false,
      actionUrl: '/documents',
      actionText: 'Upload Documents',
    },
    {
      id: '3',
      type: 'warning',
      category: 'document',
      title: 'Document Expires Soon',
      message:
        'Your farm insurance certificate expires on January 20, 2024. Please upload an updated version.',
      timestamp: '2024-01-13T09:15:00Z',
      read: true,
      actionUrl: '/documents',
      actionText: 'Update Document',
    },
    {
      id: '4',
      type: 'info',
      category: 'system',
      title: 'System Maintenance',
      message:
        'Scheduled maintenance will occur on January 20th from 2-4 AM CT. Services may be temporarily unavailable.',
      timestamp: '2024-01-12T16:00:00Z',
      read: true,
    },
    {
      id: '5',
      type: 'success',
      category: 'account',
      title: 'Profile Updated',
      message: 'Your profile information has been successfully updated.',
      timestamp: '2024-01-12T11:20:00Z',
      read: true,
    },
    {
      id: '6',
      type: 'error',
      category: 'application',
      title: 'Application Issue',
      message:
        'There was an issue processing your co-applicant information. Please review and resubmit.',
      timestamp: '2024-01-11T14:30:00Z',
      read: true,
      actionUrl: '/loan-apply',
      actionText: 'Review Application',
    },
  ]);

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    applicationUpdates: true,
    documentReminders: true,
    systemAnnouncements: true,
    marketingEmails: false,
    smsNotifications: false,
  });

  if (!user) return null;

  const filteredNotifications = notifications.filter((notification) => {
    if (activeTab === 'unread') return !notification.read;
    if (activeTab === 'all') return true;
    return true;
  });

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'error':
        return <XCircle className="w-5 h-5 text-red-600" />;
      case 'warning':
        return <Info className="w-5 h-5 text-orange-600" />;
      default:
        return <Info className="w-5 h-5 text-blue-600" />;
    }
  };

  const getCategoryIcon = (category: Notification['category']) => {
    switch (category) {
      case 'application':
        return <FileText className="w-4 h-4" />;
      case 'document':
        return <FileText className="w-4 h-4" />;
      case 'account':
        return <User className="w-4 h-4" />;
      default:
        return <Settings className="w-4 h-4" />;
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60 * 60),
    );

    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 48) return 'Yesterday';
    return date.toLocaleDateString();
  };

  const updateNotificationSetting = (
    key: keyof typeof notificationSettings,
    value: boolean,
  ) => {
    setNotificationSettings((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <DashboardLayout user={user} onLogout={logout}>
      <div className="space-y-6 max-w-4xl">
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
            Notifications
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
            Stay updated on your applications and account activity
          </p>
        </div>

        {/* Notification Tabs */}
        <div className="flex items-center justify-between">
          <div className="flex space-x-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                activeTab === 'all'
                  ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              All ({notifications.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('unread')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors flex items-center gap-2 ${
                activeTab === 'unread'
                  ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              Unread ({unreadCount})
              {unreadCount > 0 && (
                <Badge className="bg-red-500 text-white text-xs px-1 py-0 min-w-0 h-4">
                  {unreadCount}
                </Badge>
              )}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('settings')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                activeTab === 'settings'
                  ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              Settings
            </button>
          </div>

          {activeTab !== 'settings' && unreadCount > 0 && (
            <Button variant="outline" size="sm" onClick={markAllAsRead}>
              Mark All Read
            </Button>
          )}
        </div>

        {/* Notifications List */}
        {activeTab !== 'settings' && (
          <div className="space-y-3">
            {filteredNotifications.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12">
                  <BellOff className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                    No notifications
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {activeTab === 'unread'
                      ? "You're all caught up! No unread notifications."
                      : "You'll see notifications here when there are updates."}
                  </p>
                </CardContent>
              </Card>
            ) : (
              filteredNotifications.map((notification) => (
                <Card
                  key={notification.id}
                  className={`${!notification.read ? 'border-l-4 border-l-blue-500 bg-blue-50/30 dark:bg-blue-900/10' : ''}`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 mt-1">
                        {getNotificationIcon(notification.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                              {notification.title}
                            </h3>
                            {!notification.read && (
                              <div className="w-2 h-2 bg-blue-500 rounded-full" />
                            )}
                          </div>
                          <div className="flex items-center gap-2 ml-4">
                            <div className="flex items-center gap-1 text-xs text-gray-500">
                              {getCategoryIcon(notification.category)}
                              <span className="capitalize">
                                {notification.category}
                              </span>
                            </div>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                          {notification.message}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500">
                            {formatTimestamp(notification.timestamp)}
                          </span>
                          <div className="flex items-center gap-2">
                            {notification.actionUrl && (
                              <Button variant="outline" size="sm" asChild>
                                <a href={notification.actionUrl}>
                                  {notification.actionText || 'View'}
                                </a>
                              </Button>
                            )}
                            {!notification.read && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => markAsRead(notification.id)}
                              >
                                Mark Read
                              </Button>
                            )}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() =>
                                deleteNotification(notification.id)
                              }
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5" />
                  Notification Preferences
                </CardTitle>
                <CardDescription>
                  Choose how and when you want to receive notifications
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">
                        Email Notifications
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Receive notifications via email
                      </p>
                    </div>
                    <Switch
                      checked={notificationSettings.emailNotifications}
                      onCheckedChange={(checked) =>
                        updateNotificationSetting('emailNotifications', checked)
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">
                        SMS Notifications
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Receive urgent notifications via text message
                      </p>
                    </div>
                    <Switch
                      checked={notificationSettings.smsNotifications}
                      onCheckedChange={(checked) =>
                        updateNotificationSetting('smsNotifications', checked)
                      }
                    />
                  </div>
                </div>

                <hr className="border-gray-200 dark:border-gray-700" />

                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                    Notification Types
                  </h3>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">
                        Application Updates
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Status changes, approvals, and application progress
                      </p>
                    </div>
                    <Switch
                      checked={notificationSettings.applicationUpdates}
                      onCheckedChange={(checked) =>
                        updateNotificationSetting('applicationUpdates', checked)
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">
                        Document Reminders
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Upload requirements and expiration notices
                      </p>
                    </div>
                    <Switch
                      checked={notificationSettings.documentReminders}
                      onCheckedChange={(checked) =>
                        updateNotificationSetting('documentReminders', checked)
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">
                        System Announcements
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Maintenance notices and platform updates
                      </p>
                    </div>
                    <Switch
                      checked={notificationSettings.systemAnnouncements}
                      onCheckedChange={(checked) =>
                        updateNotificationSetting(
                          'systemAnnouncements',
                          checked,
                        )
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">
                        Marketing Emails
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Product updates, tips, and promotional content
                      </p>
                    </div>
                    <Switch
                      checked={notificationSettings.marketingEmails}
                      onCheckedChange={(checked) =>
                        updateNotificationSetting('marketingEmails', checked)
                      }
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button className="bg-naf-blue hover:bg-naf-navy">
                    Save Preferences
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="w-5 h-5" />
                  Email Frequency
                </CardTitle>
                <CardDescription>
                  Choose how often you receive email digests
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <label className="flex items-center space-x-3">
                    <input
                      type="radio"
                      name="emailFrequency"
                      value="immediate"
                      defaultChecked
                      className="text-blue-600"
                    />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        Immediate
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Receive emails as notifications occur
                      </p>
                    </div>
                  </label>
                  <label className="flex items-center space-x-3">
                    <input
                      type="radio"
                      name="emailFrequency"
                      value="daily"
                      className="text-blue-600"
                    />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        Daily Digest
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        One email per day with all notifications
                      </p>
                    </div>
                  </label>
                  <label className="flex items-center space-x-3">
                    <input
                      type="radio"
                      name="emailFrequency"
                      value="weekly"
                      className="text-blue-600"
                    />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        Weekly Summary
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        One email per week with a summary
                      </p>
                    </div>
                  </label>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

export default function NotificationsPage() {
  const { user, loading } = useAuth();

  return (
    <AuthWrapper user={user} loading={loading}>
      <NotificationsContent />
    </AuthWrapper>
  );
}
