import { useState } from 'react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { 
  CheckCircle,
  Clock,
  Sparkles,
  Star,
  Play,
  Check
} from 'lucide-react';
import type { RoomTask } from './HousekeepingTabletApp';

interface HousekeepingTabletHomeProps {
  tasks: RoomTask[];
  selectedRoom: RoomTask | null;
  onSelectRoom: (room: RoomTask) => void;
}

export function HousekeepingTabletHome({ tasks, selectedRoom, onSelectRoom }: HousekeepingTabletHomeProps) {
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'started'>('all');

  const getFilteredTasks = () => {
    if (filterStatus === 'all') return tasks;
    return tasks.filter(task => task.status === filterStatus);
  };

  const filteredTasks = getFilteredTasks();
  const pendingCount = tasks.filter(t => t.status === 'pending').length;
  const startedCount = tasks.filter(t => t.status === 'started').length;
  const doneCount = tasks.filter(t => t.status === 'done').length;

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'normal':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'low':
        return 'bg-neutral-100 text-neutral-700 border-neutral-300';
      default:
        return 'bg-neutral-100 text-neutral-700 border-neutral-300';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'done':
        return <Badge className="bg-green-100 text-green-700 hover:bg-green-100 text-sm">Done</Badge>;
      case 'started':
        return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 text-sm">Started</Badge>;
      case 'cleaning':
        return <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100 text-sm">Cleaning</Badge>;
      case 'unable':
        return <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100 text-sm">Unable</Badge>;
      default:
        return <Badge variant="outline" className="text-sm">Pending</Badge>;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-5 text-center">
          <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <Clock className="w-7 h-7 text-orange-600" />
          </div>
          <p className="text-3xl text-neutral-900 mb-1 font-semibold">{pendingCount}</p>
          <p className="text-sm text-neutral-600">Pending</p>
        </Card>
        <Card className="p-5 text-center">
          <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <Sparkles className="w-7 h-7 text-blue-600" />
          </div>
          <p className="text-3xl text-neutral-900 mb-1 font-semibold">{startedCount}</p>
          <p className="text-sm text-neutral-600">Active</p>
        </Card>
        <Card className="p-5 text-center">
          <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <CheckCircle className="w-7 h-7 text-green-600" />
          </div>
          <p className="text-3xl text-neutral-900 mb-1 font-semibold">{doneCount}</p>
          <p className="text-sm text-neutral-600">Done</p>
        </Card>
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-3">
        <Button
          variant={filterStatus === 'all' ? 'default' : 'outline'}
          size="lg"
          onClick={() => setFilterStatus('all')}
          className="flex-1 h-14 text-base"
        >
          All Tasks
        </Button>
        <Button
          variant={filterStatus === 'pending' ? 'default' : 'outline'}
          size="lg"
          onClick={() => setFilterStatus('pending')}
          className="flex-1 h-14 text-base"
        >
          Pending
        </Button>
        <Button
          variant={filterStatus === 'started' ? 'default' : 'outline'}
          size="lg"
          onClick={() => setFilterStatus('started')}
          className="flex-1 h-14 text-base"
        >
          Started
        </Button>
      </div>

      {/* Task List */}
      <div>
        <h2 className="text-neutral-900 text-xl mb-4">Today's Rooms</h2>
        <div className="space-y-3">
          {filteredTasks.map((task) => (
            <Card
              key={task.id}
              className={`p-5 cursor-pointer transition-all ${
                task.status === 'done' ? 'opacity-60' : ''
              } ${
                selectedRoom?.id === task.id 
                  ? 'ring-2 ring-blue-500 shadow-lg' 
                  : 'hover:shadow-md'
              }`}
              onClick={() => onSelectRoom(task)}
            >
              <div className="flex items-center gap-4">
                {/* Room Number */}
                <div className={`flex-shrink-0 w-20 h-20 rounded-2xl flex flex-col items-center justify-center ${getPriorityColor(task.priority)} border-3`}>
                  <p className="text-xs opacity-70">Room</p>
                  <p className="text-2xl font-bold">{task.roomNumber}</p>
                </div>

                {/* Task Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <p className="text-neutral-900 font-semibold text-lg">
                      {task.taskType === 'cleaning' ? 'Clean Room' : 'Inspection'}
                    </p>
                    {task.vip && (
                      <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">
                        <Star className="w-3 h-3 mr-1" />
                        VIP
                      </Badge>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-3 text-neutral-600 mb-2">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">{task.time}</span>
                    </div>
                    {task.priority === 'high' && (
                      <>
                        <span>•</span>
                        <span className="text-red-600 font-medium text-sm">High Priority</span>
                      </>
                    )}
                  </div>

                  {task.notes && (
                    <p className="text-sm text-neutral-600 line-clamp-1">
                      {task.notes}
                    </p>
                  )}
                </div>

                {/* Status */}
                <div className="flex-shrink-0">
                  {getStatusBadge(task.status)}
                </div>
              </div>
            </Card>
          ))}

          {filteredTasks.length === 0 && (
            <Card className="p-12 text-center">
              <div className="w-20 h-20 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-neutral-400" />
              </div>
              <p className="text-neutral-600 text-lg">No tasks found</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
