import React, { useState, useMemo } from 'react';
import { Toaster } from 'react-hot-toast';
import { flightsData } from './data';
import FlightSearchForm from './components/FlightSearchForm';
import SortHeader from './components/SortHeader';
import FilterSidebar from './components/FilterSidebar';
import FlightCard from './components/FlightCard';

export default function App() {
  // Tracks current search parameters from the form
  const [searchParams, setSearchParams] = useState(null);

  // Tracks active sort state (unifying both the dropdown and tabs)
  const [sortBy, setSortBy] = useState('price_asc');

  // Tracks internal filter variables
  const [maxPrice, setMaxPrice] = useState(150000);
  const [selectedAirline, setSelectedAirline] = useState('');

  // Extract unique airlines from data for filter options dynamically
  const uniqueAirlines = useMemo(() => {
    return [...new Set(flightsData.map(f => f.airlineName))];
  }, []);

  // Central search submission handler
  const handleSearchSubmit = (params) => {
    setSearchParams(params);
  };

  // Central sorting handler
  const handleSortChange = (value) => {
    setSortBy(value);
  };

  // Central filter adjustment handler
  const handleFilterChange = ({ type, value }) => {
    if (type === 'price') setMaxPrice(value);
    if (type === 'airline') setSelectedAirline(value);
  };

  // The engine: Filter and Sort data on the fly based on current active inputs
  const processedFlights = useMemo(() => {
    if (!searchParams) return [];

    let list = [...flightsData];

    // 1. Apply Search Query matching (Case-Insensitive match on airport keywords)
    // Note: The date restriction from searchParams is completely ignored as per requirements,
    // allowing flights to show up for any date the user selects.
    list = list.filter(flight =>
      flight.fromLocation.toUpperCase().includes(searchParams.from) &&
      flight.toLocation.toUpperCase().includes(searchParams.to)
    );

    // 2. Apply Sidebar Criteria Filters
    list = list.filter(flight => flight.price <= maxPrice);
    if (selectedAirline) {
      list = list.filter(flight => flight.airlineName === selectedAirline);
    }

    // 3. Apply Sorting Logic (fully unified dropdown & tabs)
    if (sortBy === 'price_asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'duration_asc') {
      list.sort((a, b) => a.durationMinutes - b.durationMinutes);
    } else if (sortBy === 'best_value') {
      // Balanced logic: lowest price + fastest time combined rank
      list.sort((a, b) => (a.price + a.durationMinutes * 100) - (b.price + b.durationMinutes * 100));
    } else if (sortBy === 'departure_asc') {
      list.sort((a, b) => a.departureTime.localeCompare(b.departureTime));
    }

    return list;
  }, [searchParams, sortBy, maxPrice, selectedAirline]);

  return (
    <div className="min-h-screen bg-gray-50/50 text-gray-800 antialiased font-sans pb-12">
      {/* Toast provider */}
      <Toaster position="top-right" reverseOrder={false} />

      {/* Mock Application Navbar Header */}
      <header className="w-full bg-blue-600 text-white mb-6 shadow-sm">
        <div className="w-full max-w-screen-xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">🕊️</span>
            <span className="font-black text-lg tracking-wider uppercase">ALMUSAFER</span>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-xs font-bold tracking-wide uppercase opacity-90">
            <span className="hover:underline cursor-pointer">Home</span>
            <span className="hover:underline cursor-pointer">My Bookings</span>
            <span className="hover:underline cursor-pointer">Support</span>
          </div>
        </div>
      </header>

      {/* Main Form Block */}
      <main>
        <FlightSearchForm onSearch={handleSearchSubmit} />

        {/* Dynamic Display Layout */}
        {!searchParams ? (
          // Pre-search user experience blueprint state
          <div className="w-full max-w-md mx-auto mt-12 text-center p-8 bg-white rounded-2xl border border-gray-100 shadow-xs">
            <span className="text-4xl block mb-3">🛫</span>
            <h3 className="font-bold text-gray-700 text-base">Ready to take off?</h3>
            <p className="text-xs font-semibold text-gray-400 mt-1 max-w-xs mx-auto">
              Enter your origin and target destination in the form fields above to search active itineraries.
            </p>
          </div>
        ) : (
          // Core Results layout dashboard
          <>
            <SortHeader
              currentSort={sortBy}
              onSortChange={handleSortChange}
            />

            <div className="w-full max-w-screen-xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-6 items-start mt-4">

              {/* Left filter widget deck */}
              <div className="md:col-span-1">
                <FilterSidebar
                  maxPrice={maxPrice}
                  selectedAirline={selectedAirline}
                  onFilterChange={handleFilterChange}
                  uniqueAirlines={uniqueAirlines}
                />
              </div>

              {/* Central lists stream block */}
              <div className="md:col-span-3">
                <div className="mb-3 px-1 flex justify-between items-center">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">
                    Showing {processedFlights.length} Available Flights
                  </p>
                </div>

                {processedFlights.length > 0 ? (
                  processedFlights.map(flight => (
                    <FlightCard key={flight.id} flight={flight} />
                  ))
                ) : (
                  <div className="w-full bg-white text-center p-12 rounded-2xl border border-gray-100 shadow-xs">
                    <span className="text-3xl block mb-2">❌</span>
                    <h4 className="font-bold text-gray-700 text-sm">No Flights Match Your Criteria</h4>
                    <p className="text-xs font-semibold text-gray-400 mt-1">
                      Try resetting your sidebar filters or adjusting your maximum price constraints.
                    </p>
                  </div>
                )}
              </div>

            </div>
          </>
        )}
      </main>
    </div>
  );
}