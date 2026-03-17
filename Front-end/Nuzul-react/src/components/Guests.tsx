import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Search, Mail, Phone, Calendar, Pencil, Plus, Trash2, PersonStanding } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import type { Guest, GuestStatus } from '../types/guest';
import guestService from '../services/guestService';


type ModalType = 'details' | 'checkout' | null;


export function Guests() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [guests, setGuests] = useState<Guest[]>([]);

  const [searchTerm, setSearchTerm] = useState('');
  const [open, setOpen] = useState(false);
  const [modalType, setModalType] = useState<ModalType>(null);
  const [selectedGuest, setSelectedGuest] = useState<Guest | null>(null);
  const [mode, setMode] = useState<"view" | "edit">("view");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState<"all" | GuestStatus>("all");
  const [deleteOpen, setDeleteOpen] = useState(false);

  const emptyGuest: Guest = {
    id: "",
    name: "",
    email: "",
    phone: "",
    //checkIn: "",
    //checkOut: "",
    roomNumber: "",
    status: "active",
    totalStays: 0,
    totalSpent: 0,
    notes: "",
  };
  const [newGuest, setNewGuest] = useState<Guest>(emptyGuest);

  useEffect(() => {
    setLoading(true);

    guestService
      .getAll()
      .then((data) => {
        setGuests(data);
        setError("");
      })
      .catch(() => {
        setError("Failed to load guests. Please try again later.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const s = (v: any) => String(v ?? "").trim();

  const validateGuest = (guest: any) => {
    if (!s(guest.name)) return "Name is required";
    if (!s(guest.email)) return "Email is required";
    if (!s(guest.phone)) return "Phone is required";
    // if (!s(guest.roomNumber)) return "Room number is required";
    return null;
  };


  // const validateGuest = (guest: Guest) => {
  //   // إضافة منطق التحقق هنا (مثال: التأكد من أن الاسم والبريد الإلكتروني غير فارغين)
  //   if (!guest.name.trim()) return "Name is required";
  //   if (!guest.email.trim()) return "Email is required";
  //   if (!guest.phone.trim()) return "Phone is required";
  //   if (!guest.roomNumber.trim()) return "Room number is required";
  //   // if (!guest.checkIn.trim()) return "Check-in date is required";
  //   // if (!guest.checkOut.trim()) return "Check-out date is required";
  //   // if (new Date(guest.checkIn) > new Date(guest.checkOut)) return "Check-out date must be after check-in date";
  //    return null;
  // }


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

  const filteredGuests = guests.filter((g) => {
    const q = searchTerm.toLowerCase();

    const matchesSearch =
      g.name.toLowerCase().includes(q) ||
      g.email.toLowerCase().includes(q) ||
      g.phone.includes(searchTerm) ||
      g.roomNumber.includes(searchTerm);

    const matchesStatus = filterStatus === "all" ? true : g.status === filterStatus;

    return matchesSearch && matchesStatus;
  });


  const getInitials = (name: string) =>
    name.split(' ').map(n => n[0]).join('').toUpperCase();

  const handleConfirmCheckout = () => {
    // هنا تحط منطق الـ checkout (API) لاحقاً
    closeModal();
  };




  return (
    <div className="space-y-6">




      {/* POPUP */}

      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent className="max-w-sm">

          <DialogHeader>
            <DialogTitle>Delete Guest</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this guest?
            </DialogDescription>
          </DialogHeader>

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={async () => {
                if (!selectedGuest) return;

                try {
                  await guestService.remove(Number(selectedGuest.id));
                  setGuests((prev) => prev.filter((g) => g.id !== selectedGuest.id));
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
                {/* <Input
                  value={selectedGuest.roomNumber}
                  onChange={(e) => setSelectedGuest({ ...selectedGuest, roomNumber: e.target.value })}
                /> */}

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

                  <Button
                    className="flex-1"
                    onClick={async () => {
                      if (!selectedGuest) return;

                      const error = validateGuest(selectedGuest);
                      if (error) {
                        alert(error);
                        return;
                      }

                      try {
                        await guestService.update(Number(selectedGuest.id), selectedGuest);
                        setGuests(prev =>
                          prev.map(g => (g.id === selectedGuest.id ? selectedGuest : g))
                        );
                        closeModal();
                      } catch (e: any) {
                        alert(e?.response?.data?.message ?? "Update failed");
                      }
                    }}
                  >
                    Save
                  </Button>

                </div>
              </div>
            ) : (
              // ✅ VIEW ONLY
              <div className="space-y-2 text-sm">
                <div><b>Name:</b> {selectedGuest.name}</div>
                {/* <div><b>Room:</b> {selectedGuest.roomNumber}</div> */}
                <div><b>Email:</b> {selectedGuest.email}</div>
                <div><b>Phone:</b> {selectedGuest.phone}</div>
                {/* <div><b>Stay:</b> {selectedGuest.checkIn} - {selectedGuest.checkOut}</div> */}
                {/* <div><b>Total Stays:</b> {selectedGuest.totalStays}</div>
                <div><b>Total Spent:</b> ${selectedGuest.totalSpent}</div> */}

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

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-neutral-900 mb-2">Guests</h1>
          <p className="text-neutral-600">View and manage guest information</p>
        </div>
      </div>

      {/* SEARCH */}
      <Card className="p-4">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="relative flex-1 min-w-[260px]">
            {/* <div className="relative"> */}
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <Input
              placeholder="Search by name, email, phone, or room number..."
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
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="checked-out">Checked-out</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* LIST */}
      {filteredGuests.length === 0 ? (
        <Card className="p-12 text-center">
          <PersonStanding className="w-12 h-12 text-neutral-400 mx-auto mb-3" />
          <p className="text-neutral-600">No guests found</p>
        </Card>
      ) : (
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
                    {/* <div className="text-right">
                      <p className="text-neutral-600">Room</p>
                      <p className="text-neutral-900">{guest.roomNumber}</p>
                    </div> */}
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
                    {/* <div className="flex items-center gap-2 text-neutral-600">
                    <MapPin className="w-4 h-4 flex-shrink-0" />
                    <span>{guest.address}</span>
                  </div> */}
                    {/* <div className="flex items-center gap-2 text-neutral-600">
                    <Calendar className="w-4 h-4 flex-shrink-0" />
                    <span>{guest.checkIn} - {guest.checkOut}</span>
                  </div> */}
                  </div>

                  <div className="pt-4 border-t border-neutral-200 grid grid-cols-2 gap-4">
                    {/* <div>
                      <p className="text-neutral-600 mb-1">Total Stays</p>
                      <p className="text-neutral-900">{guest.totalStays} times</p>
                    </div>
                    <div>
                      <p className="text-neutral-600 mb-1">Total Spent</p>
                      <p className="text-neutral-900">${guest.totalSpent}</p>
                    </div> */}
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
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setSelectedGuest(guest);
                        setDeleteOpen(true);
                      }}
                      className="p-2 hover:bg-red-50"
                      title="Delete"
                    >
                      <Trash2 className="w-5 h-5 text-red-600" />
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

      )
      }
    </div>
  );
}
