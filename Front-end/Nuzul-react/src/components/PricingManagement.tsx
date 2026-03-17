import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import {
  PoundSterling,
  Plus,
  Edit,
  Trash2,
  TrendingUp,
  Calendar,
  Percent,
  Tag,
  Sun,
  Snowflake,
  Leaf,
  Flower2
} from 'lucide-react';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import pricingService from '../services/roomTypeService';
import offerService from "../services/offerService";
import type { Offer } from '../types/offer';


type Season = 'spring' | 'summer' | 'fall' | 'winter';
type RoomType = 'SINGLE' | 'DOUBLE' | 'SUITE' | 'DELUXE';
type DiscountType = 'PERCENTAGE' | 'FIXED';

interface SeasonalRate {
  season: Season;
  multiplier: number;
  startDate: string;
  endDate: string;
}

interface RoomPricing {
  id: string;
  roomType: RoomType;
  basePrice: number;
  currentPrice: number;
  seasonalRates: SeasonalRate[];
  peakMultiplier: number;
  lowDemandDiscount: number;
}

interface SpecialOffer {
  id: string;
  title: string;
  description: string;
  discountType: DiscountType;
  discountValue: number;
  applicableRoomTypes: RoomType[];
  startDate: string;
  endDate: string;
  active: boolean;
}

