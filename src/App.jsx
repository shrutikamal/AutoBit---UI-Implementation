import React, { useState } from "react";
import { Menu, Filter, Home, TrendingUp, Clock, User, Percent } from "lucide-react";
import ForexRow from "./Components/ForexRow";

function App() {
  const [activeTab, setActiveTab] = useState("Forex");

  const forexPairs = Array.from({ length: 11 }).map(() => ({
    time: "15:00:00",
    pair: "EUR/GBP",
    change: "+30",
    percent: "(+23.2%)",
    bid: "1478.256369",
    ask: "1478.256369",
    low: "235698",
    high: "25.3659",

    // EXACT IMAGES (place in public/)
    flag1: "/Belgium.png", // Front flag
    flag2: "/USA.jpg"      // Back flag
  }));

  const tabs = ["Favourites", "Forex", "Crypto", "Indices", "Deriv"];

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="flex flex-col h-screen max-w-md mx-auto md:max-w-xl lg:max-w-2xl">

        {/* Header */}
        <header className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-4">
            <button className="text-white">
              <Menu size={28} />
            </button>
            <span className="text-sm font-medium">9:41</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium">80</span>
            <button className="text-white">
              <Filter size={24} />
            </button>
          </div>
        </header>

        {/* Tabs */}
        <nav className="flex items-center justify-between px-6 py-4 border-b border-gray-800 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-sm font-medium transition-all duration-200 pb-1 
                ${
                  activeTab === tab
                    ? "text-white border-b-2 border-white"
                    : "text-gray-500"
                }`}
            >
              {tab}
            </button>
          ))}
        </nav>

        {/* List */}
        <main className="flex-1 overflow-y-auto snap-y snap-mandatory">
          {forexPairs.map((item, index) => (
            <ForexRow key={index} item={item} />
          ))}
        </main>

        {/* Bottom Navigation */}
        <footer className="flex items-center justify-around px-6 py-4 border-t border-gray-900 bg-black">
          <button className="flex flex-col items-center gap-1">
            <Home size={24} className="text-green-500" />
            <span className="text-xs text-green-500 font-medium">Home</span>
          </button>

          <button className="flex flex-col items-center gap-1">
            <TrendingUp size={24} className="text-gray-500" />
            <span className="text-xs text-gray-500">Trade</span>
          </button>

          <button className="flex flex-col items-center gap-1">
            <Clock size={24} className="text-gray-500" />
            <span className="text-xs text-gray-500">History</span>
          </button>

          <button className="flex flex-col items-center gap-1">
            <User size={24} className="text-gray-500" />
            <span className="text-xs text-gray-500">Profile</span>
          </button>
        </footer>

      </div>
    </div>
  );
}

export default App;
