import { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Building2, Bed, Users, PoundSterling, Wifi, Tv, Coffee } from 'lucide-react';
import hotelImage from "../assets/2f8d3683fb9b80cd68deb62f4cca6b07fdd2765e.png";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';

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

// Sample room data - in a real app this would come from props or a data store
const MOCK_ROOMS: Room[] = [
  { id: '1', number: '101', type: 'single', status: 'available', floor: 1, price: 99, amenities: ['wifi', 'tv'], capacity: 1 },
  { id: '2', number: '102', type: 'double', status: 'occupied', floor: 1, price: 149, amenities: ['wifi', 'tv', 'coffee'], capacity: 2 },
  { id: '3', number: '103', type: 'double', status: 'available', floor: 1, price: 149, amenities: ['wifi', 'tv', 'coffee'], capacity: 2 },
  { id: '4', number: '104', type: 'single', status: 'occupied', floor: 1, price: 99, amenities: ['wifi', 'tv'], capacity: 1 },
  { id: '5', number: '201', type: 'suite', status: 'reserved', floor: 2, price: 299, amenities: ['wifi', 'tv', 'coffee'], capacity: 4 },
  { id: '6', number: '202', type: 'deluxe', status: 'available', floor: 2, price: 399, amenities: ['wifi', 'tv', 'coffee'], capacity: 2 },
  { id: '7', number: '203', type: 'double', status: 'occupied', floor: 2, price: 149, amenities: ['wifi', 'tv'], capacity: 2 },
  { id: '8', number: '204', type: 'double', status: 'available', floor: 2, price: 149, amenities: ['wifi', 'tv', 'coffee'], capacity: 2 },
  { id: '9', number: '301', type: 'suite', status: 'available', floor: 3, price: 299, amenities: ['wifi', 'tv', 'coffee'], capacity: 4 },
  { id: '10', number: '302', type: 'single', status: 'maintenance', floor: 3, price: 99, amenities: ['wifi', 'tv'], capacity: 1 },
  { id: '11', number: '303', type: 'deluxe', status: 'occupied', floor: 3, price: 399, amenities: ['wifi', 'tv', 'coffee'], capacity: 2 },
  { id: '12', number: '304', type: 'double', status: 'reserved', floor: 3, price: 149, amenities: ['wifi', 'tv'], capacity: 2 },
  { id: '13', number: '401', type: 'suite', status: 'available', floor: 4, price: 299, amenities: ['wifi', 'tv', 'coffee'], capacity: 4 },
  { id: '14', number: '402', type: 'double', status: 'available', floor: 4, price: 149, amenities: ['wifi', 'tv', 'coffee'], capacity: 2 },
  { id: '15', number: '403', type: 'single', status: 'reserved', floor: 4, price: 99, amenities: ['wifi', 'tv'], capacity: 1 },
  { id: '16', number: '404', type: 'deluxe', status: 'available', floor: 4, price: 399, amenities: ['wifi', 'tv', 'coffee'], capacity: 2 },
];

