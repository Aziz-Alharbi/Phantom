import { useState, useEffect } from 'react';
import { Card } from './ui/card.tsx';
import { Badge } from './ui/badge.tsx';
import { Button } from './ui/button.tsx';
import { 
  Wrench,
  Plus,
  Filter,
  Clock,
  AlertCircle,
  CheckCircle,
  Trash2,
  Edit,
  User,
  MapPin,
  Ticket,
  Eye,
  Building2,
  Calendar,
  Info
} from 'lucide-react';
import { toast } from 'sonner';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select.tsx';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog.tsx';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog.tsx';
import { Input } from './ui/input.tsx';
import { Label } from './ui/label.tsx';
import { Textarea } from './ui/textarea.tsx';
import type { tasks } from '../types/tasks.ts';
import tasksService from '../services/tasksService.ts';
import type { TaskPriority, TaskStatus, TaskCategory, TaskPayload } from '../types/tasks.ts';

interface TaskRequest {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  priority: TaskPriority;
  status: TaskStatus;
  location: string;
  assignedTo: string;
  contractId?: number;
  reportedBy: string;
  createdAt?: string;
  updatedAt?: string;
}

export const Tasks = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [requests, setRequests] = useState<TaskRequest[]>([]);

  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [staffFilter, setStaffFilter] = useState<string>('all');
  const [contractFilter, setContractFilter] = useState<string>('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [requestToDelete, setRequestToDelete] = useState<TaskRequest | null>(null);
  const [requestToEdit, setRequestToEdit] = useState<TaskRequest | null>(null);
  const [requestToView, setRequestToView] = useState<TaskRequest | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'PLUMBING' as TaskCategory,
    priority: 'MEDIUM' as TaskPriority,
    location: '',
    assignedTo: 'unassigned',
    reportedBy: '',
    status: 'PENDING' as TaskStatus,
  });


  // Staff accounts for assignment
  const [staffAccounts, setStaffAccounts] = useState<import('../types/staffAccount.ts').StaffResponseDTO[]>([]);
  // Contracts for assignment
  const [contracts, setContracts] = useState<import('../types/contract.ts').Contract[]>([]);

  // fetchTasks now uses backend filtering
  const fetchTasks = () => {
    setLoading(true);
    const hotelId = Number(localStorage.getItem("hotelId")) || 1;
    
    const params: any = { hotelId };
    if (statusFilter !== 'all') params.status = statusFilter;
    if (priorityFilter !== 'all') params.priority = priorityFilter;
    if (categoryFilter !== 'all') params.category = categoryFilter;
    if (staffFilter !== 'all' && staffFilter !== 'unassigned') params.assignedTo = Number(staffFilter);
    if (staffFilter === 'unassigned') params.assignedTo = null; // backend handling of null needed?
    if (contractFilter !== 'all') params.contractId = Number(contractFilter);

    tasksService.getFiltered(params)
      .then((data: tasks[]) => {
        setRequests(data.map(m => {
          const statusMap: Record<string, TaskStatus> = {
            'PENDING': 'PENDING',
            'IN_PROGRESS': 'IN_PROGRESS',
            'COMPLETED': 'COMPLETED',
            'CANCELLED': 'CANCELLED'
          };
          return {
            ...m,
            category: m.category || 'OTHER',
            reportedBy: m.reportedBy || 'System',
            status: statusMap[m.status as keyof typeof statusMap] || 'PENDING',
            assignedTo: m.assignedTo ? String(m.assignedTo) : 'unassigned',
            createdAt: m.createdAt,
            updatedAt: m.updatedAt
          } as TaskRequest;
        }));
        setError("");
      })
      .catch(() => {
        setError("Failed to load tasks. Please try again later.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  // Initial fetch
  useEffect(() => {
    // Fetch staff accounts and contracts for assignment
    const hotelId = Number(localStorage.getItem("hotelId"));
    if (hotelId) {
      import('../services/staffAccountService.ts').then(({ default: staffAccountService }) => {
        staffAccountService.getByHotel(hotelId).then(setStaffAccounts).catch(() => setStaffAccounts([]));
      });

      import('../services/contractService.ts').then(({ default: contractService }) => {
        contractService.getByHotel(hotelId).then(data => {
          setContracts(Array.isArray(data) ? data : (data as any)?.data || (data as any)?.content || []);
        }).catch(() => setContracts([]));
      });
    }
  }, []);

  // Fetch tasks when filters change
  useEffect(() => {
    fetchTasks();
  }, [statusFilter, priorityFilter, categoryFilter, staffFilter, contractFilter]);



  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <p className="text-lg"> Loading ... </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <div className="text-red-600 text-lg">{error}</div>
      </div>
    );
  }



  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      category: 'PLUMBING',
      priority: 'MEDIUM',
      location: '',
      assignedTo: 'unassigned',
      reportedBy: '',
      status: 'PENDING',
    });
  };




  const handleAddRequest = async () => {
    if (!formData.title.trim() || !formData.description.trim() || !formData.location.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }
    try {
      const payload: any = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        priority: formData.priority,
        status: 'PENDING',
        location: formData.location,
        assignedTo: formData.assignedTo !== 'unassigned' && !formData.assignedTo.startsWith('contract_')
          ? Number(formData.assignedTo)
          : undefined,
        contractId: formData.assignedTo.startsWith('contract_')
          ? Number(formData.assignedTo.split('_')[1])
          : undefined,
        reportedBy: formData.reportedBy,
        hotelId: Number(localStorage.getItem("hotelId")) || 1,
      };
      await tasksService.create(payload);
      toast.success(`Task "${formData.title}" created successfully`);
      fetchTasks();
      resetForm();
      setIsAddDialogOpen(false);
    } catch (err) {
      toast.error('Failed to add task.');
    }
  };

  const handleUpdateRequest = async () => {
    if (!requestToEdit || !formData.title.trim() || !formData.description.trim() || !formData.location.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }
    try {
      const payload: any = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        priority: formData.priority,
        status: formData.status,
        location: formData.location,
        assignedTo: formData.assignedTo !== 'unassigned' && !formData.assignedTo.startsWith('contract_')
          ? Number(formData.assignedTo)
          : undefined,
        contractId: formData.assignedTo.startsWith('contract_')
          ? Number(formData.assignedTo.split('_')[1])
          : undefined,
        reportedBy: formData.reportedBy,
        hotelId: Number(localStorage.getItem("hotelId")) || 1,
      };
      console.log('Update payload:', payload);
      const response = await tasksService.update(requestToEdit.id, payload);
      console.log('Update response:', response);
      toast.success('Task updated successfully');
      fetchTasks();
      resetForm();
      setRequestToEdit(null);
      setIsEditDialogOpen(false);
    } catch (err) {
      console.error('Update error:', err);
      toast.error('Failed to update task.');
    }
  };

  const handleDeleteRequest = async (request: TaskRequest) => {
    try {
      await tasksService.remove(request.id);
      toast.success(`Task "${request.title}" deleted successfully`);
      fetchTasks();
      setRequestToDelete(null);
    } catch (err) {
      toast.error('Failed to delete task.');
    }
  };



  const openEditDialog = (request: TaskRequest) => {
    setRequestToEdit(request);
    
    // Attempt to figure out if it's a staff or contract ID to set correctly in the dropdown
    let assignedToValue = 'unassigned';
    if (request.assignedTo && request.assignedTo !== 'unassigned') {
      const isContract = contracts.some(c => String(c.id) === request.assignedTo);
      assignedToValue = isContract ? `contract_${request.assignedTo}` : request.assignedTo;
    }

    setFormData({
      title: request.title,
      description: request.description,
      category: request.category,
      priority: request.priority,
      location: request.location,
      assignedTo: assignedToValue,
      reportedBy: request.reportedBy,
      status: request.status,
    });
    setIsEditDialogOpen(true);
  };
  
  const handleViewDetails = (request: TaskRequest) => {
    setRequestToView(request);
    setIsViewDialogOpen(true);
  };

  // With backend filtering, filteredRequests is just the requests we fetched
  const filteredRequests = requests;

  const totalRequests = requests.length;
  const pendingRequests = requests.filter(r => r.status === 'PENDING').length;
  const inProgressRequests = requests.filter(r => r.status === 'IN_PROGRESS').length;
  const completedRequests = requests.filter(r => r.status === 'COMPLETED').length;

  const getPriorityColor = (priority: TaskPriority) => {
    switch (priority) {
      case 'LOW':
        return 'bg-blue-100 text-blue-700 hover:bg-blue-100';
      case 'MEDIUM':
        return 'bg-yellow-100 text-yellow-700 hover:bg-yellow-100';
      case 'HIGH':
        return 'bg-orange-100 text-orange-700 hover:bg-orange-100';
    }
  };

  const getStatusColor = (status: TaskStatus) => {
    switch (status) {
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-700 hover:bg-yellow-100';
      case 'IN_PROGRESS':
        return 'bg-blue-100 text-blue-700 hover:bg-blue-100';
      case 'COMPLETED':
        return 'bg-green-100 text-green-700 hover:bg-green-100';
      case 'CANCELLED':
        return 'bg-gray-100 text-gray-700 hover:bg-gray-100';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-neutral-900 mb-2">Tasks Management</h1>
          <p className="text-neutral-600">Track and manage tasks across the property</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              New Task
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Create Task</DialogTitle>
              <DialogDescription>
                Submit a new task for the property.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title *</Label>
                <Input 
                  id="title" 
                  placeholder="Brief description of the issue" 
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea 
                  id="description" 
                  placeholder="Detailed description of the task"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value as TaskCategory })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="PLUMBING">PLUMBING</SelectItem>
                      <SelectItem value="ELECTRICAL">ELECTRICAL</SelectItem>
                      <SelectItem value="HVAC">HVAC</SelectItem>
                      <SelectItem value="CARPENTRY">CARPENTRY</SelectItem>
                      <SelectItem value="CLEANING">CLEANING</SelectItem>
                      <SelectItem value="APPLIANCE">APPLIANCE</SelectItem>
                      <SelectItem value="STRUCTURAL">STRUCTURAL</SelectItem>
                      <SelectItem value="OTHER">OTHER</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="priority">Priority</Label>
                  <Select value={formData.priority} onValueChange={(value) => setFormData({ ...formData, priority: value as TaskPriority })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="LOW">LOW</SelectItem>
                      <SelectItem value="MEDIUM">MEDIUM</SelectItem>
                      <SelectItem value="HIGH">HIGH</SelectItem>
                      <SelectItem value="URGENT">URGENT</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">

              <div className="space-y-2">
                <Label htmlFor="location">Location *</Label>
                <Input 
                  id="location" 
                  placeholder="e.g. Room 205, Lobby, Pool Area" 
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                  <Label htmlFor="reportedBy">Reported By (Optional)</Label>
                  <Input 
                    id="reportedBy" 
                    placeholder="Your name" 
                    value={formData.reportedBy}
                    onChange={(e) => setFormData({ ...formData, reportedBy: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="assignedTo">Assigned To</Label>
                  <Select
                    value={formData.assignedTo}
                    onValueChange={(value) => setFormData({ ...formData, assignedTo: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select staff (optional)" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="unassigned">Unassigned</SelectItem>
                      {staffAccounts.length > 0 && (
                        <div className="px-2 py-1.5 text-sm font-semibold text-neutral-500">Staff</div>
                      )}
                      {staffAccounts.map((staff) => (
                        <SelectItem key={`staff-${staff.id}`} value={String(staff.id)}>
                          {staff.firstName} {staff.lastName} ({staff.employeeId})
                        </SelectItem>
                      ))}
                      {contracts.length > 0 && (
                        <div className="px-2 py-1.5 text-sm font-semibold text-neutral-500 mt-2 border-t border-neutral-100 pt-2">Contracts</div>
                      )}
                      {contracts.map((contract) => (
                        <SelectItem key={`contract-${contract.id}`} value={`contract_${contract.id}`}>
                          {contract.vendorName} ({contract.contractType})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => { setIsAddDialogOpen(false); resetForm(); }}>
                Cancel
              </Button>
              <Button onClick={handleAddRequest}>
                Create Task
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid-12">
        <Card className="col-span-3 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-neutral-600 mb-1">Total Tasks</p>
              <p className="text-neutral-900">{totalRequests}</p>
            </div>
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <Ticket className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="col-span-3 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-neutral-600 mb-1">Pending</p>
              <p className="text-neutral-900">{pendingRequests}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-50 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </Card>

        <Card className="col-span-3 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-neutral-600 mb-1">In Progress</p>
              <p className="text-neutral-900">{inProgressRequests}</p>
            </div>
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="col-span-3 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-neutral-600 mb-1">Completed</p>
              <p className="text-neutral-900">{completedRequests}</p>
            </div>
            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex items-center gap-4">
          <Filter className="w-5 h-5 text-neutral-600" />
          <div className="flex-1 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <div>
              <label className="text-neutral-600 mb-2 block">Status</label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="PENDING">PENDING</SelectItem>
                  <SelectItem value="IN_PROGRESS">IN_PROGRESS</SelectItem>
                  <SelectItem value="COMPLETED">COMPLETED</SelectItem>
                  <SelectItem value="CANCELLED">CANCELLED</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-neutral-600 mb-2 block">Priority</label>
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Priorities" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  <SelectItem value="LOW">LOW</SelectItem>
                  <SelectItem value="MEDIUM">MEDIUM</SelectItem>
                  <SelectItem value="HIGH">HIGH</SelectItem>
                  <SelectItem value="URGENT">URGENT</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-neutral-600 mb-2 block">Category</label>
                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="PLUMBING">PLUMBING</SelectItem>
                      <SelectItem value="ELECTRICAL">ELECTRICAL</SelectItem>
                      <SelectItem value="HVAC">HVAC</SelectItem>
                      <SelectItem value="CARPENTRY">CARPENTRY</SelectItem>
                      <SelectItem value="CLEANING">CLEANING</SelectItem>
                      <SelectItem value="APPLIANCE">APPLIANCE</SelectItem>
                      <SelectItem value="STRUCTURAL">STRUCTURAL</SelectItem>
                      <SelectItem value="FURNITURE">FURNITURE</SelectItem>
                      <SelectItem value="OTHER">OTHER</SelectItem>
                    </SelectContent>
                  </Select>
            </div>
            <div>
              <label className="text-neutral-600 mb-2 block">Staff</label>
              <Select value={staffFilter} onValueChange={setStaffFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Staff" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Staff</SelectItem>
                  <SelectItem value="unassigned">Unassigned</SelectItem>
                  {staffAccounts.map((staff) => (
                    <SelectItem key={`filter-staff-${staff.id}`} value={String(staff.id)}>
                      {staff.firstName} {staff.lastName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-neutral-600 mb-2 block">Contract</label>
              <Select value={contractFilter} onValueChange={setContractFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Contracts" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Contracts</SelectItem>
                  {contracts.map((contract) => (
                    <SelectItem key={`filter-contract-${contract.id}`} value={String(contract.id)}>
                      {contract.vendorName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </Card>

      {/* Tasks List */}
      <div className="space-y-4">
        {filteredRequests.map((request) => (
          <Card key={request.id} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-neutral-900">{request.title}</h3>
                  <Badge className={getPriorityColor(request.priority)}>
                    {request.priority.charAt(0).toUpperCase() + request.priority.slice(1)}
                  </Badge>
                  <Badge className={getStatusColor(request.status)}>
                    {request.status.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                  </Badge>
                </div>
                <p className="text-neutral-600 mb-3">{request.description}</p>
                <div className="flex items-center gap-6 text-sm text-neutral-600">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{request.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    <span>Assigned: {(() => {
                      if (request.assignedTo !== 'unassigned') {
                        const staff = staffAccounts.find(s => String(s.id) === request.assignedTo);
                        if (staff) return `${staff.firstName} ${staff.lastName}`;
                      }
                      if (request.contractId) {
                        const contract = contracts.find(c => Number(c.id) === Number(request.contractId));
                        if (contract) return `${contract.vendorName} (Contract)`;
                      }
                      return 'Unassigned';
                    })()}</span>
                  </div>
                  {/* <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>Created: {request.createdAt}</span>
                  </div> */}
                </div>
              </div>
              <div className="flex items-center gap-2 ml-4">
                {/* Status select moved to edit dialog only */}
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleViewDetails(request)}
                >
                  <Eye className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => openEditDialog(request)}
                >
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  onClick={() => setRequestToDelete(request)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-neutral-200">
              <div className="flex items-center gap-4 text-sm">
                <span className="text-neutral-600">ID: <span className="text-neutral-900">{request.id}</span></span>
                <span className="text-neutral-600">Category: <span className="text-neutral-900 capitalize">{request.category}</span></span>
                <span className="text-neutral-600">Reported by: <span className="text-neutral-900">{request.reportedBy}</span></span>
              </div>
              {/* <span className="text-sm text-neutral-500">Updated: {request.updatedAt}</span> */}
            </div>
          </Card>
        ))}

        {filteredRequests.length === 0 && (
          <Card className="p-12 text-center">
            <Ticket className="w-12 h-12 text-neutral-400 mx-auto mb-3" />
            <p className="text-neutral-600">No tasks found matching your filters</p>
          </Card>
        )}
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Task</DialogTitle>
            <DialogDescription>
              Update the task details.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-title">Title *</Label>
              <Input 
                id="edit-title" 
                placeholder="Brief description of the issue" 
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-description">Description *</Label>
              <Textarea 
                id="edit-description" 
                placeholder="Detailed description of the task"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-category">Category</Label>
                <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value as TaskCategory })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PLUMBING">PLUMBING</SelectItem>
                    <SelectItem value="ELECTRICAL">ELECTRICAL</SelectItem>
                    <SelectItem value="HVAC">HVAC</SelectItem>
                    <SelectItem value="CARPENTRY">CARPENTRY</SelectItem>
                    <SelectItem value="CLEANING">CLEANING</SelectItem>
                    <SelectItem value="APPLIANCE">APPLIANCE</SelectItem>
                    <SelectItem value="STRUCTURAL">STRUCTURAL</SelectItem>
                    <SelectItem value="OTHER">OTHER</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-priority">Priority</Label>
                <Select value={formData.priority} onValueChange={(value) => setFormData({ ...formData, priority: value as TaskPriority })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="LOW">LOW</SelectItem>
                    <SelectItem value="MEDIUM">MEDIUM</SelectItem>
                    <SelectItem value="HIGH">HIGH</SelectItem>
                    <SelectItem value="URGENT">URGENT</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-status">Status</Label>
                <Select
                  value={formData.status || requestToEdit?.status || 'PENDING'}
                  onValueChange={(value) => setFormData({ ...formData, status: value as TaskStatus })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PENDING">PENDING</SelectItem>
                    <SelectItem value="IN_PROGRESS">IN_PROGRESS</SelectItem>
                    <SelectItem value="COMPLETED">COMPLETED</SelectItem>
                    <SelectItem value="CANCELLED">CANCELLED</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            <div className="space-y-2">
              <Label htmlFor="edit-location">Location *</Label>
              <Input 
                id="edit-location" 
                placeholder="e.g. Room 205, Lobby, Pool Area" 
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              />
            </div>
            </div>


            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-assignedTo">Assigned To</Label>
                <Select
                  value={formData.assignedTo}
                  onValueChange={(value) => setFormData({ ...formData, assignedTo: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select staff (optional)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unassigned">Unassigned</SelectItem>
                    {staffAccounts.length > 0 && (
                      <div className="px-2 py-1.5 text-sm font-semibold text-neutral-500">Staff</div>
                    )}
                    {staffAccounts.map((staff) => (
                      <SelectItem key={`staff-${staff.id}`} value={String(staff.id)}>
                        {staff.firstName} {staff.lastName} ({staff.employeeId})
                      </SelectItem>
                    ))}
                    {contracts.length > 0 && (
                      <div className="px-2 py-1.5 text-sm font-semibold text-neutral-500 mt-2 border-t border-neutral-100 pt-2">Contracts</div>
                    )}
                    {contracts.map((contract) => (
                      <SelectItem key={`contract-${contract.id}`} value={`contract_${contract.id}`}>
                        {contract.vendorName} ({contract.contractType})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-reportedBy">Reported By (Optional)</Label>
                <Input 
                  id="edit-reportedBy" 
                  placeholder="Reporter name" 
                  value={formData.reportedBy}
                  onChange={(e) => setFormData({ ...formData, reportedBy: e.target.value })}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => { setIsEditDialogOpen(false); resetForm(); setRequestToEdit(null); }}>
              Cancel
            </Button>
            <Button onClick={handleUpdateRequest}>
              Update Task
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <AlertDialog open={requestToDelete !== null} onOpenChange={(open) => !open && setRequestToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the task "{requestToDelete?.title}". This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setRequestToDelete(null)}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction onClick={() => requestToDelete && handleDeleteRequest(requestToDelete)}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* View Details Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <Ticket className="w-6 h-6 text-[#0F2A44]" />
              Task Details
            </DialogTitle>
            <DialogDescription>
              Detailed information about task #{requestToView?.id}
            </DialogDescription>
          </DialogHeader>

          {requestToView && (
            <div className="grid gap-6 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-neutral-500">Title</p>
                  <p className="text-lg font-semibold text-neutral-900">{requestToView.title}</p>
                </div>
                <div className="flex justify-end items-start gap-2">
                  <Badge className={getStatusColor(requestToView.status)}>
                    {requestToView.status.replace('_', ' ')}
                  </Badge>
                  <Badge variant="outline" className={getPriorityColor(requestToView.priority)}>
                    {requestToView.priority}
                  </Badge>
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-sm font-medium text-neutral-500">Description</p>
                <p className="text-neutral-700 bg-neutral-50 p-3 rounded-lg border border-neutral-100">
                  {requestToView.description}
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-neutral-500">
                    <Filter className="w-4 h-4" />
                    <span className="text-sm font-medium">Category</span>
                  </div>
                  <p className="text-neutral-900">{requestToView.category}</p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-neutral-500">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm font-medium">Location</span>
                  </div>
                  <p className="text-neutral-900">{requestToView.location}</p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-neutral-500">
                    <User className="w-4 h-4" />
                    <span className="text-sm font-medium">Reported By</span>
                  </div>
                  <p className="text-neutral-900">{requestToView.reportedBy || 'System'}</p>
                </div>
              </div>

              <div className="border-t border-neutral-100 pt-6">
                <div className="flex items-center gap-2 mb-4">
                  <Info className="w-5 h-5 text-[#0F2A44]" />
                  <h4 className="font-semibold text-neutral-900">Assignment Details</h4>
                </div>
                
                <div className="bg-[#0F2A44]/5 p-4 rounded-xl border border-[#0F2A44]/10">
                  {(() => {
                    const staff = staffAccounts.find(s => String(s.id) === requestToView.assignedTo);
                    const contract = requestToView.contractId ? contracts.find(c => Number(c.id) === Number(requestToView.contractId)) : null;

                    if (staff) {
                      return (
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center border border-[#0F2A44]/10 shadow-sm text-2xl">
                            {staff.firstName.charAt(0)}
                          </div>
                          <div>
                            <p className="font-semibold text-[#0F2A44]">{staff.firstName} {staff.lastName}</p>
                            <p className="text-sm text-neutral-600">Assigned Staff Member</p>
                          </div>
                        </div>
                      );
                    }

                    if (contract) {
                      return (
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center border border-[#0F2A44]/10 shadow-sm">
                            <Building2 className="w-6 h-6 text-[#0F2A44]" />
                          </div>
                          <div>
                            <p className="font-semibold text-[#0F2A44]">{contract.vendorName}</p>
                            <p className="text-sm text-neutral-600">External Vendor (Contract)</p>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div className="flex items-center gap-4 text-neutral-500">
                        <AlertCircle className="w-6 h-6" />
                        <div>
                          <p className="font-semibold">Unassigned</p>
                          <p className="text-sm">No staff or vendor has been assigned yet.</p>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>

              {(requestToView.createdAt || requestToView.updatedAt) && (
                <div className="flex items-center gap-4 pt-4 border-t border-neutral-100 text-xs text-neutral-500">
                  {requestToView.createdAt && (
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>Created: {new Date(requestToView.createdAt).toLocaleString()}</span>
                    </div>
                  )}
                  {requestToView.updatedAt && (
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>Last Updated: {new Date(requestToView.updatedAt).toLocaleString()}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          <DialogFooter>
            <Button className="bg-[#0F2A44] hover:bg-[#1a3a5a]" onClick={() => setIsViewDialogOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
