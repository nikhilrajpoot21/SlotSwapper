import React, { useState, useEffect } from 'react';
import { ShoppingBag, RefreshCw } from 'lucide-react';
import api from '../../services/api';
import SlotCard from './SlotCard';

const MarketplaceView = () => {
  const [slots, setSlots] = useState([]);
  const [mySlots, setMySlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [slotsRes, myEventsRes] = await Promise.all([
        api.get('/swappable-slots'),
        api.get('/events'),
      ]);
      setSlots(slotsRes.data);
      setMySlots(myEventsRes.data.filter(e => e.status === 'SWAPPABLE'));
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRequestSwap = (slot) => {
    if (mySlots.length === 0) {
      alert('You need to have at least one swappable slot to make an offer');
      return;
    }
    setSelectedSlot(slot);
    setShowModal(true);
  };

  const handleSubmitSwap = async (mySlotId) => {
    try {
      await api.post('/swap-request', {
        mySlotId,
        theirSlotId: selectedSlot._id,
      });
      alert('Swap request sent successfully!');
      setShowModal(false);
      fetchData();
    } catch (error) {
      console.error('Error creating swap request:', error);
      alert(error.response?.data?.error || 'Failed to create swap request');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-12 h-12 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
            <ShoppingBag className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold gradient-text">Marketplace</h1>
            <p className="text-gray-400">Browse available time slots</p>
          </div>
        </div>
        <button
          onClick={fetchData}
          className="px-6 py-3 glass-button rounded-lg font-medium transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
        >
          <RefreshCw className="w-5 h-5" />
          Refresh
        </button>
      </div>

      {slots.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <ShoppingBag className="w-16 h-16 mx-auto mb-4 text-gray-500" />
          <h3 className="text-xl font-semibold mb-2">No slots available</h3>
          <p className="text-gray-400">Check back later for swappable time slots</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {slots.map((slot) => (
            <SlotCard
              key={slot._id}
              slot={slot}
              onRequestSwap={handleRequestSwap}
            />
          ))}
        </div>
      )}

      {showModal && selectedSlot && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="glass-card p-8 max-w-2xl w-full animate-float">
            <h2 className="text-2xl font-bold mb-6 gradient-text">Select Your Slot to Offer</h2>
            
            <div className="mb-6 p-4 bg-purple-500/10 border border-purple-500/30 rounded-lg">
              <p className="text-sm text-gray-300 mb-2">You want to swap:</p>
              <p className="font-semibold">{selectedSlot.title}</p>
              <p className="text-sm text-gray-400">
                {new Date(selectedSlot.startTime).toLocaleString()} - {new Date(selectedSlot.endTime).toLocaleString()}
              </p>
            </div>

            <p className="text-gray-300 mb-4">Choose one of your swappable slots to offer:</p>
            
            <div className="space-y-3 max-h-96 overflow-y-auto mb-6">
              {mySlots.map((slot) => (
                <button
                  key={slot._id}
                  onClick={() => handleSubmitSwap(slot._id)}
                  className="w-full p-4 glass-button rounded-lg text-left hover:bg-white/30 transition-all"
                >
                  <p className="font-semibold mb-1">{slot.title}</p>
                  <p className="text-sm text-gray-400">
                    {new Date(slot.startTime).toLocaleString()} - {new Date(slot.endTime).toLocaleString()}
                  </p>
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowModal(false)}
              className="w-full px-4 py-3 bg-white/10 hover:bg-white/20 rounded-lg transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MarketplaceView;