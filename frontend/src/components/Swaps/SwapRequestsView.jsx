import React, { useState, useEffect } from 'react';
import { Bell, Inbox, Send } from 'lucide-react';
import api from '../../services/api';
import SwapRequestCard from './SwapRequestCard';

const SwapRequestsView = () => {
  const [incomingRequests, setIncomingRequests] = useState([]);
  const [outgoingRequests, setOutgoingRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('incoming');

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const [incomingRes, outgoingRes] = await Promise.all([
        api.get('/swap-requests/incoming'),
        api.get('/swap-requests/outgoing'),
      ]);
      setIncomingRequests(incomingRes.data);
      setOutgoingRequests(outgoingRes.data);
    } catch (error) {
      console.error('Error fetching requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleResponse = async (requestId, accepted) => {
    try {
      await api.post(`/swap-response/${requestId}`, { accepted });
      alert(accepted ? 'Swap accepted!' : 'Swap rejected');
      fetchRequests();
      // Optionally refresh other views
    } catch (error) {
      console.error('Error responding to swap:', error);
      alert(error.response?.data?.error || 'Failed to respond to swap');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-12 h-12 border-4 border-pink-500/30 border-t-pink-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 to-orange-600 flex items-center justify-center">
          <Bell className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold gradient-text">Swap Requests</h1>
          <p className="text-gray-400">Manage your swap requests</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="glass-card p-2 mb-6 inline-flex rounded-lg">
        <button
          onClick={() => setActiveTab('incoming')}
          className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 ${
            activeTab === 'incoming'
              ? 'bg-white/20 text-white'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Inbox className="w-5 h-5" />
          Incoming
          {incomingRequests.length > 0 && (
            <span className="px-2 py-1 bg-pink-500 rounded-full text-xs">
              {incomingRequests.length}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('outgoing')}
          className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 ${
            activeTab === 'outgoing'
              ? 'bg-white/20 text-white'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Send className="w-5 h-5" />
          Outgoing
          {outgoingRequests.length > 0 && (
            <span className="px-2 py-1 bg-purple-500 rounded-full text-xs">
              {outgoingRequests.length}
            </span>
          )}
        </button>
      </div>

      {/* Incoming Requests */}
      {activeTab === 'incoming' && (
        <div>
          {incomingRequests.length === 0 ? (
            <div className="glass-card p-12 text-center">
              <Inbox className="w-16 h-16 mx-auto mb-4 text-gray-500" />
              <h3 className="text-xl font-semibold mb-2">No incoming requests</h3>
              <p className="text-gray-400">You'll see swap requests from other users here</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {incomingRequests.map((request) => (
                <SwapRequestCard
                  key={request._id}
                  request={request}
                  type="incoming"
                  onResponse={handleResponse}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Outgoing Requests */}
      {activeTab === 'outgoing' && (
        <div>
          {outgoingRequests.length === 0 ? (
            <div className="glass-card p-12 text-center">
              <Send className="w-16 h-16 mx-auto mb-4 text-gray-500" />
              <h3 className="text-xl font-semibold mb-2">No outgoing requests</h3>
              <p className="text-gray-400">Your swap requests will appear here</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {outgoingRequests.map((request) => (
                <SwapRequestCard
                  key={request._id}
                  request={request}
                  type="outgoing"
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SwapRequestsView;