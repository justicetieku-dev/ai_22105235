import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaArrowTrendUp, FaArrowTrendDown } from 'react-icons/fa6';

const AssetDetail = () => {
    const { coinId } = useParams();
    // Capitalize first letter strictly for display
    const displayName = coinId ? coinId.charAt(0).toUpperCase() + coinId.slice(1) : 'Bitcoin';

    return (
        <div className="min-h-screen bg-gray-50 py-10 md:py-16">
            <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-10">
                
                {/* Left Side: Chart and details */}
                <div className="flex-1 flex flex-col gap-8">
                    <div className="flex items-center gap-4 border-b border-gray-200 pb-6">
                        <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white font-bold text-xl uppercase">
                            {displayName.charAt(0)}
                        </div>
                        <h1 className="text-3xl md:text-4xl font-extrabold text-black">{displayName}</h1>
                        <span className="text-gray-500 font-bold uppercase">{coinId?.substring(0, 3) || 'BTC'}</span>
                    </div>

                    <div>
                        <div className="flex flex-col gap-1 mb-8">
                            <span className="text-4xl md:text-5xl font-bold text-black">GHS 1,452,192.83</span>
                            <div className="flex items-center gap-2 text-green-500 font-bold text-lg mt-2">
                                <FaArrowTrendUp />
                                <span>+2.14% (1D)</span>
                            </div>
                        </div>
                        
                        {/* Mock Chart Area */}
                        <div className="w-full h-[300px] md:h-[400px] border border-gray-200 bg-white rounded-2xl flex items-center justify-center text-gray-400 font-medium tracking-wide shadow-sm mb-6 pb-4 relative overflow-hidden group">
                            <svg viewBox="0 0 100 50" preserveAspectRatio="none" className="w-full h-full stroke-[#0052ff] fill-none opacity-80 group-hover:opacity-100 transition-opacity" strokeWidth="0.5">
                                <path d="M0 45 Q 10 40, 20 42 T 40 30 T 60 35 T 80 20 T 100 10" />
                            </svg>
                            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10" />
                        </div>
                        
                        <div className="flex gap-2 border-b border-gray-200 pb-2">
                             <button className="px-4 py-1.5 bg-black text-white font-bold rounded-lg text-sm transition hover:scale-105">1D</button>
                             <button className="px-4 py-1.5 bg-transparent text-gray-500 font-bold rounded-lg text-sm hover:bg-gray-200 transition">1W</button>
                             <button className="px-4 py-1.5 bg-transparent text-gray-500 font-bold rounded-lg text-sm hover:bg-gray-200 transition">1M</button>
                             <button className="px-4 py-1.5 bg-transparent text-gray-500 font-bold rounded-lg text-sm hover:bg-gray-200 transition">1Y</button>
                             <button className="px-4 py-1.5 bg-transparent text-gray-500 font-bold rounded-lg text-sm hover:bg-gray-200 transition">ALL</button>
                        </div>
                    </div>
                </div>

                {/* Right Side: Buy panel */}
                <div className="lg:w-[400px] w-full shrink-0">
                    <div className="bg-white border border-gray-200 shadow-xl rounded-3xl p-6 md:p-8 sticky top-32">
                        <h3 className="text-xl font-bold text-black mb-6">Buy {displayName}</h3>
                        <div className="flex flex-col gap-4">
                            <div className="flex flex-col gap-2 relative group">
                                <span className="text-gray-500 font-bold text-sm">Amount</span>
                                <input type="number" placeholder="0" className="w-full border border-gray-200 rounded-xl p-4 text-3xl font-bold text-black focus:border-[#0052ff] focus:ring-1 focus:ring-[#0052ff] outline-none" />
                                <span className="absolute right-4 top-[42px] font-bold text-gray-500 group-focus-within:text-[#0052ff]">GHS</span>
                            </div>
                            <button className="w-full bg-[#0052ff] hover:bg-[#004bd6] text-white py-4 rounded-full font-bold text-lg mt-4 shadow-lg active:scale-[0.98] transition-all">
                                Buy now
                            </button>
                        </div>
                        <p className="text-xs text-gray-400 font-medium mt-6 text-center">
                            Zero trading fees for <Link to="/signup" className="text-[#0052ff] hover:underline">Coinbase One</Link> members.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AssetDetail;
