import React from "react";

const ForexRow = React.memo(({ item }) => {
  return (
    <div className="flex items-center gap-4 px-4 py-4 border-b border-gray-900 snap-start">
      
      {/* EXACT FLAG STYLE */}
      <div className="relative w-14 h-12 flex-shrink-0">
        {/* USA (BACK) */}
        <img
          src={item.flag2}
          alt="USA"
          className="w-12 h-12 rounded-full object-cover border-[0.3] border-white absolute left-0 top-0"
        />

        {/* BELGIUM (FRONT) */}
        <img
          src={item.flag1}
          alt="Belgium"
          className="w-12 h-12 rounded-full object-cover border-0 absolute left-5 top-3 z-10"
        />
      </div>

      {/* Middle Text */}
      <div className="flex-1 space-y-1">
        <div className="text-xs text-gray-500">{item.time}</div>
        <div className="text-sm font-semibold">{item.pair}</div>
        <div className="text-xs text-gray-500">
          {item.change}<span className=" mx-1 text-green-500">{item.percent}</span>
          
          </div>
      </div>

      {/* Bid */}
      <div className="text-right">
        <div className="text-base font-medium">
          147<span className="text-red-500">8.256369</span>
        </div>
        <div className="text-xs text-gray-500">L:{item.low}</div>
      </div>

      {/* Ask */}
      <div className="text-right">
        <div className="text-base font-medium">
          147<span className="text-green-500">8.256369</span>
        </div>
        <div className="text-xs text-gray-500">H:{item.high}</div>
      </div>

    </div>
  );
});

export default ForexRow;
