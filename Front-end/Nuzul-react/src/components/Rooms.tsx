import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Bed, Users, Wifi, Coffee, Tv, Filter, Upload, Pencil, Trash2 } from 'lucide-react';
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
import type { Room, RoomStatus } from '../types/room';
import type { Pricing, PricingPayload } from '../types/roomType';
import pricingService from '../services/roomTypeService';
import guestService from '../services/guestService';
import roomService, { mapUiRoomToDto } from "../services/roomService";
import { useParams } from "react-router-dom";
import bookingService, { mapUiToDto } from "../services/bookingService";

export function Rooms() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [rooms, setRooms] = useState<Room[]>([]);
  const [createdGuestId, setCreatedGuestId] = useState<number | null>(null);

  const [filterStatus, setFilterStatus] = useState<string>('all');
  //const [filterType, setFilterType] = useState<string>('all');
  const [filterType, setFilterType] = useState<number | 'all'>('all');
  const [showImport, setShowImport] = useState(false);
  const [addRoomOpen, setAddRoomOpen] = useState(false);

  const STEPS = ["select", "create"] as const;
  type RoomTypeStep = (typeof STEPS)[number];

  const [roomTypeStep, setRoomTypeStep] = useState<RoomTypeStep>("select");
  const [newRoomTypeName, setNewRoomTypeName] = useState("");


  // type RoomTypeStep = "select" | "create";
  // const [roomTypeStep, setRoomTypeStep] = useState<RoomTypeStep>("select");
  const [roomTypes, setRoomTypes] = useState<Pricing[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<any>(null);
  const [roomModalOpen, setRoomModalOpen] = useState(false);
  const [mode, setMode] = useState<"book" | "view" | "edit">("view");
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [bookStep, setBookStep] = useState<"guest" | "booking">("guest");
  const [guestStepMode, setGuestStepMode] = useState<"select" | "create">("select");
  const [allGuests, setAllGuests] = useState<any[]>([]);
  const [selectedExistingGuestId, setSelectedExistingGuestId] = useState<string>("");
  const [guestSearch, setGuestSearch] = useState("");


  const filteredGuestOptions = allGuests.filter((g) => {
    const q = guestSearch.toLowerCase();
    return (
      String(g.fullName ?? g.name ?? "").toLowerCase().includes(q) ||
      String(g.email ?? "").toLowerCase().includes(q) ||
      String(g.phone ?? "").includes(guestSearch)
    );
  });

  const emptyRoom: Room = {
    id: "",
    hotelId: Number(localStorage.getItem("hotelId") || 0),
    number: "",
    // type: "single" as string, // اجعل type يقبل string مؤقتاً
    roomTypeId: 0, // ✅ بدل type

    status: "available",
    floor: 1,
    price: "" as unknown as number,
    amenities: [],
    capacity: 1,
  };
  const [newRoom, setNewRoom] = useState<Room>(emptyRoom);
  const [newRoomTypeCode, setNewRoomTypeCode] = useState("");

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
  };

  const [newBooking, setNewBooking] = useState<any>(emptyBooking);

  const [newRoomType, setNewRoomType] = useState({
    hotelId: Number(localStorage.getItem("hotelId") || 0),
    basePrice: "" as unknown as number,
    // peakMultiplier: 1.0,
    // lowDemandDiscount: 0,
  });
  const [isNewRoomTypeDialogOpen, setIsNewRoomTypeDialogOpen] = useState(false);

  useEffect(() => {
    setLoading(true);

    roomService
      .getAll()
      .then((data: any[]) => {
        const ui = data.map((r) => ({
          id: String(r.id),
          number: r.roomNumber,
          roomTypeId: Number(r.roomTypeId ?? r.roomType?.id),
          floor: r.floor,
          capacity: r.capacity,
          // Use the price as received from the API, fallback to 0 only if undefined/null
          price: r.pricePerNight !== undefined && r.pricePerNight !== null ? Number(r.pricePerNight) : 0,
          status: String(r.status).toLowerCase(),
          amenities: [],
        }));
        setRooms(ui as any);
        setError("");
      })
      .catch((err) => {
        console.error("Rooms fetch error:", err);
        setError("Failed to load rooms. Please try again later.");
      })
      .finally(() => setLoading(false));
  }, []);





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
    // const typeMatch = filterType === 'all' || room.type === filterType;
    const typeMatch = filterType === 'all' || room.roomTypeId === filterType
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

  const validateRoom = (room: Room) => {
    if (!room.number.trim()) return "Room number is required";
    // if (!room.type) return "Room type is required";
    if (!room.roomTypeId) return "Room type is required";

    if (!room.status) return "Room status is required";
    if (room.floor <= 0) return "Floor must be greater than 0";
    if (room.capacity <= 0) return "Capacity must be at least 1";
    if (room.price <= 0) return "Price must be greater than 0";
    return null;
  };




  const isReadOnly = mode === "view";

  // If showing import view, render that instead
  // if (showImport) {
  //   return <RoomImport onImport={handleImportRooms} onCancel={() => setShowImport(false)} />;
  // }
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-neutral-900 mb-2">Rooms</h1>
          <p className="text-neutral-600">Manage and view all hotel rooms</p>
        </div>
        <div className="flex gap-2">
          {/* <Button variant="outline" onClick={() => setShowImport(true)}>
            <Upload className="w-4 h-4 mr-2" />
            Import from PDF
          </Button> */}




          <Button onClick={async () => {
            setNewRoom(emptyRoom);
            setRoomTypeStep('select');
            // جلب الأنواع من السيرفر ككائنات
            try {
              const types = await pricingService.getAll();
              setRoomTypes(Array.isArray(types) ? types : []);
            } catch {
              setRoomTypes([]);
            }
            setAddRoomOpen(true);
          }}>
            Add Room
          </Button>

          <Dialog open={addRoomOpen} onOpenChange={(open) => {
            setAddRoomOpen(open);
            if (!open) setRoomTypeStep('select');
          }}>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Add New Room</DialogTitle>
                <DialogDescription>
                  {roomTypeStep === 'select' ? 'Choose a Room Type or create a new one' : 'Create a new Room Type'}
                </DialogDescription>
              </DialogHeader>

              {(
                <div className="space-y-4">
                  <div className="flex gap-2 mb-2">
                    <Button
                      type="button"
                      variant={roomTypeStep === 'select' ? 'default' : 'outline'}
                      onClick={() => setRoomTypeStep('select')}
                    >
                      Select Room Type
                    </Button>
                    <Button
                      type="button"
                      variant={roomTypeStep === "create" ? "default" : "outline"}
                      onClick={() => setRoomTypeStep('create')}
                    >
                      Create New Room Type
                    </Button>
                  </div>


                  {roomTypeStep === "select" && (
                    <>
                      <div className="space-y-2">

                        <Label>Room Type</Label>
                        <Select
                          value={String(newRoom.roomTypeId || '')}
                          onValueChange={(val) => {
                            const selectedType = roomTypes.find(rt => String(rt.id) === val);
                            setNewRoom({
                              ...newRoom,
                              roomTypeId: Number(val),
                              price: selectedType ? Number(selectedType.basePricePerNight) : newRoom.price
                            });
                          }}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select Room Type" />
                          </SelectTrigger>
                          <SelectContent>
                            {roomTypes.map((typeObj) => (
                              <SelectItem key={typeObj.id} value={String(typeObj.id)}>
                                {typeObj.code}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>


                      <div className="space-y-2">
                        <Label>Room Number</Label>
                        <Input
                          placeholder="e.g. 305"
                          value={newRoom.number}
                          onChange={(e) => setNewRoom({ ...newRoom, number: e.target.value })}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Floor</Label>
                          <Input
                            type="number"
                            value={newRoom.floor}
                            onChange={(e) => setNewRoom({ ...newRoom, floor: Number(e.target.value || 0) })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Capacity</Label>
                          <Input
                            type="number"
                            min={1}
                            value={newRoom.capacity}
                            onChange={(e) => setNewRoom({ ...newRoom, capacity: Number(e.target.value || 1) })}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>Price per night (£)</Label>
                        <Input
                          type="number"
                          value={newRoom.price}
                          onChange={(e) => setNewRoom({ ...newRoom, price: e.target.value === "" ? "" as unknown as number : Number(e.target.value) })}
                        />
                      </div>


                      {/* <Input type="file" accept="image/*" multiple /> */}

                      <div className="flex justify-end gap-2 pt-2">
                        <Button variant="outline" onClick={() => setAddRoomOpen(false)}>
                          Cancel
                        </Button>
                        <Button
                          onClick={async () => {
                            const error = validateRoom(newRoom);
                            if (error) return alert(error);
                            const hid = Number(localStorage.getItem("hotelId"));
                            if (!hid || isNaN(hid)) {
                              alert("No hotelId for this user. Create/assign a hotel first.");
                              return;
                            }

                            try {
                              const dto = mapUiRoomToDto({ ...newRoom, hotelId: hid });
                              console.log(dto.hotelId, dto.roomTypeId);
                              await roomService.create(dto);
                              const data = await roomService.getAll();
                              const ui = data.map((r: any) => ({
                                id: String(r.id),
                                number: r.roomNumber,
                                hotelId: Number(localStorage.getItem("hotelId") || 0),
                                roomTypeId: Number(r.roomTypeId ?? r.roomType?.id),
                                floor: r.floor,
                                capacity: r.capacity,
                                price: Number(r.pricePerNight),
                                status: String(r.status).toLowerCase(),
                                amenities: [],
                              }));
                              setRooms(ui as any);
                              setAddRoomOpen(false);
                            } catch (e: any) {
                              console.error("Create error:", e?.response?.data || e);
                              alert(e?.response?.data?.message ?? "Create failed");
                            }
                          }}
                        >
                          Create Room
                        </Button>
                      </div>
                    </>
                  )}




                </div>
              )}


              {roomTypeStep === 'create' && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Room Type Name</Label>
                    {/* <Input
                      value={newRoom.roomTypeId}
                      onChange={e => setNewRoom({ ...newRoom, roomTypeId: Number(e.target.value) })}
                      placeholder="e.g. Executive Suite"
                    /> */}
                    <Input
                      value={newRoomTypeName}
                      onChange={(e) => setNewRoomTypeName(e.target.value)}
                      placeholder="e.g. Executive Suite"
                    />

                  </div>
                  <div className="space-y-2">
                    <Label>Base Price (£)</Label>
                    <Input
                      type="number"
                      value={newRoomType.basePrice}
                      onChange={e => setNewRoomType(f => ({ ...f, basePrice: e.target.value === "" ? "" as unknown as number : Number(e.target.value) }))}
                      min={0}
                    />
                  </div>
                  {/* <div className="space-y-2">
                    <Label>Peak Multiplier</Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={newRoomType.peakMultiplier}
                      onChange={e => setNewRoomType(f => ({ ...f, peakMultiplier: Number(e.target.value) }))}
                      min={1}
                    />
                  </div> */}
                  {/* <div className="space-y-2">
                    <Label>Low Demand Discount (%)</Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={newRoomType.lowDemandDiscount}
                      onChange={e => setNewRoomType(f => ({ ...f, lowDemandDiscount: Number(e.target.value) }))}
                      min={0}
                      max={100}
                    />
                  </div> */}
                  <div className="flex justify-end gap-2 pt-2">
                    <Button variant="outline" onClick={() => setRoomTypeStep('select')}>
                      Cancel
                    </Button>
                    <Button
                      onClick={async () => {
                        // if (!newRoom.roomTypeId) return alert('Room type name required');
                        if (!newRoomTypeName.trim()) return alert("Room type name required");
                        try {
                          const payload: PricingPayload = {
                            hotelId: Number(localStorage.getItem("hotelId") || 0),
                            code: newRoomTypeName,
                            description: newRoomTypeName,
                            basePricePerNight: newRoomType.basePrice,
                            // peakMultiplier: newRoomType.peakMultiplier,
                            // lowDemandDiscountPercent: newRoomType.lowDemandDiscount,
                          };
                          const created = await pricingService.create(payload);
                          if (created?.id) {
                            setRoomTypes(prev => [...prev, created]);
                            toast.success('Room type added successfully');
                          }

                          setNewRoom({ ...newRoom, roomTypeId: Number(created.id) });
                          setNewRoomTypeName("");
                          setRoomTypeStep('select');
                          const types = await pricingService.getAll();
                          setRoomTypes(Array.isArray(types) ? types : []);
                        } catch (e: any) {
                          alert(e?.response?.data?.message ?? 'Failed to add room type');
                        }
                      }}
                    >
                      Save & Select
                    </Button>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>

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
          {/* <Select value={filterType} onValueChange={setFilterType}> */}
          <Select
            value={filterType === 'all' ? 'all' : String(filterType)}
            onValueChange={(v) => setFilterType(v === 'all' ? 'all' : Number(v))}
          >
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            {/* <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="single">Single</SelectItem>
              <SelectItem value="double">Double</SelectItem>
              <SelectItem value="suite">Suite</SelectItem>
              <SelectItem value="deluxe">Deluxe</SelectItem>
            </SelectContent> */}
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              {roomTypes.map(rt => (
                <SelectItem key={rt.id} value={String(rt.id)}>{rt.code}</SelectItem>
              ))}
            </SelectContent>

          </Select>
        </div>
      </Card>



      {/* Rooms Grid */}
      {
        filteredRooms.length === 0 ? (
          <Card className="p-12 text-center">
            <Bed className="w-12 h-12 text-neutral-400 mx-auto mb-3" />
            <p className="text-neutral-600">No rooms found</p>
          </Card>
        ) : (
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
                      {/* <p className="text-neutral-600 capitalize">{room.type}</p> */}
                      {/* <p className="text-neutral-600 capitalize">
                        {roomTypes.find(rt => Number(rt.id) === Number(room.roomTypeId))?.code ?? "—"}
                      </p> */}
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
                    <span className="text-neutral-900">£{room.price}/night</span>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        // onClick={() => {
                        //   setMode("book");
                        //   setBookStep("guest");
                        //   setCreatedGuestId(null);
                        //   setNewBooking(emptyBooking);
                        //   setRoomModalOpen(true);
                        // }}

                        onClick={async () => {
                          setSelectedRoom(room);
                          setNewBooking(emptyBooking);
                          setCreatedGuestId(null);
                          setSelectedExistingGuestId("");
                          setGuestStepMode("select");
                          setBookStep("guest");
                          setMode("book");
                          setRoomModalOpen(true);
                          setGuestSearch("");

                          try {
                            const gs = await guestService.getAll();
                            setAllGuests(Array.isArray(gs) ? gs : []);
                          } catch {
                            setAllGuests([]);
                          }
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
                        onClick={async () => {
                          setSelectedRoom(room);
                          setMode("edit");
                          // Ensure roomTypes are loaded before opening the modal
                          if (!roomTypes || roomTypes.length === 0) {
                            try {
                              const types = await pricingService.getAll();
                              setRoomTypes(Array.isArray(types) ? types : []);
                            } catch {
                              setRoomTypes([]);
                            }
                          }
                          setRoomModalOpen(true);
                        }}
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setSelectedRoom(room);
                          setDeleteOpen(true);
                        }}
                        className="p-2 hover:bg-red-50"
                        title="Delete"
                      >
                        <Trash2 className="w-5 h-5 text-red-600" />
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


                {/* {mode === "edit" && selectedRoom && ( */}
                {(mode === "view" || mode === "edit") && selectedRoom && (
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
                          value={String(selectedRoom.roomTypeId || "")}
                          onValueChange={(val) => setSelectedRoom({ ...selectedRoom, roomTypeId: Number(val) })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select Room Type" />
                          </SelectTrigger>
                          <SelectContent>
                            {roomTypes.map((typeObj) => (
                              <SelectItem key={typeObj.id} value={String(typeObj.id)}>
                                {typeObj.code}
                              </SelectItem>
                            ))}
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
                            <SelectItem value="soon">Soon</SelectItem>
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

                    {!isReadOnly && (
                      <div className="flex justify-end gap-2 pt-2">
                        <Button
                          onClick={async () => {
                            if (!selectedRoom) return;

                            const err = validateRoom(selectedRoom);
                            if (err) return alert(err);

                            try {
                              const hid = Number(localStorage.getItem("hotelId") || 0);
                              const dto = mapUiRoomToDto({ ...selectedRoom, hotelId: hid });

                              await roomService.update(Number(selectedRoom.id), dto);

                              // refetch
                              const data = await roomService.getAll();
                              const ui = data.map((r: any) => ({
                                id: String(r.id),
                                number: r.roomNumber,
                                //  type: String(r.type).toLowerCase(),
                                roomTypeId: Number(r.roomTypeId ?? r.roomType?.id),
                                floor: r.floor,
                                capacity: r.capacity,
                                price: Number(r.pricePerNight),
                                status: "available",
                                amenities: [],
                              }));
                              setRooms(ui as any);

                              setRoomModalOpen(false);
                            } catch (e: any) {
                              alert(e?.response?.data?.message ?? "Update failed");
                            }
                          }}



                        >
                          Save
                        </Button>


                      </div>
                    )}



                  </div>
                )}


                {/* ===================== BOOK: STEP 1 (GUEST) ===================== */}
                {mode === "book" && bookStep === "guest" && (
                  <div className="space-y-4">
                    {/* toggle */}
                    < div className="flex gap-2">
                      <Button
                        type="button"
                        variant={guestStepMode === "select" ? "default" : "outline"}
                        onClick={() => setGuestStepMode("select")}
                      >
                        Select Existing
                      </Button>
                      <Button
                        type="button"
                        variant={guestStepMode === "create" ? "default" : "outline"}
                        onClick={() => setGuestStepMode("create")}
                      >
                        Create New
                      </Button>
                    </div>

                    {/* ========== SELECT EXISTING ========== */}
                    {guestStepMode === "select" && (
                      <div className="space-y-3">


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
                          <SelectContent>
                            {filteredGuestOptions.length === 0 ? (
                              <div className="p-2 text-sm text-gray-500 text-center">
                                No guests found
                              </div>
                            ) : (
                              filteredGuestOptions.map((g) => (
                                <SelectItem key={g.id} value={String(g.id)}>
                                  {g.fullName ?? g.name ?? "Guest"} — {g.email ?? "no email"}
                                </SelectItem>
                              ))
                            )}
                          </SelectContent>
                        </Select>



                        <Button
                          className="w-full"
                          onClick={() => {
                            if (!createdGuestId) return alert("Choose a guest first");
                            setBookStep("booking");
                          }}
                        >
                          Next
                        </Button>
                      </div>
                    )}

                    {/* ========== CREATE NEW ========== */}
                    {guestStepMode === "create" && (

                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="guest-name">Guest Name</Label>
                            <Input
                              id="guest-name"
                              value={newBooking.guestName}
                              onChange={(e) =>
                                setNewBooking({ ...newBooking, guestName: e.target.value })
                              }
                              placeholder="Enter guest name"
                            />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="guest-email">Email</Label>
                            <Input
                              id="guest-email"
                              type="email"
                              value={newBooking.email}
                              onChange={(e) =>
                                setNewBooking({ ...newBooking, email: e.target.value })
                              }
                              placeholder="guest@example.com"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="guest-phone">Phone</Label>
                            <Input
                              id="guest-phone"
                              value={newBooking.phone}
                              onChange={(e) =>
                                setNewBooking({ ...newBooking, phone: e.target.value })
                              }
                              placeholder="+1 (555) 000-0000"
                            />
                          </div>

                          <div className="space-y-2 flex items-end">
                            <Button
                              className="w-full"
                              onClick={async () => {
                                const hotelId = Number(localStorage.getItem("hotelId") || 0);
                                if (!hotelId) return alert("No hotelId");

                                if (!newBooking.guestName.trim()) return alert("Guest name is required");

                                try {
                                  await guestService.create({
                                    hotelId,
                                    fullName: newBooking.guestName,
                                    email: newBooking.email,
                                    phone: newBooking.phone,
                                  });

                                  const guests = await guestService.getAll();
                                  const last = guests[guests.length - 1];
                                  const id = Number(last?.id);

                                  if (!Number.isFinite(id)) return alert("Guest created but id not found");

                                  setCreatedGuestId(id);
                                  setBookStep("booking"); // ✅ انتقل للخطوة الثانية
                                } catch (e: any) {
                                  alert(e?.response?.data?.message ?? "Create guest failed");
                                }
                              }}
                            >
                              Create Guest & Next
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* ===================== BOOK: STEP 2 (BOOKING) ===================== */}
                {mode === "book" && bookStep === "booking" && (
                  <div className="space-y-4">
                    {/* Number of guests */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="guests">Number of Guests</Label>
                        <Select
                          value={String(newBooking.guests)}
                          onValueChange={(v) =>
                            setNewBooking({ ...newBooking, guests: Number(v) })
                          }
                        >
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
                    </div>

                    {/* Dates */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="check-in">Check-in Date</Label>
                        <Input
                          id="check-in"
                          type="date"
                          value={newBooking.checkIn}
                          onChange={(e) =>
                            setNewBooking({ ...newBooking, checkIn: e.target.value })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="check-out">Check-out Date</Label>
                        <Input
                          id="check-out"
                          type="date"
                          value={newBooking.checkOut}
                          onChange={(e) =>
                            setNewBooking({ ...newBooking, checkOut: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    {/* Payment + Source */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="payment-status">Payment</Label>
                        <Select
                          value={newBooking.paymentStatus}
                          onValueChange={(v) =>
                            setNewBooking({ ...newBooking, paymentStatus: v })
                          }
                        >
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

                      <div className="space-y-2">
                        <Label htmlFor="source">Source</Label>
                        <Select
                          value={newBooking.source}
                          onValueChange={(v) =>
                            setNewBooking({ ...newBooking, source: v })
                          }
                        >
                          <SelectTrigger id="source">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="walk_in">Walk-in</SelectItem>
                            {/* <SelectItem value="online">Online</SelectItem> */}
                            <SelectItem value="phone">Phone</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Discount + Summary */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="discount">Discount (optional)</Label>
                        <Input
                          id="discount"
                          type="number"
                          value={newBooking.discount}
                          onChange={(e) =>
                            setNewBooking({ ...newBooking, discount: Number(e.target.value || 0) })
                          }
                        />
                      </div>

                      {/* <div className="space-y-2">
                        <Label>Summary</Label>
                        <div className="rounded-md border border-neutral-200 p-3 text-sm text-neutral-700">
                          <div className="flex justify-between">
                            <span>Nights</span>
                            <span>4</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Rate</span>
                            <span>—</span>
                          </div>
                          <div className="flex justify-between font-medium text-neutral-900 pt-2">
                            <span>Total</span>
                            <span>400</span>
                          </div>
                        </div>
                      </div> */}
                    </div>

                    {/* Notes */}
                    <div className="space-y-2">
                      <Label htmlFor="notes">Notes (optional)</Label>
                      <Input
                        id="notes"
                        value={newBooking.notes}
                        onChange={(e) =>
                          setNewBooking({ ...newBooking, notes: e.target.value })
                        }
                      />
                    </div>
                  </div>
                )}


                {/* ===================== FOOTER BUTTONS ===================== */}
                <div className="pt-4 flex justify-end gap-2">


                  {mode === "book" && bookStep === "booking" && (
                    <>
                      <Button
                        variant="outline"
                        onClick={() => {
                          // اغلاق كامل
                          setRoomModalOpen(false);
                          setBookStep("guest");
                          setCreatedGuestId(null);
                        }}
                      >
                        Close
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => setBookStep("guest")}
                      >
                        Back
                      </Button>

                      <Button
                        onClick={async () => {
                          if (!selectedRoom) return;

                          if (!createdGuestId) return alert("Create/select a guest first");
                          if (!newBooking.checkIn) return alert("Check-in date is required");
                          if (!newBooking.checkOut) return alert("Check-out date is required");

                          const hotelId = Number(localStorage.getItem("hotelId") || 0);
                          if (!hotelId) return alert("No hotelId found. Please login again.");

                          try {
                            const uiBooking = {
                              ...newBooking,
                              hotelId,
                              roomId: Number(selectedRoom.id),
                              guestId: createdGuestId,
                              numberOfGuests: newBooking.guests,
                              totalAmount: Number(selectedRoom.price),
                            };

                            const dto = mapUiToDto(uiBooking);
                            console.log("selectedRoom.price", selectedRoom.price);
                            console.log("totalAmount", uiBooking.totalAmount);
                            console.log('Booking DTO:', dto); // Print the booking dto before sending
                            //await bookingService.create(dto);

                            const url = await bookingService.create(dto);
                            if (url) {
                              window.location.href = url;
                            } else {
                              alert("Phone booking created successfully");
                            }

                            // refetch الغرف من السيرفر
                            const data = await roomService.getAll();
                            const ui = data.map((r: any) => ({
                              id: String(r.id),
                              number: r.roomNumber,
                              //  type: String(r.type).toLowerCase(),
                              roomTypeId: Number(r.roomTypeId ?? r.roomType?.id),
                              floor: r.floor,
                              capacity: r.capacity,
                              price: Number(r.pricePerNight),
                              status: String(r.status).toLowerCase(), // المهم هنا
                              amenities: [],
                            }));
                            setRooms(ui as any);


                            setRoomModalOpen(false);
                            setBookStep("guest");
                            setCreatedGuestId(null);
                            alert("Booking created successfully");
                          } catch (e: any) {
                            alert(e?.response?.data?.message ?? "Booking failed");
                          }
                        }}
                      >
                        Confirm Booking
                      </Button>
                    </>
                  )}
                </div>




              </DialogContent>
            </Dialog>



            <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
              <DialogContent className="max-w-sm">
                <DialogHeader>
                  <DialogTitle>Delete Room</DialogTitle>
                  <DialogDescription>
                    Are you sure you want to delete this room?
                  </DialogDescription>
                </DialogHeader>

                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setDeleteOpen(false)}>
                    Cancel
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={async () => {
                      if (!selectedRoom) return;

                      try {
                        await roomService.remove(Number(selectedRoom.id));
                        setRooms((prev) => prev.filter((r) => r.id !== selectedRoom.id));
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


        )
      }
    </div >
  );
}
