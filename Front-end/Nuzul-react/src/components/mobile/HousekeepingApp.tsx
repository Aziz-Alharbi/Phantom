import { useState } from 'react';
import { HousekeepingLogin } from './HousekeepingLogin';
import { HousekeepingHome } from './HousekeepingHome';
import { HousekeepingRoomDetails } from './HousekeepingRoomDetails';
import { HousekeepingNotifications } from './HousekeepingNotifications';
import { HousekeepingProfile } from './HousekeepingProfile';
import { Button } from '../ui/button';
import { Home, Bell, User, ArrowLeft } from 'lucide-react';
import { Badge } from '../ui/badge';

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

type View = 'home' | 'room-details' | 'notifications' | 'profile';

export function HousekeepingApp() {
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
  ]);

  const handleLogin = (name: string, lang: string) => {
    setEmployeeName(name);
    setLanguage(lang);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setEmployeeName('');
    setCurrentView('home');
  };

  const handleViewRoom = (room: RoomTask) => {
    setSelectedRoom(room);
    setCurrentView('room-details');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedRoom(null);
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
    <div className="min-h-screen bg-neutral-50 flex flex-col max-w-md mx-auto">
      {/* Header */}
      <header className="bg-white border-b border-neutral-200 sticky top-0 z-10">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            {currentView === 'room-details' ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleBackToHome}
                className="h-10 px-3"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back
              </Button>
            ) : (
              <div>
                <p className="text-sm text-neutral-600">Hello,</p>
                <p className="text-neutral-900">{employeeName}</p>
              </div>
            )}
            {currentView !== 'room-details' && (
              <div className="relative">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setCurrentView('notifications')}
                  className="h-10 w-10 p-0 relative"
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-red-600 text-white text-xs">
                      {unreadCount}
                    </Badge>
                  )}
                </Button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto pb-20">
        {currentView === 'home' && (
          <HousekeepingHome
            tasks={tasks}
            onViewRoom={handleViewRoom}
          />
        )}
        {currentView === 'room-details' && selectedRoom && (
          <HousekeepingRoomDetails
            room={selectedRoom}
            onUpdateStatus={handleUpdateTaskStatus}
            onAddNote={handleAddNote}
          />
        )}
        {currentView === 'notifications' && (
          <HousekeepingNotifications
            notifications={notifications}
            onMarkAsRead={handleMarkNotificationRead}
            onViewRoom={handleViewRoom}
            tasks={tasks}
          />
        )}
        {currentView === 'profile' && (
          <HousekeepingProfile
            employeeName={employeeName}
            language={language}
            onLogout={handleLogout}
          />
        )}
      </main>

      {/* Bottom Navigation */}
      {currentView !== 'room-details' && (
        <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-neutral-200 safe-bottom">
          <div className="grid grid-cols-3 gap-2 p-2">
            <Button
              variant={currentView === 'home' ? 'default' : 'ghost'}
              size="lg"
              className="h-16 flex-col gap-1"
              onClick={() => setCurrentView('home')}
            >
              <Home className="w-6 h-6" />
              <span className="text-xs">Tasks</span>
            </Button>
            <Button
              variant={currentView === 'notifications' ? 'default' : 'ghost'}
              size="lg"
              className="h-16 flex-col gap-1 relative"
              onClick={() => setCurrentView('notifications')}
            >
              <Bell className="w-6 h-6" />
              <span className="text-xs">Alerts</span>
              {unreadCount > 0 && (
                <Badge className="absolute top-2 right-2 h-5 w-5 flex items-center justify-center p-0 bg-red-600 text-white text-xs">
                  {unreadCount}
                </Badge>
              )}
            </Button>
            <Button
              variant={currentView === 'profile' ? 'default' : 'ghost'}
              size="lg"
              className="h-16 flex-col gap-1"
              onClick={() => setCurrentView('profile')}
            >
              <User className="w-6 h-6" />
              <span className="text-xs">Profile</span>
            </Button>
          </div>
        </nav>
      )}
    </div>
  );
}
