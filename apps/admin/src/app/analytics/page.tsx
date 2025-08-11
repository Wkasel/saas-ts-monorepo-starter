'use client';

import {
  ArrowDown,
  ArrowUp,
  BarChart3,
  Calendar,
  Download,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { DashboardChart } from '../../components/dashboard-chart';

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = useState('last30days');

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Analytics</h1>
        <div className="flex items-center gap-4">
          <select
            className="border rounded-lg px-4 py-2 text-sm bg-white"
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
          >
            <option value="today">Today</option>
            <option value="yesterday">Yesterday</option>
            <option value="last7days">Last 7 Days</option>
            <option value="last30days">Last 30 Days</option>
            <option value="last90days">Last 90 Days</option>
            <option value="custom">Custom Range</option>
          </select>
          <button
            type="button"
            className="px-4 py-2 border rounded-lg hover:bg-gray-50 flex items-center gap-2 text-sm"
          >
            <Download className="h-4 w-4" />
            Export
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg border p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-500">Total Revenue</p>
            <TrendingUp className="h-4 w-4 text-gray-400" />
          </div>
          <p className="text-2xl font-bold">$248,500</p>
          <div className="flex items-center gap-1 mt-2">
            <ArrowUp className="h-4 w-4 text-green-500" />
            <span className="text-sm text-green-600">+12.5%</span>
            <span className="text-sm text-gray-500">vs last period</span>
          </div>
        </div>

        <div className="bg-white rounded-lg border p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-500">New Users</p>
            <Users className="h-4 w-4 text-gray-400" />
          </div>
          <p className="text-2xl font-bold">1,245</p>
          <div className="flex items-center gap-1 mt-2">
            <ArrowUp className="h-4 w-4 text-green-500" />
            <span className="text-sm text-green-600">+8.3%</span>
            <span className="text-sm text-gray-500">vs last period</span>
          </div>
        </div>

        <div className="bg-white rounded-lg border p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-500">Conversion Rate</p>
            <BarChart3 className="h-4 w-4 text-gray-400" />
          </div>
          <p className="text-2xl font-bold">3.8%</p>
          <div className="flex items-center gap-1 mt-2">
            <ArrowDown className="h-4 w-4 text-red-500" />
            <span className="text-sm text-red-600">-0.5%</span>
            <span className="text-sm text-gray-500">vs last period</span>
          </div>
        </div>

        <div className="bg-white rounded-lg border p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-500">
              Avg Session Time
            </p>
            <Calendar className="h-4 w-4 text-gray-400" />
          </div>
          <p className="text-2xl font-bold">8m 42s</p>
          <div className="flex items-center gap-1 mt-2">
            <ArrowUp className="h-4 w-4 text-green-500" />
            <span className="text-sm text-green-600">+1m 15s</span>
            <span className="text-sm text-gray-500">vs last period</span>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-lg border p-6">
          <h3 className="text-lg font-medium mb-4">Revenue Trend</h3>
          <DashboardChart />
        </div>

        <div className="bg-white rounded-lg border p-6">
          <h3 className="text-lg font-medium mb-4">User Growth</h3>
          <DashboardChart />
        </div>
      </div>

      {/* User Engagement */}
      <div className="bg-white rounded-lg border p-6 mb-6">
        <h3 className="text-lg font-medium mb-4">User Engagement Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-sm text-gray-600 mb-2">Page Views</p>
            <p className="text-2xl font-bold mb-1">124,352</p>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full"
                style={{ width: '75%' }}
              />
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-2">Unique Visitors</p>
            <p className="text-2xl font-bold mb-1">45,821</p>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-600 h-2 rounded-full"
                style={{ width: '65%' }}
              />
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-2">Bounce Rate</p>
            <p className="text-2xl font-bold mb-1">32.4%</p>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-yellow-600 h-2 rounded-full"
                style={{ width: '32%' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Top Pages */}
      <div className="bg-white rounded-lg border overflow-hidden">
        <div className="p-6 border-b">
          <h3 className="text-lg font-medium">Top Pages</h3>
        </div>
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left py-3 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">
                Page
              </th>
              <th className="text-left py-3 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">
                Views
              </th>
              <th className="text-left py-3 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">
                Unique Visitors
              </th>
              <th className="text-left py-3 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">
                Avg. Time
              </th>
              <th className="text-left py-3 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">
                Bounce Rate
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {[
              {
                page: '/dashboard',
                views: '24,521',
                unique: '8,342',
                time: '5m 23s',
                bounce: '25.3%',
              },
              {
                page: '/projects',
                views: '18,342',
                unique: '6,521',
                time: '7m 45s',
                bounce: '18.2%',
              },
              {
                page: '/settings',
                views: '12,451',
                unique: '4,231',
                time: '3m 12s',
                bounce: '45.6%',
              },
              {
                page: '/profile',
                views: '9,823',
                unique: '3,542',
                time: '2m 45s',
                bounce: '52.1%',
              },
              {
                page: '/login',
                views: '8,542',
                unique: '2,831',
                time: '1m 23s',
                bounce: '72.3%',
              },
            ].map((item) => (
              <tr key={item.page} className="hover:bg-gray-50">
                <td className="py-4 px-6 text-sm font-medium text-gray-900">
                  {item.page}
                </td>
                <td className="py-4 px-6 text-sm text-gray-500">
                  {item.views}
                </td>
                <td className="py-4 px-6 text-sm text-gray-500">
                  {item.unique}
                </td>
                <td className="py-4 px-6 text-sm text-gray-500">{item.time}</td>
                <td className="py-4 px-6 text-sm text-gray-500">
                  {item.bounce}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
