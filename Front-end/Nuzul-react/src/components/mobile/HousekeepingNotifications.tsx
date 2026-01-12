import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { 
  AlertCircle,
  Star,
  Clock,
  Info,
  Bell,
  ArrowRight
} from 'lucide-react';
import type { Notification, RoomTask } from './HousekeepingApp';

interface HousekeepingNotificationsProps {
  notifications: Notification[];
  onMarkAsRead: (notificationId: string) => void;
  onViewRoom: (room: RoomTask) => void;
  tasks: RoomTask[];
}

export function HousekeepingNotifications({ 
  notifications, 
  onMarkAsRead,
  onViewRoom,
  tasks
}: HousekeepingNotificationsProps) {
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'urgent':
        return <AlertCircle className="w-6 h-6 text-red-600" />;
      case 'vip':
        return <Star className="w-6 h-6 text-yellow-600" />;
      case 'late-checkout':
        return <Clock className="w-6 h-6 text-orange-600" />;
      default:
        return <Info className="w-6 h-6 text-blue-600" />;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'urgent':
        return 'border-l-4 border-l-red-500 bg-red-50';
      case 'vip':
        return 'border-l-4 border-l-yellow-500 bg-yellow-50';
      case 'late-checkout':
        return 'border-l-4 border-l-orange-500 bg-orange-50';
      default:
        return 'border-l-4 border-l-blue-500 bg-blue-50';
    }
  };

  const handleViewRoom = (roomNumber: string) => {
    const task = tasks.find(t => t.roomNumber === roomNumber);
    if (task) {
      onViewRoom(task);
    }
  };

  const unreadNotifications = notifications.filter(n => !n.read);
  const readNotifications = notifications.filter(n => n.read);

  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl text-neutral-900">Notifications</h1>
        {unreadNotifications.length > 0 && (
          <Badge className="bg-red-600 text-white h-7 px-3">
            {unreadNotifications.length} New
          </Badge>
        )}
      </div>

      {/* Unread Notifications */}
      {unreadNotifications.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-neutral-900">New Alerts</h2>
          {unreadNotifications.map((notification) => (
            <Card
              key={notification.id}
              className={`p-4 ${getNotificationColor(notification.type)} cursor-pointer hover:shadow-md transition-shadow`}
              onClick={() => onMarkAsRead(notification.id)}
            >
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-white rounded-full flex items-center justify-center">
                  {getNotificationIcon(notification.type)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <Badge className="bg-white/80 text-neutral-900 hover:bg-white/80 font-semibold">
                        Room {notification.roomNumber}
                      </Badge>
                      {notification.type === 'urgent' && (
                        <Badge className="bg-red-600 text-white hover:bg-red-600">
                          URGENT
                        </Badge>
                      )}
                      {notification.type === 'vip' && (
                        <Badge className="bg-yellow-600 text-white hover:bg-yellow-600">
                          VIP
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  <p className="text-neutral-900 mb-2 leading-relaxed">
                    {notification.message}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-neutral-600">{notification.time}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 px-3"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleViewRoom(notification.roomNumber);
                      }}
                    >
                      View Room
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Read Notifications */}
      {readNotifications.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-neutral-600">Earlier</h2>
          {readNotifications.map((notification) => (
            <Card
              key={notification.id}
              className="p-4 opacity-60"
            >
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-neutral-100 rounded-full flex items-center justify-center">
                  {getNotificationIcon(notification.type)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <Badge variant="outline" className="font-semibold">
                      Room {notification.roomNumber}
                    </Badge>
                  </div>
                  
                  <p className="text-neutral-700 mb-2 text-sm leading-relaxed">
                    {notification.message}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-neutral-500">{notification.time}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 px-3 text-xs"
                      onClick={() => handleViewRoom(notification.roomNumber)}
                    >
                      View Room
                      <ArrowRight className="w-3 h-3 ml-2" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Empty State */}
      {notifications.length === 0 && (
        <Card className="p-12 text-center">
          <div className="w-20 h-20 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Bell className="w-10 h-10 text-neutral-400" />
          </div>
          <h3 className="text-neutral-900 mb-2">No Notifications</h3>
          <p className="text-neutral-600">You're all caught up!</p>
        </Card>
      )}
    </div>
  );
}
