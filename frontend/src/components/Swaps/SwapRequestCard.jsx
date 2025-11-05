import React from 'react';
import { Clock, User, ArrowRight, Check, X } from 'lucide-react';

const SwapRequestCard = ({ request, type, onResponse }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const isIncoming = type === 'incoming';
  const otherUser = isIncoming ? request.requesterId : request.targetUserId;
  const mySlot = isIncoming ? request.targetSlotId : request.requesterSlotId;
  const theirSlot = isIncoming ? request.requesterSlotId : request.targetSlotId;

  return (
    <div className="glass-card p-6 hover:scale-[1.01] transition-all duration-300">
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center flex-shrink-0">
          <User className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-lg font-semibold">
              {isIncoming ? 'Request from' : 'Request to'} {otherUser?.name}
            </h3>
            <span className="px-2 py-1 bg-yellow-500/20 border border-yellow-500/50 rounded-full text-xs font-medium text-yellow-300">
              Pending
            </span>
          </div>
          <p className="text-sm text-gray-400">{otherUser?.email}</p>
        </div>
        <div className="text-sm text-gray-400">
          {new Date(request.createdAt).toLocaleDateString()}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Your Slot */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <p className="text-xs text-gray-400 mb-2">
            {isIncoming ? 'Your Slot' : 'You Offered'}
          </p>
          <h4 className="font-semibold mb-2">{mySlot?.title}</h4>
          <div className="space-y-1 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <Clock className="w-3 h-3" />
              {formatDate(mySlot?.startTime)}
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-3 h-3" />
              {formatDate(mySlot?.endTime)}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <ArrowRight className="w-6 h-6 text-purple-400" />
        </div>

        {/* Their Slot */}
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <p className="text-xs text-gray-400 mb-2">
            {isIncoming ? 'They Offered' : 'Their Slot'}
          </p>
          <h4 className="font-semibold mb-2">{theirSlot?.title}</h4>
          <div className="space-y-1 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <Clock className="w-3 h-3" />
              {formatDate(theirSlot?.startTime)}
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-3 h-3" />
              {formatDate(theirSlot?.endTime)}
            </div>
          </div>
        </div>
      </div>

      {isIncoming && (
        <div className="flex gap-3 mt-6">
          <button
            onClick={() => onResponse(request._id, false)}
            className="flex-1 px-4 py-3 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 rounded-lg text-red-300 transition-all flex items-center justify-center gap-2 font-medium"
          >
            <X className="w-5 h-5" />
            Reject
          </button>
          <button
            onClick={() => onResponse(request._id, true)}
            className="flex-1 px-4 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 rounded-lg transition-all flex items-center justify-center gap-2 font-medium"
          >
            <Check className="w-5 h-5" />
            Accept Swap
          </button>
        </div>
      )}

      {!isIncoming && (
        <div className="mt-6 text-center text-gray-400 text-sm">
          Waiting for {otherUser?.name} to respond...
        </div>
      )}
    </div>
  );
};

export default SwapRequestCard;