import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Search, Mail, Phone, MapPin, Calendar, Pencil } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";

interface Guest {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  checkIn: string;
  checkOut: string;
  roomNumber: string;
  status: 'active' | 'checked-out';
  totalStays: number;
  totalSpent: number;
}

type ModalType = 'details' | 'checkout' | null;

export function Guests() {
  const [searchTerm, setSearchTerm] = useState('');
  const [open, setOpen] = useState(false);
  const [modalType, setModalType] = useState<ModalType>(null);
  const [selectedGuest, setSelectedGuest] = useState<Guest | null>(null);
  const [mode, setMode] = useState<"view" | "edit">("view");

  const openModal = (type: Exclude<ModalType, null>, guest: Guest) => {
  setMode("view");          // ✅ صفّر الوضع كل مرة
  setModalType(type);
  setSelectedGuest(guest);
  setOpen(true);
};

const closeModal = () => {
  setOpen(false);
  setModalType(null);
  setSelectedGuest(null);
};

  const guests: Guest[] = [
    {
      id: '1',
      name: 'John Smith',
      email: 'john.smith@email.com',
      phone: '+1 (555) 123-4567',
      address: 'New York, NY',
      checkIn: '2025-11-16',
      checkOut: '2025-11-18',
      roomNumber: '101',
      status: 'active',
      totalStays: 5,
      totalSpent: 1245,
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      phone: '+1 (555) 234-5678',
      address: 'Los Angeles, CA',
      checkIn: '2025-11-17',
      checkOut: '2025-11-20',
      roomNumber: '205',
      status: 'active',
      totalStays: 3,
      totalSpent: 897,
    },
    {
      id: '3',
      name: 'Michael Brown',
      email: 'mbrown@email.com',
      phone: '+1 (555) 345-6789',
      address: 'Chicago, IL',
      checkIn: '2025-11-16',
      checkOut: '2025-11-19',
      roomNumber: '304',
      status: 'active',
      totalStays: 8,
      totalSpent: 2340,
    },
    {
      id: '4',
      name: 'Emily Davis',
      email: 'emily.davis@email.com',
      phone: '+1 (555) 456-7890',
      address: 'Houston, TX',
      checkIn: '2025-11-18',
      checkOut: '2025-11-21',
      roomNumber: '412',
      status: 'active',
      totalStays: 2,
      totalSpent: 598,
    },
    {
      id: '5',
      name: 'David Wilson',
      email: 'dwilson@email.com',
      phone: '+1 (555) 567-8901',
      address: 'Phoenix, AZ',
      checkIn: '2025-11-14',
      checkOut: '2025-11-16',
      roomNumber: '302',
      status: 'checked-out',
      totalStays: 12,
      totalSpent: 4567,
    },
    {
      id: '6',
      name: 'Lisa Anderson',
      email: 'lisa.a@email.com',
      phone: '+1 (555) 678-9012',
      address: 'Philadelphia, PA',
      checkIn: '2025-11-15',
      checkOut: '2025-11-18',
      roomNumber: '203',
      status: 'active',
      totalStays: 6,
      totalSpent: 1789,
    },
  ];

  const filteredGuests = guests.filter(guest =>
    guest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    guest.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    guest.phone.includes(searchTerm) ||
    guest.roomNumber.includes(searchTerm)
  );

  const getInitials = (name: string) =>
    name.split(' ').map(n => n[0]).join('').toUpperCase();

  const handleConfirmCheckout = () => {
    // هنا تحط منطق الـ checkout (API) لاحقاً
    closeModal();
  };



  return (
    <div className="space-y-6">

      {/* POPUP */}
      
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {modalType === "checkout"
                ? "Confirm Check Out"
                : mode === "edit"
                  ? "Edit Guest"
                  : "Guest Details"}
            </DialogTitle>

          </DialogHeader>

{selectedGuest && modalType === "details" ? (
  mode === "edit" ? (
    // ✅ EDIT ONLY
    <div className="space-y-3">
      <Input
        value={selectedGuest.name}
        onChange={(e) => setSelectedGuest({ ...selectedGuest, name: e.target.value })}
      />
      <Input
        value={selectedGuest.email}
        onChange={(e) => setSelectedGuest({ ...selectedGuest, email: e.target.value })}
      />
      <Input
        value={selectedGuest.phone}
        onChange={(e) => setSelectedGuest({ ...selectedGuest, phone: e.target.value })}
      />
      <Input
        value={selectedGuest.roomNumber}
        onChange={(e) => setSelectedGuest({ ...selectedGuest, roomNumber: e.target.value })}
      />

      <div className="flex gap-2 pt-2">
        
        <Button
          variant="outline"
          className="flex-1"
          onClick={() => {
            setMode("view");
            setOpen(false);
            setModalType(null);
            setSelectedGuest(null);
          }}
        >
          Cancel
        </Button>

        <Button className="flex-1" onClick={closeModal}>
          Save
        </Button>
      </div>
    </div>
  ) : (
    // ✅ VIEW ONLY
    <div className="space-y-2 text-sm">
      <div><b>Name:</b> {selectedGuest.name}</div>
      <div><b>Room:</b> {selectedGuest.roomNumber}</div>
      <div><b>Email:</b> {selectedGuest.email}</div>
      <div><b>Phone:</b> {selectedGuest.phone}</div>
      <div><b>Stay:</b> {selectedGuest.checkIn} - {selectedGuest.checkOut}</div>
      <div><b>Total Stays:</b> {selectedGuest.totalStays}</div>
      <div><b>Total Spent:</b> ${selectedGuest.totalSpent}</div>

      <div className="pt-3 flex gap-2">
        {/* <Button variant="outline" className="flex-1" onClick={closeModal}>
          Close
        </Button> */}
        <Button
          variant="outline"
          className="flex-1"
          onClick={() => {
            setMode("view");
            closeModal();
          }}
        >
          Close
        </Button>

      </div>
    </div>
  )
) : selectedGuest && modalType === "checkout" ? (
  // ✅ CHECKOUT ONLY
  <div className="space-y-3 text-sm">
    <p>
      Do you want to check out the guest <b>{selectedGuest.name}</b> (Room {selectedGuest.roomNumber})?
    </p>

    <div className="flex gap-2">
      <Button variant="outline" className="flex-1" onClick={closeModal}>
        Cancel
      </Button>
      <Button className="flex-1" onClick={handleConfirmCheckout}>
        Confirm
      </Button>
    </div>
  </div>
) : null}


        </DialogContent>
      </Dialog>

      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-neutral-900 mb-2">Guests</h1>
          <p className="text-neutral-600">View and manage guest information</p>
        </div>
      </div>

      {/* SEARCH */}
      <Card className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <Input
            placeholder="Search by name, email, phone, or room number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </Card>

{/* LIST */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredGuests.map((guest) => (
          <Card key={guest.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-4">
              <Avatar className="w-12 h-12">
                <AvatarFallback className="bg-blue-100 text-blue-600">
                  {getInitials(guest.name)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-neutral-900 mb-1">{guest.name}</p>
                    <Badge variant={guest.status === 'active' ? 'default' : 'outline'}>
                      {guest.status}
                    </Badge>
                  </div>
                  <div className="text-right">
                    <p className="text-neutral-600">Room</p>
                    <p className="text-neutral-900">{guest.roomNumber}</p>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-neutral-600">
                    <Mail className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate">{guest.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-neutral-600">
                    <Phone className="w-4 h-4 flex-shrink-0" />
                    <span>{guest.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-neutral-600">
                    <MapPin className="w-4 h-4 flex-shrink-0" />
                    <span>{guest.address}</span>
                  </div>
                  <div className="flex items-center gap-2 text-neutral-600">
                    <Calendar className="w-4 h-4 flex-shrink-0" />
                    <span>{guest.checkIn} - {guest.checkOut}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-200 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-neutral-600 mb-1">Total Stays</p>
                    <p className="text-neutral-900">{guest.totalStays} times</p>
                  </div>
                  <div>
                    <p className="text-neutral-600 mb-1">Total Spent</p>
                    <p className="text-neutral-900">${guest.totalSpent}</p>
                  </div>
                </div>

                <div className="mt-4 flex gap-2">

                
                <Button
                  size="sm"
                  variant="ghost"
                  title="Edit"
                  onClick={() => {
                    setSelectedGuest(guest);
                    setModalType("details");
                    setMode("edit");
                    setOpen(true);
                  }}
                  

                >
                  <Pencil className="w-4 h-4" />
                </Button>
                

                
                
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => {
                    setSelectedGuest(guest);
                    setModalType("details");
                    setMode("view");
                    setOpen(true);
                  }}
                  >
                    View Details
                  </Button>

                    <Button
                      variant="default"
                      size="sm"
                      className="flex-1"
                      onClick={() => openModal('checkout', guest)}
                    >
                      Check Out
                    </Button>



                  
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
