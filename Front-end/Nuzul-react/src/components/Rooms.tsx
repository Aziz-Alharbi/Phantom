import { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Bed, Users, Wifi, Coffee, Tv, Filter, Upload, Pencil } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { RoomImport } from './RoomImport';
import { Input } from './ui/input';
import { Label } from './ui/label';


type RoomStatus = 'available' | 'occupied' | 'maintenance' | 'reserved';
type RoomType = 'single' | 'double' | 'suite' | 'deluxe';

interface Room {
  id: string;
  number: string;
  type: RoomType;
  status: RoomStatus;
  floor: number;
  price: number;
  amenities: string[];
  capacity: number;
}

export function Rooms() {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterType, setFilterType] = useState<string>('all');
  const [showImport, setShowImport] = useState(false);
  const [open, setOpen] = useState(false);


  const [rooms, setRooms] = useState<Room[]>([
    { id: '1', number: '101', type: 'single', status: 'available', floor: 1, price: 99, amenities: ['wifi', 'tv'], capacity: 1 },
    { id: '2', number: '102', type: 'double', status: 'occupied', floor: 1, price: 149, amenities: ['wifi', 'tv', 'coffee'], capacity: 2 },
    { id: '3', number: '103', type: 'double', status: 'available', floor: 1, price: 149, amenities: ['wifi', 'tv', 'coffee'], capacity: 2 },
    { id: '4', number: '201', type: 'suite', status: 'reserved', floor: 2, price: 299, amenities: ['wifi', 'tv', 'coffee'], capacity: 4 },
    { id: '5', number: '202', type: 'deluxe', status: 'available', floor: 2, price: 399, amenities: ['wifi', 'tv', 'coffee'], capacity: 2 },
    { id: '6', number: '203', type: 'double', status: 'occupied', floor: 2, price: 149, amenities: ['wifi', 'tv'], capacity: 2 },
    { id: '7', number: '301', type: 'suite', status: 'available', floor: 3, price: 299, amenities: ['wifi', 'tv', 'coffee'], capacity: 4 },
    { id: '8', number: '302', type: 'single', status: 'maintenance', floor: 3, price: 99, amenities: ['wifi', 'tv'], capacity: 1 },
    { id: '9', number: '303', type: 'deluxe', status: 'occupied', floor: 3, price: 399, amenities: ['wifi', 'tv', 'coffee'], capacity: 2 },
    { id: '10', number: '401', type: 'suite', status: 'available', floor: 4, price: 299, amenities: ['wifi', 'tv', 'coffee'], capacity: 4 },
    { id: '11', number: '402', type: 'double', status: 'available', floor: 4, price: 149, amenities: ['wifi', 'tv', 'coffee'], capacity: 2 },
    { id: '12', number: '403', type: 'single', status: 'reserved', floor: 4, price: 99, amenities: ['wifi', 'tv'], capacity: 1 },
  ]);

  const handleImportRooms = (importedRooms: Omit<Room, 'id'>[]) => {
    const newRooms = importedRooms.map((room, index) => ({
      ...room,
      id: `imported-${Date.now()}-${index}`,
    }));
    setRooms(prev => [...prev, ...newRooms]);
    setShowImport(false);
  };

  

  const filteredRooms = rooms.filter(room => {
    const statusMatch = filterStatus === 'all' || room.status === filterStatus;
    const typeMatch = filterType === 'all' || room.type === filterType;
    return statusMatch && typeMatch;
  });

  const getStatusColor = (status: RoomStatus) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'occupied':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'maintenance':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'reserved':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      default:
        return '';
    }
  };

  const amenityIcons: Record<string, any> = {
    wifi: Wifi,
    tv: Tv,
    coffee: Coffee,
  };

  const [addRoomOpen, setAddRoomOpen] = useState(false);

  const [bookOpen, setBookOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<any>(null);

  const [roomModalOpen, setRoomModalOpen] = useState(false);
  const [mode, setMode] = useState<"book" | "view" | "edit">("view");






  
// If showing import view, render that instead
  if (showImport) {
    return <RoomImport onImport={handleImportRooms} onCancel={() => setShowImport(false)} />;
  }
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-neutral-900 mb-2">Rooms</h1>
          <p className="text-neutral-600">Manage and view all hotel rooms</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setShowImport(true)}>
            <Upload className="w-4 h-4 mr-2" />
            Import from PDF
          </Button>
          {/* <Button>Add Room</Button> */}
          <Button onClick={() => setAddRoomOpen(true)}>
            Add Room
          </Button>
          

        </div>

        
      </div>

      

      {/* Filters */}
      <Card className="p-4">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-neutral-600" />
            <span className="text-neutral-700">Filters:</span>
          </div>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="available">Available</SelectItem>
              <SelectItem value="occupied">Occupied</SelectItem>
              <SelectItem value="reserved">Reserved</SelectItem>
              <SelectItem value="maintenance">Maintenance</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="single">Single</SelectItem>
              <SelectItem value="double">Double</SelectItem>
              <SelectItem value="suite">Suite</SelectItem>
              <SelectItem value="deluxe">Deluxe</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      

      {/* Rooms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredRooms.map((room) => (
          <Card key={room.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="h-32 bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
              <Bed className="w-12 h-12 text-white" />
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-neutral-900 mb-1">Room {room.number}</p>
                  <p className="text-neutral-600 capitalize">{room.type}</p>
                </div>
                <Badge variant="outline" className={getStatusColor(room.status)}>
                  {room.status}
                </Badge>
              </div>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-neutral-600">
                  <Users className="w-4 h-4" />
                  <span>Up to {room.capacity} guest{room.capacity > 1 ? 's' : ''}</span>
                </div>
                <div className="flex items-center gap-2">
                  {room.amenities.map((amenity) => {
                    const Icon = amenityIcons[amenity];
                    return Icon ? <Icon key={amenity} className="w-4 h-4 text-neutral-600" /> : null;
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-200 flex items-center justify-between">
                <span className="text-neutral-900">${room.price}/night</span>
                

                <Button
                  variant="outline"
                  size="sm"
                  disabled={room.status === "maintenance"} // خله disabled للـ maintenance فقط لو تبي
                  onClick={() => {
                    setSelectedRoom(room);
                    setMode(room.status === "available" ? "book" : "view");
                    setRoomModalOpen(true);
                  }}
                >
                  {room.status === "available" ? "Book" : "View"}
                </Button>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setSelectedRoom(room);
                    setMode("edit");
                    setRoomModalOpen(true);
                  }}
                >
                  <Pencil className="w-4 h-4" />
                </Button>


              </div>
            </div>
          </Card>

          
        ))}


          <Dialog open={roomModalOpen} onOpenChange={setRoomModalOpen}>
  <DialogContent className="sm:max-w-md">
    <DialogHeader>
      <DialogTitle>
        {mode === "book"
          ? `Book Room ${selectedRoom?.number ?? ""}`
          : `Room ${selectedRoom?.number ?? ""} Details`}
      </DialogTitle>
      <DialogDescription>
        {mode === "book" ? "Enter booking details" : "Room information"}
      </DialogDescription>
    </DialogHeader>

    {mode === "view" && selectedRoom && (
      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-neutral-500">Type</span>
          <span className="text-neutral-900">{selectedRoom.type}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-neutral-500">Status</span>
          <span className="text-neutral-900">{selectedRoom.status}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-neutral-500">Price</span>
          <span className="text-neutral-900">{selectedRoom.price}/night</span>
        </div>
      </div>
    )}

      {mode === "edit" && selectedRoom && (
  <div className="space-y-4">
    <div className="grid grid-cols-2 gap-4">
      <div className="space-y-2">
        <Label>Room Number</Label>
        <Input
          value={selectedRoom.number}
          onChange={(e) => setSelectedRoom({ ...selectedRoom, number: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label>Floor</Label>
        <Input
          type="number"
          value={selectedRoom.floor}
          onChange={(e) => setSelectedRoom({ ...selectedRoom, floor: Number(e.target.value || 0) })}
        />
      </div>
    </div>

    <div className="grid grid-cols-2 gap-4">
      <div className="space-y-2">
        <Label>Type</Label>
        <Select
          value={selectedRoom.type}
          onValueChange={(val) => setSelectedRoom({ ...selectedRoom, type: val })}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="single">Single</SelectItem>
            <SelectItem value="double">Double</SelectItem>
            <SelectItem value="suite">Suite</SelectItem>
            <SelectItem value="deluxe">Deluxe</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Status</Label>
        <Select
          value={selectedRoom.status}
          onValueChange={(val) => setSelectedRoom({ ...selectedRoom, status: val })}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="available">Available</SelectItem>
            <SelectItem value="occupied">Occupied</SelectItem>
            <SelectItem value="reserved">Reserved</SelectItem>
            <SelectItem value="maintenance">Maintenance</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>

    <div className="grid grid-cols-2 gap-4">
      <div className="space-y-2">
        <Label>Price / night</Label>
        <Input
          type="number"
          value={selectedRoom.price}
          onChange={(e) => setSelectedRoom({ ...selectedRoom, price: Number(e.target.value || 0) })}
        />
      </div>

      <div className="space-y-2">
        <Label>Capacity</Label>
        <Input
          type="number"
          min={1}
          value={selectedRoom.capacity}
          onChange={(e) => setSelectedRoom({ ...selectedRoom, capacity: Number(e.target.value || 1) })}
        />
      </div>
    </div>

    <div className="flex justify-end gap-2 pt-2">
      {/* <Button variant="outline" onClick={() => setRoomModalOpen(false)}>
        Cancel
      </Button> */}
      <Button
        onClick={() => {
          // TODO: update rooms state (replace by id)
          setRoomModalOpen(false);
        }}
      >
        Save
      </Button>
    </div>
  </div>
)}

     
    {mode === "book" && (
      <div className="space-y-4">
        <Input placeholder="Guest name" />
        <Input type="date" />
        <Input type="date" />
      </div>
    )}

    <div className="pt-4 flex justify-end gap-2">
      <Button variant="outline" onClick={() => setRoomModalOpen(false)}>
        Close
      </Button>
      {mode === "book" && (
        <Button onClick={() => setRoomModalOpen(false)}>
          Confirm Booking
        </Button>
      )}
    </div>
  </DialogContent>
</Dialog>


          <Dialog open={addRoomOpen} onOpenChange={setAddRoomOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Room</DialogTitle>
              <DialogDescription>
                Enter room details
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <Input placeholder="Room Number (e.g. 305)" />
              <Input placeholder="Type (Single, Double, Suite)" />
              <Input placeholder="Price per night" type="number" />

              <div className="flex justify-end gap-2 pt-2">
                <Button variant="outline" onClick={() => setAddRoomOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setAddRoomOpen(false)}>
                  Add Room
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>



        
      </div>
      
    </div>
    
  );
  
}