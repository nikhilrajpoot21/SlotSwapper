import React from 'react';
import { Clock, User, ArrowRightLeft } from 'lucide-react';

const SlotCard = ({ slot, onRequestSwap }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const duration = (new Date(slot.endTime) - new Date(slot.startTime)) / (1000 * 60);

  return (
    <div className="glass-card p-6 hover:scale-[1.02] transition-all duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-semibold mb-2 group-hover:text-purple-300 transition-colors">
            {slot.title}
          </h3>
          {slot.description && (
            <p className="text-gray-400 mb-3">{slot.description}</p>
          )}
        </div>
        <div className="px-3 py-1 bg-green-500/20 border border-green-500/50 rounded-full text-xs font-medium text-green-300">
          Available
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-gray-400">
          <Clock className="w-4 h-4" />
          <span className="text-sm">{formatDate(slot.startTime)}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-400">
          <Clock className="w-4 h-4" />
          <span className="text-sm">{formatDate(slot.endTime)}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-400">
          <User className="w-4 h-4" />
          <span className="text-sm">
            {slot.userId?.name || 'Unknown User'}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-white/10">
        <div className="text-sm text-gray-400">
          Duration: <span className="text-white font-medium">{duration} min</span>
        </div>
        <button
          onClick={() => onRequestSwap(slot)}
          className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
        >
          <ArrowRightLeft className="w-4 h-4" />
          Request Swap
        </button>
      </div>
    </div>
  );
};

export default SlotCard;