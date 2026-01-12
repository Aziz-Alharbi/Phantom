import { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  Video, 
  Circle, 
  Filter, 
  Camera, 
  AlertCircle,
  Clock,
  CheckCircle,
  XCircle,
  Plus,
  Trash2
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

type CameraStatus = 'online' | 'offline';
type CameraLocation = 'lobby' | 'reception' | 'parking' | 'corridor' | 'pool' | 'gym' | 'restaurant';

interface Camera {
  id: string;
  name: string;
  location: CameraLocation;
  status: CameraStatus;
  lastActive: string;
}

interface ActivityLog {
  id: string;
  cameraName: string;
  event: string;
  timestamp: string;
  type: 'motion' | 'offline' | 'online' | 'alert';
}

export function CameraMonitoring() {
  const [cameras, setCameras] = useState<Camera[]>([
    { id: 'cam-001', name: 'Lobby - Main Entrance', location: 'lobby', status: 'online', lastActive: '2 min ago' },
    { id: 'cam-002', name: 'Lobby - Elevator Area', location: 'lobby', status: 'online', lastActive: '1 min ago' },
    { id: 'cam-003', name: 'Reception Desk', location: 'reception', status: 'online', lastActive: '3 min ago' },
    { id: 'cam-004', name: 'Reception - Waiting Area', location: 'reception', status: 'online', lastActive: '1 min ago' },
    { id: 'cam-005', name: 'Parking Lot - Entrance', location: 'parking', status: 'online', lastActive: '5 min ago' },
    { id: 'cam-006', name: 'Parking Lot - Main Area', location: 'parking', status: 'offline', lastActive: '2 hours ago' },
    { id: 'cam-007', name: 'Corridor - Floor 1', location: 'corridor', status: 'online', lastActive: '2 min ago' },
    { id: 'cam-008', name: 'Corridor - Floor 2', location: 'corridor', status: 'online', lastActive: '4 min ago' },
    { id: 'cam-009', name: 'Corridor - Floor 3', location: 'corridor', status: 'online', lastActive: '1 min ago' },
    { id: 'cam-010', name: 'Pool Area - Deck', location: 'pool', status: 'online', lastActive: '6 min ago' },
    { id: 'cam-011', name: 'Gym - Main Floor', location: 'gym', status: 'offline', lastActive: '1 hour ago' },
    { id: 'cam-012', name: 'Restaurant - Dining Area', location: 'restaurant', status: 'online', lastActive: '2 min ago' },
  ]);

  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([
    { id: 'log-001', cameraName: 'Lobby - Main Entrance', event: 'Motion detected at entrance', timestamp: '2 min ago', type: 'motion' },
    { id: 'log-002', cameraName: 'Reception Desk', event: 'Motion detected', timestamp: '3 min ago', type: 'motion' },
    { id: 'log-003', cameraName: 'Parking Lot - Main Area', event: 'Camera went offline', timestamp: '2 hours ago', type: 'offline' },
    { id: 'log-004', cameraName: 'Corridor - Floor 3', event: 'Motion detected in hallway', timestamp: '5 min ago', type: 'motion' },
    { id: 'log-005', cameraName: 'Pool Area - Deck', event: 'Motion detected', timestamp: '8 min ago', type: 'motion' },
    { id: 'log-006', cameraName: 'Gym - Main Floor', event: 'Camera went offline', timestamp: '1 hour ago', type: 'offline' },
    { id: 'log-007', cameraName: 'Reception - Waiting Area', event: 'Suspicious activity detected', timestamp: '12 min ago', type: 'alert' },
    { id: 'log-008', cameraName: 'Restaurant - Dining Area', event: 'Motion detected', timestamp: '15 min ago', type: 'motion' },
    { id: 'log-009', cameraName: 'Lobby - Elevator Area', event: 'Camera reconnected', timestamp: '1 hour ago', type: 'online' },
    { id: 'log-010', cameraName: 'Corridor - Floor 2', event: 'Motion detected', timestamp: '20 min ago', type: 'motion' },
  ]);

  const [locationFilter, setLocationFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [cameraToDelete, setCameraToDelete] = useState<Camera | null>(null);
  
  // Form state for new camera
  const [newCameraName, setNewCameraName] = useState('');
  const [newCameraLocation, setNewCameraLocation] = useState<CameraLocation>('lobby');

  const handleSnapshot = (cameraName: string) => {
    toast.success(`Snapshot captured from ${cameraName}`);
  };

  const handleAddCamera = () => {
    if (!newCameraName.trim()) {
      toast.error('Please enter a camera name');
      return;
    }

    const newCamera: Camera = {
      id: `cam-${String(cameras.length + 1).padStart(3, '0')}`,
      name: newCameraName,
      location: newCameraLocation,
      status: 'online',
      lastActive: 'Just now',
    };

    setCameras([...cameras, newCamera]);
    
    // Add activity log entry
    const newLog: ActivityLog = {
      id: `log-${String(activityLogs.length + 1).padStart(3, '0')}`,
      cameraName: newCameraName,
      event: 'Camera registered and connected',
      timestamp: 'Just now',
      type: 'online',
    };
    setActivityLogs([newLog, ...activityLogs]);

    toast.success(`Camera "${newCameraName}" registered successfully`);
    
    // Reset form
    setNewCameraName('');
    setNewCameraLocation('lobby');
    setIsAddDialogOpen(false);
  };

  const handleDeleteCamera = (camera: Camera) => {
    setCameras(cameras.filter(c => c.id !== camera.id));
    
    // Add activity log entry
    const newLog: ActivityLog = {
      id: `log-${String(activityLogs.length + 1).padStart(3, '0')}`,
      cameraName: camera.name,
      event: 'Camera removed from system',
      timestamp: 'Just now',
      type: 'offline',
    };
    setActivityLogs([newLog, ...activityLogs]);

    toast.success(`Camera "${camera.name}" deleted successfully`);
    setCameraToDelete(null);
  };

  const filteredCameras = cameras.filter(camera => {
    const matchesLocation = locationFilter === 'all' || camera.location === locationFilter;
    const matchesStatus = statusFilter === 'all' || camera.status === statusFilter;
    return matchesLocation && matchesStatus;
  });

  const onlineCameras = cameras.filter(c => c.status === 'online').length;
  const offlineCameras = cameras.filter(c => c.status === 'offline').length;

  const getActivityIcon = (type: ActivityLog['type']) => {
    switch (type) {
      case 'motion':
        return <AlertCircle className="w-4 h-4 text-blue-600" />;
      case 'offline':
        return <XCircle className="w-4 h-4 text-red-600" />;
      case 'online':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'alert':
        return <AlertCircle className="w-4 h-4 text-orange-600" />;
    }
  };

  const getActivityColor = (type: ActivityLog['type']) => {
    switch (type) {
      case 'motion':
        return 'bg-blue-50 border-blue-200';
      case 'offline':
        return 'bg-red-50 border-red-200';
      case 'online':
        return 'bg-green-50 border-green-200';
      case 'alert':
        return 'bg-orange-50 border-orange-200';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header with Add Camera Button */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-neutral-900 mb-2">Camera Monitoring</h1>
          <p className="text-neutral-600">Monitor security cameras across the property</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Register Camera
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Register New Camera</DialogTitle>
              <DialogDescription>
                Enter the details for the new camera to add to the monitoring system.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Camera Name</Label>
                <Input 
                  id="name" 
                  placeholder="e.g. Lobby - Main Entrance" 
                  value={newCameraName}
                  onChange={(e) => setNewCameraName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Select value={newCameraLocation} onValueChange={(value) => setNewCameraLocation(value as CameraLocation)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lobby">Lobby</SelectItem>
                    <SelectItem value="reception">Reception</SelectItem>
                    <SelectItem value="parking">Parking</SelectItem>
                    <SelectItem value="corridor">Corridor</SelectItem>
                    <SelectItem value="pool">Pool</SelectItem>
                    <SelectItem value="gym">Gym</SelectItem>
                    <SelectItem value="restaurant">Restaurant</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddCamera}>
                Register Camera
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards - 12 Column Grid */}
      <div className="grid-12">
        <Card className="col-span-4 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-neutral-600 mb-1">Total Cameras</p>
              <p className="text-neutral-900">{cameras.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <Video className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="col-span-4 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-neutral-600 mb-1">Online</p>
              <p className="text-neutral-900">{onlineCameras}</p>
            </div>
            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="col-span-4 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-neutral-600 mb-1">Offline</p>
              <p className="text-neutral-900">{offlineCameras}</p>
            </div>
            <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
              <XCircle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid-12">
        {/* Main Camera Grid - 8 columns */}
        <div className="col-span-8 space-y-6">
          {/* Filters */}
          <Card className="p-4">
            <div className="flex items-center gap-4">
              <Filter className="w-5 h-5 text-neutral-600" />
              <div className="flex-1 grid grid-cols-2 gap-4">
                <div>
                  <label className="text-neutral-600 mb-2 block">Location</label>
                  <Select value={locationFilter} onValueChange={setLocationFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Locations" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Locations</SelectItem>
                      <SelectItem value="lobby">Lobby</SelectItem>
                      <SelectItem value="reception">Reception</SelectItem>
                      <SelectItem value="parking">Parking</SelectItem>
                      <SelectItem value="corridor">Corridor</SelectItem>
                      <SelectItem value="pool">Pool</SelectItem>
                      <SelectItem value="gym">Gym</SelectItem>
                      <SelectItem value="restaurant">Restaurant</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-neutral-600 mb-2 block">Status</label>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="online">Online</SelectItem>
                      <SelectItem value="offline">Offline</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </Card>

          {/* Camera Grid - 2 columns within 8-column span */}
          <div className="grid grid-cols-2 gap-5">
            {filteredCameras.map((camera) => (
              <Card key={camera.id} className="overflow-hidden">
                {/* Camera Feed Placeholder */}
                <div className="relative bg-neutral-900 aspect-video flex items-center justify-center">
                  {camera.status === 'online' ? (
                    <>
                      {/* Simulated camera feed with grid pattern */}
                      <div className="absolute inset-0 bg-gradient-to-br from-neutral-800 to-neutral-900 opacity-50" />
                      <div className="absolute inset-0 grid grid-cols-8 grid-rows-6">
                        {Array.from({ length: 48 }).map((_, i) => (
                          <div key={i} className="border border-neutral-700/20" />
                        ))}
                      </div>
                      <Video className="w-12 h-12 text-neutral-600 relative z-10" />
                      
                      {/* Live indicator */}
                      <div className="absolute top-3 left-3 flex items-center gap-2 bg-red-600 px-2 py-1 rounded">
                        <Circle className="w-2 h-2 text-white fill-white animate-pulse" />
                        <span className="text-white text-xs">LIVE</span>
                      </div>

                      {/* Timestamp */}
                      <div className="absolute bottom-3 left-3 bg-black/60 px-2 py-1 rounded">
                        <span className="text-white text-xs">{new Date().toLocaleTimeString()}</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <Video className="w-12 h-12 text-neutral-700" />
                      <div className="absolute top-3 left-3">
                        <Badge variant="destructive">OFFLINE</Badge>
                      </div>
                    </>
                  )}
                </div>

                {/* Camera Info */}
                <div className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="text-neutral-900 mb-1">{camera.name}</h3>
                      <p className="text-neutral-600 text-sm capitalize">{camera.location}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant={camera.status === 'online' ? 'default' : 'destructive'}
                        className={camera.status === 'online' ? 'bg-green-100 text-green-700 hover:bg-green-100' : ''}
                      >
                        {camera.status === 'online' ? 'Online' : 'Offline'}
                      </Badge>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                        onClick={() => setCameraToDelete(camera)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-neutral-600 text-sm">
                      <Clock className="w-4 h-4" />
                      <span>{camera.lastActive}</span>
                    </div>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleSnapshot(camera.name)}
                      disabled={camera.status === 'offline'}
                    >
                      <Camera className="w-4 h-4 mr-2" />
                      Snapshot
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {filteredCameras.length === 0 && (
            <Card className="p-12 text-center">
              <Video className="w-12 h-12 text-neutral-400 mx-auto mb-3" />
              <p className="text-neutral-600">No cameras found matching your filters</p>
            </Card>
          )}
        </div>

        {/* Activity Log Sidebar - 4 columns */}
        <div className="col-span-4 space-y-4">
          <Card className="p-4">
            <h3 className="text-neutral-900 mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-neutral-600" />
              Activity Log
            </h3>
            
            <div className="space-y-3 max-h-[800px] overflow-y-auto">
              {activityLogs.map((log) => (
                <div 
                  key={log.id} 
                  className={`p-3 rounded-lg border ${getActivityColor(log.type)}`}
                >
                  <div className="flex items-start gap-2 mb-2">
                    {getActivityIcon(log.type)}
                    <div className="flex-1 min-w-0">
                      <p className="text-neutral-900 text-sm mb-1">{log.event}</p>
                      <p className="text-neutral-600 text-xs truncate">{log.cameraName}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-neutral-500 text-xs">
                    <Clock className="w-3 h-3" />
                    <span>{log.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Status Legend */}
          <Card className="p-4">
            <h3 className="text-neutral-900 mb-3">Status Legend</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-neutral-600 text-sm">Online - Camera active</span>
              </div>
              <div className="flex items-center gap-2">
                <XCircle className="w-4 h-4 text-red-600" />
                <span className="text-neutral-600 text-sm">Offline - Connection lost</span>
              </div>
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-blue-600" />
                <span className="text-neutral-600 text-sm">Motion detected</span>
              </div>
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-orange-600" />
                <span className="text-neutral-600 text-sm">Alert - Needs attention</span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Delete Camera Dialog */}
      <AlertDialog open={cameraToDelete !== null} onOpenChange={(open) => !open && setCameraToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete {cameraToDelete?.name} from the monitoring system.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setCameraToDelete(null)}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction onClick={() => cameraToDelete && handleDeleteCamera(cameraToDelete)}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}