export function PricingManagement() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [roomPricing, setRoomPricing] = useState<RoomPricing[]>([]);
  const [specialOffers, setSpecialOffers] = useState<SpecialOffer[]>([]);

  const [isEditPricingOpen, setIsEditPricingOpen] = useState(false);
  const [isEditSeasonOpen, setIsEditSeasonOpen] = useState(false);
  const [isAddOfferOpen, setIsAddOfferOpen] = useState(false);
  const [isEditOfferOpen, setIsEditOfferOpen] = useState(false);
  const [selectedPricing, setSelectedPricing] = useState<RoomPricing | null>(null);
  const [selectedSeason, setSelectedSeason] = useState<{ pricing: RoomPricing; season: SeasonalRate } | null>(null);
  const [offerToDelete, setOfferToDelete] = useState<SpecialOffer | null>(null);
  const [offerToEdit, setOfferToEdit] = useState<SpecialOffer | null>(null);

  // Form state for base pricing
  const [basePriceForm, setBasePriceForm] = useState({
    basePrice: 0,
    peakMultiplier: 1.0,
    lowDemandDiscount: 0,
  });
  const mapRoomType = (t: string): RoomType => t as RoomType;

  // Form state for seasonal rates
  const [seasonForm, setSeasonForm] = useState({
    multiplier: 1.0,
    startDate: '',
    endDate: '',
  });

  // Form state for offers
  const [offerForm, setOfferForm] = useState({
    title: '',
    description: '',
    discountType: 'percentage' as DiscountType,
    discountValue: 0,
    applicableRoomTypes: [] as RoomType[],
    startDate: '',
    endDate: '',
  });

  const [isAddPricingOpen, setIsAddPricingOpen] = useState(false);

  const [addPricingForm, setAddPricingForm] = useState({
    roomType: 'SINGLE' as RoomType,
    basePrice: 0,
    peakMultiplier: 1.2,
    lowDemandDiscount: 0,
  });


  useEffect(() => {
    setLoading(true);

    Promise.all([
      pricingService.getAll(),
      offerService.getAll()
    ])
      .then(([pricingData, offersData]) => {
        const roomPricing = pricingData.map((p): RoomPricing => ({
          id: p.id,
          roomType: 'standard' as RoomType,
          basePrice: p.basePricePerNight || 0,
          currentPrice: (p as any).currentPrice ?? p.basePricePerNight ?? 0,
          seasonalRates:
            (p as any).seasonalRates ??
            ((p as any).seasonalRate != null
              ? [{ season: 'summer', multiplier: (p as any).seasonalRate, startDate: '', endDate: '' }]
              : []),
          peakMultiplier: (p as any).peakMultiplier ?? 1.2,
          lowDemandDiscount: (p as any).lowDemandDiscount ?? 0.1,
        }));


        const mappedOffers: SpecialOffer[] = offersData.map(o => ({
          id: o.id,
          title: o.title,
          description: o.description ?? '',
          discountType: o.discountType,
          discountValue: Number(o.discountValue),
          applicableRoomTypes: o.applicableRoomTypes,
          startDate: o.startDate,
          endDate: o.endDate,
          active: o.status === 'ACTIVE',
        }));

        setRoomPricing(roomPricing);
        console.log("roomPricing:", roomPricing);
        setSpecialOffers(mappedOffers);
        setError("");
      })

      // .catch(() => {
      //   setError("Failed to load data. Please try again later.");
      // })
      .catch((e) => {
        console.log("load error:", e);
        setError("Failed to load data. Please try again later.");
      })

      .finally(() => {
        setLoading(false);
      });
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



  const roomTypeLabels: Record<RoomType, string> = {
    SINGLE: 'Single Room',
    DOUBLE: 'Double Room',
    SUITE: 'Suite',
    DELUXE: 'Deluxe Room',
  };

  const seasonIcons: Record<Season, any> = {
    spring: Flower2,
    summer: Sun,
    fall: Leaf,
    winter: Snowflake,
  };

  const seasonColors: Record<Season, string> = {
    spring: 'bg-pink-100 text-pink-700',
    summer: 'bg-orange-100 text-orange-700',
    fall: 'bg-amber-100 text-amber-700',
    winter: 'bg-blue-100 text-blue-700',
  };

  const openEditPricing = (pricing: RoomPricing) => {
    setSelectedPricing(pricing);
    setBasePriceForm({
      basePrice: pricing.basePrice,
      peakMultiplier: pricing.peakMultiplier,
      lowDemandDiscount: pricing.lowDemandDiscount,
    });
    setIsEditPricingOpen(true);
  };

  const handleUpdateBasePricing = () => {
    if (!selectedPricing) return;

    const updatedPricing = roomPricing.map(p =>
      p.id === selectedPricing.id
        ? {
          ...p,
          basePrice: basePriceForm.basePrice,
          currentPrice: basePriceForm.basePrice,
          peakMultiplier: basePriceForm.peakMultiplier,
          lowDemandDiscount: basePriceForm.lowDemandDiscount,
        }
        : p
    );

    setRoomPricing(updatedPricing);
    toast.success('Base pricing updated successfully');
    setIsEditPricingOpen(false);
    setSelectedPricing(null);
  };

  const openEditSeason = (pricing: RoomPricing, season: SeasonalRate) => {
    setSelectedSeason({ pricing, season });
    setSeasonForm({
      multiplier: season.multiplier,
      startDate: season.startDate,
      endDate: season.endDate,
    });
    setIsEditSeasonOpen(true);
  };


  const handleUpdateSeasonalRate = () => {
    if (!selectedSeason) return;

    const updatedPricing = roomPricing.map(p => {
      if (p.id === selectedSeason.pricing.id) {
        return {
          ...p,
          seasonalRates: p.seasonalRates.map(s =>
            s.season === selectedSeason.season.season
              ? {
                ...s,
                multiplier: seasonForm.multiplier,
                startDate: seasonForm.startDate,
                endDate: seasonForm.endDate,
              }
              : s
          ),
        };
      }
      return p;
    });

    setRoomPricing(updatedPricing);
    toast.success('Seasonal rate updated successfully');
    setIsEditSeasonOpen(false);
    setSelectedSeason(null);
  };

  // const handleAddOffer = () => {
  //   if (!offerForm.title || !offerForm.startDate || !offerForm.endDate || offerForm.applicableRoomTypes.length === 0) {
  //     toast.error('Please fill in all required fields');
  //     return;
  //   }

  //   const newOffer: SpecialOffer = {
  //     id: `offer-${String(specialOffers.length + 1).padStart(3, '0')}`,
  //     title: offerForm.title,
  //     description: offerForm.description,
  //     discountType: offerForm.discountType,
  //     discountValue: offerForm.discountValue,
  //     applicableRoomTypes: offerForm.applicableRoomTypes,
  //     startDate: offerForm.startDate,
  //     endDate: offerForm.endDate,
  //     active: true,
  //   };


  //   setSpecialOffers([...specialOffers, newOffer]);

  //   toast.success('Special offer created successfully');
  //   resetOfferForm();
  //   setIsAddOfferOpen(false);
  // };

  // const openEditOffer = (offer: SpecialOffer) => {
  //   setOfferToEdit(offer);
  //   setOfferForm({
  //     title: offer.title,
  //     description: offer.description,
  //     discountType: offer.discountType,
  //     discountValue: offer.discountValue,
  //     applicableRoomTypes: offer.applicableRoomTypes,
  //     startDate: offer.startDate,
  //     endDate: offer.endDate,
  //   });
  //   setIsEditOfferOpen(true);
  // };

  // const handleUpdateOffer = () => {
  //   if (!offerToEdit || !offerForm.title || !offerForm.startDate || !offerForm.endDate || offerForm.applicableRoomTypes.length === 0) {
  //     toast.error('Please fill in all required fields');
  //     return;
  //   }

  //   const updatedOffers = specialOffers.map(offer =>
  //     offer.id === offerToEdit.id
  //       ? {
  //         ...offer,
  //         title: offerForm.title,
  //         description: offerForm.description,
  //         discountType: offerForm.discountType,
  //         discountValue: offerForm.discountValue,
  //         applicableRoomTypes: offerForm.applicableRoomTypes,
  //         startDate: offerForm.startDate,
  //         endDate: offerForm.endDate,
  //       }
  //       : offer
  //   );

  //   setSpecialOffers(updatedOffers);
  //   toast.success('Special offer updated successfully');
  //   resetOfferForm();
  //   setOfferToEdit(null);
  //   setIsEditOfferOpen(false);
  // };

  // const handleDeleteOffer = (offer: SpecialOffer) => {
  //   setSpecialOffers(specialOffers.filter(o => o.id !== offer.id));
  //   toast.success('Special offer deleted successfully');
  //   setOfferToDelete(null);
  // };

  const toggleOfferStatus = (offerId: string) => {
    const updatedOffers = specialOffers.map(offer =>
      offer.id === offerId ? { ...offer, active: !offer.active } : offer
    );
    setSpecialOffers(updatedOffers);
    const offer = specialOffers.find(o => o.id === offerId);
    toast.success(`Offer ${offer?.active ? 'deactivated' : 'activated'} successfully`);
  };

  // const resetOfferForm = () => {
  //   setOfferForm({
  //     title: '',
  //     description: '',
  //     discountType: 'PERCENTAGE',
  //     discountValue: 0,
  //     applicableRoomTypes: [],
  //     startDate: '',
  //     endDate: '',
  //   });
  // };

  const toggleRoomType = (roomType: RoomType) => {
    if (offerForm.applicableRoomTypes.includes(roomType)) {
      setOfferForm({
        ...offerForm,
        applicableRoomTypes: offerForm.applicableRoomTypes.filter(rt => rt !== roomType),
      });
    } else {
      setOfferForm({
        ...offerForm,
        applicableRoomTypes: [...offerForm.applicableRoomTypes, roomType],
      });
    }
  };

  // const avgBasePrice = Math.round(roomPricing.reduce((sum, p) => sum + p.basePrice, 0) / roomPricing.length);
  const avgBasePrice = roomPricing.length
    ? Math.round(roomPricing.reduce((s, p) => s + p.basePrice, 0) / roomPricing.length)
    : 0;

  const activeOffers = specialOffers.filter(o => o.active).length;
  const avgSeasonalIncrease = Math.round(
    roomPricing.reduce((sum, p) => {
      const summerRate = p.seasonalRates.find(s => s.season === 'summer');
      return sum + (summerRate ? (summerRate.multiplier - 1) * 100 : 0);
    }, 0) / roomPricing.length
  );

  const handleCreatePricing = async () => {
    try {
      // ✅ payload حسب الباك-إند (عدّل الأسماء إذا DTO مختلف)
      await pricingService.create({
        roomType: addPricingForm.roomType,
        basePricePerNight: addPricingForm.basePrice,
        peakMultiplier: addPricingForm.peakMultiplier,
        lowDemandDiscountPercent: addPricingForm.lowDemandDiscount,
      } as any);

      // ✅ Refresh (getAll) بعد الإضافة
      const data = await pricingService.getAll();
      const roomPricing = data.map((p): RoomPricing => ({
        id: p.id,
        roomType: (p as any).roomType as RoomType,
        basePrice: p.basePricePerNight || 0,
        currentPrice: (p as any).currentPrice ?? p.basePricePerNight ?? 0,
        seasonalRates: (p as any).seasonalRates ?? [],
        peakMultiplier: (p as any).peakMultiplier ?? 1.2,
        lowDemandDiscount: (p as any).lowDemandDiscount ?? 0,
      }));

      setRoomPricing(roomPricing);
      toast.success("Pricing created");
      setIsAddPricingOpen(false);
    } catch (e) {
      toast.error("Failed to create pricing");
    }
  };


  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-neutral-900 mb-2">Pricing Management</h1>
        <p className="text-neutral-600">Manage room pricing, seasonal rates, and special offers</p>
      </div>

      {/* Stats Cards */}
      <div className="grid-12">
        <Card className="col-span-3 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-neutral-600 mb-1">Average Base Price</p>
              <p className="text-neutral-900">${avgBasePrice}/night</p>
            </div>
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <PoundSterling className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="col-span-3 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-neutral-600 mb-1">Active Offers</p>
              <p className="text-neutral-900">{activeOffers} promotions</p>
            </div>
            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
              <Tag className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="col-span-3 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-neutral-600 mb-1">Peak Season Increase</p>
              <p className="text-neutral-900">+{avgSeasonalIncrease}%</p>
            </div>
            <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </Card>

        <Card className="col-span-3 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-neutral-600 mb-1">Room Types</p>
              <p className="text-neutral-900">{roomPricing.length} types</p>
            </div>
            <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Room Pricing Tables */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-neutral-900">Room Type Pricing</h2>

          <Dialog open={isAddPricingOpen} onOpenChange={setIsAddPricingOpen}>
            <DialogTrigger asChild>
              <div className="flex ml-6">

                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Pricing
                </Button>
              </div>
            </DialogTrigger>

            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Create Room Pricing</DialogTitle>
                <DialogDescription>Add base pricing for a room type.</DialogDescription>
              </DialogHeader>

              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Room Type</Label>
                  <Select
                    value={addPricingForm.roomType}
                    onValueChange={(v) => setAddPricingForm({ ...addPricingForm, roomType: v as RoomType })}
                  >
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="SINGLE">SINGLE</SelectItem>
                      <SelectItem value="DOUBLE">DOUBLE</SelectItem>
                      <SelectItem value="SUITE">SUITE</SelectItem>
                      <SelectItem value="DELUXE">DELUXE</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Base Price</Label>
                  <Input
                    type="number"
                    value={addPricingForm.basePrice}
                    onChange={(e) => setAddPricingForm({ ...addPricingForm, basePrice: Number(e.target.value) || 0 })}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Peak Multiplier</Label>
                  <Input
                    type="number"
                    step="0.1"
                    value={addPricingForm.peakMultiplier}
                    onChange={(e) => setAddPricingForm({ ...addPricingForm, peakMultiplier: Number(e.target.value) || 1 })}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Low Demand Discount (%)</Label>
                  <Input
                    type="number"
                    value={addPricingForm.lowDemandDiscount}
                    onChange={(e) => setAddPricingForm({ ...addPricingForm, lowDemandDiscount: Number(e.target.value) || 0 })}
                  />
                </div>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddPricingOpen(false)}>Cancel</Button>
                <Button onClick={handleCreatePricing}>Save</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>




        <div className="space-y-4">

          {roomPricing.length === 0 ? (
            <Card className="p-12 text-center">
              <PoundSterling className="w-12 h-12 text-neutral-400 mx-auto mb-3" />
              <p className="text-neutral-600">No room pricing found</p>
            </Card>
          ) : (
            roomPricing.map(
              (pricing) => (
                <Card key={pricing.id} className="p-6">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h3 className="text-neutral-900 mb-2">{roomTypeLabels[pricing.roomType]}</h3>
                      <div className="flex items-center gap-4">
                        <div>
                          <p className="text-sm text-neutral-600">Base Price</p>
                          <p className="text-neutral-900">${pricing.basePrice}/night</p>
                        </div>
                        <div className="w-px h-8 bg-neutral-200" />
                        <div>
                          <p className="text-sm text-neutral-600">Peak Multiplier</p>
                          <p className="text-neutral-900">{pricing.peakMultiplier}x</p>
                        </div>
                        <div className="w-px h-8 bg-neutral-200" />
                        <div>
                          <p className="text-sm text-neutral-600">Low Demand Discount</p>
                          <p className="text-neutral-900">{pricing.lowDemandDiscount}%</p>
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" onClick={() => openEditPricing(pricing)}>
                      <Edit className="w-4 h-4 mr-2" />
                      Edit Base Pricing
                    </Button>
                  </div>

                  {/* Seasonal Rates Table */}
                  <div className="border border-neutral-200 rounded-lg overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-neutral-50">
                        <tr>
                          <th className="text-left p-4 text-neutral-900">Season</th>
                          <th className="text-left p-4 text-neutral-900">Date Range</th>
                          <th className="text-left p-4 text-neutral-900">Multiplier</th>
                          <th className="text-left p-4 text-neutral-900">Price</th>
                          <th className="text-right p-4 text-neutral-900">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {pricing.seasonalRates.map((season) => {
                          const SeasonIcon = seasonIcons[season.season];
                          const calculatedPrice = Math.round(pricing.basePrice * season.multiplier);
                          return (
                            <tr key={season.season} className="border-t border-neutral-200">
                              <td className="p-4">
                                <div className="flex items-center gap-2">
                                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${seasonColors[season.season]}`}>
                                    <SeasonIcon className="w-4 h-4" />
                                  </div>
                                  <span className="text-neutral-900 capitalize">{season.season}</span>
                                </div>
                              </td>
                              <td className="p-4 text-neutral-600">
                                {season.startDate} - {season.endDate}
                              </td>
                              <td className="p-4">
                                <Badge variant="outline" className={season.multiplier > 1 ? 'border-green-300 text-green-700' : season.multiplier < 1 ? 'border-red-300 text-red-700' : ''}>
                                  {season.multiplier > 1 ? '+' : ''}{((season.multiplier - 1) * 100).toFixed(0)}%
                                </Badge>
                              </td>
                              <td className="p-4 text-neutral-900">${calculatedPrice}/night</td>
                              <td className="p-4 text-right">
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => openEditSeason(pricing, season)}
                                >
                                  <Edit className="w-4 h-4" />
                                </Button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </Card>
              )))}

        </div>
      </div>

      {/* Special Offers & Promotions */}
      {/* <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-neutral-900">Special Offers & Promotions</h2>
          <Dialog open={isAddOfferOpen} onOpenChange={setIsAddOfferOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Create Offer
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[550px]">
              <DialogHeader>
                <DialogTitle>Create Special Offer</DialogTitle>
                <DialogDescription>
                  Set up a new promotion or discount for your guests.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="offer-title">Offer Title *</Label>
                  <Input
                    id="offer-title"
                    placeholder="e.g. Early Bird Special"
                    value={offerForm.title}
                    onChange={(e) => setOfferForm({ ...offerForm, title: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="offer-description">Description</Label>
                  <Textarea
                    id="offer-description"
                    placeholder="Brief description of the offer"
                    value={offerForm.description}
                    onChange={(e) => setOfferForm({ ...offerForm, description: e.target.value })}
                    rows={2}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="discount-type">Discount Type</Label>
                    <Select value={offerForm.discountType} onValueChange={(value) => setOfferForm({ ...offerForm, discountType: value as DiscountType })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="percentage">Percentage (%)</SelectItem>
                        <SelectItem value="fixed">Fixed Amount ($)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="discount-value">Discount Value</Label>
                    <Input
                      id="discount-value"
                      type="number"
                      placeholder={offerForm.discountType === 'PERCENTAGE' ? '15' : '50'}
                      value={offerForm.discountValue || ''}
                      onChange={(e) => setOfferForm({ ...offerForm, discountValue: parseFloat(e.target.value) || 0 })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Applicable Room Types *</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {(Object.keys(roomTypeLabels) as RoomType[]).map((roomType) => (
                      <Button
                        key={roomType}
                        type="button"
                        variant={offerForm.applicableRoomTypes.includes(roomType) ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => toggleRoomType(roomType)}
                        className="justify-start"
                      >
                        {roomTypeLabels[roomType]}
                      </Button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="start-date">Start Date *</Label>
                    <Input
                      id="start-date"
                      type="date"
                      value={offerForm.startDate}
                      onChange={(e) => setOfferForm({ ...offerForm, startDate: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="end-date">End Date *</Label>
                    <Input
                      id="end-date"
                      type="date"
                      value={offerForm.endDate}
                      onChange={(e) => setOfferForm({ ...offerForm, endDate: e.target.value })}
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => { setIsAddOfferOpen(false); resetOfferForm(); }}>
                  Cancel
                </Button>
                <Button onClick={handleAddOffer}>
                  Create Offer
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid-12 gap-4">
          {specialOffers.map((offer) => (
            <Card key={offer.id} className="col-span-6 p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-neutral-900">{offer.title}</h3>
                    <Badge variant={offer.active ? 'default' : 'secondary'} className={offer.active ? 'bg-green-100 text-green-700 hover:bg-green-100' : ''}>
                      {offer.active ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                  <p className="text-neutral-600 text-sm mb-3">{offer.description}</p>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      {offer.discountType === 'PERCENTAGE' ? (
                        <>
                          <Percent className="w-4 h-4 text-green-600" />
                          <span className="text-green-600">{offer.discountValue}% Off</span>
                        </>
                      ) : (
                        <>
                          <PoundSterling className="w-4 h-4 text-green-600" />
                          <span className="text-green-600">£{offer.discountValue} Off</span>
                        </>
                      )}
                    </div>
                    <div className="w-px h-4 bg-neutral-200" />
                    <div className="flex items-center gap-1 text-neutral-600">
                      <Calendar className="w-4 h-4" />
                      <span>{offer.startDate} - {offer.endDate}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {offer.applicableRoomTypes.map((roomType) => (
                      <Badge key={roomType} variant="outline">
                        {roomTypeLabels[roomType]}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <Button
                    size="sm"
                    variant={offer.active ? 'outline' : 'default'}
                    onClick={() => toggleOfferStatus(offer.id)}
                  >
                    {offer.active ? 'Deactivate' : 'Activate'}
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => openEditOffer(offer)}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    onClick={() => setOfferToDelete(offer)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {specialOffers.length === 0 && (
          <Card className="p-12 text-center">
            <Tag className="w-12 h-12 text-neutral-400 mx-auto mb-3" />
            <p className="text-neutral-600">No special offers created yet</p>
          </Card>
        )}
      </div> */}

      {/* Edit Base Pricing Dialog */}
      <Dialog open={isEditPricingOpen} onOpenChange={setIsEditPricingOpen}>
        <DialogContent className="sm:max-w-[450px]">
          <DialogHeader>
            <DialogTitle>Edit Base Pricing</DialogTitle>
            <DialogDescription>
              Update the base pricing settings for {selectedPricing && roomTypeLabels[selectedPricing.roomType]}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="base-price">Base Price ($/night)</Label>
              <Input
                id="base-price"
                type="number"
                value={basePriceForm.basePrice}
                onChange={(e) => setBasePriceForm({ ...basePriceForm, basePrice: parseFloat(e.target.value) || 0 })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="peak-multiplier">Peak Time Multiplier</Label>
              <Input
                id="peak-multiplier"
                type="number"
                step="0.1"
                value={basePriceForm.peakMultiplier}
                onChange={(e) => setBasePriceForm({ ...basePriceForm, peakMultiplier: parseFloat(e.target.value) || 1.0 })}
              />
              <p className="text-sm text-neutral-500">Price will be multiplied by this value during peak times</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="low-demand">Low Demand Discount (%)</Label>
              <Input
                id="low-demand"
                type="number"
                value={basePriceForm.lowDemandDiscount}
                onChange={(e) => setBasePriceForm({ ...basePriceForm, lowDemandDiscount: parseFloat(e.target.value) || 0 })}
              />
              <p className="text-sm text-neutral-500">Percentage discount during low-demand periods</p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => { setIsEditPricingOpen(false); setSelectedPricing(null); }}>
              Cancel
            </Button>
            <Button onClick={handleUpdateBasePricing}>
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Seasonal Rate Dialog */}
      <Dialog open={isEditSeasonOpen} onOpenChange={setIsEditSeasonOpen}>
        <DialogContent className="sm:max-w-[450px]">
          <DialogHeader>
            <DialogTitle>Edit Seasonal Rate</DialogTitle>
            <DialogDescription>
              Update the seasonal pricing multiplier for {selectedSeason?.season.season}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="season-multiplier">Price Multiplier</Label>
              <Input
                id="season-multiplier"
                type="number"
                step="0.1"
                value={seasonForm.multiplier}
                onChange={(e) => setSeasonForm({ ...seasonForm, multiplier: parseFloat(e.target.value) || 1.0 })}
              />
              <p className="text-sm text-neutral-500">
                {selectedSeason && `Base price: $${selectedSeason.pricing.basePrice} → Seasonal price: $${Math.round(selectedSeason.pricing.basePrice * seasonForm.multiplier)}`}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="season-start">Start Date</Label>
                <Input
                  id="season-start"
                  value={seasonForm.startDate}
                  onChange={(e) => setSeasonForm({ ...seasonForm, startDate: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="season-end">End Date</Label>
                <Input
                  id="season-end"
                  value={seasonForm.endDate}
                  onChange={(e) => setSeasonForm({ ...seasonForm, endDate: e.target.value })}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => { setIsEditSeasonOpen(false); setSelectedSeason(null); }}>
              Cancel
            </Button>
            <Button onClick={handleUpdateSeasonalRate}>
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Offer Dialog */}
      {/* <Dialog open={isEditOfferOpen} onOpenChange={setIsEditOfferOpen}>
        <DialogContent className="sm:max-w-[550px]">
          <DialogHeader>
            <DialogTitle>Edit Special Offer</DialogTitle>
            <DialogDescription>
              Update the promotion details.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-offer-title">Offer Title *</Label>
              <Input
                id="edit-offer-title"
                placeholder="e.g. Early Bird Special"
                value={offerForm.title}
                onChange={(e) => setOfferForm({ ...offerForm, title: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-offer-description">Description</Label>
              <Textarea
                id="edit-offer-description"
                placeholder="Brief description of the offer"
                value={offerForm.description}
                onChange={(e) => setOfferForm({ ...offerForm, description: e.target.value })}
                rows={2}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-discount-type">Discount Type</Label>
                <Select value={offerForm.discountType} onValueChange={(value) => setOfferForm({ ...offerForm, discountType: value as DiscountType })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="percentage">Percentage (%)</SelectItem>
                    <SelectItem value="fixed">Fixed Amount ($)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-discount-value">Discount Value</Label>
                <Input
                  id="edit-discount-value"
                  type="number"
                  placeholder={offerForm.discountType === 'PERCENTAGE' ? '15' : '50'}
                  value={offerForm.discountValue || ''}
                  onChange={(e) => setOfferForm({ ...offerForm, discountValue: parseFloat(e.target.value) || 0 })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Applicable Room Types *</Label>
              <div className="grid grid-cols-2 gap-2">
                {(Object.keys(roomTypeLabels) as RoomType[]).map((roomType) => (
                  <Button
                    key={roomType}
                    type="button"
                    variant={offerForm.applicableRoomTypes.includes(roomType) ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => toggleRoomType(roomType)}
                    className="justify-start"
                  >
                    {roomTypeLabels[roomType]}
                  </Button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-start-date">Start Date *</Label>
                <Input
                  id="edit-start-date"
                  type="date"
                  value={offerForm.startDate}
                  onChange={(e) => setOfferForm({ ...offerForm, startDate: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-end-date">End Date *</Label>
                <Input
                  id="edit-end-date"
                  type="date"
                  value={offerForm.endDate}
                  onChange={(e) => setOfferForm({ ...offerForm, endDate: e.target.value })}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => { setIsEditOfferOpen(false); resetOfferForm(); setOfferToEdit(null); }}>
              Cancel
            </Button>
            <Button onClick={handleUpdateOffer}>
              Update Offer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog> */}

      {/* Delete Offer Dialog */}
      {/* <AlertDialog open={offerToDelete !== null} onOpenChange={(open) => !open && setOfferToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the special offer "{offerToDelete?.title}". This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setOfferToDelete(null)}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction onClick={() => offerToDelete && handleDeleteOffer(offerToDelete)}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog> */}
    </div>
  );
}
