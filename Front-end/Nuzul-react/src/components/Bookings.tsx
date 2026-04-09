import { useState, useEffect } from 'react';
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
import { Search, Calendar, Eye, Pencil, Trash2, Bed, Plus } from 'lucide-react';
import type { Booking, BookingStatus, BookingResponse } from "../types/booking";
import { mapUiToDto } from "../services/bookingService"; // عدّل المسار حسب مشروعك

import bookingService from '../services/bookingService';
import roomService from '../services/roomService';
import guestService from '../services/guestService';
import type { Guest } from '../types/guest';
import type { Room } from '../types/room';


export function Bookings() {
  const currency = localStorage.getItem('currency') || 'SAR';
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<"all" | BookingStatus>("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  // --- NEW BOOKING STATES ---
  const [rooms, setRooms] = useState<Room[]>([]);
  const [allGuests, setAllGuests] = useState<Guest[]>([]);
  const [bookStep, setBookStep] = useState<"guest" | "booking">("guest");
  const [guestStepMode, setGuestStepMode] = useState<"select" | "create">("select");
  const [guestSearch, setGuestSearch] = useState("");
  const [selectedExistingGuestId, setSelectedExistingGuestId] = useState("");
  const [createdGuestId, setCreatedGuestId] = useState<number | null>(null);

  const emptyBooking = {
    guestName: "",
    email: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
    paymentStatus: "unpaid",
    source: "walk_in",
    discount: 0,
    notes: "",
    totalAmount: 0,
    roomId: "",
  };
  const [newBooking, setNewBooking] = useState<any>(emptyBooking);

  useEffect(() => {
    setLoading(true);

    Promise.all([
      bookingService.getAll(),
      roomService.getAll(),
      guestService.getAll()
    ])
      .then(([bookingsData, roomsData, guestsData]) => {
        setRooms(roomsData.map((r: any) => ({
          ...r,
          id: String(r.id),
          status: String(r.status).toLowerCase(),
        })));
        setAllGuests(guestsData);
        console.log("sample booking:", bookingsData[0]);

        const ui = bookingsData.map((b: any) => {
          const guestId = b.guestId ?? b.guest?.id;
          const roomId = b.roomId ?? b.room?.id;
          const room = roomsData.find((r: any) => r.id === Number(roomId) || String(r.id) === String(roomId));

          const guestName =
            b.guestName ??
            (b.guest ? `${b.guest.firstName ?? ""} ${b.guest.lastName ?? ""}`.trim() : "") ??
            String(guestId ?? "—");

          const roomNumber =
            b.roomNumber ??
            b.room?.roomNumber ??
            String(roomId ?? "—");

          const guestEmail = b.guestEmail ?? b.guest?.email ?? "";
          const guestPhone = b.guestPhone ?? b.guest?.phone ?? "";

          return {
            id: String(b.id),

            guestId,
            roomId,
            hotelId: b.hotelId ?? b.hotel?.id,

            guestName,
            roomNumber,
            email: guestEmail,
            phone: guestPhone,

            checkIn: b.checkInDate,
            checkOut: b.checkOutDate,
            guests: b.numberOfGuests,
            status: (b.status ?? "PENDING").toLowerCase() as any,
            source: b.source?.toLowerCase() as any,
            paymentStatus:
              b.paymentStatus === "PARTIALLY_PAID"
                ? "partial"
                : b.paymentStatus?.toLowerCase() as any,
            discount: b.discount ?? 0,
            totalAmount: Number(b.totalAmount ?? 0),
            notes: b.notes ?? "",
            roomStatus: String(room?.status ?? b.roomStatus ?? b.room?.status ?? "").toLowerCase(),
          };

        });




        setBookings(ui);
        setError("");
      })
      .catch((err) => {
        console.error("Bookings fetch error:", err);
        setError("Failed to load bookings. Please try again later.");
      })
      .finally(() => setLoading(false));
  }, []);


  const [open, setOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<any>(null);
  const [mode, setMode] = useState<"view" | "edit" | "create">("view");

  const filteredGuestOptions = allGuests.filter((g) => {
    const q = guestSearch.toLowerCase();
    const gName = String(g.name || (g as any).fullName || "").toLowerCase();
    const gEmail = String(g.email || "").toLowerCase();
    const gPhone = String(g.phone || "");
    return gName.includes(q) || gEmail.includes(q) || gPhone.includes(q);
  });

  const handleView = (booking: Booking) => {
    setSelectedBooking(booking);
    setMode("view");
    setOpen(true);
  };

  const handleDelete = (booking: Booking) => {
    setSelectedBooking(booking);
    setDeleteOpen(true);
  };

  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <p className="text-lg"> Loading ... </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <div className="text-red-600 text-lg">{error}</div>
      </div>
    );
  }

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
    if (!booking.guestId) return "Guest is required";
    if (!booking.roomId) return "Room is required";
    if (!booking.hotelId) return "Hotel is required";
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

        <Button onClick={() => {
          setNewBooking(emptyBooking);
          setMode("create");
          setBookStep("guest");
          setGuestStepMode("select");
          setCreatedGuestId(null);
          setSelectedExistingGuestId("");
          setOpen(true);
        }}>
          <Plus className="w-4 h-4 mr-2" />
          Create Booking
        </Button>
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
        {filteredBookings.length === 0 ? (
          <div className="p-8 text-center text-neutral-500 text-lg">
            <Calendar className="w-12 h-12 mx-auto mb-4" />
            No bookings found.
          </div>
        ) : (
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
                  <TableCell>{currency} {booking.totalAmount}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Badge variant={getStatusVariant(booking.status)}>
                        {booking.status}
                      </Badge>
                      {/* {booking.status === 'pending' && (
                        <Button
                          size="sm"
                          variant="outline"
                          className="ml-2"
                          onClick={() => {alert('Pay clicked!') }}
                        >
                          Pay
                        </Button>
                      )} */}

                      {booking.status === 'pending' && booking.source === 'phone' && booking.paymentStatus !== 'paid' && (
                        <Button
                          size="sm"
                          variant="outline"
                          className="ml-2"
                          onClick={async () => {
                            try {
                              const response = await bookingService.payBooking(Number(booking.id));
                              if (response && response.message) {
                                alert(response.message);
                              }
                            } catch (error) {
                              console.error(error);
                              alert("Failed to send payment link");
                            }
                          }}
                        >
                          Pay
                        </Button>
                      )}
                      {/* {booking.status === 'confirmed' && booking.roomStatus === 'reserved' && (
                        <Button
                          size="sm"
                          variant="default"
                          className="ml-2"
                          onClick={() => { alert('Check In clicked!') }}
                        >
                          Check In
                        </Button>
                      )} */}

                      {booking.status === 'confirmed' && booking.roomStatus === 'reserved' && (
                        <Button
                          size="sm"
                          variant="default"
                          className="ml-2"
                          onClick={async () => {
                            try {
                              await bookingService.checkIn(Number(booking.id));
                              alert("Check-in completed successfully");
                              window.location.reload();
                            } catch (error) {
                              console.error(error);
                              alert("Failed to check in");
                            }
                          }}
                        >
                          Check In
                        </Button>
                      )}

                      {booking.status === 'checked_in' && booking.roomStatus === 'occupied' && (
                        <Button
                          size="sm"
                          variant="destructive"
                          className="ml-2"
                          onClick={async () => {
                            if (!confirm(`Are you sure you want to check out ${booking.guestName} from Room ${booking.roomNumber}?`)) return;
                            try {
                              await bookingService.checkOut(Number(booking.id));
                              alert("Check-out completed successfully");
                              window.location.reload();
                            } catch (error) {
                              console.error(error);
                              alert("Failed to check out");
                            }
                          }}
                        >
                          Check Out
                        </Button>
                      )}
                    </div>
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
        )}
      </Card>




      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="w-full max-w-md">
          <DialogHeader>
            <DialogTitle>
              {mode === "edit"
                ? "Edit Booking"
                : mode === "create"
                  ? (bookStep === "guest" ? "Create Booking: Select Guest" : "Create Booking: Details")
                  : "Booking Details"}
            </DialogTitle>
            <DialogDescription>
              {mode === "edit"
                ? "Update booking information."
                : mode === "create"
                  ? (bookStep === "guest" ? "Choose an existing guest or create a new one." : "Enter booking dates and room details.")
                  : "View full booking information."}
            </DialogDescription>
          </DialogHeader>

          {(mode === "view" || mode === "edit") && selectedBooking && (

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Guest Name</Label>
                <Input disabled value={selectedBooking.guestName} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input disabled value={selectedBooking.email} />
                </div>
                <div className="space-y-2">
                  <Label>Phone</Label>
                  <Input disabled value={selectedBooking.phone} />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Room Number</Label>
                <Input disabled value={selectedBooking.roomNumber} />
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

                {!isReadOnly && (
                  <Button
                    onClick={async () => {
                      if (!selectedBooking) return;

                      const err = validateBooking(selectedBooking);
                      if (err) return alert(err);

                      try {
                        const dto = mapUiToDto(selectedBooking);
                        await bookingService.update(Number(selectedBooking.id), dto);

                        const [data, roomsData] = await Promise.all([bookingService.getAll(), roomService.getAll()]);
                        const ui = data.map((b: any) => {
                          const guestId = b.guest?.id ?? b.guestId;
                          const roomId = b.room?.id ?? b.roomId;
                          const room = roomsData.find((r: any) => r.id === Number(roomId) || String(r.id) === String(roomId));

                          return {
                            id: String(b.id),
                            guestId,
                            roomId,
                            hotelId: b.hotel?.id ?? b.hotelId,
                            guestName: b.guest?.fullName ?? b.guestName ?? "",
                            email: b.guest?.email ?? "",
                            phone: b.guest?.phone ?? "",
                            roomNumber: b.room?.roomNumber ?? b.roomNumber ?? "",
                            checkIn: b.checkInDate,
                            checkOut: b.checkOutDate,
                            guests: b.numberOfGuests,
                            status: (b.status ?? "PENDING").toLowerCase() as any,
                            source: b.source?.toLowerCase() as any,
                            paymentStatus:
                              b.paymentStatus === "PARTIALLY_PAID"
                                ? "partial"
                                : b.paymentStatus?.toLowerCase() as any,
                            discount: b.discount ?? 0,
                            totalAmount: Number(b.totalAmount ?? 0),
                            notes: b.notes ?? "",
                            roomStatus: String(room?.status ?? b.roomStatus ?? b.room?.status ?? "").toLowerCase(),
                          };
                        });
                        setBookings(ui);
                        setOpen(false);
                      }
                      catch (e: any) {
                        console.log(e?.response?.data);
                        alert(e?.response?.data?.message ?? "Update failed");
                      }
                    }}
                  >
                    Save
                  </Button>
                )}
              </div>
            </div>
          )}

          {/* ===================== NEW BOOKING (CREATE) ===================== */}
          {mode === "create" && (
            <div className="space-y-4">
              {bookStep === "guest" ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-2 p-1 bg-neutral-100 rounded-lg">
                    <Button
                      variant={guestStepMode === "select" ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setGuestStepMode("select")}
                    >
                      Existing Guest
                    </Button>
                    <Button
                      variant={guestStepMode === "create" ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setGuestStepMode("create")}
                    >
                      New Guest
                    </Button>
                  </div>

                  {guestStepMode === "select" ? (
                    <div className="space-y-4">
                      <Input
                        placeholder="Search guest (name/email/phone)..."
                        value={guestSearch}
                        onChange={(e) => setGuestSearch(e.target.value)}
                      />
                      <Select
                        value={selectedExistingGuestId}
                        onValueChange={(v) => {
                          setSelectedExistingGuestId(v);
                          setCreatedGuestId(Number(v));
                        }}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Choose guest..." />
                        </SelectTrigger>
                        <SelectContent className="max-h-[200px]">
                          {filteredGuestOptions.length === 0 ? (
                            <div className="p-2 text-sm text-gray-500 text-center">
                              No guests found
                            </div>
                          ) : (
                            filteredGuestOptions.map((g) => (
                              <SelectItem key={g.id} value={String(g.id)}>
                                {g.name || (g as any).fullName} — {g.email}
                              </SelectItem>
                            ))
                          )}
                        </SelectContent>
                      </Select>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <Input
                        placeholder="Guest Name"
                        value={newBooking.guestName}
                        onChange={(e) => setNewBooking({ ...newBooking, guestName: e.target.value })}
                      />
                      <Input
                        placeholder="Email Address"
                        value={newBooking.email}
                        onChange={(e) => setNewBooking({ ...newBooking, email: e.target.value })}
                      />
                      <Input
                        placeholder="Phone Number"
                        value={newBooking.phone}
                        onChange={(e) => setNewBooking({ ...newBooking, phone: e.target.value })}
                      />
                    </div>
                  )}

                  <div className="flex justify-end gap-2 pt-2">
                    <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                    <Button
                      onClick={async () => {
                        if (guestStepMode === "select") {
                          if (!createdGuestId) return alert("Please select a guest");
                          setBookStep("booking");
                        } else {
                          if (!newBooking.guestName.trim()) return alert("Name is required");
                          try {
                            const hotelId = Number(localStorage.getItem("hotelId") || 0);
                            const res = await guestService.create({
                              hotelId,
                              fullName: newBooking.guestName,
                              email: newBooking.email,
                              phone: newBooking.phone,
                            } as any);
                            // We need full list to find the ID
                            const gs = await guestService.getAll();
                            setAllGuests(gs);
                            const last = gs[gs.length - 1];
                            setCreatedGuestId(Number(last.id));
                            setBookStep("booking");
                          } catch (e: any) {
                            alert(e?.response?.data?.message ?? "Failed to create guest");
                          }
                        }
                      }}
                    >
                      Next
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Select Room</Label>
                    <Select
                      value={String(newBooking.roomId)}
                      onValueChange={(v) => setNewBooking({ ...newBooking, roomId: v })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Choose a room..." />
                      </SelectTrigger>
                      <SelectContent className="max-h-[200px]">
                        {rooms.filter(r => r.status === 'available').map(r => (
                          <SelectItem key={r.id} value={String(r.id)}>
                            Room {r.id}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Check-in</Label>
                      <Input
                        type="date"
                        value={newBooking.checkIn}
                        onChange={(e) => setNewBooking({ ...newBooking, checkIn: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Check-out</Label>
                      <Input
                        type="date"
                        value={newBooking.checkOut}
                        onChange={(e) => setNewBooking({ ...newBooking, checkOut: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Guests</Label>
                      <Input
                        type="number"
                        min={1}
                        value={newBooking.guests}
                        onChange={(e) => setNewBooking({ ...newBooking, guests: Number(e.target.value) })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Payment</Label>
                      <Select
                        value={newBooking.paymentStatus}
                        onValueChange={(v) => setNewBooking({ ...newBooking, paymentStatus: v })}
                      >
                        <SelectTrigger><SelectValue /></SelectTrigger>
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
                      <Label>Source</Label>
                      <Select
                        value={newBooking.source}
                        onValueChange={(v) => setNewBooking({ ...newBooking, source: v })}
                      >
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="walk_in">Walk-in</SelectItem>
                          <SelectItem value="phone">Phone</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Total Amount ({currency})</Label>
                      <Input
                        type="number"
                        min={0}
                        value={newBooking.totalAmount}
                        onChange={(e) => setNewBooking({ ...newBooking, totalAmount: Number(e.target.value) })}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Notes</Label>
                    <Input
                      placeholder="Special requests..."
                      value={newBooking.notes}
                      onChange={(e) => setNewBooking({ ...newBooking, notes: e.target.value })}
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <Button variant="outline" onClick={() => setBookStep("guest")}>Back</Button>
                    <Button
                      onClick={async () => {
                        if (!newBooking.roomId) return alert("Please select a room");
                        if (!newBooking.checkIn || !newBooking.checkOut) return alert("Dates are required");

                        try {
                          const hotelId = Number(localStorage.getItem("hotelId") || 0);
                          const payload = mapUiToDto({
                            ...newBooking,
                            hotelId,
                            guestId: createdGuestId,
                            status: "confirmed"
                          });

                          const response = await bookingService.create(payload);
                          if (response && response.message) {
                            alert(response.message);
                          }
                          
                          // Refresh list
                          window.location.reload();
                        } catch (e: any) {
                          alert(e?.response?.data?.message ?? "Booking failed");
                        }
                      }}
                    >
                      Complete Booking
                    </Button>
                  </div>
                </div>
              )}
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
            {/* <Button variant="destructive">
              Delete
            </Button> */}

            <Button
              variant="destructive"
              onClick={async () => {
                if (!selectedBooking) return;

                try {
                  await bookingService.remove(Number(selectedBooking.id));
                  setBookings((prev) => prev.filter((b) => b.id !== selectedBooking.id));
                  setDeleteOpen(false);
                } catch (e: any) {
                  alert(e?.response?.data?.message ?? "Delete failed");
                }
              }}
            >
              Delete
            </Button>

          </div>
        </DialogContent>
      </Dialog>
    </div>

  );
}
