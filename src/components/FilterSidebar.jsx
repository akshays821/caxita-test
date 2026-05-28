import React, { useState } from 'react';

export default function FilterSidebar({ maxPrice, selectedAirline, onFilterChange, uniqueAirlines }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="relative">
            {/* Mobile Toggle Button: Matches the green tab on the left of your image */}
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden fixed left-0 top-1/3 z-50 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider py-3 px-2 rounded-r-xl shadow-lg flex flex-col items-center gap-1 transition-transform active:scale-95"
            >
                <span>⏳</span>
                <span className="[writing-mode:vertical-lr]">FILTER</span>
            </button>

            {/* Sidebar Container */}
            <div
                className={`bg-white p-5 rounded-2xl border border-gray-100 shadow-sm transition-all duration-300
          ${isOpen ? 'fixed inset-y-0 left-0 z-40 w-72 block border-r shadow-2xl' : 'hidden'} 
          md:block md:static md:w-64 lg:w-72`}
            >
                {/* Mobile Close Button */}
                <div className="flex justify-between items-center mb-6 md:mb-4">
                    <h3 className="font-bold text-gray-800 text-lg md:text-base tracking-tight">Filter Results</h3>
                    {isOpen && (
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            className="md:hidden text-gray-400 hover:text-gray-600 text-sm font-semibold px-2 py-1 bg-gray-100 rounded-lg"
                        >
                            Close
                        </button>
                    )}
                </div>

                {/* Filter 1: Price Range */}
                <div className="mb-6 pb-6 border-b border-gray-100">
                    <div className="flex justify-between items-center mb-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Max Price</label>
                        <span className="text-sm font-bold text-purple-600 bg-purple-50 px-2 py-0.5 rounded-lg">
                            KWD {maxPrice.toLocaleString()}
                        </span>
                    </div>
                    <input
                        type="range"
                        min="50000"
                        max="150000"
                        step="5000"
                        value={maxPrice}
                        onChange={(e) => onFilterChange({ type: 'price', value: Number(e.target.value) })}
                        className="w-full accent-purple-600 h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] font-semibold text-gray-400 mt-1">
                        <span>KWD 50,000</span>
                        <span>KWD 150,000</span>
                    </div>
                </div>

                {/* Filter 2: Filter by Airline */}
                <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                        Airlines
                    </label>
                    <div className="flex flex-col gap-2.5">
                        <button
                            type="button"
                            onClick={() => onFilterChange({ type: 'airline', value: '' })}
                            className={`w-full text-left h-10 px-3 rounded-xl font-medium text-sm transition-all flex items-center ${selectedAirline === ''
                                    ? 'bg-purple-50 text-purple-700 font-semibold'
                                    : 'text-gray-600 hover:bg-gray-50'
                                }`}
                        >
                            All Airlines
                        </button>
                        {uniqueAirlines.map((airline) => (
                            <button
                                key={airline}
                                type="button"
                                onClick={() => onFilterChange({ type: 'airline', value: airline })}
                                className={`w-full text-left h-10 px-3 rounded-xl font-medium text-sm transition-all flex items-center ${selectedAirline === airline
                                        ? 'bg-purple-50 text-purple-700 font-semibold'
                                        : 'text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                {airline}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Backdrop overlay for mobile drawer */}
            {isOpen && (
                <div
                    onClick={() => setIsOpen(false)}
                    className="md:hidden fixed inset-0 bg-black/20 backdrop-blur-xs z-30"
                />
            )}
        </div>
    );
}