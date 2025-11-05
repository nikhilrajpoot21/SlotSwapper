import React from 'react';
import { Clock, Trash2, RefreshCw } from 'lucide-react';

const EventCard = ({ event, onStatusChange, onDelete }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'BUSY':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/50';
      case 'SWAPPABLE':
        return 'bg-green-500/20 text-green-300 border-green-500/50';
      case 'SWAP_PENDING':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50';
      default:
        return 'bg-gray-500/20 text-gray-300 border-gray-500/50';
    }
  };

  return (
    <div className="glass-card p-6 hover:scale-[1.02] transition-transform duration-300">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-xl font-semibold">{event.title}</h3>
            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(event.status)}`}>
              {event.status}
            </span>
          </div>
          
          {event.description && (
            <p className="text-gray-400 mb-3">{event.description}</p>
          )}
          
          <div className="flex items-center gap-2 text-gray-400">
            <Clock className="w-4 h-4" />
            <span className="text-sm">
              {formatDate(event.startTime)} - {formatDate(event.endTime)}
            </span>
          </div>
        </div>

        <div className="flex gap-2">
          {event.status === 'BUSY' && (
            <button
              onClick={() => onStatusChange(event._id, 'SWAPPABLE')}
              className="px-4 py-2 bg-green-500/20 hover:bg-green-500/30 border border-green-500/50 rounded-lg text-green-300 transition-all flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Make Swappable
            </button>
          )}
          {event.status === 'SWAPPABLE' && (
            <button
              onClick={() => onStatusChange(event._id, 'BUSY')}
              className="px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/50 rounded-lg text-blue-300 transition-all flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Mark Busy
            </button>
          )}
          {event.status !== 'SWAP_PENDING' && (
            <button
              onClick={() => onDelete(event._id)}
              className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 rounded-lg text-red-300 transition-all"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventCard;