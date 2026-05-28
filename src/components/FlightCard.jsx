import React from 'react';

const getAirlineGradient = (airlineName) => {
    const name = airlineName.toLowerCase();
    if (name.includes('etihad')) {
        return 'from-amber-500 to-orange-600';
    } else if (name.includes('emirates')) {
        return 'from-red-600 to-red-850';
    } else if (name.includes('qatar')) {
        return 'from-purple-800 to-rose-950';
    } else if (name.includes('air india')) {
        return 'from-orange-500 to-red-600';
    }
    return 'from-blue-600 to-indigo-700';
};

export default function FlightCard({ flight }) {
    // Sub-row view helper to eliminate duplicate structural markup
    const renderFlightRow = (label, date, timeStart, timeEnd) => (
        <div className="w-full pb-4 mb-4 border-b border-gray-100 last:border-b-0 last:pb-0 last:mb-0">
            {/* Flight Context Header Row */}
            <div className="flex items-center gap-2 mb-3">
                <span className="text-[#0d4cb5] font-bold text-sm uppercase">
                    {label}
                </span>
                <span className="text-xs font-semibold text-blue-500">{date}</span>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full">
                {/* Brand Information Column */}
                <div className="flex items-center gap-3 sm:w-44 flex-shrink-0">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center bg-gradient-to-br ${getAirlineGradient(flight.airlineName)} text-white font-extrabold text-lg shadow-sm flex-shrink-0`}>
                        {flight.airlineName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <h5 className="font-bold text-gray-800 text-sm leading-tight">{flight.airlineName}</h5>
                        <p className="text-[11px] font-medium text-gray-400 mt-0.5">{flight.flightNumber} · Economy</p>
                    </div>
                </div>

                {/* Vector Path Timeline Stream */}
                <div className="flex items-center justify-between flex-grow w-full gap-2">

                    {/* Node: Departure */}
                    <div className="flex items-start gap-1 flex-shrink-0">
                        <div>
                            <span className="block text-base font-extrabold text-gray-800">{timeStart}</span>
                            <span className="block text-[11px] font-bold text-gray-400 uppercase">{flight.fromLocation.split(' ')[0]}</span>
                        </div>
                        <span className="text-blue-600 text-xs mt-1">📍</span>
                    </div>

                    {/* Dotted Connection Vector Line Row Segment */}
                    <div className="flex-grow flex flex-col items-center relative px-2">
                        <div className="flex gap-4 text-[9px] font-bold text-gray-400 uppercase tracking-tight mb-0.5">
                            <span>CAI</span>
                            <span>CAI</span>
                        </div>
                        <div className="w-full flex items-center justify-center relative">
                            <div className="absolute inset-x-0 border-b border-dashed border-blue-400 top-1/2 -translate-y-1/2"></div>
                            <span className="relative bg-white px-2 text-xs text-blue-500 z-10">
                                ✈️
                            </span>
                        </div>
                        <span className="text-[10px] font-bold text-gray-500 mt-0.5">
                            Total Time: {flight.durationText}
                        </span>
                    </div>

                    {/* Node: Arrival */}
                    <div className="text-right flex-shrink-0">
                        <span className="block text-base font-extrabold text-gray-800">{timeEnd}</span>
                        <span className="block text-[11px] font-bold text-gray-400 uppercase">{flight.toLocation.split(' ')[0]}</span>
                    </div>

                </div>
            </div>
        </div>
    );

    return (
        <div className="w-full bg-white rounded-2xl shadow-[0_8px_25px_rgba(0,0,0,0.08)] border border-gray-100 transition-all duration-300 overflow-hidden mb-5">
            <div className="grid grid-cols-1 lg:grid-cols-4">

                {/* Left Stack: Multiple Trip Lanes (Departure & Return rows) */}
                <div className="lg:col-span-3 p-5 sm:p-6 bg-white">
                    {renderFlightRow("Departure", "On Thu Jun 25 '2026", flight.departureTime, flight.arrivalTime)}
                    <div className="my-4 border-t border-gray-100/80"></div>
                    {renderFlightRow("Return", "On Tue Jul 15 '2026", "05:45", "09:20")}
                </div>

                {/* Right Side: Split Pricing & Interaction Block exactly like Image_2.jpg */}
                <div className="bg-gray-50/50 border-t lg:border-t-0 lg:border-l border-gray-200 p-5 flex flex-col items-center justify-center text-center">
                    <span className="text-[11px] font-semibold text-gray-400 line-through">
                        KWD {(flight.price + 5000).toLocaleString()}
                    </span>
                    <span className="text-2xl font-black text-gray-900 tracking-tight mt-0.5">
                        KWD {flight.price.toLocaleString()}
                    </span>
                    <span className="text-[10px] font-bold text-purple-600 tracking-wide uppercase mt-1 mb-4">
                        Refundable
                    </span>

                    <button
                        type="button"
                        className="w-full h-11 bg-gradient-to-r from-[#a000eb] to-[#0044ff] text-white font-bold text-xs tracking-wider uppercase rounded-full shadow-sm hover:opacity-95 active:scale-98 transition-all"
                    >
                        SELECT +
                    </button>

                    <button type="button" className="text-xs font-bold text-blue-600 hover:underline mt-3 tracking-wide">
                        Flight Details
                    </button>
                </div>

            </div>
        </div>
    );
}