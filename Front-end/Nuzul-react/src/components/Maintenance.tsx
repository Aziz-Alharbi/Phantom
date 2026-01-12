import { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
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
  MapPin
} from 'lucide-react';
import { toast } from 'sonner';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';

type MaintenanceStatus = 'pending' | 'in-progress' | 'completed' | 'cancelled';
type MaintenancePriority = 'low' | 'medium' | 'high' | 'urgent';
type MaintenanceCategory = 'plumbing' | 'electrical' | 'hvac' | 'carpentry' | 'cleaning' | 'appliance' | 'structural' | 'other';

interface MaintenanceRequest {
  id: string;
  title: string;
  description: string;
  category: MaintenanceCategory;
  priority: MaintenancePriority;
  status: MaintenanceStatus;
  location: string;
  assignedTo: string;
  reportedBy: string;
  createdAt: string;
  updatedAt: string;
}

export function Maintenance() {
  const [requests, setRequests] = useState<MaintenanceRequest[]>([
    {
      id: 'MNT-001',
      title: 'Leaking Faucet in Room 205',
      description: 'Guest reported water dripping from bathroom sink faucet',
      category: 'plumbing',
      priority: 'high',
      status: 'in-progress',
      location: 'Room 205',
      assignedTo: 'John Smith',
      reportedBy: 'Reception Staff',
      createdAt: '2 hours ago',
      updatedAt: '1 hour ago',
    },
    {
      id: 'MNT-002',
      title: 'AC Not Cooling - Room 312',
      description: 'Air conditioning unit running but not cooling effectively',
      category: 'hvac',
      priority: 'urgent',
      status: 'pending',
      location: 'Room 312',
      assignedTo: 'Unassigned',
      reportedBy: 'Guest',
      createdAt: '30 min ago',
      updatedAt: '30 min ago',
    },
    {
      id: 'MNT-003',
      title: 'Flickering Lights in Lobby',
      description: 'Multiple ceiling lights flickering near reception area',
      category: 'electrical',
      priority: 'medium',
      status: 'in-progress',
      location: 'Lobby',
      assignedTo: 'Mike Johnson',
      reportedBy: 'Manager',
      createdAt: '5 hours ago',
      updatedAt: '2 hours ago',
    },
    {
      id: 'MNT-004',
      title: 'Door Lock Malfunction - Room 108',
      description: 'Electronic door lock not responding to key cards',
      category: 'electrical',
      priority: 'urgent',
      status: 'pending',
      location: 'Room 108',
      assignedTo: 'Unassigned',
      reportedBy: 'Guest',
      createdAt: '15 min ago',
      updatedAt: '15 min ago',
    },
    {
      id: 'MNT-005',
      title: 'Broken Window in Gym',
      description: 'Cracked window pane needs replacement',
      category: 'structural',
      priority: 'medium',
      status: 'completed',
      location: 'Gym',
      assignedTo: 'John Smith',
      reportedBy: 'Maintenance Staff',
      createdAt: '2 days ago',
      updatedAt: '1 day ago',
    },
    {
      id: 'MNT-006',
      title: 'Carpet Stain Removal - Room 220',
      description: 'Large stain on bedroom carpet requires professional cleaning',
      category: 'cleaning',
      priority: 'low',
      status: 'completed',
      location: 'Room 220',
      assignedTo: 'Cleaning Team',
      reportedBy: 'Housekeeping',
      createdAt: '3 days ago',
      updatedAt: '1 day ago',
    },
    {
      id: 'MNT-007',
      title: 'Pool Pump Making Noise',
      description: 'Unusual grinding sound from pool filtration pump',
      category: 'other',
      priority: 'high',
      status: 'pending',
      location: 'Pool Area',
      assignedTo: 'Pool Maintenance',
      reportedBy: 'Staff',
      createdAt: '1 hour ago',
      updatedAt: '1 hour ago',
    },
    {
      id: 'MNT-008',
      title: 'Refrigerator Not Working - Room 401',
      description: 'Mini fridge not cooling, food spoiled',
      category: 'appliance',
      priority: 'high',
      status: 'in-progress',
      location: 'Room 401',
      assignedTo: 'Mike Johnson',
      reportedBy: 'Guest',
      createdAt: '4 hours ago',
      updatedAt: '3 hours ago',
    },
  ]);

  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [requestToDelete, setRequestToDelete] = useState<MaintenanceRequest | null>(null);
  const [requestToEdit, setRequestToEdit] = useState<MaintenanceRequest | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'plumbing' as MaintenanceCategory,
    priority: 'medium' as MaintenancePriority,
    location: '',
    assignedTo: '',
    reportedBy: '',
  });

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      category: 'plumbing',
      priority: 'medium',
      location: '',
      assignedTo: '',
      reportedBy: '',
    });
  };

  const handleAddRequest = () => {
    if (!formData.title.trim() || !formData.description.trim() || !formData.location.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    const newRequest: MaintenanceRequest = {
      id: `MNT-${String(requests.length + 1).padStart(3, '0')}`,
      title: formData.title,
      description: formData.description,
      category: formData.category,
      priority: formData.priority,
      status: 'pending',
      location: formData.location,
      assignedTo: formData.assignedTo || 'Unassigned',
      reportedBy: formData.reportedBy || 'System',
      createdAt: 'Just now',
      updatedAt: 'Just now',
    };

    setRequests([newRequest, ...requests]);
    toast.success(`Maintenance request "${formData.title}" created successfully`);
    resetForm();
    setIsAddDialogOpen(false);
  };

  const handleUpdateRequest = () => {
    if (!requestToEdit || !formData.title.trim() || !formData.description.trim() || !formData.location.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    const updatedRequests = requests.map(req =>
      req.id === requestToEdit.id
        ? {
            ...req,
            title: formData.title,
            description: formData.description,
            category: formData.category,
            priority: formData.priority,
            location: formData.location,
            assignedTo: formData.assignedTo || 'Unassigned',
            reportedBy: formData.reportedBy || 'System',
            updatedAt: 'Just now',
          }
        : req
    );

    setRequests(updatedRequests);
    toast.success('Maintenance request updated successfully');
    resetForm();
    setRequestToEdit(null);
    setIsEditDialogOpen(false);
  };

  const handleDeleteRequest = (request: MaintenanceRequest) => {
    setRequests(requests.filter(r => r.id !== request.id));
    toast.success(`Request "${request.title}" deleted successfully`);
    setRequestToDelete(null);
  };

  const handleStatusChange = (requestId: string, newStatus: MaintenanceStatus) => {
    const updatedRequests = requests.map(req =>
      req.id === requestId ? { ...req, status: newStatus, updatedAt: 'Just now' } : req
    );
    setRequests(updatedRequests);
    toast.success('Status updated successfully');
  };

  const openEditDialog = (request: MaintenanceRequest) => {
    setRequestToEdit(request);
    setFormData({
      title: request.title,
      description: request.description,
      category: request.category,
      priority: request.priority,
      location: request.location,
      assignedTo: request.assignedTo === 'Unassigned' ? '' : request.assignedTo,
      reportedBy: request.reportedBy,
    });
    setIsEditDialogOpen(true);
  };

  const filteredRequests = requests.filter(request => {
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || request.priority === priorityFilter;
    const matchesCategory = categoryFilter === 'all' || request.category === categoryFilter;
    return matchesStatus && matchesPriority && matchesCategory;
  });

  const totalRequests = requests.length;
  const pendingRequests = requests.filter(r => r.status === 'pending').length;
  const inProgressRequests = requests.filter(r => r.status === 'in-progress').length;
  const completedRequests = requests.filter(r => r.status === 'completed').length;

  const getPriorityColor = (priority: MaintenancePriority) => {
    switch (priority) {
      case 'low':
        return 'bg-blue-100 text-blue-700 hover:bg-blue-100';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700 hover:bg-yellow-100';
      case 'high':
        return 'bg-orange-100 text-orange-700 hover:bg-orange-100';
      case 'urgent':
        return 'bg-red-100 text-red-700 hover:bg-red-100';
    }
  };

  const getStatusColor = (status: MaintenanceStatus) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 hover:bg-yellow-100';
      case 'in-progress':
        return 'bg-blue-100 text-blue-700 hover:bg-blue-100';
      case 'completed':
        return 'bg-green-100 text-green-700 hover:bg-green-100';
      case 'cancelled':
        return 'bg-gray-100 text-gray-700 hover:bg-gray-100';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-neutral-900 mb-2">Maintenance Management</h1>
          <p className="text-neutral-600">Track and manage maintenance requests across the property</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              New Request
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Create Maintenance Request</DialogTitle>
              <DialogDescription>
                Submit a new maintenance request for the property.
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
                  placeholder="Detailed description of the maintenance issue"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value as MaintenanceCategory })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="plumbing">Plumbing</SelectItem>
                      <SelectItem value="electrical">Electrical</SelectItem>
                      <SelectItem value="hvac">HVAC</SelectItem>
                      <SelectItem value="carpentry">Carpentry</SelectItem>
                      <SelectItem value="cleaning">Cleaning</SelectItem>
                      <SelectItem value="appliance">Appliance</SelectItem>
                      <SelectItem value="structural">Structural</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="priority">Priority</Label>
                  <Select value={formData.priority} onValueChange={(value) => setFormData({ ...formData, priority: value as MaintenancePriority })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location *</Label>
                <Input 
                  id="location" 
                  placeholder="e.g. Room 205, Lobby, Pool Area" 
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="assignedTo">Assigned To</Label>
                  <Input 
                    id="assignedTo" 
                    placeholder="Staff member name" 
                    value={formData.assignedTo}
                    onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reportedBy">Reported By</Label>
                  <Input 
                    id="reportedBy" 
                    placeholder="Your name" 
                    value={formData.reportedBy}
                    onChange={(e) => setFormData({ ...formData, reportedBy: e.target.value })}
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => { setIsAddDialogOpen(false); resetForm(); }}>
                Cancel
              </Button>
              <Button onClick={handleAddRequest}>
                Create Request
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
              <p className="text-neutral-600 mb-1">Total Requests</p>
              <p className="text-neutral-900">{totalRequests}</p>
            </div>
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <Wrench className="w-6 h-6 text-blue-600" />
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
          <div className="flex-1 grid grid-cols-3 gap-4">
            <div>
              <label className="text-neutral-600 mb-2 block">Status</label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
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
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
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
                  <SelectItem value="plumbing">Plumbing</SelectItem>
                  <SelectItem value="electrical">Electrical</SelectItem>
                  <SelectItem value="hvac">HVAC</SelectItem>
                  <SelectItem value="carpentry">Carpentry</SelectItem>
                  <SelectItem value="cleaning">Cleaning</SelectItem>
                  <SelectItem value="appliance">Appliance</SelectItem>
                  <SelectItem value="structural">Structural</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </Card>

      {/* Requests List */}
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
                    <span>Assigned: {request.assignedTo}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>Created: {request.createdAt}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 ml-4">
                <Select 
                  value={request.status} 
                  onValueChange={(value) => handleStatusChange(request.id, value as MaintenanceStatus)}
                >
                  <SelectTrigger className="w-[140px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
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
              <span className="text-sm text-neutral-500">Updated: {request.updatedAt}</span>
            </div>
          </Card>
        ))}

        {filteredRequests.length === 0 && (
          <Card className="p-12 text-center">
            <Wrench className="w-12 h-12 text-neutral-400 mx-auto mb-3" />
            <p className="text-neutral-600">No maintenance requests found matching your filters</p>
          </Card>
        )}
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Maintenance Request</DialogTitle>
            <DialogDescription>
              Update the maintenance request details.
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
                placeholder="Detailed description of the maintenance issue"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-category">Category</Label>
                <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value as MaintenanceCategory })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="plumbing">Plumbing</SelectItem>
                    <SelectItem value="electrical">Electrical</SelectItem>
                    <SelectItem value="hvac">HVAC</SelectItem>
                    <SelectItem value="carpentry">Carpentry</SelectItem>
                    <SelectItem value="cleaning">Cleaning</SelectItem>
                    <SelectItem value="appliance">Appliance</SelectItem>
                    <SelectItem value="structural">Structural</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-priority">Priority</Label>
                <Select value={formData.priority} onValueChange={(value) => setFormData({ ...formData, priority: value as MaintenancePriority })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                  </SelectContent>
                </Select>
              </div>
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
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-assignedTo">Assigned To</Label>
                <Input 
                  id="edit-assignedTo" 
                  placeholder="Staff member name" 
                  value={formData.assignedTo}
                  onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-reportedBy">Reported By</Label>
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
              Update Request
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
              This will permanently delete the maintenance request "{requestToDelete?.title}". This action cannot be undone.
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
    </div>
  );
}
