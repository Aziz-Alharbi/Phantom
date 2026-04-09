import React, { useState, useEffect } from "react";
import { User, Building2, Save, LogOut, Shield, Mail, Phone, MapPin, Globe, CreditCard, Hotel, Key, Bed } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import userService from "../services/userService";
import hotelService from "../services/hotelService";
import { toast } from "sonner";

export function AccountSettingsPage() {
  const [loading, setLoading] = useState(true);
  const [savingUser, setSavingUser] = useState(false);
  const [savingHotel, setSavingHotel] = useState(false);
  
  const [user, setUser] = useState<any>(null);
  const [hotel, setHotel] = useState<any>(null);
  
  const userId = localStorage.getItem("userId");
  const hotelId = localStorage.getItem("hotelId");

  useEffect(() => {
    if (userId && hotelId) {
      setLoading(true);
      Promise.all([
        userService.getById(userId),
        hotelService.getById(hotelId)
      ])
        .then(([userData, hotelData]) => {
          setUser(userData);
          setHotel(hotelData);
        })
        .catch((err) => {
          console.error("Failed to fetch settings data:", err);
          toast.error("Failed to load account settings");
        })
        .finally(() => setLoading(false));
    }
  }, [userId, hotelId]);

  const handleUserUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId) return;
    
    setSavingUser(true);
    try {
      await userService.update(userId, {
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          phone: user.phone,
          password: user.password // Only if changed
      });
      toast.success("Profile updated successfully");
    } catch (err) {
      toast.error("Failed to update profile");
    } finally {
      setSavingUser(false);
    }
  };

  const handleHotelUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hotelId) return;
    
    setSavingHotel(true);
    try {
      await hotelService.update(hotelId, hotel);
      toast.success("Hotel settings updated successfully");
    } catch (err) {
      toast.error("Failed to update hotel settings");
    } finally {
      setSavingHotel(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0F2A44]"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-2xl font-bold text-[#0F2A44] mb-2 text-center lg:text-left">Account Settings</h1>
        <p className="text-neutral-500 text-center lg:text-left">Manage your personal profile and hotel information</p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {/* Personal Profile Section */}
        <Card className="p-6 border-none shadow-sm bg-white overflow-hidden">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
            <div className="p-2 bg-blue-50 rounded-lg">
              <User className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-[#0F2A44]">Personal Profile</h2>
              <p className="text-sm text-neutral-500">Update your personal information and credentials</p>
            </div>
          </div>

          <form onSubmit={handleUserUpdate} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-neutral-700">First Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    type="text"
                    className="w-full pl-10 pr-4 py-2 bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                    value={user?.firstName || ""}
                    onChange={(e) => setUser({ ...user, firstName: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-neutral-700">Last Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    type="text"
                    className="w-full pl-10 pr-4 py-2 bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                    value={user?.lastName || ""}
                    onChange={(e) => setUser({ ...user, lastName: e.target.value })}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-neutral-700">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <input
                  type="email"
                  className="w-full pl-10 pr-4 py-2 bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                  value={user?.email || ""}
                  onChange={(e) => setUser({ ...user, email: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-neutral-700">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <input
                  type="tel"
                  className="w-full pl-10 pr-4 py-2 bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                  value={user?.phone || ""}
                  onChange={(e) => setUser({ ...user, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-neutral-700">New Password (leave blank to keep current)</label>
              <div className="relative">
                <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <input
                  type="password"
                  autoComplete="new-password"
                  className="w-full pl-10 pr-4 py-2 bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                  onChange={(e) => setUser({ ...user, password: e.target.value })}
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <Button 
                type="submit" 
                className="bg-[#0F2A44] hover:bg-[#1a3d5f]"
                disabled={savingUser}
              >
                {savingUser ? "Saving..." : "Save Profile"}
                <Save className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </form>
        </Card>

        {/* Hotel Information Section */}
        <Card className="p-6 border-none shadow-sm bg-white overflow-hidden">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
            <div className="p-2 bg-green-50 rounded-lg">
              <Hotel className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-[#0F2A44]">Hotel Information</h2>
              <p className="text-sm text-neutral-500">Manage your property details and regional settings</p>
            </div>
          </div>

          <form onSubmit={handleHotelUpdate} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-neutral-700">Hotel Name</label>
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <input
                  type="text"
                  className="w-full pl-10 pr-4 py-2 bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                  value={hotel?.name || ""}
                  onChange={(e) => setHotel({ ...hotel, name: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-neutral-700">Country</label>
                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    type="text"
                    className="w-full pl-10 pr-4 py-2 bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                    value={hotel?.country || ""}
                    onChange={(e) => setHotel({ ...hotel, country: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-neutral-700">City</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    type="text"
                    className="w-full pl-10 pr-4 py-2 bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                    value={hotel?.city || ""}
                    onChange={(e) => setHotel({ ...hotel, city: e.target.value })}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-neutral-700">Currency</label>
                <div className="relative">
                  <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    type="text"
                    className="w-full pl-10 pr-4 py-2 bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                    value={hotel?.currency || ""}
                    onChange={(e) => setHotel({ ...hotel, currency: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="space-y-1.5 md:col-span-2">
                <label className="text-sm font-medium text-neutral-700">Time Zone</label>
                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    type="text"
                    className="w-full pl-10 pr-4 py-2 bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                    value={hotel?.timeZone || ""}
                    onChange={(e) => setHotel({ ...hotel, timeZone: e.target.value })}
                    required
                  />
                </div>
              </div>
            </div>
            
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-neutral-700">Total Rooms</label>
              <div className="relative">
                <Bed className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <input
                  type="number"
                  className="w-full pl-10 pr-4 py-2 bg-neutral-50 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                  value={hotel?.totalRooms || 0}
                  onChange={(e) => setHotel({ ...hotel, totalRooms: parseInt(e.target.value) })}
                  required
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <Button 
                type="submit" 
                className="bg-[#0F2A44] hover:bg-[#1a3d5f]"
                disabled={savingHotel}
              >
                {savingHotel ? "Saving..." : "Save Hotel Details"}
                <Save className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
