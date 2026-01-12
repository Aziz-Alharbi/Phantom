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
  XCircle,
  AlertTriangle,
  Camera,
  Plus,
  Play,
  Sparkles,
  DoorClosed,
  Wrench,
  FileText,
  Image
} from 'lucide-react';
import type { RoomTask } from './HousekeepingApp';
import { toast } from 'sonner';

interface HousekeepingRoomDetailsProps {
  room: RoomTask;
  onUpdateStatus: (taskId: string, status: RoomTask['status']) => void;
  onAddNote: (taskId: string, note: string) => void;
}

export function HousekeepingRoomDetails({ 
  room, 
  onUpdateStatus,
  onAddNote 
}: HousekeepingRoomDetailsProps) {
  const [showNotes, setShowNotes] = useState(false);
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
    setShowNotes(false);
  };

  const handleImageUpload = () => {
    // Simulate image upload
    const newImage = `https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=300&fit=crop`;
    setUploadedImages([...uploadedImages, newImage]);
    toast.success('Photo uploaded');
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-700';
      case 'normal':
        return 'bg-blue-100 text-blue-700';
      case 'low':
        return 'bg-neutral-100 text-neutral-700';
      default:
        return 'bg-neutral-100 text-neutral-700';
    }
  };

  const getGuestStatusBadge = () => {
    switch (room.guestStatus) {
      case 'checkout':
        return <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Checkout</Badge>;
      case 'occupied':
        return <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100">Occupied</Badge>;
      case 'empty':
        return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">Empty</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="p-4 space-y-4">
      {/* Room Header */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-20 h-20 rounded-2xl flex flex-col items-center justify-center ${getPriorityColor(room.priority)}`}>
                <p className="text-sm opacity-70">Room</p>
                <p className="text-3xl font-bold">{room.roomNumber}</p>
              </div>
              <div>
                <h1 className="text-2xl text-neutral-900 mb-1">
                  {room.taskType === 'cleaning' ? 'Clean Room' : 'Inspection'}
                </h1>
                <div className="flex items-center gap-2 text-neutral-600">
                  <Clock className="w-4 h-4" />
                  <span>{room.time}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {room.vip && (
            <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100 text-sm px-3 py-1">
              <Star className="w-4 h-4 mr-1" />
              VIP Guest
            </Badge>
          )}
          {room.priority === 'high' && (
            <Badge className="bg-red-100 text-red-700 hover:bg-red-100 text-sm px-3 py-1">
              High Priority
            </Badge>
          )}
          {getGuestStatusBadge()}
        </div>
      </Card>

      {/* Room Information */}
      <Card className="p-6 space-y-4">
        <h2 className="text-neutral-900 text-lg">Room Information</h2>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between py-3 border-b border-neutral-200">
            <span className="text-neutral-600">Floor</span>
            <span className="text-neutral-900 font-medium">{room.floor}F</span>
          </div>
          <div className="flex items-center justify-between py-3 border-b border-neutral-200">
            <span className="text-neutral-600">Last Cleaned</span>
            <span className="text-neutral-900 font-medium">{room.lastCleaned || 'N/A'}</span>
          </div>
          <div className="flex items-center justify-between py-3">
            <span className="text-neutral-600">Current Status</span>
            <Badge className={`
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
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-3">
            <FileText className="w-5 h-5 text-blue-600" />
            <h3 className="text-neutral-900">Notes from Reception</h3>
          </div>
          <p className="text-neutral-700 leading-relaxed">{room.notes}</p>
        </Card>
      )}

      {/* Status Update Buttons */}
      {room.status !== 'done' && (
        <div className="space-y-3">
          <h2 className="text-neutral-900 text-lg">Update Status</h2>
          
          <div className="grid grid-cols-2 gap-3">
            {room.status === 'pending' && (
              <Button
                size="lg"
                className="h-20 bg-blue-600 hover:bg-blue-700 flex-col gap-2"
                onClick={() => handleStatusUpdate('started')}
              >
                <Play className="w-6 h-6" />
                <span>Start Task</span>
              </Button>
            )}
            
            {(room.status === 'pending' || room.status === 'started') && (
              <Button
                size="lg"
                className="h-20 bg-purple-600 hover:bg-purple-700 flex-col gap-2"
                onClick={() => handleStatusUpdate('cleaning')}
              >
                <Sparkles className="w-6 h-6" />
                <span>Cleaning</span>
              </Button>
            )}
            
            {room.status !== 'pending' && (
              <Button
                size="lg"
                className="h-20 bg-green-600 hover:bg-green-700 flex-col gap-2"
                onClick={() => handleStatusUpdate('done')}
              >
                <CheckCircle className="w-6 h-6" />
                <span>Complete</span>
              </Button>
            )}
            
            <Button
              size="lg"
              variant="outline"
              className="h-20 flex-col gap-2 border-2 border-orange-200 text-orange-700 hover:bg-orange-50"
              onClick={() => handleStatusUpdate('unable')}
            >
              <DoorClosed className="w-6 h-6" />
              <span className="text-xs">Guest In Room</span>
            </Button>
          </div>
        </div>
      )}

      {/* Add Notes Section */}
      <Card className="p-6">
        <Button
          variant="outline"
          size="lg"
          className="w-full h-16 mb-4"
          onClick={() => setShowNotes(!showNotes)}
        >
          <FileText className="w-5 h-5 mr-2" />
          {showNotes ? 'Hide Notes' : 'Add Notes'}
        </Button>

        {showNotes && (
          <div className="space-y-4">
            <div>
              <Label htmlFor="note" className="text-base mb-2 block">Your Note</Label>
              <Textarea
                id="note"
                placeholder="Enter any issues or observations..."
                className="min-h-32 text-base"
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
              />
            </div>

            <div>
              <Label className="text-base mb-3 block">Add Photos</Label>
              <Button
                variant="outline"
                size="lg"
                className="w-full h-24 flex-col gap-2 border-2 border-dashed"
                onClick={handleImageUpload}
              >
                <Camera className="w-8 h-8 text-blue-600" />
                <span>Take Photo</span>
              </Button>
            </div>

            {uploadedImages.length > 0 && (
              <div className="grid grid-cols-2 gap-3">
                {uploadedImages.map((img, index) => (
                  <div key={index} className="relative rounded-lg overflow-hidden border-2 border-neutral-200">
                    <img src={img} alt={`Upload ${index + 1}`} className="w-full h-32 object-cover" />
                    <Badge className="absolute top-2 right-2 bg-green-600">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Uploaded
                    </Badge>
                  </div>
                ))}
              </div>
            )}

            <Button
              size="lg"
              className="w-full h-14"
              onClick={handleSaveNote}
            >
              Save Note
            </Button>
          </div>
        )}
      </Card>

      {/* Quick Actions */}
      <Card className="p-6">
        <h3 className="text-neutral-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 gap-3">
          <Button
            variant="outline"
            size="lg"
            className="h-16 justify-start text-left"
            onClick={() => toast.info('Maintenance request feature coming soon')}
          >
            <Wrench className="w-5 h-5 mr-3 text-orange-600" />
            <div>
              <p className="font-medium">Report Maintenance</p>
              <p className="text-xs text-neutral-500">Report issues in this room</p>
            </div>
          </Button>
        </div>
      </Card>
    </div>
  );
}
