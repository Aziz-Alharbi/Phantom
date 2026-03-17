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
import { Search, Calendar, Eye, Pencil, Trash2, Bed } from 'lucide-react';
import type { Booking, BookingStatus, BookingResponse } from "../types/booking";
import { mapUiToDto } from "../services/bookingService"; // عدّل المسار حسب مشروعك

import bookingService from '../services/bookingService';
import roomService from '../services/roomService';


export function Bookings() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<"all" | BookingStatus>("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  useEffect(() => {
    setLoading(true);

    Promise.all([bookingService.getAll(), roomService.getAll()])
      .then(([bookingsData, roomsData]) => {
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
                  <TableCell>£{booking.totalAmount}</TableCell>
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
                              const checkoutUrl = await bookingService.payBooking(Number(booking.id));
                              if (checkoutUrl) {
                                window.location.href = checkoutUrl;
                              }
                            } catch (error) {
                              console.error(error);
                              alert("Failed to start payment");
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
            <DialogTitle>{mode === "edit" ? "Edit Booking" : "Booking Details"}</DialogTitle>
            <DialogDescription>
              {mode === "edit" ? "Update booking information." : "View full booking information."}
            </DialogDescription>
          </DialogHeader>

          {(mode === "view" || mode === "edit") && selectedBooking && (

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Guest Name</Label>
                <Input disabled value={selectedBooking.guestName} />

                {/* <Input
                  disabled={isReadOnly}
                  value={selectedBooking.guestName}
                  onChange={(e) => setSelectedBooking({ ...selectedBooking, guestName: e.target.value })}
                /> */}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input disabled value={selectedBooking.email} />

                  {/* <Input
                    disabled={isReadOnly}
                    type="email"
                    value={selectedBooking.email || ""}
                    onChange={(e) => setSelectedBooking({ ...selectedBooking, email: e.target.value })}
                  /> */}
                </div>
                <div className="space-y-2">
                  <Label>Phone</Label>
                  <Input disabled value={selectedBooking.phone} />
                  {/* <Input
                    disabled={isReadOnly}
                    value={selectedBooking.phone || ""}
                    onChange={(e) => setSelectedBooking({ ...selectedBooking, phone: e.target.value })}
                  /> */}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Room Number</Label>
                <Input disabled value={selectedBooking.roomNumber} />

                {/* <Input
                  disabled={isReadOnly}
                  value={selectedBooking.roomNumber}
                  onChange={(e) => setSelectedBooking({ ...selectedBooking, roomNumber: e.target.value })}
                /> */}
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
                    onClick={async () => {
                      if (!selectedBooking) return;

                      const err = validateBooking(selectedBooking);
                      if (err) return alert(err);

                      try {
                        const dto = mapUiToDto(selectedBooking);

                        console.log("selectedBooking before update:", selectedBooking);
                        console.log("payload being sent:", dto);   // ✅ هذا السطر المهم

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

                            // guestName: String(b.guestId),
                            // roomNumber: String(b.roomId),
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
                      // catch (e: any) {
                      //   alert(e?.response?.data?.message ?? "Update failed");
                      // }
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
