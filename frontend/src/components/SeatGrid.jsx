// Seat Grid Component
// Renders the interactive 8x10 seat grid layout

import React from 'react';

const ROWS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const SEATS_PER_ROW = 10;

export default function SeatGrid({ bookedSeats, selectedSeats, onSeatClick }) {
  // Generate a flat array of 80 seats
  const seats = Array.from({ length: 80 }, (_, i) => i + 1);

  return (
    <div className="flex justify-center my-8 overflow-x-auto pb-4">
      <div className="inline-flex flex-col gap-4 p-6 bg-gray-800 rounded-2xl shadow-xl">
        {/* Screen Indicator */}
        <div className="mb-8 relative perspective-[1000px]">
          <div className="h-2 w-full bg-indigo-500 rounded-full shadow-[0_0_20px_rgba(99,102,241,0.5)]"></div>
          <div className="text-center text-sm text-gray-400 mt-2 tracking-widest font-semibold uppercase">Screen This Way</div>
        </div>

        {/* The Grid */}
        <div className="flex gap-4">
          {/* Row Labels Left */}
          <div className="flex flex-col gap-2 justify-center">
            {ROWS.map(row => (
              <div key={row} className="h-8 w-6 flex items-center justify-center font-bold text-gray-500 text-sm">
                {row}
              </div>
            ))}
          </div>

          {/* Seats */}
          <div className="grid grid-cols-10 gap-2">
            {seats.map((seatNum) => {
              const isBooked = bookedSeats.includes(seatNum);
              const isSelected = selectedSeats.includes(seatNum);

              let seatClass = "h-8 w-8 rounded-t-lg rounded-b-sm cursor-pointer transition-all duration-200 shadow-sm flex items-center justify-center text-xs font-medium ";

              if (isBooked) {
                seatClass += "bg-red-500/20 text-red-500 cursor-not-allowed border border-red-500/50";
              } else if (isSelected) {
                seatClass += "bg-indigo-500 text-white border border-indigo-400 shadow-[0_0_10px_rgba(99,102,241,0.6)] scale-110";
              } else {
                seatClass += "bg-gray-700 text-gray-400 border border-gray-600 hover:bg-gray-600 hover:border-gray-500 hover:text-white";
              }

              return (
                <button
                  key={seatNum}
                  disabled={isBooked}
                  onClick={() => onSeatClick(seatNum)}
                  className={seatClass}
                  title={`Seat ${seatNum}`}
                >
                  {seatNum % 10 === 0 ? 10 : seatNum % 10}
                </button>
              );
            })}
          </div>
          
          {/* Row Labels Right */}
          <div className="flex flex-col gap-2 justify-center">
            {ROWS.map(row => (
              <div key={row} className="h-8 w-6 flex items-center justify-center font-bold text-gray-500 text-sm">
                {row}
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-6 mt-6 pt-6 border-t border-gray-700 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-t-sm bg-gray-700 border border-gray-600"></div>
            <span className="text-gray-400">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-t-sm bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.6)]"></div>
            <span className="text-gray-200">Selected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-t-sm bg-red-500/20 border border-red-500/50"></div>
            <span className="text-gray-500">Booked</span>
          </div>
        </div>
      </div>
    </div>
  );
}
