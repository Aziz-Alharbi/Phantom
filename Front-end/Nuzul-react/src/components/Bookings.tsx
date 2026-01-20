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
import { Search, Calendar, Eye, Pencil, Trash2, Filter } from 'lucide-react';

interface Booking {
  id: string;
  guestName: string;
  email?: string;
  phone?: string;
  roomNumber: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  status: 'pending' | 'confirmed' | 'checked_in' | 'checked_out' | 'cancelled' | 'no_show';
  source?: 'walk_in' | 'online' | 'phone';
  paymentStatus?: 'unpaid' | 'partial' | 'paid';
  discount?: number;
  totalAmount: number;
  notes?: string;
}

type BookingStatus = Booking["status"];


export function Bookings() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<"all" | BookingStatus>("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");


  const [open, setOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<any>(null);
  const [mode, setMode] = useState<"view" | "edit">("view");

  const handleView = (booking: Booking) => {
    setSelectedBooking(booking);
    setMode("view");
    setOpen(true);
  };

  const handleDelete = (booking: Booking) => {
    setSelectedBooking(booking);
    setDeleteOpen(true);
  };
const [bookingModalOpen, setBookingModalOpen] = useState(false);

// const [bookings, setBookings] = useState<Booking[]>([]);
const [bookings, setBookings] = useState<Booking[]>([

    {
      id: 'BK001',
      guestName: 'John Smith',
      email: 'john.smith@email.com',
      phone: '+1 555 111 0001',
      roomNumber: '101',
      checkIn: '2025-11-16',
      checkOut: '2025-11-18',
      guests: 1,
      status: 'confirmed',
      source: 'online',
      paymentStatus: 'paid',
      discount: 0,
      totalAmount: 198,
      notes: ''
    },
    {
      id: 'BK002',
      guestName: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      phone: '+1 555 111 0002',
      roomNumber: '205',
      checkIn: '2025-11-17',
      checkOut: '2025-11-20',
      guests: 2,
      status: 'confirmed',
      source: 'phone',
      paymentStatus: 'partial',
      discount: 20,
      totalAmount: 447,
      notes: 'Late arrival'
    },
    {
      id: 'BK003',
      guestName: 'Michael Brown',
      email: 'm.brown@email.com',
      phone: '+1 555 111 0003',
      roomNumber: '304',
      checkIn: '2025-11-16',
      checkOut: '2025-11-19',
      guests: 2,
      status: 'checked_in',
      source: 'walk_in',
      paymentStatus: 'paid',
      discount: 0,
      totalAmount: 897,
      notes: ''
    },
    {
      id: 'BK004',
      guestName: 'Emily Davis',
      email: 'emily.d@email.com',
      phone: '+1 555 111 0004',
      roomNumber: '412',
      checkIn: '2025-11-18',
      checkOut: '2025-11-21',
      guests: 1,
      status: 'pending',
      source: 'online',
      paymentStatus: 'unpaid',
      discount: 0,
      totalAmount: 297,
      notes: 'Needs quiet room'
    },
    {
      id: 'BK005',
      guestName: 'David Wilson',
      email: 'd.wilson@email.com',
      phone: '+1 555 111 0005',
      roomNumber: '302',
      checkIn: '2025-11-14',
      checkOut: '2025-11-16',
      guests: 2,
      status: 'checked_out',
      source: 'walk_in',
      paymentStatus: 'paid',
      discount: 0,
      totalAmount: 298,
      notes: ''
    },
    {
      id: 'BK006',
      guestName: 'Lisa Anderson',
      email: 'lisa.a@email.com',
      phone: '+1 555 111 0006',
      roomNumber: '203',
      checkIn: '2025-11-15',
      checkOut: '2025-11-18',
      guests: 2,
      status: 'checked_in',
      source: 'online',
      paymentStatus: 'paid',
      discount: 15,
      totalAmount: 447,
      notes: ''
    },
    {
      id: 'BK007',
      guestName: 'James Taylor',
      email: 'j.taylor@email.com',
      phone: '+1 555 111 0007',
      roomNumber: '105',
      checkIn: '2025-11-20',
      checkOut: '2025-11-22',
      guests: 1,
      status: 'confirmed',
      source: 'phone',
      paymentStatus: 'unpaid',
      discount: 0,
      totalAmount: 198,
      notes: ''
    },
    {
      id: 'BK008',
      guestName: 'Emma Martinez',
      email: 'emma.m@email.com',
      phone: '+1 555 111 0008',
      roomNumber: '401',
      checkIn: '2025-11-19',
      checkOut: '2025-11-23',
      guests: 4,
      status: 'pending',
      source: 'online',
      paymentStatus: 'unpaid',
      discount: 50,
      totalAmount: 1196,
      notes: 'Family stay'
    }
  ]);

  const filteredBookings = bookings.filter((b) => {
    const q = searchTerm.toLowerCase();

    const matchesSearch =
      b.guestName.toLowerCase().includes(q) ||
      b.roomNumber.includes(searchTerm) ||
      b.id.toLowerCase().includes(q);

    const matchesStatus =
      filterStatus === "all" ? true : b.status === filterStatus;

    const inRange = (() => {
      if (!dateFrom && !dateTo) return true;
      const d = new Date(b.checkIn).getTime();
      const from = dateFrom ? new Date(dateFrom).getTime() : -Infinity;
      const to = dateTo ? new Date(dateTo).getTime() : Infinity;
      return d >= from && d <= to;
    })();

    return matchesSearch && matchesStatus && inRange;
  });

  const validateBooking = (booking: Booking) => {
    if (!booking.guestName.trim()) return "Guest name is required";
    if (!booking.roomNumber.trim()) return "Room number is required";
    if (!booking.checkIn) return "Check-in date is required";
    if (!booking.checkOut) return "Check-out date is required";
    //if (booking.guests <= 0) return "Guest count must be at least 1";
    if (booking.totalAmount < 0) return "Total amount cannot be negative";
    if (new Date(booking.checkIn) >= new Date(booking.checkOut)) return "Check-out date must be after check-in date";
    if (booking.status === "checked_in" || booking.status === "checked_out") {
      const now = new Date();
      const checkInDate = new Date(booking.checkIn);
      if (checkInDate > now) {
        return "Check-in date cannot be in the future for checked-in/out bookings";
      }
      if (booking.status === "checked_out") {
        const checkOutDate = new Date(booking.checkOut);
        if (checkOutDate > now) {
          return "Check-out date cannot be in the future for checked-out bookings";
        }
      }
    }
    if (booking.paymentStatus === "paid" && booking.totalAmount === 0) return "Paid bookings must have a total amount greater than zero";
   // if (booking.discount && booking.discount < 0) return "Discount cannot be negative";
   // if (booking.discount && booking.discount > booking.totalAmount) return "Discount cannot exceed total amount";
    if (booking.source && !["walk_in", "online", "phone"].includes(booking.source)) return "Invalid booking source";
    if (booking.paymentStatus && !["unpaid", "partial", "paid"].includes(booking.paymentStatus)) return "Invalid payment status";
    if (booking.notes && booking.notes.length > 500) return "Notes cannot exceed 500 characters";
    if (booking.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(booking.email)) return "Invalid email format";
    if (booking.phone && !/^\+?[0-9\s\-()]{7,15}$/.test(booking.phone)) return "Invalid phone number format"; 



    return null;
  };
  const getStatusVariant = (status: BookingStatus) => {
    switch (status) {
      case "confirmed":
        return "default";
      case "pending":
        return "secondary";
      case "checked_in":
        return "outline";
      case "checked_out":
        return "secondary";
      case "cancelled":
        return "destructive";
      case "no_show":
        return "destructive";
    }
  };

  const isReadOnly = mode === "view";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-neutral-900 mb-2">Bookings</h1>
          <p className="text-neutral-600">Manage all hotel reservations</p>
        </div>

      </div>

      <Card className="p-4">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="relative flex-1 min-w-[260px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <Input
              placeholder="Search by guest name, room number, or booking ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <Select value={filterStatus} onValueChange={(v) => setFilterStatus(v as any)}>
            <SelectTrigger className="w-44">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="confirmed">Confirmed</SelectItem>
              <SelectItem value="checked_in">Checked-in</SelectItem>
              <SelectItem value="checked_out">Checked-out</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
              <SelectItem value="no_show">No-show</SelectItem>
            </SelectContent>
          </Select>

          <Input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            className="w-44"
          />
          <Input
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            className="w-44"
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




      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="w-full max-w-md">
          <DialogHeader>
            <DialogTitle>{mode === "edit" ? "Edit Booking" : "Booking Details"}</DialogTitle>
            <DialogDescription>
              {mode === "edit" ? "Update booking information." : "View full booking information."}
            </DialogDescription>
          </DialogHeader>

          {(mode === "view" || mode === "edit") && selectedBooking && (

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Guest Name</Label>
                    <Input
                    disabled={isReadOnly}
                      value={selectedBooking.guestName}
                      onChange={(e) => setSelectedBooking({ ...selectedBooking, guestName: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Email</Label>
                      <Input
                      disabled={isReadOnly}
                        type="email"
                        value={selectedBooking.email || ""}
                        onChange={(e) => setSelectedBooking({ ...selectedBooking, email: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Phone</Label>
                      <Input
                      disabled={isReadOnly}
                        value={selectedBooking.phone || ""}
                        onChange={(e) => setSelectedBooking({ ...selectedBooking, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Room Number</Label>
                    <Input
                    disabled={isReadOnly}
                      value={selectedBooking.roomNumber}
                      onChange={(e) => setSelectedBooking({ ...selectedBooking, roomNumber: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Check-in</Label>
                      <Input
                      disabled={isReadOnly}
                        type="date"
                        value={selectedBooking.checkIn}
                        onChange={(e) => setSelectedBooking({ ...selectedBooking, checkIn: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Check-out</Label>
                      <Input
                      disabled={isReadOnly}
                        type="date"
                        value={selectedBooking.checkOut}
                        onChange={(e) => setSelectedBooking({ ...selectedBooking, checkOut: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Guests</Label>
                      <Input
                      disabled={isReadOnly}
                        type="number"
                        min={1}
                        value={selectedBooking.guests}
                        onChange={(e) =>
                          setSelectedBooking({ ...selectedBooking, guests: Number(e.target.value || 0) })
                        }
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Status</Label>
                      <Select
                      disabled={isReadOnly}
                        value={selectedBooking.status}
                        onValueChange={(val) =>
                          setSelectedBooking({ ...selectedBooking, status: val as BookingStatus })
                        }
                      >

                        <SelectTrigger>
                          <SelectValue placeholder="Select status" />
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

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Source</Label>
                      <Select
                      disabled={isReadOnly}
                        value={selectedBooking.source || "walk_in"}
                        onValueChange={(val) => setSelectedBooking({ ...selectedBooking, source: val })}
                      >
                        <SelectTrigger>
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
                      <Label>Payment</Label>
                      <Select
                      disabled={isReadOnly}
                        value={selectedBooking.paymentStatus || "unpaid"}
                        onValueChange={(val) => setSelectedBooking({ ...selectedBooking, paymentStatus: val })}
                      >
                        <SelectTrigger>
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

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Discount</Label>
                      <Input
                      disabled={isReadOnly}
                        type="number"
                        min={0}
                        value={selectedBooking.discount || 0}
                        onChange={(e) =>
                          setSelectedBooking({ ...selectedBooking, discount: Number(e.target.value || 0) })
                        }
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Total Amount</Label>
                      <Input
                      disabled={isReadOnly}
                        type="number"
                        min={0}
                        value={selectedBooking.totalAmount}
                        onChange={(e) =>
                          setSelectedBooking({ ...selectedBooking, totalAmount: Number(e.target.value || 0) })
                        }
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Notes</Label>
                    <Input
                    disabled={isReadOnly}
                      value={selectedBooking.notes || ""}
                      onChange={(e) => setSelectedBooking({ ...selectedBooking, notes: e.target.value })}
                      placeholder="Special requests / internal notes..."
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
                    {/* <Button
                      onClick={() => {
                        // TODO: save (backend/state)
                        setMode("view");
                        setOpen(false);
                      }}
                    > */}
                    {!isReadOnly && (
                      <Button
                      onClick={() => {
                        if (!selectedBooking) return;

                        const error = validateBooking(selectedBooking);
                        if (error) {
                          alert(error);
                          return;
                        }

                        setBookings(prev =>
                         prev.map(b => (b.id === selectedBooking.id ? selectedBooking : b))
                        );

                         setBookingModalOpen(false);
                      }}
                    >
                      Save
                    </Button>
                    )}

                    
                  </div>
                </div>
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


  // helper صغير (حطه فوق/تحت نفس الملف)
  function Row({ label, value }: { label: string; value: string }) {
    return (
      <div className="flex justify-between gap-4">
        <span className="text-neutral-500">{label}</span>
        <span className="text-right">{value}</span>
      </div>
    );
  }
}
