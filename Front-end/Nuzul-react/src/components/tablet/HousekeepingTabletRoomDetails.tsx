import { useState } from 'react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { 
  Clock,
  Star,
  CheckCircle,
  Camera,
  Play,
  Sparkles,
  DoorClosed,
  Wrench,
  FileText,
} from 'lucide-react';
import type { RoomTask } from './HousekeepingTabletApp';
import { toast } from 'sonner';

interface HousekeepingTabletRoomDetailsProps {
  room: RoomTask;
  onUpdateStatus: (taskId: string, status: RoomTask['status']) => void;
  onAddNote: (taskId: string, note: string) => void;
}

export function HousekeepingTabletRoomDetails({ 
  room, 
  onUpdateStatus,
  onAddNote 
}: HousekeepingTabletRoomDetailsProps) {
  const [noteText, setNoteText] = useState(room.notes || '');
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);

  const handleStatusUpdate = (status: RoomTask['status']) => {
    onUpdateStatus(room.id, status);
    
    // const statusMessages = {
    //   started: 'Task started',
    //   cleaning: 'Cleaning in progress',
    //   done: 'Room completed!',
    //   unable: 'Marked as unable to clean'
    // };
    const statusMessages = {
  pending: "Status pending",
  started: "Cleaning started",
  cleaning: "Room is being cleaned",
  done: "Cleaning completed",
  unable: "Unable to clean",
} as const;
    
    toast.success(statusMessages[status] || 'Status updated');
  };

  const handleSaveNote = () => {
    onAddNote(room.id, noteText);
    toast.success('Note saved');
  };

  const handleImageUpload = () => {
    // Simulate image upload
    const newImage = `https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=400&fit=crop`;
    setUploadedImages([...uploadedImages, newImage]);
    toast.success('Photo uploaded');
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'normal':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'low':
        return 'bg-neutral-100 text-neutral-700 border-neutral-300';
      default:
        return 'bg-neutral-100 text-neutral-700 border-neutral-300';
    }
  };

  const getGuestStatusBadge = () => {
    switch (room.guestStatus) {
      case 'checkout':
        return <Badge className="bg-green-100 text-green-700 hover:bg-green-100 text-base px-4 py-2">Checkout</Badge>;
      case 'occupied':
        return <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100 text-base px-4 py-2">Occupied</Badge>;
      case 'empty':
        return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 text-base px-4 py-2">Empty</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="p-8 space-y-6">
      {/* Room Header */}
      <Card className="p-8">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-6">
            <div className={`w-28 h-28 rounded-3xl flex flex-col items-center justify-center ${getPriorityColor(room.priority)} border-3`}>
              <p className="text-base opacity-70">Room</p>
              <p className="text-4xl font-bold">{room.roomNumber}</p>
            </div>
            <div>
              <h1 className="text-3xl text-neutral-900 mb-3">
                {room.taskType === 'cleaning' ? 'Clean Room' : 'Inspection'}
              </h1>
              <div className="flex items-center gap-3 text-neutral-600 text-lg mb-3">
                <Clock className="w-5 h-5" />
                <span>{room.time}</span>
                <span>•</span>
                <span>Floor {room.floor}</span>
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                {room.vip && (
                  <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100 text-base px-4 py-2">
                    <Star className="w-4 h-4 mr-2" />
                    VIP Guest
                  </Badge>
                )}
                {room.priority === 'high' && (
                  <Badge className="bg-red-100 text-red-700 hover:bg-red-100 text-base px-4 py-2">
                    High Priority
                  </Badge>
                )}
                {getGuestStatusBadge()}
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Status Update Buttons - Larger for Tablet */}
      {room.status !== 'done' && (
        <Card className="p-8">
          <h2 className="text-neutral-900 text-2xl mb-6">Update Status</h2>
          
          <div className="grid grid-cols-4 gap-4">
            {room.status === 'pending' && (
              <Button
                size="lg"
                className="h-32 bg-blue-600 hover:bg-blue-700 flex-col gap-3 text-lg"
                onClick={() => handleStatusUpdate('started')}
              >
                <Play className="w-10 h-10" />
                <span>Start Task</span>
              </Button>
            )}
            
            {(room.status === 'pending' || room.status === 'started') && (
              <Button
                size="lg"
                className="h-32 bg-purple-600 hover:bg-purple-700 flex-col gap-3 text-lg"
                onClick={() => handleStatusUpdate('cleaning')}
              >
                <Sparkles className="w-10 h-10" />
                <span>Cleaning</span>
              </Button>
            )}
            
            {room.status !== 'pending' && (
              <Button
                size="lg"
                className="h-32 bg-green-600 hover:bg-green-700 flex-col gap-3 text-lg"
                onClick={() => handleStatusUpdate('done')}
              >
                <CheckCircle className="w-10 h-10" />
                <span>Complete</span>
              </Button>
            )}
            
            <Button
              size="lg"
              variant="outline"
              className="h-32 flex-col gap-3 border-3 border-orange-300 text-orange-700 hover:bg-orange-50 text-lg"
              onClick={() => handleStatusUpdate('unable')}
            >
              <DoorClosed className="w-10 h-10" />
              <span>Guest In Room</span>
            </Button>
          </div>
        </Card>
      )}

      {/* Two Column Layout for Details */}
      <div className="grid grid-cols-2 gap-6">
        {/* Left Column - Room Info */}
        <div className="space-y-6">
          {/* Room Information */}
          <Card className="p-8">
            <h2 className="text-neutral-900 text-2xl mb-6">Room Information</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between py-4 border-b border-neutral-200">
                <span className="text-neutral-600 text-lg">Floor</span>
                <span className="text-neutral-900 font-semibold text-lg">{room.floor}F</span>
              </div>
              <div className="flex items-center justify-between py-4 border-b border-neutral-200">
                <span className="text-neutral-600 text-lg">Last Cleaned</span>
                <span className="text-neutral-900 font-semibold text-lg">{room.lastCleaned || 'N/A'}</span>
              </div>
              <div className="flex items-center justify-between py-4">
                <span className="text-neutral-600 text-lg">Current Status</span>
                <Badge className={`
                  text-base px-4 py-2
                  ${room.status === 'done' ? 'bg-green-100 text-green-700' : ''}
                  ${room.status === 'started' ? 'bg-blue-100 text-blue-700' : ''}
                  ${room.status === 'cleaning' ? 'bg-purple-100 text-purple-700' : ''}
                  ${room.status === 'pending' ? 'bg-orange-100 text-orange-700' : ''}
                  ${room.status === 'unable' ? 'bg-red-100 text-red-700' : ''}
                  hover:bg-current
                `}>
                  {room.status.charAt(0).toUpperCase() + room.status.slice(1)}
                </Badge>
              </div>
            </div>
          </Card>

          {/* Reception Notes */}
          {room.notes && (
            <Card className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <FileText className="w-6 h-6 text-blue-600" />
                <h3 className="text-neutral-900 text-xl">Notes from Reception</h3>
              </div>
              <p className="text-neutral-700 leading-relaxed text-lg">{room.notes}</p>
            </Card>
          )}
        </div>

        {/* Right Column - Notes and Photos */}
        <div className="space-y-6">
          {/* Add Notes */}
          <Card className="p-8">
            <h3 className="text-neutral-900 text-2xl mb-6">Add Notes</h3>
            
            <div className="space-y-6">
              <div>
                <Label htmlFor="note" className="text-lg mb-3 block">Your Note</Label>
                <Textarea
                  id="note"
                  placeholder="Enter any issues or observations..."
                  className="min-h-40 text-lg p-4"
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                />
              </div>

              <Button
                size="lg"
                className="w-full h-16 text-lg"
                onClick={handleSaveNote}
              >
                Save Note
              </Button>
            </div>
          </Card>

          {/* Photo Upload */}
          <Card className="p-8">
            <h3 className="text-neutral-900 text-2xl mb-6">Add Photos</h3>
            
            <Button
              variant="outline"
              size="lg"
              className="w-full h-32 flex-col gap-3 border-3 border-dashed text-lg"
              onClick={handleImageUpload}
            >
              <Camera className="w-12 h-12 text-blue-600" />
              <span>Take Photo</span>
            </Button>

            {uploadedImages.length > 0 && (
              <div className="grid grid-cols-2 gap-4 mt-6">
                {uploadedImages.map((img, index) => (
                  <div key={index} className="relative rounded-xl overflow-hidden border-3 border-neutral-200">
                    <img src={img} alt={`Upload ${index + 1}`} className="w-full h-40 object-cover" />
                    <Badge className="absolute top-3 right-3 bg-green-600 text-base px-3 py-1">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Uploaded
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Quick Actions */}
          <Card className="p-8">
            <h3 className="text-neutral-900 text-2xl mb-6">Quick Actions</h3>
            <Button
              variant="outline"
              size="lg"
              className="w-full h-20 justify-start text-left text-lg"
              onClick={() => toast.info('Maintenance request feature coming soon')}
            >
              <Wrench className="w-6 h-6 mr-4 text-orange-600" />
              <div>
                <p className="font-semibold">Report Maintenance</p>
                <p className="text-sm text-neutral-500">Report issues in this room</p>
              </div>
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
