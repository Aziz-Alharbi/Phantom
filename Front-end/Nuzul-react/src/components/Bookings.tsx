import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Plus, Search, Calendar, Eye, Pencil, Trash2 } from 'lucide-react';

interface Booking {
  id: string;
  guestName: string;
  roomNumber: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  status: 'pending' | 'confirmed' | 'checked-in' | 'checked-out' | 'cancelled';
  totalAmount: number;
}

export function Bookings() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const [open, setOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<any>(null);

  const [mode, setMode] = useState<"view" | "edit">("view");

  const handleView = (booking: any) => {
    setSelectedBooking(booking);
    setOpen(true);
  };

  const handleDelete = (booking: any) => {
    setSelectedBooking(booking);
    setDeleteOpen(true);
  };

  const handleEdit = (booking: any) => {
    setSelectedBooking(booking);
    setEditOpen(true);
  };

  const bookings: Booking[] = [
    { id: 'BK001', guestName: 'John Smith', roomNumber: '101', checkIn: '2025-11-16', checkOut: '2025-11-18', guests: 1, status: 'confirmed', totalAmount: 198 },
    { id: 'BK002', guestName: 'Sarah Johnson', roomNumber: '205', checkIn: '2025-11-17', checkOut: '2025-11-20', guests: 2, status: 'confirmed', totalAmount: 447 },
    { id: 'BK003', guestName: 'Michael Brown', roomNumber: '304', checkIn: '2025-11-16', checkOut: '2025-11-19', guests: 2, status: 'checked-in', totalAmount: 897 },
    { id: 'BK004', guestName: 'Emily Davis', roomNumber: '412', checkIn: '2025-11-18', checkOut: '2025-11-21', guests: 1, status: 'pending', totalAmount: 297 },
    { id: 'BK005', guestName: 'David Wilson', roomNumber: '302', checkIn: '2025-11-14', checkOut: '2025-11-16', guests: 2, status: 'checked-out', totalAmount: 298 },
    { id: 'BK006', guestName: 'Lisa Anderson', roomNumber: '203', checkIn: '2025-11-15', checkOut: '2025-11-18', guests: 2, status: 'checked-in', totalAmount: 447 },
    { id: 'BK007', guestName: 'James Taylor', roomNumber: '105', checkIn: '2025-11-20', checkOut: '2025-11-22', guests: 1, status: 'confirmed', totalAmount: 198 },
    { id: 'BK008', guestName: 'Emma Martinez', roomNumber: '401', checkIn: '2025-11-19', checkOut: '2025-11-23', guests: 4, status: 'pending', totalAmount: 1196 },
  ];

  const filteredBookings = bookings.filter(booking =>
    booking.guestName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    booking.roomNumber.includes(searchTerm) ||
    booking.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusVariant = (status: Booking['status']) => {
    switch (status) {
      case 'pending':
        return 'outline';
      case 'confirmed':
        return 'default';
      case 'checked-in':
        return 'secondary';
      case 'checked-out':
        return 'outline';
      case 'cancelled':
        return 'destructive';
      default:
        return 'default';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-neutral-900 mb-2">Bookings</h1>
          <p className="text-neutral-600">Manage all hotel reservations</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              New Booking
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Booking</DialogTitle>
              <DialogDescription>
                Enter guest and booking details
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="guest-name">Guest Name</Label>
                  <Input id="guest-name" placeholder="Enter guest name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="guest-email">Email</Label>
                  <Input id="guest-email" type="email" placeholder="guest@example.com" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="guest-phone">Phone</Label>
                  <Input id="guest-phone" placeholder="+1 (555) 000-0000" />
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
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsDialogOpen(false)}>
                  Create Booking
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <Input
            placeholder="Search by guest name, room number, or booking ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </Card>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Booking ID</TableHead>
              <TableHead>Guest Name</TableHead>
              <TableHead>Room</TableHead>
              <TableHead>Check-in</TableHead>
              <TableHead>Check-out</TableHead>
              <TableHead>Guests</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredBookings.map((booking) => (
              <TableRow key={booking.id}>
                <TableCell>{booking.id}</TableCell>
                <TableCell>{booking.guestName}</TableCell>
                <TableCell>{booking.roomNumber}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-neutral-400" />
                    {booking.checkIn}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-neutral-400" />
                    {booking.checkOut}
                  </div>
                </TableCell>
                <TableCell>{booking.guests}</TableCell>
                <TableCell>${booking.totalAmount}</TableCell>
                <TableCell>
                  <Badge variant={getStatusVariant(booking.status)}>
                    {booking.status}
                  </Badge>
                </TableCell>
                <TableCell>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleView(booking)}
                      className="p-2"
                      title="View Details"
                    >
                      <Eye className="w-5 h-5" />
                    </Button>                    
                    
                    {/* <Button variant="ghost" size="sm" 
                    onClick={() => handleEdit(booking)} 
                    className="p-2" title="Edit">
                      <Pencil className="w-5 h-5" />
                    </Button> */}

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setSelectedBooking(booking);
                        setMode("edit");
                        setOpen(true);
                      }}
                    >
                      <Pencil className="w-5 h-5" />
                    </Button>


                    <Button variant="ghost" size="sm" onClick={() => handleDelete(booking)} className="p-2 hover:bg-red-50" title="Delete">
                      <Trash2 className="w-5 h-5 text-red-600" />
                    </Button>

                </TableCell>
              </TableRow>
            ))}

            
          </TableBody>
        </Table>
      </Card>
      
      {/* <Dialog open={open} onOpenChange={setOpen}>
    <DialogContent className="w-full max-w-md">


    <DialogHeader>
      <DialogTitle>Booking Details</DialogTitle>
      <DialogDescription>
        View full booking information.
      </DialogDescription>
    </DialogHeader>

    {selectedBooking && (
      <div className="space-y-3 text-sm">
        <div className="flex justify-between"><span className="text-neutral-500">Booking ID</span><span>{selectedBooking.id}</span></div>
        <div className="flex justify-between"><span className="text-neutral-500">Guest</span><span>{selectedBooking.guestName}</span></div>
        <div className="flex justify-between"><span className="text-neutral-500">Room</span><span>{selectedBooking.room}</span></div>
        <div className="flex justify-between"><span className="text-neutral-500">Check-in</span><span>{selectedBooking.checkIn}</span></div>
        <div className="flex justify-between"><span className="text-neutral-500">Check-out</span><span>{selectedBooking.checkOut}</span></div>
        <div className="flex justify-between"><span className="text-neutral-500">Guests</span><span>{selectedBooking.guests}</span></div>
        <div className="flex justify-between"><span className="text-neutral-500">Amount</span><span>{selectedBooking.amount}</span></div>
        <div className="flex justify-between"><span className="text-neutral-500">Status</span><span>{selectedBooking.status}</span></div>
      </div>
    )}

    <div className="flex justify-end gap-2 pt-4">
      <Button variant="outline" onClick={() => setOpen(false)}>Close</Button>
    </div>
  </DialogContent>
</Dialog> */}



