import React from 'react';

export default function SortHeader({ currentSort, onSortChange }) {
    return (
        <div className="w-full max-w-screen-xl mx-auto px-4 mb-6">
            <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4">

                {/* Left Dropdown: Pill style with custom absolute arrow */}
                <div className="relative flex items-center">
                    <select
                        value={currentSort}
                        onChange={(e) => onSortChange(e.target.value)}
                        className="w-full md:w-auto bg-[#7014f2] hover:bg-[#5b0ec7] text-white font-bold pl-6 pr-10 h-12 rounded-full appearance-none cursor-pointer focus:outline-none text-sm shadow-sm transition-all"
                    >
                        <option value="price_asc" className="text-gray-800 bg-white">Sort: Price</option>
                        <option value="duration_asc" className="text-gray-800 bg-white">Sort: Duration</option>
                        <option value="departure_asc" className="text-gray-800 bg-white">Sort: Time</option>
                        <option value="best_value" className="text-gray-800 bg-white">Sort: Best Value</option>
                    </select>
                    <div className="absolute right-4 pointer-events-none flex items-center text-white">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                        </svg>
                    </div>
                </div>

                {/* Unified Contiguous Tab Group from Image_2.jpg */}
                <div className="flex flex-grow items-stretch bg-[#e1e4e8] p-0.5 rounded-full overflow-hidden border border-gray-300/40">

                    {/* Cheapest Segment */}
                    <button
                        type="button"
                        onClick={() => onSortChange('price_asc')}
                        className={`flex-1 h-11 flex items-center justify-center gap-2 px-4 transition-all text-xs sm:text-sm font-bold rounded-full ${currentSort === 'price_asc'
                                ? 'bg-gradient-to-r from-[#a000eb] to-[#0044ff] text-white shadow-inner'
                                : 'text-gray-700 hover:bg-gray-200/60'
                            }`}
                    >
                        <span className="bg-white text-purple-600 rounded-full w-5 h-5 flex items-center justify-center text-xs">✈️</span>
                        <span>Cheapest: 75.000</span>
                    </button>

                    {/* Divider Line */}
                    <div className="w-[1px] bg-gray-300 my-2"></div>

                    {/* Fastest Segment */}
                    <button
                        type="button"
                        onClick={() => onSortChange('duration_asc')}
                        className={`flex-1 h-11 flex items-center justify-center gap-2 px-4 transition-all text-xs sm:text-sm font-bold rounded-full ${currentSort === 'duration_asc'
                                ? 'bg-gradient-to-r from-[#a000eb] to-[#0044ff] text-white shadow-inner'
                                : 'text-gray-700 hover:bg-gray-200/60'
                            }`}
                    >
                        <span className="bg-white text-blue-600 rounded-full w-5 h-5 flex items-center justify-center text-xs">✈️</span>
                        <span>Fastest: 130.000</span>
                    </button>

                    {/* Divider Line */}
                    <div className="w-[1px] bg-gray-300 my-2"></div>

                    {/* Best Value Segment */}
                    <button
                        type="button"
                        onClick={() => onSortChange('best_value')}
                        className={`flex-1 h-11 flex items-center justify-center gap-2 px-4 transition-all text-xs sm:text-sm font-bold rounded-full ${currentSort === 'best_value'
                                ? 'bg-gradient-to-r from-[#a000eb] to-[#0044ff] text-white shadow-inner'
                                : 'text-gray-700 hover:bg-gray-200/60'
                            }`}
                    >
                        <span className="bg-white text-blue-500 rounded-full w-5 h-5 flex items-center justify-center text-xs">👍</span>
                        <span>Best Value: 95.000</span>
                    </button>

                </div>
            </div>
        </div>
    );
}