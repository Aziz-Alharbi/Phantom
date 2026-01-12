import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { 
  Settings, 
  Eye, 
  EyeOff, 
  Shield,
  Save,
  Users,
  Lock,
  Navigation,
  Plus,
  Trash2,
  UserPlus,
  CheckCircle2,
  XCircle,
  Edit2,
  Key,
  AlertCircle
} from 'lucide-react';
import { toast } from 'sonner';

interface StaffAccount {
  id: string;
  employeeId: string;
  name: string;
  role: string;
  status: 'active' | 'disabled';
  createdDate: string;
  lastLogin: string;
}

interface Permission {
  id: string;
  name: string;
  description: string;
  category: 'operational' | 'management' | 'financial';
}

interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  color: string;
  isSystem: boolean;
}

interface NavigationPage {
  id: string;
  name: string;
  description: string;
  category: 'core' | 'management' | 'financial' | 'system';
}

type TabType = 'accounts' | 'roles' | 'navigation';

export function StaffAccessSettings() {
  const [activeTab, setActiveTab] = useState<TabType>('accounts');
  const [showAddStaff, setShowAddStaff] = useState(false);
  const [showAddRole, setShowAddRole] = useState(false);

  // Staff Accounts State
  const [staffAccounts, setStaffAccounts] = useState<StaffAccount[]>([
    { id: '1', employeeId: 'EMP001', name: 'Sarah Johnson', role: 'Receptionist', status: 'active', createdDate: '2026-01-01', lastLogin: '2 hours ago' },
    { id: '2', employeeId: 'EMP002', name: 'Maria Garcia', role: 'Housekeeping', status: 'active', createdDate: '2026-01-02', lastLogin: '30 mins ago' },
    { id: '3', employeeId: 'EMP003', name: 'John Smith', role: 'Maintenance', status: 'active', createdDate: '2026-01-03', lastLogin: '1 hour ago' },
    { id: '4', employeeId: 'EMP004', name: 'Lisa Chen', role: 'Receptionist', status: 'disabled', createdDate: '2025-12-15', lastLogin: '5 days ago' },
  ]);

  const [newStaff, setNewStaff] = useState({
    employeeId: '',
    name: '',
    password: '',
    role: 'Housekeeping'
  });

  // Roles & Permissions State
  const [roles, setRoles] = useState<Role[]>([
    {
      id: 'housekeeping',
      name: 'Housekeeping',
      description: 'Room cleaning and maintenance staff',
      permissions: ['view_tasks', 'update_room_status', 'add_notes', 'create_maintenance'],
      color: 'bg-purple-100 text-purple-700',
      isSystem: true
    },
    {
      id: 'maintenance',
      name: 'Maintenance',
      description: 'Facility maintenance and repair staff',
      permissions: ['view_tasks', 'view_maintenance', 'update_maintenance', 'add_notes'],
      color: 'bg-orange-100 text-orange-700',
      isSystem: true
    },
    {
      id: 'receptionist',
      name: 'Receptionist',
      description: 'Front desk staff with booking access',
      permissions: ['view_bookings', 'create_bookings', 'view_guests', 'view_rooms', 'check_in', 'check_out'],
      color: 'bg-blue-100 text-blue-700',
      isSystem: true
    },
    {
      id: 'manager',
      name: 'Manager',
      description: 'Hotel manager with extended access',
      permissions: ['view_tasks', 'update_room_status', 'view_bookings', 'create_bookings', 'view_guests', 'view_rooms', 'view_reports', 'view_maintenance'],
      color: 'bg-green-100 text-green-700',
      isSystem: true
    },
  ]);

  const [permissions] = useState<Permission[]>([
    // Operational Permissions
    { id: 'view_tasks', name: 'View Tasks', description: 'View assigned housekeeping tasks', category: 'operational' },
    { id: 'update_room_status', name: 'Update Room Status', description: 'Change room cleaning status (Clean, Dirty, In Progress)', category: 'operational' },
    { id: 'add_notes', name: 'Add Notes', description: 'Add notes and comments to rooms', category: 'operational' },
    { id: 'create_maintenance', name: 'Create Maintenance Requests', description: 'Submit maintenance issues', category: 'operational' },
    { id: 'view_rooms', name: 'View Rooms', description: 'View room list and details', category: 'operational' },
    { id: 'check_in', name: 'Check-In Guests', description: 'Process guest check-ins', category: 'operational' },
    { id: 'check_out', name: 'Check-Out Guests', description: 'Process guest check-outs', category: 'operational' },
    
    // Management Permissions
    { id: 'view_bookings', name: 'View Bookings', description: 'View reservation list', category: 'management' },
    { id: 'create_bookings', name: 'Create Bookings', description: 'Create new reservations', category: 'management' },
    { id: 'view_guests', name: 'View Guests', description: 'View guest information', category: 'management' },
    { id: 'view_maintenance', name: 'View Maintenance', description: 'View maintenance requests', category: 'management' },
    { id: 'update_maintenance', name: 'Update Maintenance', description: 'Update maintenance request status', category: 'management' },
    { id: 'view_staff', name: 'View Staff', description: 'View staff list', category: 'management' },
    
    // Financial Permissions (Restricted)
    { id: 'view_reports', name: 'View Reports', description: 'View analytics and reports', category: 'financial' },
    { id: 'view_pricing', name: 'View Pricing', description: 'View room pricing', category: 'financial' },
    { id: 'edit_pricing', name: 'Edit Pricing', description: 'Modify room rates', category: 'financial' },
  ]);

  const [newRole, setNewRole] = useState({
    name: '',
    description: '',
    permissions: [] as string[]
  });

  // Navigation Visibility State
  const [navigationPages, setNavigationPages] = useState<(NavigationPage & { visible: Record<string, boolean> })[]>([
    { id: 'dashboard', name: 'Dashboard', description: 'Overview and statistics', category: 'core', visible: { housekeeping: false, maintenance: false, receptionist: true, manager: true } },
    { id: 'rooms', name: 'Rooms', description: 'Room management', category: 'core', visible: { housekeeping: false, maintenance: false, receptionist: true, manager: true } },
    { id: 'bookings', name: 'Bookings', description: 'Booking management', category: 'core', visible: { housekeeping: false, maintenance: false, receptionist: true, manager: true } },
    { id: 'guests', name: 'Guests', description: 'Guest information', category: 'core', visible: { housekeeping: false, maintenance: false, receptionist: true, manager: true } },
    { id: 'floorplan', name: 'Floor Plan', description: 'Visual floor layout', category: 'management', visible: { housekeeping: false, maintenance: false, receptionist: true, manager: true } },
    { id: 'maintenance', name: 'Maintenance', description: 'Maintenance requests', category: 'management', visible: { housekeeping: false, maintenance: true, receptionist: false, manager: true } },
    { id: 'contracts', name: 'Contracts', description: 'Vendor contracts', category: 'management', visible: { housekeeping: false, maintenance: false, receptionist: false, manager: true } },
    { id: 'cameras', name: 'Camera Monitoring', description: 'Security cameras', category: 'management', visible: { housekeeping: false, maintenance: false, receptionist: false, manager: true } },
    { id: 'pricing', name: 'Pricing Management', description: 'Rate control', category: 'financial', visible: { housekeeping: false, maintenance: false, receptionist: false, manager: false } },
    { id: 'reports', name: 'Financial Reports', description: 'Analytics', category: 'financial', visible: { housekeeping: false, maintenance: false, receptionist: false, manager: true } },
  ]);

  // Staff Account Functions
  const handleAddStaff = () => {
    if (!newStaff.employeeId || !newStaff.name || !newStaff.password) {
      toast.error('Please fill in all required fields');
      return;
    }

    const account: StaffAccount = {
      id: `${Date.now()}`,
      employeeId: newStaff.employeeId,
      name: newStaff.name,
      role: newStaff.role,
      status: 'active',
      createdDate: new Date().toISOString().split('T')[0],
      lastLogin: 'Never'
    };

    setStaffAccounts([...staffAccounts, account]);
    setNewStaff({ employeeId: '', name: '', password: '', role: 'Housekeeping' });
    setShowAddStaff(false);
    toast.success(`Staff account created for ${newStaff.name}`);
  };

  const toggleStaffStatus = (id: string) => {
    setStaffAccounts(staffAccounts.map(staff => 
      staff.id === id 
        ? { ...staff, status: staff.status === 'active' ? 'disabled' : 'active' }
        : staff
    ));
    toast.success('Staff status updated');
  };

  const deleteStaff = (id: string) => {
    setStaffAccounts(staffAccounts.filter(staff => staff.id !== id));
    toast.success('Staff account deleted');
  };

  // Role & Permission Functions
  const toggleRolePermission = (roleId: string, permissionId: string) => {
    setRoles(roles.map(role => {
      if (role.id === roleId && !role.isSystem) {
        const hasPermission = role.permissions.includes(permissionId);
        return {
          ...role,
          permissions: hasPermission 
            ? role.permissions.filter(p => p !== permissionId)
            : [...role.permissions, permissionId]
        };
      }
      return role;
    }));
  };

  const handleAddRole = () => {
    if (!newRole.name || !newRole.description) {
      toast.error('Please fill in role name and description');
      return;
    }

    const role: Role = {
      id: newRole.name.toLowerCase().replace(/\s+/g, '_'),
      name: newRole.name,
      description: newRole.description,
      permissions: newRole.permissions,
      color: 'bg-indigo-100 text-indigo-700',
      isSystem: false
    };

    setRoles([...roles, role]);
    setNewRole({ name: '', description: '', permissions: [] });
    setShowAddRole(false);
    toast.success(`Role "${newRole.name}" created`);
  };

  const deleteRole = (roleId: string) => {
    const role = roles.find(r => r.id === roleId);
    if (role?.isSystem) {
      toast.error('Cannot delete system role');
      return;
    }
    setRoles(roles.filter(r => r.id !== roleId));
    toast.success('Role deleted');
  };

  // Navigation Visibility Functions
  const togglePageVisibility = (pageId: string, roleId: string) => {
    setNavigationPages(navigationPages.map(page => 
      page.id === pageId 
        ? { ...page, visible: { ...page.visible, [roleId]: !page.visible[roleId] } }
        : page
    ));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-neutral-900 mb-2">Staff Access Control</h1>
          <p className="text-neutral-600">Manage staff accounts, roles, and permissions</p>
        </div>
        <Badge className="bg-[#0F2A44]/10 text-[#0F2A44] hover:bg-[#0F2A44]/10">
          <Shield className="w-4 h-4 mr-2" />
          Owner Only
        </Badge>
      </div>

      {/* Tabs */}
      <div className="border-b border-neutral-200">
        <div className="flex gap-1">
          <button
            onClick={() => setActiveTab('accounts')}
            className={`
              px-6 py-3 font-medium transition-colors relative
              ${activeTab === 'accounts' 
                ? 'text-[#0F2A44]' 
                : 'text-neutral-600 hover:text-neutral-900'
              }
            `}
          >
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Staff Accounts
            </div>
            {activeTab === 'accounts' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0F2A44]"></div>
            )}
          </button>

          <button
            onClick={() => setActiveTab('roles')}
            className={`
              px-6 py-3 font-medium transition-colors relative
              ${activeTab === 'roles' 
                ? 'text-[#0F2A44]' 
                : 'text-neutral-600 hover:text-neutral-900'
              }
            `}
          >
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4" />
              Roles & Permissions
            </div>
            {activeTab === 'roles' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0F2A44]"></div>
            )}
          </button>

          <button
            onClick={() => setActiveTab('navigation')}
            className={`
              px-6 py-3 font-medium transition-colors relative
              ${activeTab === 'navigation' 
                ? 'text-[#0F2A44]' 
                : 'text-neutral-600 hover:text-neutral-900'
              }
            `}
          >
            <div className="flex items-center gap-2">
              <Navigation className="w-4 h-4" />
              Navigation Visibility
            </div>
            {activeTab === 'navigation' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0F2A44]"></div>
            )}
          </button>
        </div>
      </div>

      {/* Staff Accounts Tab */}
      {activeTab === 'accounts' && (
        <div className="space-y-6">
          {/* Info Card */}
          <Card className="p-6 bg-[#0F2A44]/5 border-[#0F2A44]/20">
            <div className="flex items-start gap-4">
              <div className="bg-[#0F2A44]/10 p-3 rounded-lg">
                <Users className="w-6 h-6 text-[#0F2A44]" />
              </div>
              <div className="flex-1">
                <h3 className="text-neutral-900 mb-2">Staff Account Management</h3>
                <p className="text-neutral-600">Create staff accounts using Employee ID and PIN/Password. No phone number required. Assign roles and enable/disable access as needed.</p>
              </div>
              <Button
                onClick={() => setShowAddStaff(!showAddStaff)}
                className="bg-[#0F2A44] hover:bg-[#1a3a5a]"
              >
                <UserPlus className="w-4 h-4 mr-2" />
                Add Staff
              </Button>
            </div>
          </Card>

          {/* Add Staff Form */}
          {showAddStaff && (
            <Card className="p-6 border-2 border-[#0F2A44]/20">
              <h3 className="text-neutral-900 mb-4">Create New Staff Account</h3>
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div>
                  <Label className="mb-2">Employee ID *</Label>
                  <Input
                    placeholder="EMP005"
                    value={newStaff.employeeId}
                    onChange={(e) => setNewStaff({ ...newStaff, employeeId: e.target.value })}
                  />
                </div>
                <div>
                  <Label className="mb-2">Full Name *</Label>
                  <Input
                    placeholder="John Doe"
                    value={newStaff.name}
                    onChange={(e) => setNewStaff({ ...newStaff, name: e.target.value })}
                  />
                </div>
                <div>
                  <Label className="mb-2">Password / PIN *</Label>
                  <Input
                    type="password"
                    placeholder="Enter password or 4-digit PIN"
                    value={newStaff.password}
                    onChange={(e) => setNewStaff({ ...newStaff, password: e.target.value })}
                  />
                </div>
                <div>
                  <Label className="mb-2">Role *</Label>
                  <select
                    className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F2A44]"
                    value={newStaff.role}
                    onChange={(e) => setNewStaff({ ...newStaff, role: e.target.value })}
                  >
                    {roles.map(role => (
                      <option key={role.id} value={role.name}>{role.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex gap-3">
                <Button onClick={handleAddStaff} className="bg-[#2E8B57] hover:bg-[#247a4a]">
                  <UserPlus className="w-4 h-4 mr-2" />
                  Create Account
                </Button>
                <Button variant="outline" onClick={() => setShowAddStaff(false)}>
                  Cancel
                </Button>
              </div>
            </Card>
          )}

          {/* Staff List */}
          <Card>
            <div className="p-6 border-b border-neutral-200">
              <h3 className="text-neutral-900">Staff Accounts ({staffAccounts.length})</h3>
            </div>
            <div className="divide-y divide-neutral-200">
              {staffAccounts.map((staff) => (
                <div key={staff.id} className="p-6 hover:bg-neutral-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        staff.status === 'active' ? 'bg-[#2E8B57]/10' : 'bg-neutral-200'
                      }`}>
                        <Users className={`w-6 h-6 ${
                          staff.status === 'active' ? 'text-[#2E8B57]' : 'text-neutral-500'
                        }`} />
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h4 className="text-neutral-900">{staff.name}</h4>
                          {staff.status === 'active' ? (
                            <Badge className="bg-[#2E8B57]/10 text-[#2E8B57] hover:bg-[#2E8B57]/10">
                              <CheckCircle2 className="w-3 h-3 mr-1" />
                              Active
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="text-neutral-600">
                              <XCircle className="w-3 h-3 mr-1" />
                              Disabled
                            </Badge>
                          )}
                          <Badge className={roles.find(r => r.name === staff.role)?.color || 'bg-neutral-100 text-neutral-700'}>
                            {staff.role}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-neutral-600">
                          <span className="flex items-center gap-1">
                            <Key className="w-4 h-4" />
                            {staff.employeeId}
                          </span>
                          <span>Created: {staff.createdDate}</span>
                          <span>Last login: {staff.lastLogin}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleStaffStatus(staff.id)}
                        className={staff.status === 'active' ? 'hover:border-[#C94C4C] hover:text-[#C94C4C]' : 'hover:border-[#2E8B57] hover:text-[#2E8B57]'}
                      >
                        {staff.status === 'active' ? 'Disable' : 'Enable'}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="hover:border-[#C94C4C] hover:text-[#C94C4C]"
                        onClick={() => deleteStaff(staff.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Summary Stats */}
          <div className="grid md:grid-cols-4 gap-4">
            <Card className="p-6">
              <p className="text-3xl text-neutral-900 mb-1">{staffAccounts.length}</p>
              <p className="text-neutral-600">Total Staff</p>
            </Card>
            <Card className="p-6">
              <p className="text-3xl text-[#2E8B57] mb-1">
                {staffAccounts.filter(s => s.status === 'active').length}
              </p>
              <p className="text-neutral-600">Active</p>
            </Card>
            <Card className="p-6">
              <p className="text-3xl text-neutral-600 mb-1">
                {staffAccounts.filter(s => s.status === 'disabled').length}
              </p>
              <p className="text-neutral-600">Disabled</p>
            </Card>
            <Card className="p-6">
              <p className="text-3xl text-neutral-900 mb-1">{roles.length}</p>
              <p className="text-neutral-600">Roles</p>
            </Card>
          </div>
        </div>
      )}

      {/* Roles & Permissions Tab */}
      {activeTab === 'roles' && (
        <div className="space-y-6">
          {/* Info Card */}
          <Card className="p-6 bg-amber-50 border-amber-200">
            <div className="flex items-start gap-4">
              <div className="bg-amber-100 p-3 rounded-lg">
                <AlertCircle className="w-6 h-6 text-amber-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-neutral-900 mb-2">Permission-Based Access Control</h3>
                <p className="text-neutral-600 mb-3">Roles define what actions staff can perform in the system. Housekeeping staff cannot access financial data or booking management.</p>
                <ul className="space-y-1 text-neutral-700">
                  <li>• <strong>Operational:</strong> Tasks, room status, notes, maintenance requests</li>
                  <li>• <strong>Management:</strong> Bookings, guests, maintenance management</li>
                  <li>• <strong>Financial:</strong> Pricing, reports (restricted to managers/owners)</li>
                </ul>
              </div>
              <Button
                onClick={() => setShowAddRole(!showAddRole)}
                className="bg-[#0F2A44] hover:bg-[#1a3a5a]"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Role
              </Button>
            </div>
          </Card>

          {/* Add Role Form */}
          {showAddRole && (
            <Card className="p-6 border-2 border-[#0F2A44]/20">
              <h3 className="text-neutral-900 mb-4">Create New Role</h3>
              <div className="space-y-4 mb-6">
                <div>
                  <Label className="mb-2">Role Name *</Label>
                  <Input
                    placeholder="e.g., Night Shift Manager"
                    value={newRole.name}
                    onChange={(e) => setNewRole({ ...newRole, name: e.target.value })}
                  />
                </div>
                <div>
                  <Label className="mb-2">Description *</Label>
                  <Input
                    placeholder="Brief description of this role"
                    value={newRole.description}
                    onChange={(e) => setNewRole({ ...newRole, description: e.target.value })}
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <Button onClick={handleAddRole} className="bg-[#2E8B57] hover:bg-[#247a4a]">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Role
                </Button>
                <Button variant="outline" onClick={() => setShowAddRole(false)}>
                  Cancel
                </Button>
              </div>
            </Card>
          )}

          {/* Roles List */}
          {roles.map(role => (
            <Card key={role.id}>
              <div className="p-6 border-b border-neutral-200">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-neutral-900">{role.name}</h3>
                      <Badge className={role.color}>
                        {role.permissions.length} permissions
                      </Badge>
                      {role.isSystem && (
                        <Badge variant="outline" className="text-neutral-600">
                          System Role
                        </Badge>
                      )}
                    </div>
                    <p className="text-neutral-600">{role.description}</p>
                  </div>
                  {!role.isSystem && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => deleteRole(role.id)}
                      className="hover:border-[#C94C4C] hover:text-[#C94C4C]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </div>

              <div className="p-6">
                {/* Operational Permissions */}
                <div className="mb-6">
                  <h4 className="text-neutral-900 mb-3">Operational Permissions</h4>
                  <div className="grid md:grid-cols-2 gap-3">
                    {permissions.filter(p => p.category === 'operational').map(permission => {
                      const hasPermission = role.permissions.includes(permission.id);
                      return (
                        <div
                          key={permission.id}
                          onClick={() => !role.isSystem && toggleRolePermission(role.id, permission.id)}
                          className={`
                            p-4 rounded-lg border-2 transition-all
                            ${hasPermission 
                              ? 'bg-[#2E8B57]/5 border-[#2E8B57]' 
                              : 'bg-neutral-50 border-neutral-200 hover:border-neutral-300'
                            }
                            ${!role.isSystem ? 'cursor-pointer' : 'cursor-not-allowed opacity-75'}
                          `}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                {hasPermission ? (
                                  <CheckCircle2 className="w-5 h-5 text-[#2E8B57]" />
                                ) : (
                                  <div className="w-5 h-5 rounded-full border-2 border-neutral-300"></div>
                                )}
                                <span className="text-neutral-900">{permission.name}</span>
                              </div>
                              <p className="text-neutral-600 ml-7">{permission.description}</p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Management Permissions */}
                <div className="mb-6">
                  <h4 className="text-neutral-900 mb-3">Management Permissions</h4>
                  <div className="grid md:grid-cols-2 gap-3">
                    {permissions.filter(p => p.category === 'management').map(permission => {
                      const hasPermission = role.permissions.includes(permission.id);
                      return (
                        <div
                          key={permission.id}
                          onClick={() => !role.isSystem && toggleRolePermission(role.id, permission.id)}
                          className={`
                            p-4 rounded-lg border-2 transition-all
                            ${hasPermission 
                              ? 'bg-[#F4A261]/5 border-[#F4A261]' 
                              : 'bg-neutral-50 border-neutral-200 hover:border-neutral-300'
                            }
                            ${!role.isSystem ? 'cursor-pointer' : 'cursor-not-allowed opacity-75'}
                          `}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                {hasPermission ? (
                                  <CheckCircle2 className="w-5 h-5 text-[#F4A261]" />
                                ) : (
                                  <div className="w-5 h-5 rounded-full border-2 border-neutral-300"></div>
                                )}
                                <span className="text-neutral-900">{permission.name}</span>
                              </div>
                              <p className="text-neutral-600 ml-7">{permission.description}</p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Financial Permissions */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <h4 className="text-neutral-900">Financial Permissions</h4>
                    <Badge className="bg-[#C94C4C]/10 text-[#C94C4C] hover:bg-[#C94C4C]/10">
                      Restricted
                    </Badge>
                  </div>
                  <div className="grid md:grid-cols-2 gap-3">
                    {permissions.filter(p => p.category === 'financial').map(permission => {
                      const hasPermission = role.permissions.includes(permission.id);
                      const isHousekeeping = role.id === 'housekeeping';
                      return (
                        <div
                          key={permission.id}
                          onClick={() => !role.isSystem && !isHousekeeping && toggleRolePermission(role.id, permission.id)}
                          className={`
                            p-4 rounded-lg border-2 transition-all
                            ${hasPermission 
                              ? 'bg-[#0F2A44]/5 border-[#0F2A44]' 
                              : 'bg-neutral-50 border-neutral-200 hover:border-neutral-300'
                            }
                            ${!role.isSystem && !isHousekeeping ? 'cursor-pointer' : 'cursor-not-allowed opacity-50'}
                          `}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                {hasPermission ? (
                                  <CheckCircle2 className="w-5 h-5 text-[#0F2A44]" />
                                ) : (
                                  <div className="w-5 h-5 rounded-full border-2 border-neutral-300"></div>
                                )}
                                <span className="text-neutral-900">{permission.name}</span>
                              </div>
                              <p className="text-neutral-600 ml-7">{permission.description}</p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Navigation Visibility Tab */}
      {activeTab === 'navigation' && (
        <div className="space-y-6">
          {/* Info Card */}
          <Card className="p-6 bg-blue-50 border-blue-200">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Navigation className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-neutral-900 mb-2">Navigation Visibility Control</h3>
                <p className="text-neutral-600">Control which navigation menu items are visible for each role. This is separate from permissions—it only controls what users see in the sidebar, not what they can access.</p>
                <p className="text-neutral-600 mt-2"><strong>Note:</strong> Even if a page is visible, users still need the appropriate permissions to perform actions.</p>
              </div>
            </div>
          </Card>

          {/* Navigation Matrix */}
          <Card>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-neutral-200">
                    <th className="text-left p-4 text-neutral-900">Page</th>
                    {roles.map(role => (
                      <th key={role.id} className="text-center p-4">
                        <Badge className={role.color}>{role.name}</Badge>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  {/* Core Pages */}
                  <tr className="bg-neutral-50">
                    <td colSpan={roles.length + 1} className="p-3 text-neutral-900">
                      Core Pages
                    </td>
                  </tr>
                  {navigationPages.filter(p => p.category === 'core').map(page => (
                    <tr key={page.id} className="hover:bg-neutral-50">
                      <td className="p-4">
                        <div>
                          <div className="text-neutral-900">{page.name}</div>
                          <div className="text-neutral-600">{page.description}</div>
                        </div>
                      </td>
                      {roles.map(role => (
                        <td key={role.id} className="text-center p-4">
                          <button
                            onClick={() => togglePageVisibility(page.id, role.id)}
                            className={`
                              w-10 h-10 rounded-lg flex items-center justify-center transition-all
                              ${page.visible[role.id]
                                ? 'bg-[#2E8B57] text-white hover:bg-[#247a4a]'
                                : 'bg-neutral-200 text-neutral-500 hover:bg-neutral-300'
                              }
                            `}
                          >
                            {page.visible[role.id] ? (
                              <Eye className="w-5 h-5" />
                            ) : (
                              <EyeOff className="w-5 h-5" />
                            )}
                          </button>
                        </td>
                      ))}
                    </tr>
                  ))}

                  {/* Management Pages */}
                  <tr className="bg-neutral-50">
                    <td colSpan={roles.length + 1} className="p-3 text-neutral-900">
                      Management Pages
                    </td>
                  </tr>
                  {navigationPages.filter(p => p.category === 'management').map(page => (
                    <tr key={page.id} className="hover:bg-neutral-50">
                      <td className="p-4">
                        <div>
                          <div className="text-neutral-900">{page.name}</div>
                          <div className="text-neutral-600">{page.description}</div>
                        </div>
                      </td>
                      {roles.map(role => (
                        <td key={role.id} className="text-center p-4">
                          <button
                            onClick={() => togglePageVisibility(page.id, role.id)}
                            className={`
                              w-10 h-10 rounded-lg flex items-center justify-center transition-all
                              ${page.visible[role.id]
                                ? 'bg-[#2E8B57] text-white hover:bg-[#247a4a]'
                                : 'bg-neutral-200 text-neutral-500 hover:bg-neutral-300'
                              }
                            `}
                          >
                            {page.visible[role.id] ? (
                              <Eye className="w-5 h-5" />
                            ) : (
                              <EyeOff className="w-5 h-5" />
                            )}
                          </button>
                        </td>
                      ))}
                    </tr>
                  ))}

                  {/* Financial Pages */}
                  <tr className="bg-neutral-50">
                    <td colSpan={roles.length + 1} className="p-3 text-neutral-900">
                      Financial Pages
                    </td>
                  </tr>
                  {navigationPages.filter(p => p.category === 'financial').map(page => (
                    <tr key={page.id} className="hover:bg-neutral-50">
                      <td className="p-4">
                        <div>
                          <div className="text-neutral-900">{page.name}</div>
                          <div className="text-neutral-600">{page.description}</div>
                        </div>
                      </td>
                      {roles.map(role => (
                        <td key={role.id} className="text-center p-4">
                          <button
                            onClick={() => togglePageVisibility(page.id, role.id)}
                            className={`
                              w-10 h-10 rounded-lg flex items-center justify-center transition-all
                              ${page.visible[role.id]
                                ? 'bg-[#2E8B57] text-white hover:bg-[#247a4a]'
                                : 'bg-neutral-200 text-neutral-500 hover:bg-neutral-300'
                              }
                            `}
                          >
                            {page.visible[role.id] ? (
                              <Eye className="w-5 h-5" />
                            ) : (
                              <EyeOff className="w-5 h-5" />
                            )}
                          </button>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Summary */}
          <div className="grid md:grid-cols-4 gap-4">
            {roles.map(role => {
              const visibleCount = navigationPages.filter(p => p.visible[role.id]).length;
              return (
                <Card key={role.id} className="p-6">
                  <Badge className={`${role.color} mb-3`}>{role.name}</Badge>
                  <p className="text-3xl text-neutral-900 mb-1">{visibleCount}</p>
                  <p className="text-neutral-600">Visible Pages</p>
                </Card>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
