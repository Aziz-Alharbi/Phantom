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
import type { Notification } from './HousekeepingTabletApp';

interface HousekeepingTabletNotificationsProps {
  notifications: Notification[];
  onMarkAsRead: (notificationId: string) => void;
  onViewRoom: (roomNumber: string) => void;
}

export function HousekeepingTabletNotifications({ 
  notifications, 
  onMarkAsRead,
  onViewRoom
}: HousekeepingTabletNotificationsProps) {
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'urgent':
        return <AlertCircle className="w-8 h-8 text-red-600" />;
      case 'vip':
        return <Star className="w-8 h-8 text-yellow-600" />;
      case 'late-checkout':
        return <Clock className="w-8 h-8 text-orange-600" />;
      default:
        return <Info className="w-8 h-8 text-blue-600" />;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'urgent':
        return 'border-l-8 border-l-red-500 bg-red-50';
      case 'vip':
        return 'border-l-8 border-l-yellow-500 bg-yellow-50';
      case 'late-checkout':
        return 'border-l-8 border-l-orange-500 bg-orange-50';
      default:
        return 'border-l-8 border-l-blue-500 bg-blue-50';
    }
  };

  const unreadNotifications = notifications.filter(n => !n.read);
  const readNotifications = notifications.filter(n => n.read);

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl text-neutral-900">Notifications</h1>
        {unreadNotifications.length > 0 && (
          <Badge className="bg-red-600 text-white h-10 px-6 text-lg">
            {unreadNotifications.length} New
          </Badge>
        )}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-2 gap-6">
        {/* Unread Notifications */}
        <div className="space-y-4">
          <h2 className="text-2xl text-neutral-900 mb-4">New Alerts</h2>
          {unreadNotifications.length > 0 ? (
            <div className="space-y-4">
              {unreadNotifications.map((notification) => (
                <Card
                  key={notification.id}
                  className={`p-6 ${getNotificationColor(notification.type)} cursor-pointer hover:shadow-lg transition-shadow`}
                  onClick={() => onMarkAsRead(notification.id)}
                >
                  <div className="flex gap-6">
                    <div className="flex-shrink-0 w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                      {getNotificationIcon(notification.type)}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-center gap-3">
                          <Badge className="bg-white/90 text-neutral-900 hover:bg-white/90 font-bold text-base px-4 py-2">
                            Room {notification.roomNumber}
                          </Badge>
                          {notification.type === 'urgent' && (
                            <Badge className="bg-red-600 text-white hover:bg-red-600 text-base px-4 py-2">
                              URGENT
                            </Badge>
                          )}
                          {notification.type === 'vip' && (
                            <Badge className="bg-yellow-600 text-white hover:bg-yellow-600 text-base px-4 py-2">
                              VIP
                            </Badge>
                          )}
                        </div>
                      </div>
                      
                      <p className="text-neutral-900 mb-3 leading-relaxed text-lg">
                        {notification.message}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-neutral-600">{notification.time}</span>
                        <Button
                          variant="ghost"
                          size="lg"
                          className="h-12 px-6"
                          onClick={(e) => {
                            e.stopPropagation();
                            onViewRoom(notification.roomNumber);
                          }}
                        >
                          View Room
                          <ArrowRight className="w-5 h-5 ml-2" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="p-12 text-center">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Bell className="w-12 h-12 text-green-600" />
              </div>
              <h3 className="text-neutral-900 text-xl mb-2">All Caught Up!</h3>
              <p className="text-neutral-600 text-lg">No new notifications</p>
            </Card>
          )}
        </div>

        {/* Read Notifications */}
        <div className="space-y-4">
          <h2 className="text-2xl text-neutral-600 mb-4">Earlier</h2>
          {readNotifications.length > 0 ? (
            <div className="space-y-4">
              {readNotifications.map((notification) => (
                <Card
                  key={notification.id}
                  className="p-6 opacity-70"
                >
                  <div className="flex gap-6">
                    <div className="flex-shrink-0 w-16 h-16 bg-neutral-100 rounded-2xl flex items-center justify-center">
                      {getNotificationIcon(notification.type)}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <Badge variant="outline" className="font-bold text-base px-4 py-2">
                          Room {notification.roomNumber}
                        </Badge>
                      </div>
                      
                      <p className="text-neutral-700 mb-3 leading-relaxed">
                        {notification.message}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-neutral-500">{notification.time}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-10 px-4"
                          onClick={() => onViewRoom(notification.roomNumber)}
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
          ) : (
            <Card className="p-12 text-center">
              <p className="text-neutral-500 text-lg">No earlier notifications</p>
            </Card>
          )}
        </div>
      </div>

      {/* Empty State */}
      {notifications.length === 0 && (
        <Card className="p-16 text-center">
          <div className="w-32 h-32 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Bell className="w-16 h-16 text-neutral-400" />
          </div>
          <h3 className="text-neutral-900 text-2xl mb-3">No Notifications</h3>
          <p className="text-neutral-600 text-xl">You're all caught up!</p>
        </Card>
      )}
    </div>
  );
}
