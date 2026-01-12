import { useState } from 'react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { 
  CheckCircle,
  Clock,
  AlertCircle,
  Sparkles,
  Search,
  Star,
  ArrowRight,
  Play,
  Check
} from 'lucide-react';
import type { RoomTask } from './HousekeepingApp';

interface HousekeepingHomeProps {
  tasks: RoomTask[];
  onViewRoom: (room: RoomTask) => void;
}

export function HousekeepingHome({ tasks, onViewRoom }: HousekeepingHomeProps) {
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
        return 'bg-red-100 text-red-700 border-red-200';
      case 'normal':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'low':
        return 'bg-neutral-100 text-neutral-700 border-neutral-200';
      default:
        return 'bg-neutral-100 text-neutral-700 border-neutral-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'done':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'started':
        return <Play className="w-5 h-5 text-blue-600" />;
      case 'cleaning':
        return <Sparkles className="w-5 h-5 text-purple-600" />;
      default:
        return <Clock className="w-5 h-5 text-neutral-400" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'done':
        return <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Done</Badge>;
      case 'started':
        return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">Started</Badge>;
      case 'cleaning':
        return <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100">Cleaning</Badge>;
      case 'unable':
        return <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100">Unable</Badge>;
      default:
        return <Badge variant="outline">Pending</Badge>;
    }
  };

  return (
    <div className="p-4 space-y-4">
      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="p-4 text-center">
          <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
            <Clock className="w-6 h-6 text-orange-600" />
          </div>
          <p className="text-2xl text-neutral-900 mb-1">{pendingCount}</p>
          <p className="text-xs text-neutral-600">Pending</p>
        </Card>
        <Card className="p-4 text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
            <Sparkles className="w-6 h-6 text-blue-600" />
          </div>
          <p className="text-2xl text-neutral-900 mb-1">{startedCount}</p>
          <p className="text-xs text-neutral-600">In Progress</p>
        </Card>
        <Card className="p-4 text-center">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <p className="text-2xl text-neutral-900 mb-1">{doneCount}</p>
          <p className="text-xs text-neutral-600">Completed</p>
        </Card>
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-2">
        <Button
          variant={filterStatus === 'all' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilterStatus('all')}
          className="flex-1 h-12"
        >
          All Tasks
        </Button>
        <Button
          variant={filterStatus === 'pending' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilterStatus('pending')}
          className="flex-1 h-12"
        >
          Pending
        </Button>
        <Button
          variant={filterStatus === 'started' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilterStatus('started')}
          className="flex-1 h-12"
        >
          Started
        </Button>
      </div>

      {/* Task List */}
      <div>
        <h2 className="text-neutral-900 mb-3">Today's Tasks</h2>
        <div className="space-y-3">
          {filteredTasks.map((task) => (
            <Card
              key={task.id}
              className={`p-4 cursor-pointer hover:shadow-md transition-shadow ${
                task.status === 'done' ? 'opacity-60' : ''
              }`}
              onClick={() => onViewRoom(task)}
            >
              <div className="flex items-start gap-3">
                {/* Room Number */}
                <div className={`flex-shrink-0 w-16 h-16 rounded-xl flex flex-col items-center justify-center ${getPriorityColor(task.priority)} border-2`}>
                  <p className="text-xs opacity-70">Room</p>
                  <p className="text-xl font-semibold">{task.roomNumber}</p>
                </div>

                {/* Task Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-neutral-900 font-medium">
                      {task.taskType === 'cleaning' ? 'Clean Room' : 'Inspection'}
                    </p>
                    {task.vip && (
                      <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">
                        <Star className="w-3 h-3 mr-1" />
                        VIP
                      </Badge>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-neutral-600 mb-2">
                    <Clock className="w-4 h-4" />
                    <span>{task.time}</span>
                    {task.priority === 'high' && (
                      <>
                        <span>•</span>
                        <span className="text-red-600 font-medium">High Priority</span>
                      </>
                    )}
                  </div>

                  {task.notes && (
                    <p className="text-sm text-neutral-600 line-clamp-1 mb-2">
                      {task.notes}
                    </p>
                  )}

                  <div className="flex items-center justify-between">
                    {getStatusBadge(task.status)}
                    <ArrowRight className="w-5 h-5 text-neutral-400" />
                  </div>
                </div>
              </div>
            </Card>
          ))}

          {filteredTasks.length === 0 && (
            <Card className="p-8 text-center">
              <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <CheckCircle className="w-8 h-8 text-neutral-400" />
              </div>
              <p className="text-neutral-600">No tasks found</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
