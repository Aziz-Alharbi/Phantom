import { useState } from 'react';
import { HousekeepingLogin } from '../mobile/HousekeepingLogin';
import { HousekeepingTabletHome } from './HousekeepingTabletHome';
import { HousekeepingTabletRoomDetails } from './HousekeepingTabletRoomDetails';
import { HousekeepingTabletNotifications } from './HousekeepingTabletNotifications';
import { HousekeepingTabletProfile } from './HousekeepingTabletProfile';
import { Button } from '../ui/button';
import { Home, Bell, User, Settings, ArrowLeft } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Card } from '../ui/card';

export type RoomTask = {
  id: string;
  roomNumber: string;
  taskType: 'cleaning' | 'inspection';
  priority: 'high' | 'normal' | 'low';
  status: 'pending' | 'started' | 'cleaning' | 'done' | 'unable';
  time: string;
  floor: number;
  notes?: string;
  vip?: boolean;
  lastCleaned?: string;
  guestStatus?: 'checkout' | 'occupied' | 'empty';
};

export type Notification = {
  id: string;
  type: 'urgent' | 'vip' | 'late-checkout' | 'info';
  roomNumber: string;
  message: string;
  time: string;
  read: boolean;
};

type View = 'home' | 'notifications' | 'profile';

export function HousekeepingTabletApp() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [employeeName, setEmployeeName] = useState('');
  const [language, setLanguage] = useState('en');
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedRoom, setSelectedRoom] = useState<RoomTask | null>(null);

  const [tasks, setTasks] = useState<RoomTask[]>([
    {
      id: '1',
      roomNumber: '301',
      taskType: 'cleaning',
      priority: 'high',
      status: 'pending',
      time: '09:00 AM',
      floor: 3,
      notes: 'Guest checking out. Quick clean needed.',
      lastCleaned: '2 days ago',
      guestStatus: 'checkout',
    },
    {
      id: '2',
      roomNumber: '405',
      taskType: 'cleaning',
      priority: 'high',
      status: 'pending',
      time: '09:30 AM',
      floor: 4,
      vip: true,
      notes: 'VIP guest. Extra towels and amenities.',
      lastCleaned: 'Yesterday',
      guestStatus: 'empty',
    },
    {
      id: '3',
      roomNumber: '201',
      taskType: 'inspection',
      priority: 'normal',
      status: 'pending',
      time: '10:00 AM',
      floor: 2,
      notes: 'Final inspection before new guest arrival.',
      lastCleaned: 'Today',
      guestStatus: 'empty',
    },
    {
      id: '4',
      roomNumber: '502',
      taskType: 'cleaning',
      priority: 'normal',
      status: 'started',
      time: '10:30 AM',
      floor: 5,
      notes: 'Daily cleaning. Guest staying.',
      lastCleaned: 'Yesterday',
      guestStatus: 'occupied',
    },
    {
      id: '5',
      roomNumber: '303',
      taskType: 'cleaning',
      priority: 'low',
      status: 'pending',
      time: '02:00 PM',
      floor: 3,
      notes: 'Late checkout at 2 PM.',
      guestStatus: 'occupied',
    },
    {
      id: '6',
      roomNumber: '404',
      taskType: 'cleaning',
      priority: 'normal',
      status: 'pending',
      time: '11:00 AM',
      floor: 4,
      notes: 'Standard daily cleaning.',
      lastCleaned: 'Yesterday',
      guestStatus: 'occupied',
    },
    {
      id: '7',
      roomNumber: '505',
      taskType: 'inspection',
      priority: 'high',
      status: 'pending',
      time: '11:30 AM',
      floor: 5,
      vip: true,
      notes: 'VIP arriving at 3 PM. Complete inspection needed.',
      lastCleaned: 'Today',
      guestStatus: 'empty',
    },
    {
      id: '8',
      roomNumber: '202',
      taskType: 'cleaning',
      priority: 'normal',
      status: 'done',
      time: '08:00 AM',
      floor: 2,
      notes: 'Completed.',
      lastCleaned: 'Today',
      guestStatus: 'empty',
    },
  ]);

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'urgent',
      roomNumber: '301',
      message: 'Urgent: Guest checking out early. Clean ASAP.',
      time: '5 mins ago',
      read: false,
    },
    {
      id: '2',
      type: 'vip',
      roomNumber: '405',
      message: 'VIP guest arriving at 2 PM. Priority clean.',
      time: '30 mins ago',
      read: false,
    },
    {
      id: '3',
      type: 'late-checkout',
      roomNumber: '303',
      message: 'Late checkout approved until 2 PM.',
      time: '1 hour ago',
      read: true,
    },
    {
      id: '4',
      type: 'info',
      roomNumber: '505',
      message: 'Special amenities requested: champagne and flowers.',
      time: '2 hours ago',
      read: false,
    },
  ]);

  const handleLogin = (name: string, lang: string) => {
    setEmployeeName(name);
    setLanguage(lang);
    setIsLoggedIn(true);
    // Auto-select first room
    if (tasks.length > 0) {
      setSelectedRoom(tasks[0]);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setEmployeeName('');
    setCurrentView('home');
    setSelectedRoom(null);
  };

  const handleSelectRoom = (room: RoomTask) => {
    setSelectedRoom(room);
  };

  const handleUpdateTaskStatus = (taskId: string, status: RoomTask['status']) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, status } : task
    ));
    if (selectedRoom && selectedRoom.id === taskId) {
      setSelectedRoom({ ...selectedRoom, status });
    }
  };

  const handleAddNote = (taskId: string, note: string) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, notes: note } : task
    ));
    if (selectedRoom && selectedRoom.id === taskId) {
      setSelectedRoom({ ...selectedRoom, notes: note });
    }
  };

  const handleMarkNotificationRead = (notificationId: string) => {
    setNotifications(notifications.map(notif =>
      notif.id === notificationId ? { ...notif, read: true } : notif
    ));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  if (!isLoggedIn) {
    return <HousekeepingLogin onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-neutral-100 flex flex-col">
      {/* Top Navigation Bar */}
      <header className="bg-white border-b border-neutral-200 shadow-sm">
        <div className="px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl text-neutral-900 mb-1">Housekeeping</h1>
              <p className="text-neutral-600 text-lg">Welcome, {employeeName}</p>
            </div>
            
            <div className="flex items-center gap-4">
              <Button
                variant={currentView === 'home' ? 'default' : 'outline'}
                size="lg"
                className="h-16 px-8 text-lg"
                onClick={() => setCurrentView('home')}
              >
                <Home className="w-6 h-6 mr-3" />
                Tasks
              </Button>
              <Button
                variant={currentView === 'notifications' ? 'default' : 'outline'}
                size="lg"
                className="h-16 px-8 text-lg relative"
                onClick={() => setCurrentView('notifications')}
              >
                <Bell className="w-6 h-6 mr-3" />
                Alerts
                {unreadCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-7 w-7 flex items-center justify-center p-0 bg-red-600 text-white">
                    {unreadCount}
                  </Badge>
                )}
              </Button>
              <Button
                variant={currentView === 'profile' ? 'default' : 'outline'}
                size="lg"
                className="h-16 px-8 text-lg"
                onClick={() => setCurrentView('profile')}
              >
                <User className="w-6 h-6 mr-3" />
                Profile
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content - Two Column Layout */}
      <main className="flex-1 overflow-hidden">
        {currentView === 'home' ? (
          <div className="h-full grid grid-cols-5 gap-0">
            {/* Left Column - Task List (2 columns) */}
            <div className="col-span-2 h-full overflow-auto bg-white border-r border-neutral-200">
              <HousekeepingTabletHome
                tasks={tasks}
                selectedRoom={selectedRoom}
                onSelectRoom={handleSelectRoom}
              />
            </div>

            {/* Right Column - Room Details (3 columns) */}
            <div className="col-span-3 h-full overflow-auto bg-neutral-50">
              {selectedRoom ? (
                <HousekeepingTabletRoomDetails
                  room={selectedRoom}
                  onUpdateStatus={handleUpdateTaskStatus}
                  onAddNote={handleAddNote}
                />
              ) : (
                <div className="h-full flex items-center justify-center">
                  <Card className="p-12 text-center">
                    <p className="text-neutral-600 text-xl">Select a room to view details</p>
                  </Card>
                </div>
              )}
            </div>
          </div>
        ) : currentView === 'notifications' ? (
          <HousekeepingTabletNotifications
            notifications={notifications}
            onMarkAsRead={handleMarkNotificationRead}
            onViewRoom={(roomNumber) => {
              const task = tasks.find(t => t.roomNumber === roomNumber);
              if (task) {
                setSelectedRoom(task);
                setCurrentView('home');
              }
            }}
          />
        ) : (
          <HousekeepingTabletProfile
            employeeName={employeeName}
            language={language}
            onLogout={handleLogout}
          />
        )}
      </main>
    </div>
  );
}
