import { Save } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Settings</h1>
      </div>

      <div className="bg-white rounded-lg border overflow-hidden mb-6">
        <div className="p-6 border-b">
          <h2 className="text-lg font-medium">General Settings</h2>
          <p className="text-sm text-gray-500">
            Configure general system settings
          </p>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label
              htmlFor="companyName"
              className="block text-sm font-medium mb-1"
            >
              Company Name
            </label>
            <input
              id="companyName"
              type="text"
              defaultValue="National Ag Finance"
              className="w-full max-w-md border rounded-md px-3 py-2"
            />
          </div>
          <div>
            <label
              htmlFor="contactEmail"
              className="block text-sm font-medium mb-1"
            >
              Contact Email
            </label>
            <input
              id="contactEmail"
              type="email"
              defaultValue="contact@nationalagfinance.com"
              className="w-full max-w-md border rounded-md px-3 py-2"
            />
          </div>
          <div>
            <label
              htmlFor="supportPhone"
              className="block text-sm font-medium mb-1"
            >
              Support Phone
            </label>
            <input
              id="supportPhone"
              type="tel"
              defaultValue="(970) 308-6072"
              className="w-full max-w-md border rounded-md px-3 py-2"
            />
          </div>
          <div>
            <label
              htmlFor="defaultCurrency"
              className="block text-sm font-medium mb-1"
            >
              Default Currency
            </label>
            <select
              id="defaultCurrency"
              className="w-full max-w-md border rounded-md px-3 py-2"
            >
              <option value="USD">USD - US Dollar</option>
              <option value="CAD">CAD - Canadian Dollar</option>
              <option value="EUR">EUR - Euro</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="timeZone"
              className="block text-sm font-medium mb-1"
            >
              Time Zone
            </label>
            <select
              id="timeZone"
              className="w-full max-w-md border rounded-md px-3 py-2"
            >
              <option value="America/Denver">Mountain Time (MT)</option>
              <option value="America/Chicago">Central Time (CT)</option>
              <option value="America/New_York">Eastern Time (ET)</option>
              <option value="America/Los_Angeles">Pacific Time (PT)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border overflow-hidden mb-6">
        <div className="p-6 border-b">
          <h2 className="text-lg font-medium">Notification Settings</h2>
          <p className="text-sm text-gray-500">
            Configure email and system notifications
          </p>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between max-w-md">
            <div>
              <h3 className="font-medium">Email Notifications</h3>
              <p className="text-sm text-gray-500">
                Receive email notifications for important events
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600" />
            </label>
          </div>
          <div className="flex items-center justify-between max-w-md">
            <div>
              <h3 className="font-medium">New Application Alerts</h3>
              <p className="text-sm text-gray-500">
                Get notified when new loan applications are submitted
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600" />
            </label>
          </div>
          <div className="flex items-center justify-between max-w-md">
            <div>
              <h3 className="font-medium">Status Change Notifications</h3>
              <p className="text-sm text-gray-500">
                Get notified when loan statuses change
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600" />
            </label>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border overflow-hidden">
        <div className="p-6 border-b">
          <h2 className="text-lg font-medium">API Integration</h2>
          <p className="text-sm text-gray-500">
            Configure Compeer API settings
          </p>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label
              htmlFor="compeerPartnerId"
              className="block text-sm font-medium mb-1"
            >
              Compeer Partner ID
            </label>
            <input
              id="compeerPartnerId"
              type="text"
              defaultValue="NAF-12345"
              className="w-full max-w-md border rounded-md px-3 py-2"
            />
          </div>
          <div>
            <label htmlFor="apiKey" className="block text-sm font-medium mb-1">
              API Key
            </label>
            <div className="flex max-w-md">
              <input
                id="apiKey"
                type="password"
                defaultValue="••••••••••••••••"
                className="flex-1 border rounded-l-md px-3 py-2"
              />
              <button
                type="button"
                className="bg-gray-100 border border-l-0 rounded-r-md px-3 py-2 text-sm"
              >
                Show
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Last updated: May 10, 2025
            </p>
          </div>
          <div>
            <label
              htmlFor="apiEnvironment"
              className="block text-sm font-medium mb-1"
            >
              API Environment
            </label>
            <select
              id="apiEnvironment"
              className="w-full max-w-md border rounded-md px-3 py-2"
            >
              <option value="production">Production</option>
              <option value="sandbox">Sandbox</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <button
          type="button"
          className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md text-sm font-medium inline-flex items-center"
        >
          <Save className="h-4 w-4 mr-2" />
          Save Settings
        </button>
      </div>
    </div>
  );
}
