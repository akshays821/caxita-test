import React, { useState } from 'react';
import toast from 'react-hot-toast';

export default function FlightSearchForm({ onSearch }) {
    const [from, setFrom] = useState('');
    const [to, setTo] = useState('');
    const [date, setDate] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();


        if (!from.trim() || !to.trim()) {
            toast.error("Please enter both Origin and Destination!");
            return;
        }

        onSearch({
            from: from.toUpperCase().trim(),
            to: to.toUpperCase().trim(),
            date
        });
    };

    return (
        <div className="w-full max-w-screen-xl mx-auto px-4 mb-6">
            <form
                onSubmit={handleSubmit}
                className="w-full bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100 transition-all duration-300"
            >
                {/* Input Fields Grid: 1 column on mobile, 3 columns on tablet/desktop */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                    {/* From Location */}
                    <div className="flex flex-col">
                        <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 pl-1">
                            From
                        </label>
                        <input
                            type="text"
                            placeholder="e.g. COK"
                            value={from}
                            onChange={(e) => setFrom(e.target.value)}
                            className="w-full h-11 px-4 border border-gray-200 rounded-xl bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 text-gray-700 font-medium placeholder-gray-400 transition-all text-sm sm:text-base"
                        />
                    </div>

                    {/* To Location */}
                    <div className="flex flex-col">
                        <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 pl-1">
                            To
                        </label>
                        <input
                            type="text"
                            placeholder="e.g. DXB"
                            value={to}
                            onChange={(e) => setTo(e.target.value)}
                            className="w-full h-11 px-4 border border-gray-200 rounded-xl bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 text-gray-700 font-medium placeholder-gray-400 transition-all text-sm sm:text-base"
                        />
                    </div>

                    {/* Date Picker */}
                    <div className="flex flex-col">
                        <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 pl-1">
                            Departure Date
                        </label>
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full h-11 px-4 border border-gray-200 rounded-xl bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 text-gray-700 font-medium transition-all text-sm sm:text-base"
                        />
                    </div>

                </div>

                {/* Action Button: Full-width on mobile, auto-width on desktop */}
                <div className="mt-5 flex justify-end">
                    <button
                        type="submit"
                        className="w-full sm:w-auto h-11 bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-semibold px-8 rounded-xl transition-all duration-200 shadow-sm shadow-blue-600/10 text-sm sm:text-base"
                    >
                        Search Flights
                    </button>
                </div>
            </form>
        </div>
    );
}