'use client';

import {
  Activity,
  BarChart3,
  DollarSign,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { DashboardChart } from '../components/dashboard-chart';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
          <button
            type="button"
            className={`px-4 py-1.5 text-sm font-medium rounded-md ${
              activeTab === 'overview' ? 'bg-white shadow-sm' : 'text-gray-600'
            }`}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button
            type="button"
            className={`px-4 py-1.5 text-sm font-medium rounded-md ${
              activeTab === 'analytics' ? 'bg-white shadow-sm' : 'text-gray-600'
            }`}
            onClick={() => setActiveTab('analytics')}
          >
            Analytics
          </button>
          <button
            type="button"
            className={`px-4 py-1.5 text-sm font-medium rounded-md ${
              activeTab === 'reports' ? 'bg-white shadow-sm' : 'text-gray-600'
            }`}
            onClick={() => setActiveTab('reports')}
          >
            Reports
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-lg border p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500">Total Revenue</p>
              <h3 className="text-2xl font-bold mt-1">$124.5K</h3>
              <p className="text-xs text-gray-500 mt-1">
                +20.1% from last month
              </p>
            </div>
            <DollarSign className="h-5 w-5 text-gray-400" />
          </div>
        </div>

        <div className="bg-white rounded-lg border p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500">Active Users</p>
              <h3 className="text-2xl font-bold mt-1">2,453</h3>
              <p className="text-xs text-gray-500 mt-1">+183 new this month</p>
            </div>
            <Users className="h-5 w-5 text-gray-400" />
          </div>
        </div>

        <div className="bg-white rounded-lg border p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Active Projects
              </p>
              <h3 className="text-2xl font-bold mt-1">156</h3>
              <p className="text-xs text-gray-500 mt-1">
                12 completed this week
              </p>
            </div>
            <Activity className="h-5 w-5 text-gray-400" />
          </div>
        </div>

        <div className="bg-white rounded-lg border p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500">Growth Rate</p>
              <h3 className="text-2xl font-bold mt-1">+24%</h3>
              <p className="text-xs text-gray-500 mt-1">vs. previous quarter</p>
            </div>
            <TrendingUp className="h-5 w-5 text-gray-400" />
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-lg border p-6">
          <h3 className="text-lg font-medium mb-4">User Activity</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-600">
                  Daily Active Users
                </span>
                <span className="text-sm font-medium">892</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: '68%' }}
                />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-600">
                  Weekly Active Users
                </span>
                <span className="text-sm font-medium">1,854</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-600 h-2 rounded-full"
                  style={{ width: '85%' }}
                />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-600">
                  Monthly Active Users
                </span>
                <span className="text-sm font-medium">2,453</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-purple-600 h-2 rounded-full"
                  style={{ width: '95%' }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border p-6">
          <h3 className="text-lg font-medium mb-4">Recent Activity</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Users className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">New user registered</p>
                  <p className="text-xs text-gray-500">2 minutes ago</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <Activity className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Project completed</p>
                  <p className="text-xs text-gray-500">15 minutes ago</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <DollarSign className="w-4 h-4 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Payment received</p>
                  <p className="text-xs text-gray-500">1 hour ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white rounded-lg border p-6">
        <div>
          <h3 className="text-lg font-medium">Revenue Analytics</h3>
          <p className="text-sm text-gray-500">
            Monthly revenue and growth trends
          </p>
        </div>
        <div className="mt-4">
          <DashboardChart />
        </div>
      </div>
    </div>
  );
}
