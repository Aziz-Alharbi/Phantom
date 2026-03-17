import { Card } from './ui/card';
import { Users, Bed, Calendar, PoundSterling, TrendingUp, TrendingDown, Clock, CheckCircle, AlertTriangle, Wrench, Ticket, Star, ArrowRight } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import dashboardService from '../services/dashboardService';
import tasksService from '../services/tasksService';

interface DashboardProps {
  userRole: 'OWNER' | 'RECEPTIONIST' | 'HOUSEKEEPING';
}

// إذا كان هناك أي استخدام لـ "owner" بدلاً من "OWNER" في الكود، غيّره إلى "OWNER"
//}

export function Dashboard({ userRole }: DashboardProps) {
  const [stats, setStats] = useState([
    {
      name: 'Occupancy Rate',
      value: '—',
      icon: Bed,
      color: 'text-[#0F2A44]',
      bgColor: 'bg-[#0F2A44]/10',
    },
    {
      name: 'Total Bookings',
      value: '—',
      icon: Calendar,
      color: 'text-[#F4A261]',
      bgColor: 'bg-[#F4A261]/10',
    },
    {
      name: 'Active Guests',
      value: '—',
      icon: Users,
      color: 'text-[#2E8B57]',
      bgColor: 'bg-[#2E8B57]/10',
    },
    {
      name: 'Open Tasks',
      value: '—',
      icon: Ticket,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ]);
  const [recentBookings, setRecentBookings] = useState<any[]>([]);
  const [roomStatus, setRoomStatus] = useState([
    { status: 'Available', count: 0, color: 'bg-green-500' },
    { status: 'Occupied', count: 0, color: 'bg-blue-500' },
    { status: 'Maintenance', count: 0, color: 'bg-orange-500' },
    { status: 'Reserved', count: 0, color: 'bg-purple-500' },
  ]);
  const [totalRooms, setTotalRooms] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [openTasksCount, setOpenTasksCount] = useState(0);

  useEffect(() => {
    const startDate = "2026-02-02";
    const endDate = "2027-12-20";
    setLoading(true);
    Promise.all([
      dashboardService.getSummary(startDate, endDate),
      tasksService.getAll().catch((err: any) => [] as import('../types/tasks').tasks[]) // Fallback to an empty list on failure
    ])
      .then(([summary, tasks]: [any, import('../types/tasks').tasks[]]) => {
        const openTasks = tasks.filter(t => t.status === 'PENDING' || t.status === 'IN_PROGRESS').length;
        setOpenTasksCount(openTasks);
        setStats([
          {
            name: 'Occupancy Rate',
            value: `${summary.occupancyPercent ?? 0}%`,
            icon: Bed,
            color: 'text-[#0F2A44]',
            bgColor: 'bg-[#0F2A44]/10',
          },
          {
            name: 'Total Bookings',
            value: String(summary.totalBookings ?? 0),
            icon: Calendar,
            color: 'text-[#F4A261]',
            bgColor: 'bg-[#F4A261]/10',
          },
          {
            name: 'Active Guests',
            value: String(summary.occupiedNum ?? 0),
            icon: Users,
            color: 'text-[#2E8B57]',
            bgColor: 'bg-[#2E8B57]/10',
          },
          {
            name: 'Open Tasks',
            value: String(openTasks),
            icon: Ticket,
            color: 'text-orange-600',
            bgColor: 'bg-orange-50',
          },
        ]);
        setRecentBookings(summary.lastBookings ?? []);
        setRoomStatus([
          { status: 'Available', count: summary.availableNum ?? 0, color: 'bg-green-500' },
          { status: 'Occupied', count: summary.occupiedNum ?? 0, color: 'bg-blue-500' },
          { status: 'Maintenance', count: summary.maintenanceNum ?? 0, color: 'bg-orange-500' },
          { status: 'Reserved', count: summary.reservedNum ?? 0, color: 'bg-purple-500' },
        ]);
        setTotalRooms(summary.totalNum ?? 0);
        setError("");
      })
      .catch((err) => {
        setError("Failed to load dashboard data");
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <p className="text-lg">Loading ...</p>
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
          return (
            <Card key={stat.name} className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-neutral-600 mb-1">{stat.name}</p>
                  <p className="text-neutral-900 mb-2">{stat.value}</p>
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
                  <p className="text-neutral-900 mb-1">{booking.guestName}</p>
                  <p className="text-neutral-600">Room {booking.roomNumber} • {booking.checkInDate}</p>
                </div>
                <Badge
                  variant={
                    booking.status === "confirmed"
                      ? "default"
                      : booking.status === "checked_in"
                        ? "secondary"
                        : "outline"
                  }
                >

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
                    //    style={{ width: `${(item.count / 90) * 100}%` }}
                    style={{ width: `${totalRooms ? (item.count / totalRooms) * 100 : 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-neutral-200">
            <div className="flex items-center justify-between">
              <span className="text-neutral-600">Total Rooms</span>
              <span className="text-neutral-900">{totalRooms} rooms</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}