import {
  Mail,
  MoreHorizontal,
  PlusCircle,
  Search,
  UserCheck,
  UserX,
} from 'lucide-react';
import Link from 'next/link';

export default function UsersPage() {
  // Sample user data
  const users = [
    {
      id: 1,
      name: 'John Smith',
      email: 'john.smith@example.com',
      role: 'Admin',
      status: 'active',
      organization: 'Acme Corp',
      lastLogin: 'Today, 9:42 AM',
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah.j@example.com',
      role: 'Member',
      status: 'active',
      organization: 'TechStart Inc',
      lastLogin: 'Yesterday, 3:15 PM',
    },
    {
      id: 3,
      name: 'Mike Williams',
      email: 'mike.w@example.com',
      role: 'Viewer',
      status: 'inactive',
      organization: 'Innovation Labs',
      lastLogin: '3 days ago',
    },
    {
      id: 4,
      name: 'Emma Davis',
      email: 'emma.davis@example.com',
      role: 'Member',
      status: 'active',
      organization: 'Acme Corp',
      lastLogin: 'Today, 2:30 PM',
    },
    {
      id: 5,
      name: 'Robert Brown',
      email: 'robert.b@example.com',
      role: 'Owner',
      status: 'active',
      organization: 'StartupX',
      lastLogin: 'Just now',
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Users</h1>
        <Link
          href="/admin/users/new"
          className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md text-sm font-medium inline-flex items-center"
        >
          <PlusCircle className="h-4 w-4 mr-2" />
          Add User
        </Link>
      </div>

      <div className="bg-white rounded-lg border p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search users..."
              className="w-full pl-10 pr-4 py-2 border rounded-md text-sm"
            />
          </div>
          <div className="flex gap-2">
            <select className="border rounded-md px-3 py-2 text-sm bg-white">
              <option value="all">All Roles</option>
              <option value="owner">Owner</option>
              <option value="admin">Admin</option>
              <option value="member">Member</option>
              <option value="viewer">Viewer</option>
            </select>
            <select className="border rounded-md px-3 py-2 text-sm bg-white">
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="text-left py-3 px-4 font-medium text-sm">User</th>
              <th className="text-left py-3 px-4 font-medium text-sm">
                Organization
              </th>
              <th className="text-left py-3 px-4 font-medium text-sm">Role</th>
              <th className="text-left py-3 px-4 font-medium text-sm">
                Status
              </th>
              <th className="text-left py-3 px-4 font-medium text-sm">
                Last Login
              </th>
              <th className="text-left py-3 px-4 font-medium text-sm">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b hover:bg-gray-50">
                <td className="py-3 px-4 text-sm">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-xs font-medium text-blue-600">
                      {user.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </div>
                    <div>
                      <div className="font-medium">{user.name}</div>
                      <div className="text-gray-500 text-xs flex items-center gap-1">
                        <Mail className="h-3 w-3" />
                        {user.email}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4 text-sm text-gray-600">
                  {user.organization}
                </td>
                <td className="py-3 px-4 text-sm">
                  <span
                    className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      user.role === 'Owner'
                        ? 'bg-purple-100 text-purple-800'
                        : user.role === 'Admin'
                          ? 'bg-blue-100 text-blue-800'
                          : user.role === 'Member'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {user.role}
                  </span>
                </td>
                <td className="py-3 px-4 text-sm">
                  <div className="flex items-center gap-1">
                    {user.status === 'active' ? (
                      <>
                        <UserCheck className="h-4 w-4 text-green-500" />
                        <span className="text-green-600">Active</span>
                      </>
                    ) : (
                      <>
                        <UserX className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-500">Inactive</span>
                      </>
                    )}
                  </div>
                </td>
                <td className="py-3 px-4 text-sm text-gray-500">
                  {user.lastLogin}
                </td>
                <td className="py-3 px-4 text-sm">
                  <button
                    type="button"
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <MoreHorizontal className="h-5 w-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
