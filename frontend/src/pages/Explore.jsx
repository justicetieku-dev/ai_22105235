import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import CryptoRow from '../components/layout/CryptoRow';

const Explore = () => {
    const [marketData, setMarketData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        const fetchCrypto = async () => {
            setLoading(true);
            try {
                const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
                let url = `${API_URL}/api/crypto`;
                if (filter === 'gainers') url = `${API_URL}/api/crypto/gainers`;
                if (filter === 'new') url = `${API_URL}/api/crypto/new`;
                
                const res = await fetch(url);
                if (res.ok) {
                    const data = await res.json();
                    // Transform to match CryptoRow props temporarily
                    const mappedData = data.map(item => ({
                        id: item._id || item.symbol.toLowerCase(),
                        name: item.name,
                        symbol: item.symbol,
                        price: item.price.toLocaleString(),
                        change: item.change24h > 0 ? `+${item.change24h}` : item.change24h,
                        icon: <div className="text-[#0052ff] font-bold text-xl">{item.symbol.charAt(0)}</div>
                    }));
                    setMarketData(mappedData);
                }
            } catch (err) {
                console.error("Backend fetch error:", err);
                // Fallback mock data if backend not running
                setMarketData([
                    { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC', price: '1,452,192.83', change: '-2.14', icon: <div className="text-[#F7931A]">B</div> },
                    { id: 'ethereum', name: 'Ethereum', symbol: 'ETH', price: '54,233.15', change: '-3.85', icon: <div className="text-[#627EEA]">E</div> },
                    { id: 'solana', name: 'Solana', symbol: 'SOL', price: '3,842.20', change: '-5.21', icon: <div className="text-[#14F195]">S</div> },
                ]);
            } finally {
                setLoading(false);
            }
        };
        fetchCrypto();
    }, [filter]);

    return (
        <div className="min-h-screen bg-white">
            <div className="max-w-7xl mx-auto px-6 py-12 md:py-20">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
                    <h1 className="text-3xl md:text-5xl font-bold text-black tracking-tight">Explore Cryptocurrencies</h1>
                    <div className="flex gap-4">
                        <select 
                            value={filter} 
                            onChange={(e) => setFilter(e.target.value)}
                            className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-black font-medium focus:outline-none focus:ring-2 focus:ring-[#0052ff]"
                        >
                            <option value="all">All Assets</option>
                            <option value="new">New Listings</option>
                            <option value="gainers">Top Gainers</option>
                        </select>
                    </div>
                </div>

                <div className="bg-black text-white rounded-2xl overflow-hidden shadow-xl border border-gray-100 flex flex-col p-4 md:p-6 mb-16">
                    <div className="flex justify-between items-center px-3 md:px-2 pb-4 border-b border-white/10 text-gray-400 font-medium text-sm">
                        <span>Name</span>
                        <div className="flex items-center gap-12 pr-4">
                            <span>Price</span>
                            <span className="hidden md:inline">Change</span>
                        </div>
                    </div>
                    <div className="flex flex-col pt-2 gap-1 min-h-[200px]">
                        {loading ? (
                             <div className="flex justify-center items-center h-40">
                                 <div className="w-8 h-8 border-4 border-[#0052ff]/20 border-t-[#0052ff] rounded-full animate-spin" />
                             </div>
                        ) : marketData.length > 0 ? (
                            marketData.map((asset) => (
                                <Link to={`/explore/${asset.id}`} key={asset.id} className="block hover:bg-white/5 rounded-xl transition-colors">
                                    <CryptoRow asset={asset} />
                                </Link>
                            ))
                        ) : (
                            <div className="flex justify-center items-center h-40 text-gray-500 font-medium">
                                No cryptocurrencies found
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Explore;
