import { Card } from './ui/card';
import { Users, Bed, Calendar, DollarSign, TrendingUp, TrendingDown, Clock, CheckCircle, AlertTriangle, Wrench, Star, ArrowRight } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";


interface DashboardProps {
  userRole: 'owner' | 'receptionist'| 'housekeeping';
}

export function Dashboard({ userRole }: DashboardProps) {
  const stats = [
    {
      name: 'Total Revenue',
      value: '$45,231',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-[#2E8B57]',
      bgColor: 'bg-[#2E8B57]/10',
    },
    {
      name: 'Occupancy Rate',
      value: '78%',
      change: '+5.2%',
      trend: 'up',
      icon: Bed,
      color: 'text-[#0F2A44]',
      bgColor: 'bg-[#0F2A44]/10',
    },
    {
      name: 'Total Bookings',
      value: '156',
      change: '-2.4%',
      trend: 'down',
      icon: Calendar,
      color: 'text-[#F4A261]',
      bgColor: 'bg-[#F4A261]/10',
    },
    {
      name: 'Active Guests',
      value: '89',
      change: '+8.1%',
      trend: 'up',
      icon: Users,
      color: 'text-[#2E8B57]',
      bgColor: 'bg-[#2E8B57]/10',
    },
    
  ];

  const recentBookings = [
    { id: '1', guest: 'John Smith', room: '101', checkIn: '2025-11-16', checkOut: '2025-11-18', status: 'confirmed' },
    { id: '2', guest: 'Sarah Johnson', room: '205', checkIn: '2025-11-17', checkOut: '2025-11-20', status: 'confirmed' },
    { id: '3', guest: 'Michael Brown', room: '304', checkIn: '2025-11-16', checkOut: '2025-11-19', status: 'checked-in' },
    { id: '4', guest: 'Emily Davis', room: '412', checkIn: '2025-11-18', checkOut: '2025-11-21', status: 'pending' },
  ];

  const roomStatus = [
    { status: 'Available', count: 25, color: 'bg-green-500' },
    { status: 'Occupied', count: 42, color: 'bg-blue-500' },
    { status: 'Maintenance', count: 8, color: 'bg-orange-500' },
    { status: 'Reserved', count: 15, color: 'bg-purple-500' },
  ];

  // Housekeeping data (Owner only)
  const housekeepingStats = {
    avgCleaningTimeToday: '18 min',
    avgCleaningTimeWeek: '22 min',
    onTimeRate: '92%',
    delayedRooms: [
      { room: '304', delay: '45 min', reason: 'Deep cleaning required' },
      { room: '508', delay: '32 min', reason: 'Maintenance issue found' },
      { room: '211', delay: '28 min', reason: 'Guest late checkout' },
    ],
    openMaintenanceRequests: 8,
    vipUrgentTasks: 5,
  };
  const [selectedDelayedRoom, setSelectedDelayedRoom] = useState<null | {
  room: string;
  reason: string;
  delay: string;
}>(null);

const [detailsOpen, setDetailsOpen] = useState(false);


  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-neutral-900 mb-2">Dashboard</h1>
        <p className="text-neutral-600">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const TrendIcon = stat.trend === 'up' ? TrendingUp : TrendingDown;
          return (
            <Card key={stat.name} className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-neutral-600 mb-1">{stat.name}</p>
                  <p className="text-neutral-900 mb-2">{stat.value}</p>
                  <div className="flex items-center gap-1">
                    <TrendIcon className={`w-4 h-4 ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`} />
                    <span className={`${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
                <div className={`${stat.bgColor} p-3 rounded-lg`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Bookings */}
        <Card className="p-6">
          <h2 className="text-neutral-900 mb-4">Recent Bookings</h2>
          <div className="space-y-4">
            {recentBookings.map((booking) => (
              <div key={booking.id} className="flex items-center justify-between p-4 bg-neutral-50 rounded-lg">
                <div className="flex-1">
                  <p className="text-neutral-900 mb-1">{booking.guest}</p>
                  <p className="text-neutral-600">Room {booking.room} • {booking.checkIn}</p>
                </div>
                <Badge variant={
                  booking.status === 'confirmed' ? 'default' : 
                  booking.status === 'checked-in' ? 'secondary' : 
                  'outline'
                }>
                  {booking.status}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        {/* Room Status */}
        <Card className="p-6">
          <h2 className="text-neutral-900 mb-4">Room Status Overview</h2>
          <div className="space-y-4">
            {roomStatus.map((item) => (
              <div key={item.status}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-neutral-700">{item.status}</span>
                  <span className="text-neutral-900">{item.count} rooms</span>
                </div>
                <div className="w-full bg-neutral-200 rounded-full h-2">
                  <div 
                    className={`${item.color} h-2 rounded-full transition-all`}
                    style={{ width: `${(item.count / 90) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-neutral-200">
            <div className="flex items-center justify-between">
              <span className="text-neutral-600">Total Rooms</span>
              <span className="text-neutral-900">90 rooms</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Housekeeping Overview - Owner Only */}
      {userRole === 'owner' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-neutral-900">Housekeeping Overview</h2>
              <p className="text-neutral-600">Real-time housekeeping performance and status</p>
            </div>
            <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
              Owner Only
            </Badge>
          </div>

          {/* Housekeeping KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Average Cleaning Time */}
            

            <Card className="p-6">
              {/* Top row */}
              <div className="flex items-center gap-4">
                <div className="bg-blue-50 p-3 rounded-lg shrink-0 self-start">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>

                <p className="text-neutral-600 leading-none mt-1">
                  Avg Cleaning Time
                </p>
              </div>

              {/* Bottom content aligned with icon */}
              <div className="mt-4 pl-[52px]">
                <p className="text-2xl text-neutral-900 mb-1">
                  {housekeepingStats.avgCleaningTimeToday}
                </p>
                <p className="text-neutral-500">
                  Today • {housekeepingStats.avgCleaningTimeWeek} this week
                </p>
              </div>
            </Card>




            {/* On-time Rate */}

            <Card className="p-6">
              {/* Top row */}
              <div className="flex items-center gap-4">
                <div className="bg-green-50 p-3 rounded-lg shrink-0 self-start">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>

                <p className="text-neutral-600 leading-none mt-1">
                  On-time Rate
                </p>
              </div>

              {/* Bottom content aligned with icon */}
              <div className="mt-4 pl-[52px]">
                <p className="text-2xl text-neutral-900 mb-1">
                  {housekeepingStats.onTimeRate}
                </p>
                <p className="text-neutral-500">
                  This week
                </p>
              </div>
            </Card>


            {/* Open Maintenance */}
            

            <Card className="p-6">
              {/* Top row */}
              <div className="flex items-center gap-4">
                <div className="bg-orange-50 p-3 rounded-lg shrink-0 self-start">
                  <Wrench className="w-6 h-6 text-orange-600" />
                </div>

                <p className="text-neutral-600 leading-none mt-1">
                  Maintenance Requests
                </p>
              </div>

              {/* Bottom content aligned with icon */}
              <div className="mt-4 pl-[52px]">
                <p className="text-2xl text-neutral-900 mb-1">
                  {housekeepingStats.openMaintenanceRequests}
                </p>
                <p className="text-neutral-500">
                  Open requests
                </p>
              </div>
            </Card>

            {/* VIP & Urgent Tasks */}
            {/* <Card className="p-6 border-2 border-yellow-200 bg-yellow-50"> */}
              {/* Top row */}
              {/* <div className="flex items-center gap-4">
                <div className="bg-yellow-100 p-3 rounded-lg shrink-0 self-start">
                  <Star className="w-6 h-6 text-yellow-600" />
                </div>

                <p className="text-neutral-600 leading-none mt-1">
                  VIP & Urgent
                </p>
              </div> */}

              {/* Bottom content aligned with icon */}
              {/* <div className="mt-4 pl-[52px]">
                <p className="text-2xl text-neutral-900 mb-2">
                  {housekeepingStats.vipUrgentTasks}
                </p>

                <Button
                  variant="link"
                  className="p-0 h-auto text-yellow-700 hover:text-yellow-800"
                >
                  View tasks <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </Card> */}


            {/* Quick Stats */}
            <Card className="p-6 bg-gradient-to-br from-purple-50 to-blue-50">
              {/* Top row */}
              <div className="flex items-center gap-4">
                <div className="bg-purple-100 p-3 rounded-lg shrink-0 self-start">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>

                <p className="text-neutral-600 leading-none mt-1">
                  Efficiency
                </p>
              </div>

              {/* Bottom content aligned with icon */}
              <div className="mt-4 pl-[52px]">
                <p className="text-2xl text-neutral-900 mb-1">
                  +8%
                </p>
                <p className="text-neutral-500">
                  vs last week
                </p>
              </div>
            </Card>

          </div>

          {/* Most Delayed Rooms */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-neutral-900">Most Delayed Rooms</h3>
              <Badge variant="outline" className="text-red-600 border-red-300">
                {housekeepingStats.delayedRooms.length} Delayed
              </Badge>
            </div>
            <div className="space-y-3">
              {housekeepingStats.delayedRooms.map((item, index) => (
                <div key={item.room} className="flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-10 h-10 bg-red-100 rounded-lg">
                      <span className="text-red-700 font-semibold">#{index + 1}</span>
                    </div>
                    <div>
                      <p className="text-neutral-900 font-semibold">Room {item.room}</p>
                      <p className="text-neutral-600">{item.reason}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className="bg-red-100 text-red-700 hover:bg-red-100">
                      <AlertTriangle className="w-3 h-3 mr-1" />
                      +{item.delay}
                    </Badge>
                    {/* <Button variant="outline" size="sm">
                      View Details
                    </Button> */}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSelectedDelayedRoom(item);
                        setDetailsOpen(true);
                      }}
                    >
                      View Details
                    </Button>

                  </div>
                </div>
              ))}
            </div>
          </Card>
          <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>
                  {selectedDelayedRoom ? `Room ${selectedDelayedRoom.room}` : "Room Details"}
                </DialogTitle>
                <DialogDescription>
                  Details for the delayed room.
                </DialogDescription>
              </DialogHeader>

              {selectedDelayedRoom && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-neutral-600">Reason</span>
                    <span className="text-neutral-900 font-medium">{selectedDelayedRoom.reason}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-neutral-600">Delay</span>
                    <Badge className="bg-red-100 text-red-700 hover:bg-red-100">
                      +{selectedDelayedRoom.delay}
                    </Badge>
                  </div>

                  <div className="pt-2 flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setDetailsOpen(false)}>
                      Close
                    </Button>
                    <Button onClick={() => setDetailsOpen(false)}>
                      Mark as Handled
                    </Button>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>

        </div>
      )}
    </div>
  );
}