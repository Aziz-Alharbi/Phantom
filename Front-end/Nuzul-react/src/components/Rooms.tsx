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


type RoomStatus = 'available' | 'occupied' | 'maintenance' | 'reserved' | 'soon';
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
    { id: '12', number: '403', type: 'single', status: 'soon', floor: 4, price: 99, amenities: ['wifi', 'tv'], capacity: 1 },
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
      case 'soon':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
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



  const validateRoom = (room: Room) => {
    if (!room.number.trim()) return "Room number is required";
    if (!room.type) return "Room type is required";
    if (!room.status) return "Room status is required";
    if (room.floor <= 0) return "Floor must be greater than 0";
    if (room.capacity <= 0) return "Capacity must be at least 1";
    if (room.price <= 0) return "Price must be greater than 0";
    return null;
  };

  const emptyRoom: Room = {
    id: "",
    number: "",
    type: "single",
    status: "available",
    floor: 1,
    price: 0,
    amenities: [],
    capacity: 1,
  };

  const [newRoom, setNewRoom] = useState<Room>(emptyRoom);


  const isReadOnly = mode === "view";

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


          <Button onClick={() => {
            setNewRoom(emptyRoom);
            setAddRoomOpen(true);
          }}>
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
              <SelectItem value="soon">Soon</SelectItem>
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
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

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    disabled={room.status !== "available"}
                    onClick={() => {
                      setSelectedRoom(room);
                      setMode("book");
                      setRoomModalOpen(true);
                    }}
                  >
                    Book
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSelectedRoom(room);
                      setMode("view");
                      setRoomModalOpen(true);
                    }}
                  >
                    View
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

            {/* {mode === "view" && selectedRoom && (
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
                <div className="flex justify-between">
                  <span className="text-neutral-500">Room number</span>
                  <span className="text-neutral-900">{selectedRoom.number}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Floor</span>
                  <span className="text-neutral-900">{selectedRoom.floor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Capacity</span>
                  <span className="text-neutral-900">{selectedRoom.capacity}</span>
                </div>
              </div>
            )} */}

            {/* {mode === "edit" && selectedRoom && ( */}
            {(mode === "view" || mode === "edit") && selectedRoom && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Room Number</Label>
                    <Input
                      disabled={isReadOnly}
                      value={selectedRoom.number}
                      onChange={(e) => setSelectedRoom({ ...selectedRoom, number: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Floor</Label>
                    <Input
                      disabled={isReadOnly}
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
                      disabled={isReadOnly}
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
                      disabled={isReadOnly}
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
                        <SelectItem value="soon">Soon</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Price / night</Label>
                    <Input
                      disabled={isReadOnly}
                      type="number"
                      value={selectedRoom.price}
                      onChange={(e) => setSelectedRoom({ ...selectedRoom, price: Number(e.target.value || 0) })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Capacity</Label>
                    <Input
                      disabled={isReadOnly}
                      type="number"
                      min={1}
                      value={selectedRoom.capacity}
                      onChange={(e) => setSelectedRoom({ ...selectedRoom, capacity: Number(e.target.value || 1) })}
                    />
                  </div>
                </div>

                {!isReadOnly && (
                  <div className="flex justify-end gap-2 pt-2">
                    <Button
                      onClick={() => {
                        if (!selectedRoom) return;

                        const error = validateRoom(selectedRoom);
                        if (error) {
                          alert(error);
                          return;
                        }

                        setRooms(prev =>
                          prev.map(r => (r.id === selectedRoom.id ? selectedRoom : r))
                        );

                        setRoomModalOpen(false);
                      }}
                    >
                      Save
                    </Button>
                  </div>
                )}



              </div>
            )}


            {mode === "book" && (
              <div className="space-y-4">
                {/* Guest */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="guest-name">Guest Name</Label>
                    <Input id="guest-name" placeholder="Enter guest name" autoComplete="name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="guest-email">Email</Label>
                    <Input id="guest-email" type="email" placeholder="guest@example.com" autoComplete="email" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="guest-phone">Phone</Label>
                    <Input id="guest-phone" placeholder="+1 (555) 000-0000" autoComplete="tel" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="room-select">Room</Label>
                    <Select>
                      <SelectTrigger id="room-select">
                        <SelectValue placeholder="Select room" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="101">101 - Single</SelectItem>
                        <SelectItem value="103">103 - Double</SelectItem>
                        <SelectItem value="202">202 - Deluxe</SelectItem>
                        <SelectItem value="301">301 - Suite</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Dates */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="check-in">Check-in Date</Label>
                    <Input id="check-in" type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="check-out">Check-out Date</Label>
                    <Input id="check-out" type="date" />
                  </div>
                </div>

                {/* Guests + Status */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="guests">Number of Guests</Label>
                    <Select>
                      <SelectTrigger id="guests">
                        <SelectValue placeholder="Select guests" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 Guest</SelectItem>
                        <SelectItem value="2">2 Guests</SelectItem>
                        <SelectItem value="3">3 Guests</SelectItem>
                        <SelectItem value="4">4 Guests</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="status">Status</Label>
                    <Select defaultValue="pending">
                      <SelectTrigger id="status">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="confirmed">Confirmed</SelectItem>
                        <SelectItem value="checked_in">Checked-in</SelectItem>
                        <SelectItem value="checked_out">Checked-out</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                        <SelectItem value="no_show">No-show</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Source + Payment */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="source">Source</Label>
                    <Select defaultValue="walk_in">
                      <SelectTrigger id="source">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="walk_in">Walk-in</SelectItem>
                        <SelectItem value="online">Online</SelectItem>
                        <SelectItem value="phone">Phone</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="payment-status">Payment</Label>
                    <Select defaultValue="unpaid">
                      <SelectTrigger id="payment-status">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="unpaid">Unpaid</SelectItem>
                        <SelectItem value="partial">Partial</SelectItem>
                        <SelectItem value="paid">Paid</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Price */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="discount">Discount (optional)</Label>
                    <Input id="discount" type="number" placeholder="0" />
                  </div>

                  <div className="space-y-2">
                    <Label>Summary</Label>
                    <div className="rounded-md border border-neutral-200 p-3 text-sm text-neutral-700">
                      <div className="flex justify-between">
                        <span>Nights</span>
                        <span>—</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Rate</span>
                        <span>—</span>
                      </div>
                      <div className="flex justify-between font-medium text-neutral-900 pt-2">
                        <span>Total</span>
                        <span>—</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <Label htmlFor="notes">Notes (optional)</Label>
                  <Input id="notes" placeholder="Special requests / internal notes..." />
                </div>

              </div>
            )}


            <div className="pt-4 flex justify-end gap-2">
              <Button variant="outline" onClick={() => setRoomModalOpen(false)}>
                Close
              </Button>
              {mode === "book" && (
                <Button
                  onClick={() => {
                    const error = validateRoom(newRoom);
                    if (error) {
                      alert(error);
                      return;
                    }

                    setRooms((prev) => [
                      { ...newRoom, id: crypto.randomUUID() },
                      ...prev,
                    ]);

                    setAddRoomOpen(false);
                  }}
                >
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
              <DialogDescription>Enter room details</DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              {/* Room Number */}
              <div className="space-y-2">
                <Label>Room Number</Label>
                <Input
                  placeholder="e.g. 305"
                  value={newRoom.number}
                  onChange={(e) =>
                    setNewRoom({ ...newRoom, number: e.target.value })
                  }
                />
              </div>

              {/* Type */}
              <div className="space-y-2">
                <Label>Type</Label>
                <Select
                  value={newRoom.type}
                  onValueChange={(val) =>
                    setNewRoom({ ...newRoom, type: val as RoomType })
                  }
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

              {/* Status */}
              <div className="space-y-2">
                <Label>Status</Label>
                <Select
                  value={newRoom.status}
                  onValueChange={(val) =>
                    setNewRoom({ ...newRoom, status: val as RoomStatus })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="available">Available</SelectItem>
                    <SelectItem value="occupied">Occupied</SelectItem>
                    <SelectItem value="reserved">Reserved</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                    <SelectItem value="soon">Soon</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Floor + Capacity */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Floor</Label>
                  <Input
                    type="number"
                    value={newRoom.floor}
                    onChange={(e) =>
                      setNewRoom({ ...newRoom, floor: Number(e.target.value || 0) })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label>Capacity</Label>
                  <Input
                    type="number"
                    min={1}
                    value={newRoom.capacity}
                    onChange={(e) =>
                      setNewRoom({ ...newRoom, capacity: Number(e.target.value || 1) })
                    }
                  />
                </div>
              </div>

              {/* Price */}
              <div className="space-y-2">
                <Label>Price per night</Label>
                <Input
                  type="number"
                  value={newRoom.price}
                  onChange={(e) =>
                    setNewRoom({ ...newRoom, price: Number(e.target.value || 0) })
                  }
                />
              </div>

              <Input
                type="file"
                accept="image/*"
                multiple
              />

              {/* متقدم */}
              {/* <Input
                placeholder="Available from (YYYY-MM-DD HH:mm)"
                type="datetime-local"
  /> */}
              {/* <Input
                placeholder="Cleaning time (minutes) - optional"
                type="number"
  />
              <Input placeholder="Maintenance priority (High/Medium/Low) - optional" />
              <Input placeholder="Internal notes (staff only) - optional" /> */}

              {/* <div className="flex justify-end gap-2 pt-2">
                <Button variant="outline" onClick={() => setAddRoomOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setAddRoomOpen(false)}>Create Room</Button>
              </div> */}

              <div className="flex justify-end gap-2 pt-2">
                <Button variant="outline" onClick={() => setAddRoomOpen(false)}>
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    const error = validateRoom(newRoom);
                    if (error) {
                      alert(error);
                      return;
                    }

                    setRooms((prev) => [
                      { ...newRoom, id: crypto.randomUUID() },
                      ...prev,
                    ]);

                    setAddRoomOpen(false);
                  }}
                >
                  Create Room
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>




      </div>

    </div>

  );

}