<Dialog open={open} onOpenChange={setOpen}>
  <DialogContent className="w-full max-w-md">
    <DialogHeader>
      <DialogTitle>
        {mode === "edit" ? "Edit Booking" : "Booking Details"}
      </DialogTitle>
      <DialogDescription>
        {mode === "edit"
          ? "Update booking information."
          : "View full booking information."}
      </DialogDescription>
    </DialogHeader>

    {selectedBooking && (
      <>
        {mode === "view" ? (
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-neutral-500">Booking ID</span>
              <span>{selectedBooking.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">Guest</span>
              <span>{selectedBooking.guestName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">Room</span>
              <span>{selectedBooking.roomNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">Check-in</span>
              <span>{selectedBooking.checkIn}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">Check-out</span>
              <span>{selectedBooking.checkOut}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">Guests</span>
              <span>{selectedBooking.guests}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">Amount</span>
              <span>${selectedBooking.totalAmount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">Status</span>
              <span>{selectedBooking.status}</span>
            </div>

            <div className="flex justify-end pt-4">
              <Button variant="outline" onClick={() => setOpen(false)}>
                Close
              </Button>
            </div>
          </div>
        ) :
        
        (
  <div className="space-y-4">
    <div className="space-y-2">
      <Label>Guest Name</Label>
      <Input
        value={selectedBooking.guestName}
        onChange={(e) =>
          setSelectedBooking({ ...selectedBooking, guestName: e.target.value })
        }
      />
    </div>

    <div className="space-y-2">
      <Label>Room Number</Label>
      <Input
        value={selectedBooking.roomNumber}
        onChange={(e) =>
          setSelectedBooking({ ...selectedBooking, roomNumber: e.target.value })
        }
      />
    </div>

    <div className="grid grid-cols-2 gap-4">
      <div className="space-y-2">
        <Label>Check-in</Label>
        <Input
          type="date"
          value={selectedBooking.checkIn}
          onChange={(e) =>
            setSelectedBooking({ ...selectedBooking, checkIn: e.target.value })
          }
        />
      </div>
      <div className="space-y-2">
        <Label>Check-out</Label>
        <Input
          type="date"
          value={selectedBooking.checkOut}
          onChange={(e) =>
            setSelectedBooking({ ...selectedBooking, checkOut: e.target.value })
          }
        />
      </div>
    </div>

    <div className="grid grid-cols-2 gap-4">
      <div className="space-y-2">
        <Label>Guests</Label>
        <Input
          type="number"
          min={1}
          value={selectedBooking.guests}
          onChange={(e) =>
            setSelectedBooking({
              ...selectedBooking,
              guests: Number(e.target.value || 0),
            })
          }
        />
      </div>

      <div className="space-y-2">
        <Label>Status</Label>
        <Select
          value={selectedBooking.status}
          onValueChange={(val) =>
            setSelectedBooking({ ...selectedBooking, status: val })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="confirmed">Confirmed</SelectItem>
            <SelectItem value="checked-in">Checked-in</SelectItem>
            <SelectItem value="checked-out">Checked-out</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>

    <div className="space-y-2">
      <Label>Total Amount</Label>
      <Input
        type="number"
        min={0}
        value={selectedBooking.totalAmount}
        onChange={(e) =>
          setSelectedBooking({
            ...selectedBooking,
            totalAmount: Number(e.target.value || 0),
          })
        }
      />
    </div>

    <div className="flex justify-end gap-2 pt-2">
      <Button
        variant="outline"
        onClick={() => {
          setMode("view");
          setOpen(false);
        }}
      >
        Cancel
      </Button>
      <Button
        onClick={() => {
          // TODO: هنا تحفظ بالتالي (backend أو state)
          setMode("view");
          setOpen(false);
        }}
      >
        Save
      </Button>
    </div>
  </div>
)}

      </>
    )}
  </DialogContent>
</Dialog>



<Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
  <DialogContent className="max-w-sm">
    <DialogHeader>
      <DialogTitle>Delete Booking</DialogTitle>
      <DialogDescription>
        Are you sure you want to delete this booking?
      </DialogDescription>
    </DialogHeader>

    <div className="flex justify-end gap-2">
      <Button variant="outline" onClick={() => setDeleteOpen(false)}>
        Cancel
      </Button>
      <Button variant="destructive">
        Delete
      </Button>
    </div>
  </DialogContent>
</Dialog>
    </div>
    
  );
}
