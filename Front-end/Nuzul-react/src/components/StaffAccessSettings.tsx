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
import { useEffect } from 'react';
import staffAccountService from '../services/staffAccountService';
import roleService from '../services/roleService';
import navigationService from '../services/navigationService';

import type { StaffResponseDTO } from '../types/staffAccount';


interface Role {
  id: string;
  name: string;
  description: string;
  navigations: string[];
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
      // تعديل الحساب
      const [editStaffId, setEditStaffId] = useState<number | null>(null);
      const [editStaffData, setEditStaffData] = useState<{ firstName: string; lastName: string; email: string; employeeId: string; roleId: number }>({ firstName: '', lastName: '', email: '', employeeId: '', roleId: 1 });

      const loadStaffAccounts = () => {
        const ownerId = Number(localStorage.getItem("userId")) || 1;
        staffAccountService.getAll(ownerId).then(setStaffAccounts);
      };


      const handleEditStaff = (staff: any) => {
        setEditStaffId(staff.id);
        setEditStaffData({
          firstName: staff.firstName,
          lastName: staff.lastName,
          email: staff.email,
          employeeId: staff.employeeId || '',
          roleId: staff.role?.id || 1,
        });
        setShowAddStaff(false);
      };

      const handleSaveEditStaff = () => {
        if (!editStaffData.firstName || !editStaffData.lastName || !editStaffData.email || !editStaffData.employeeId) {
          toast.error('Please fill in all required fields');
          return;
        }
        const ownerId = Number(localStorage.getItem("userId")) || 1;
        staffAccountService.update(editStaffId!, {
          firstName: editStaffData.firstName,
          lastName: editStaffData.lastName,
          email: editStaffData.email,
          employeeId: editStaffData.employeeId,
          roleId: editStaffData.roleId,
        }, ownerId)
          .then(() => {
            toast.success('Staff account updated');
            loadStaffAccounts();
            setEditStaffId(null);
            setEditStaffData({ firstName: '', lastName: '', email: '', employeeId: '', roleId: 1 });
          })
          .catch(() => toast.error('Failed to update staff account'));
      };
    // تعديل الدور
    const [editRoleId, setEditRoleId] = useState<number | null>(null);
    const [editRoleData, setEditRoleData] = useState<{ name: string; description: string; navigations: number[] }>({ name: '', description: '', navigations: [] });

    const loadRoles = () => {
  roleService.getAll().then((all) => {
    setRoles(all.filter((r: any) => !r.isGlobal));
  });
};

    const handleEditRole = (role: any) => {
      setEditRoleId(role.id);
      setEditRoleData({
        name: role.name,
        description: role.description || '',
        navigations: role.navigations?.map((nav: any) => nav.id) || [],
      });
      setShowAddRole(false);
    };

    const handleSaveEditRole = () => {
      if (!editRoleData.name || !editRoleData.description) {
        toast.error('Please fill in role name and description');
        return;
      }
      const ownerId = Number(localStorage.getItem("userId")) || 1;
      roleService.update(editRoleId!, {
        name: editRoleData.name,
        description: editRoleData.description,
        navigationIds: editRoleData.navigations
      }, ownerId)
        .then(() => {
          toast.success('Role updated');
          loadRoles();
          setEditRoleId(null);
          setEditRoleData({ name: '', description: '', navigations: [] });
        })
        .catch(() => toast.error('Failed to update role'));
    };
  const [activeTab, setActiveTab] = useState<TabType>('accounts');
  const [showAddStaff, setShowAddStaff] = useState(false);
  const [showAddRole, setShowAddRole] = useState(false);

  // Staff Accounts State
  // const [staffAccounts, setStaffAccounts] = useState<any[]>([]);
  // const [staffAccounts, setStaffAccounts] = useState<(StaffCreateDTO | StaffAccount)[]>([]);
  const [staffAccounts, setStaffAccounts] = useState<StaffResponseDTO[]>([]);

  const [newStaff, setNewStaff] = useState({
    email: '',
    employeeId: '',
    firstName: '',
    lastName: '',
    password: '',
    role: 'Housekeeping'
  });

  // Roles State
  const [roles, setRoles] = useState<any[]>([]);



  const [newRole, setNewRole] = useState({
    name: '',
    description: '',
    navigations: [] as number[]
  });


  // Navigation State
  const [navigationPages, setNavigationPages] = useState<any[]>([]);

