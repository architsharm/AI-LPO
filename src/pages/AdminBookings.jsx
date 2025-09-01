import React, { useState, useEffect } from "react";
import { Appointment } from "@/api/entities";
import { motion } from "framer-motion";
import { Calendar, Clock, User, Mail, Phone, Check, X, Trash2, Edit } from "lucide-react";

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const allBookings = await Appointment.list("-created_date", 100);
      setBookings(allBookings);
    } catch (error) {
      console.error("Failed to fetch bookings:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await Appointment.update(id, { status });
      fetchBookings();
    } catch (error) {
      console.error("Failed to update status:", error);
    }
  };

  const deleteBooking = async (id) => {
    if (window.confirm("Are you sure you want to delete this consultation request?")) {
      try {
        await Appointment.delete(id);
        fetchBookings();
      } catch (error) {
        console.error("Failed to delete booking:", error);
      }
    }
  };

  const filteredBookings = bookings.filter(booking => {
    if (filter === "all") return true;
    return booking.status === filter;
  });

  return (
    <div className="pt-32 pb-24 bg-gradient-to-b from-[#F8F2EC] to-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h1 className="font-serif text-4xl font-bold text-[#0F0F0F] mb-8">Consultation Dashboard</h1>

        <div className="flex flex-wrap gap-4 mb-8">
          {["all", "pending", "confirmed", "completed", "cancelled"].map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === status
                  ? "bg-[#C8A882] text-white"
                  : "bg-white hover:bg-gray-100"
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        {loading ? (
          <p>Loading consultation requests...</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBookings.map(booking => (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-2xl shadow-lg p-6 space-y-4 border-l-4"
                style={{
                  borderColor:
                    booking.status === "confirmed" ? "#4ade80" :
                    booking.status === "pending" ? "#facc15" :
                    booking.status === "cancelled" ? "#f87171" :
                    "#a3a3a3",
                }}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="font-serif text-xl font-bold text-[#0F0F0F]">{booking.client_name}</h2>
                    <p className="text-sm text-gray-500">{booking.service}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${
                    booking.status === "confirmed" ? "bg-green-400" :
                    booking.status === "pending" ? "bg-yellow-400" :
                    booking.status === "cancelled" ? "bg-red-400" :
                    "bg-gray-400"
                  }`}>
                    {booking.status}
                  </span>
                </div>

                <div className="space-y-2 text-sm text-gray-700">
                  <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-[#C8A882]" /> {booking.email}</p>
                  <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-[#C8A882]" /> {booking.phone}</p>
                  <p className="flex items-center gap-2"><Calendar className="w-4 h-4 text-[#C8A882]" /> {new Date(booking.preferred_date).toLocaleDateString()}</p>
                  <p className="flex items-center gap-2"><Clock className="w-4 h-4 text-[#C8A882]" /> {booking.preferred_time}</p>
                  {booking.message && <p className="pt-2 italic text-gray-500">"{booking.message}"</p>}
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  {booking.status === "pending" && (
                    <button onClick={() => updateStatus(booking.id, 'confirmed')} className="p-2 bg-green-100 text-green-600 rounded-full hover:bg-green-200"><Check className="w-4 h-4" /></button>
                  )}
                  {booking.status !== "cancelled" && (
                    <button onClick={() => updateStatus(booking.id, 'cancelled')} className="p-2 bg-red-100 text-red-600 rounded-full hover:bg-red-200"><X className="w-4 h-4" /></button>
                  )}
                   <button onClick={() => deleteBooking(booking.id)} className="p-2 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200"><Trash2 className="w-4 h-4" /></button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
        { !loading && filteredBookings.length === 0 && <p>No consultations found for this filter.</p>}
      </div>
    </div>
  );
}