export function FloorPlan() {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [hoveredRoom, setHoveredRoom] = useState<string | null>(null);

  // Group rooms by floor
  const roomsByFloor = MOCK_ROOMS.reduce((acc, room) => {
    if (!acc[room.floor]) {
      acc[room.floor] = [];
    }
    acc[room.floor].push(room);
    return acc;
  }, {} as Record<number, Room[]>);

  // Get all floors sorted in descending order (top floor first)
  const floors = Object.keys(roomsByFloor)
    .map(Number)
    .sort((a, b) => b - a);

  const getStatusColor = (status: RoomStatus) => {
    switch (status) {
      case 'available':
        return 'bg-green-500/90 border-green-400';
      case 'occupied':
        return 'bg-red-500/90 border-red-400';
      case 'maintenance':
        return 'bg-orange-500/90 border-orange-400';
      case 'reserved':
        return 'bg-blue-500/90 border-blue-400';
      default:
        return 'bg-neutral-400/90 border-neutral-300';
    }
  };

  const getStatusBadgeColor = (status: RoomStatus) => {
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

  const getRoomStats = () => {
    const total = MOCK_ROOMS.length;
    const available = MOCK_ROOMS.filter(r => r.status === 'available').length;
    const occupied = MOCK_ROOMS.filter(r => r.status === 'occupied').length;
    const reserved = MOCK_ROOMS.filter(r => r.status === 'reserved').length;
    const maintenance = MOCK_ROOMS.filter(r => r.status === 'maintenance').length;
    
    return { total, available, occupied, reserved, maintenance };
  };

  const stats = getRoomStats();

  // Define room window positions for visual layout (percentage-based positioning)
  // This creates a grid of clickable windows on the hotel facade
  const getRoomPosition = (roomNumber: string) => {
    const floor = parseInt(roomNumber[0]);
    const position = parseInt(roomNumber.slice(1)) - 1;
    
    // Calculate positions based on floor and room number
    // Each floor has 4 rooms
    const roomsPerFloor = 4;
    const floorFromBottom = floor - 1;
    
    // Position from top (inverted)
    const top = 18 + (4 - floor) * 16; // Start at 18%, increment by 16% per floor
    const left = 15 + (position % roomsPerFloor) * 18; // Start at 15%, increment by 18% per room
    
    return { top: `${top}%`, left: `${left}%` };
  };

  const amenityIcons: Record<string, any> = {
    wifi: Wifi,
    tv: Tv,
    coffee: Coffee,
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <Building2 className="w-8 h-8 text-blue-600" />
          <div>
            <h1 className="text-neutral-900">Hotel Floor Plan</h1>
            <p className="text-neutral-600">Click on any room to view details and availability</p>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          <Card className="p-4 bg-neutral-50 border-neutral-200">
            <p className="text-neutral-600 mb-1">Total Rooms</p>
            <p className="text-neutral-900">{stats.total}</p>
          </Card>
          <Card className="p-4 bg-green-50 border-green-200">
            <p className="text-green-700 mb-1">Available</p>
            <p className="text-green-900">{stats.available}</p>
          </Card>
          <Card className="p-4 bg-red-50 border-red-200">
            <p className="text-red-700 mb-1">Occupied</p>
            <p className="text-red-900">{stats.occupied}</p>
          </Card>
          <Card className="p-4 bg-blue-50 border-blue-200">
            <p className="text-blue-700 mb-1">Reserved</p>
            <p className="text-blue-900">{stats.reserved}</p>
          </Card>
          <Card className="p-4 bg-orange-50 border-orange-200">
            <p className="text-orange-700 mb-1">Maintenance</p>
            <p className="text-orange-900">{stats.maintenance}</p>
          </Card>
        </div>

        {/* Legend */}
        <Card className="p-4">
          <p className="text-neutral-700 mb-3">Status Legend:</p>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-green-500 rounded border-2 border-green-400"></div>
              <span className="text-neutral-600">Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-red-500 rounded border-2 border-red-400"></div>
              <span className="text-neutral-600">Occupied</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-500 rounded border-2 border-blue-400"></div>
              <span className="text-neutral-600">Reserved</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-orange-500 rounded border-2 border-orange-400"></div>
              <span className="text-neutral-600">Maintenance</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Hotel Building Visualization with Clickable Rooms */}
      <Card className="p-6 bg-gradient-to-b from-sky-100 to-sky-50 overflow-hidden">
        <div className="relative mx-auto max-w-5xl">
          {/* Hotel Building Image */}
          <div className="relative rounded-lg overflow-hidden shadow-2xl">
            <img 
              src={hotelImage} 
              alt="Hotel Building"
              className="w-full h-auto"
            />
            
            {/* Interactive Room Overlay */}
            <div className="absolute inset-0">
              {MOCK_ROOMS.map((room) => {
                const position = getRoomPosition(room.number);
                const isHovered = hoveredRoom === room.id;
                
                return (
                  <button
                    key={room.id}
                    onClick={() => setSelectedRoom(room)}
                    onMouseEnter={() => setHoveredRoom(room.id)}
                    onMouseLeave={() => setHoveredRoom(null)}
                    className={`
                      absolute w-[12%] h-[12%] rounded-sm border-2
                      transition-all duration-200 cursor-pointer
                      ${getStatusColor(room.status)}
                      ${isHovered ? 'scale-110 z-10 shadow-lg' : 'scale-100'}
                    `}
                    style={{
                      top: position.top,
                      left: position.left,
                    }}
                  >
                    <div className="flex flex-col items-center justify-center h-full text-white">
                      <span className="text-xs font-mono drop-shadow-md">{room.number}</span>
                      {isHovered && (
                        <span className="text-[10px] opacity-90 mt-0.5 capitalize">{room.type}</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Building Label */}
          <div className="text-center mt-4">
            <p className="text-neutral-700">Interactive Hotel Floor Plan</p>
            <p className="text-neutral-500 text-sm">Hover over rooms to preview, click for details</p>
          </div>
        </div>
      </Card>

      {/* Room Detail Modal */}
      <Dialog open={!!selectedRoom} onOpenChange={(open) => !open && setSelectedRoom(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Room {selectedRoom?.number}</DialogTitle>
            <DialogDescription>
              Floor {selectedRoom?.floor} • {selectedRoom?.type && selectedRoom.type.charAt(0).toUpperCase() + selectedRoom.type.slice(1)} Room
            </DialogDescription>
          </DialogHeader>
          
          {selectedRoom && (
            <div className="space-y-4">
              {/* Room visual preview */}
              <div className="w-full h-32 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
                <Bed className="w-16 h-16 text-white" />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-neutral-600">Status</span>
                <Badge variant="outline" className={getStatusBadgeColor(selectedRoom.status)}>
                  {selectedRoom.status}
                </Badge>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-neutral-600">
                  <Users className="w-4 h-4" />
                  <span>Capacity</span>
                </div>
                <span className="text-neutral-900">Up to {selectedRoom.capacity} guest{selectedRoom.capacity > 1 ? 's' : ''}</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-neutral-600">
                  <PoundSterling className="w-4 h-4" />
                  <span>Price</span>
                </div>
                <span className="text-neutral-900">£{selectedRoom.price}/night</span>
              </div>

              <div className="pt-4 border-t border-neutral-200">
                <p className="text-neutral-600 mb-3">Amenities</p>
                <div className="flex flex-wrap gap-2">
                  {selectedRoom.amenities.map((amenity) => {
                    const Icon = amenityIcons[amenity];
                    return (
                      <div key={amenity} className="flex items-center gap-1.5 px-3 py-1.5 bg-neutral-100 rounded-lg">
                        {Icon && <Icon className="w-4 h-4 text-neutral-600" />}
                        <span className="text-neutral-700 capitalize text-sm">{amenity}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <Button 
                  className="flex-1"
                  disabled={selectedRoom.status === 'occupied' || selectedRoom.status === 'maintenance'}
                >
                  {selectedRoom.status === 'available' ? 'Book Now' : 'View Details'}
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => setSelectedRoom(null)}
                >
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}