  // جلب البيانات من الـ API
  useEffect(() => {
    const ownerId = Number(localStorage.getItem("userId")) || 1;
    staffAccountService.getAll(ownerId).then(setStaffAccounts);
    roleService.getAll().then((all) => {
      const filtered = all.filter((r: any) => !r.isGlobal);
      setRoles(filtered);
      if (filtered.length > 0) {
        setNewStaff(prev => ({ ...prev, role: filtered[0].name }));
      }
    });

    navigationService.getAll().then((pages) => {
      // تهيئة visible لكل صفحة ولكل دور
      setNavigationPages(
        pages.map(page => ({
          ...page,
          visible: Object.fromEntries((roles ?? []).map(role => [role.id, true])) // كل دور يرى الصفحة افتراضياً
        }))
      );
    });
  }, []);

  // Staff Account Functions
  const handleAddStaff = () => {
    if (!newStaff.email || !newStaff.employeeId || !newStaff.firstName || !newStaff.lastName || !newStaff.password) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    // Validate minimal email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newStaff.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    if (newStaff.password.length < 8) {
      toast.error('Password must be at least 8 characters');
      return;
    }

    // إضافة الموظف عبر الـ API
    const ownerId = Number(localStorage.getItem("userId")) || 1;
    staffAccountService.create({
      email: newStaff.email,
      employeeId: newStaff.employeeId,
      password: newStaff.password,
      firstName: newStaff.firstName.split(' ')[0] || newStaff.firstName,
      lastName: newStaff.lastName.split(' ')[1] || newStaff.lastName,
      roleId: roles.find(r => r.name === newStaff.role)?.id || 1
    }, ownerId)
      .then(() => {
        toast.success(`Staff account created for ${newStaff.firstName} ${newStaff.lastName}`);
        staffAccountService.getAll(ownerId).then(setStaffAccounts);
        setShowAddStaff(false);
        setNewStaff({ email: '', employeeId: '', firstName: '', lastName: '', password: '', role: 'Housekeeping' });
      })
      .catch(() => toast.error('Failed to create staff account'));
  };

  const toggleStaffStatus = (id: number) => {
    setStaffAccounts(staffAccounts.map(staff =>
      staff.id === id
        ? { ...staff, status: staff.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE' }
        : staff
    ));
    toast.success('Staff status updated');
  };

  const deleteStaff = (id: number) => {
    const ownerId = Number(localStorage.getItem("userId")) || 1;
    staffAccountService.remove(id, ownerId)
      .then(() => {
        toast.success('Staff account deleted');
        loadStaffAccounts();
      })
      .catch(() => toast.error('Failed to delete staff account'));
  };


  const handleAddRole = () => {
    if (!newRole.name || !newRole.description) {
      toast.error('Please fill in role name and description');
      return;
    }

    const navigationIds = newRole.navigations.map(Number);
    const ownerId = Number(localStorage.getItem("userId")) || 1;

    console.log("payload", {
      name: newRole.name,
      description: newRole.description,
      navigationIds,
    });

    if (navigationIds.length === 0) {
      toast.error("اختر على الأقل صفحة واحدة (Navigation)");
      return;
    }
    // إضافة الدور عبر الـ API
    roleService.create({
      name: newRole.name,
      description: newRole.description,
      navigationIds: newRole.navigations.map(Number),
    }, ownerId)

      .then(() => {
        toast.success(`Role "${newRole.name}" created`);
        loadRoles();
        setShowAddRole(false);
        setNewRole({ name: '', description: '', navigations: [] });
      })
      .catch(() => toast.error('Failed to create role'));
  };

  // const deleteRole = (roleId: string) => {
  //   const role = roles.find(r => r.id === roleId);
  //   if (role?.isSystem) {
  //     toast.error('Cannot delete system role');
  //     return;
  //   }
  //   const ownerId = Number(localStorage.getItem("userId")) || 1;
  //   roleService.remove(Number(roleId), ownerId)
  //     .then(() => {
  //       toast.success('Role deleted');
  //       loadRoles();
  //     })
  //     .catch(() => toast.error('Failed to delete role'));
  // };

  const deleteRole = (roleId: string) => {
  const role = roles.find(r => r.id === roleId);
  if (role?.isSystem) {
    toast.error('Cannot delete system role');
    return;
  }

  const ownerIdRaw = localStorage.getItem("userId");
  if (!ownerIdRaw) {
    toast.error('Owner not found, please login again');
    return;
  }

  const ownerId = Number(ownerIdRaw);

  roleService.remove(Number(roleId), ownerId)
    .then(() => {
      toast.success('Role deleted');
      loadRoles();
    })
    .catch(err => {
      console.error(err.response?.data);
      toast.error('Failed to delete role');
    });
};


  // Navigation Visibility Functions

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
                <p className="text-neutral-600">Create staff accounts using Email Address and Password. Assign roles and enable/disable access as needed.</p>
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
                  <Label className="mb-2">Email Address *</Label>
                  <Input
                    type="email"
                    placeholder="john@example.com"
                    value={newStaff.email}
                    onChange={(e) => setNewStaff({ ...newStaff, email: e.target.value })}
                  />
                </div>
                <div>
                  <Label className="mb-2">Employee ID *</Label>
                  <Input
                    placeholder="EMP-001"
                    value={newStaff.employeeId}
                    onChange={(e) => setNewStaff({ ...newStaff, employeeId: e.target.value })}
                  />
                </div>
                <div>
                  <Label className="mb-2">First Name *</Label>
                  <Input
                    placeholder="John"
                    value={newStaff.firstName}
                    onChange={(e) => setNewStaff({ ...newStaff, firstName: e.target.value })}
                  />
                </div>
                <div>
                  <Label className="mb-2">Last Name *</Label>
                  <Input
                    placeholder="Doe"
                    value={newStaff.lastName}
                    onChange={(e) => setNewStaff({ ...newStaff, lastName: e.target.value })}
                  />
                </div>
                <div>
                  <Label className="mb-2">Password *</Label>
                  <Input
                    type="password"
                    placeholder="Enter an 8+ character password"
                    value={newStaff.password}
                    onChange={(e) => setNewStaff({ ...newStaff, password: e.target.value })}
                  />
                </div>
                <div className="md:col-span-2">
                  <Label className="mb-3 block">Role *</Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {roles.map((role) => {
                      const isSelected = newStaff.role === role.name;
                      return (
                        <button
                          key={role.id}
                          type="button"
                          onClick={() => setNewStaff({ ...newStaff, role: role.name })}
                          className={`
                            px-4 py-3 rounded-lg border-2 text-left transition-all flex flex-col gap-1
                            ${isSelected
                              ? 'border-[#0F2A44] bg-[#0F2A44]/5'
                              : 'border-neutral-200 hover:border-[#0F2A44]/30 hover:bg-neutral-50'
                            }
                          `}
                        >
                          <div className="flex items-center justify-between">
                            <span className={`font-medium ${isSelected ? 'text-[#0F2A44]' : 'text-neutral-900'}`}>{role.name}</span>
                            {isSelected && <CheckCircle2 className="w-4 h-4 text-[#0F2A44]" />}
                          </div>
                          <span className="text-xs text-neutral-500 line-clamp-1">{role.description || 'Access assigned via this role'}</span>
                        </button>
                      );
                    })}
                  </div>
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
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${staff.status === 'ACTIVE' ? 'bg-[#2E8B57]/10' : 'bg-neutral-200'}`}> 
                        <Users className={`w-6 h-6 ${staff.status === 'ACTIVE' ? 'text-[#2E8B57]' : 'text-neutral-500'}`} />
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h4 className="text-neutral-900">{staff.firstName} {staff.lastName}</h4>
                          {staff.status === 'ACTIVE' ? (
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
                            {staff.role?.name}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-neutral-600">
                          <span className="flex items-center gap-1">
                            {/* Replaced Key with Mail or using plain text depending on imports, but text works well fallback*/}
                            Email: {staff.email} | EMP ID: {staff.employeeId}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditStaff(staff)}
                        className="hover:border-blue-600 hover:text-blue-600"
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleStaffStatus(staff.id)}
                        className={staff.status === 'ACTIVE' ? 'hover:border-[#C94C4C] hover:text-[#C94C4C]' : 'hover:border-[#2E8B57] hover:text-[#2E8B57]'}
                      >
                        {staff.status === 'ACTIVE' ? 'Disable' : 'Enable'}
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

          {/* Edit Staff Form */}
          {editStaffId !== null && (
            <Card className="p-6 border-2 border-blue-200 mt-6">
              <h3 className="text-neutral-900 mb-4">Edit Staff Account</h3>
              <div className="space-y-4 mb-6">
                <div>
                  <Label className="mb-2">First Name *</Label>
                  <Input
                    value={editStaffData.firstName}
                    onChange={e => setEditStaffData({ ...editStaffData, firstName: e.target.value })}
                  />
                </div>
                <div>
                  <Label className="mb-2">Last Name *</Label>
                  <Input
                    value={editStaffData.lastName}
                    onChange={e => setEditStaffData({ ...editStaffData, lastName: e.target.value })}
                  />
                </div>
                <div>
                  <Label className="mb-2">Email Address *</Label>
                  <Input
                    type="email"
                    value={editStaffData.email}
                    onChange={e => setEditStaffData({ ...editStaffData, email: e.target.value })}
                  />
                </div>
                <div>
                  <Label className="mb-2">Employee ID *</Label>
                  <Input
                    value={editStaffData.employeeId}
                    onChange={e => setEditStaffData({ ...editStaffData, employeeId: e.target.value })}
                  />
                </div>
                <div>
                  <Label className="mb-3 block">Role *</Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {roles.map((role) => {
                      const isSelected = Number(editStaffData.roleId) === Number(role.id);
                      return (
                        <button
                          key={role.id}
                          type="button"
                          onClick={() => setEditStaffData({ ...editStaffData, roleId: Number(role.id) })}
                          className={`
                            px-4 py-3 rounded-lg border-2 text-left transition-all flex flex-col gap-1
                            ${isSelected
                              ? 'border-blue-600 bg-blue-50'
                              : 'border-neutral-200 hover:border-blue-300 hover:bg-neutral-50'
                            }
                          `}
                        >
                          <div className="flex items-center justify-between">
                            <span className={`font-medium ${isSelected ? 'text-blue-600' : 'text-neutral-900'}`}>{role.name}</span>
                            {isSelected && <CheckCircle2 className="w-4 h-4 text-blue-600" />}
                          </div>
                          <span className="text-xs text-neutral-500 line-clamp-1">{role.description || 'Permissions update accordingly'}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <Button onClick={handleSaveEditStaff} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
                <Button variant="outline" onClick={() => setEditStaffId(null)}>
                  Cancel
                </Button>
              </div>
            </Card>
          )}

          {/* Summary Stats */}
          <div className="grid md:grid-cols-4 gap-4">
            <Card className="p-6">
              <p className="text-3xl text-neutral-900 mb-1">{staffAccounts.length}</p>
              <p className="text-neutral-600">Total Staff</p>
            </Card>
            <Card className="p-6">
              <p className="text-3xl text-[#2E8B57] mb-1">
                {staffAccounts.filter(s => s.status === 'ACTIVE').length}
              </p>
              <p className="text-neutral-600">Active</p>
            </Card>
            <Card className="p-6">
              <p className="text-3xl text-neutral-600 mb-1">
                {staffAccounts.filter(s => s.status === 'INACTIVE').length}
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

                <div>
                <Label className="mb-2">Navigations *</Label>
                <div className="grid md:grid-cols-2 gap-2">
                  {navigationPages.map((nav) => {
                    const checked = newRole.navigations.includes(nav.id);

                    return (
                      <label key={nav.id} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) => {
                            const id = nav.id as number;
                            setNewRole(prev => ({
                              ...prev,
                              navigations: e.target.checked
                                ? [...prev.navigations, id]
                                : prev.navigations.filter(x => x !== id),
                            }));
                          }}
                        />
                        <span>{nav.code}</span>
                      </label>
                    );
                  })}
                </div>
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
                        {role.navigations.length} navigations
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
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditRole(role)}
                        className="hover:border-blue-600 hover:text-blue-600"
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => deleteRole(role.id)}
                        className="hover:border-[#C94C4C] hover:text-[#C94C4C]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-6">
                {/* يمكن إضافة صلاحيات هنا لاحقاً */}
              </div>
            </Card>
          ))}

          {/* Edit Role Form */}
          {editRoleId !== null && (
            <Card className="p-6 border-2 border-blue-200 mt-6">
              <h3 className="text-neutral-900 mb-4">Edit Role</h3>
              <div className="space-y-4 mb-6">
                <div>
                  <Label className="mb-2">Role Name *</Label>
                  <Input
                    value={editRoleData.name}
                    onChange={e => setEditRoleData({ ...editRoleData, name: e.target.value })}
                  />
                </div>
                <div>
                  <Label className="mb-2">Description *</Label>
                  <Input
                    value={editRoleData.description}
                    onChange={e => setEditRoleData({ ...editRoleData, description: e.target.value })}
                  />
                </div>
                <div>
                  <Label className="mb-2">Navigations *</Label>
                  <div className="grid md:grid-cols-2 gap-2">
                    {navigationPages.map((nav) => {
                      const checked = editRoleData.navigations.includes(nav.id);
                      return (
                        <label key={nav.id} className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={e => {
                              const id = nav.id as number;
                              setEditRoleData(prev => ({
                                ...prev,
                                navigations: e.target.checked
                                  ? [...prev.navigations, id]
                                  : prev.navigations.filter(x => x !== id),
                              }));
                            }}
                          />
                          <span>{nav.code}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <Button onClick={handleSaveEditRole} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
                <Button variant="outline" onClick={() => setEditRoleId(null)}>
                  Cancel
                </Button>
              </div>
            </Card>
          )}
        </div>
      )}

      
    </div>
  );
}
