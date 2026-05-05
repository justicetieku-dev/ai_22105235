import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);
    
    // Add crypto form states
    const [cryptoForm, setCryptoForm] = useState({ name: '', symbol: '', price: '', image: '', change24h: '' });
    const [isSubmittingCrypto, setIsSubmittingCrypto] = useState(false);
    
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUserData = async () => {
            const token = localStorage.getItem('token');
            try {
                const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
                const res = await fetch(`${API_URL}/api/profile`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (res.ok) {
                    const data = await res.json();
                    setUserData(data);
                } else {
                    handleSignOut(); // Token invalid
                }
            } catch (error) {
                console.error("Backend not running or offline:", error);
                const storedUser = localStorage.getItem('user');
                setUserData(storedUser ? JSON.parse(storedUser) : { name: 'Offline Demo User', email: 'offline@example.com' });
            } finally {
                setLoading(false);
            }
        };

        fetchUserData();
    }, []);

    const handleSignOut = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/signin');
    };

    const handleAddCrypto = async (e) => {
        e.preventDefault();
        setIsSubmittingCrypto(true);
        const token = localStorage.getItem('token');
        try {
            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
            const res = await fetch(`${API_URL}/api/crypto`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(cryptoForm)
            });
            const data = await res.json();
            if (res.ok) {
                alert('Success! Crypto added to database.');
                setCryptoForm({ name: '', symbol: '', price: '', image: '', change24h: '' });
            } else {
                alert(data.message || 'Failed to add cryptocurrency.');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Cannot connect to backend server. Make sure it is running.');
        } finally {
            setIsSubmittingCrypto(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
                <div className="w-12 h-12 border-4 border-[#0052ff]/20 border-t-[#0052ff] rounded-full animate-spin mb-4" />
                <p className="text-gray-500 font-bold tracking-widest text-sm uppercase">Loading Profile</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12 md:py-20">
            <div className="max-w-4xl mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6 mb-12">
                    <h1 className="text-3xl md:text-5xl font-extrabold text-black tracking-tight">Your Profile</h1>
                    <button 
                        onClick={handleSignOut}
                        className="px-6 py-2.5 bg-white border border-gray-200 text-red-500 font-bold rounded-full hover:bg-red-50 hover:border-red-100 transition-all shadow-sm active:scale-[0.98]"
                    >
                        Sign out
                    </button>
                </div>

                <div className="bg-white rounded-[24px] shadow-xl border border-gray-100 p-8 md:p-12 flex flex-col md:flex-row gap-10 items-center md:items-start mb-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#0052ff]/5 to-purple-500/5 rounded-full blur-3xl transform translate-x-20 -translate-y-20 pointer-events-none" />

                    {/* Avatar */}
                    <div className="w-32 h-32 md:w-40 md:h-40 bg-gradient-to-br from-[#0052ff] to-[#004bd6] rounded-full flex items-center justify-center text-white text-5xl md:text-6xl font-extrabold shrink-0 shadow-lg border-4 border-white z-10">
                        {userData?.name ? userData.name.charAt(0).toUpperCase() : 'U'}
                    </div>

                    {/* User Info */}
                    <div className="flex flex-col gap-6 w-full z-10">
                        <div className="grid grid-cols-1 gap-6">
                            <div className="flex flex-col gap-1 border-b border-gray-100 pb-4">
                                <span className="text-sm font-bold text-gray-400 tracking-wider">FULL NAME</span>
                                <span className="text-2xl font-bold text-black">{userData?.name}</span>
                            </div>
                            
                            <div className="flex flex-col gap-1 border-b border-gray-100 pb-4">
                                <span className="text-sm font-bold text-gray-400 tracking-wider">EMAIL ADDRESS</span>
                                <span className="text-xl font-medium text-black">{userData?.email}</span>
                            </div>

                            <div className="flex flex-col gap-1 pb-2">
                                <span className="text-sm font-bold text-gray-400 tracking-wider">ACCOUNT STATUS</span>
                                <div className="flex items-center gap-2 mt-1">
                                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                                    <span className="text-green-600 font-bold">Verified & Active</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Add Cryptocurrency Panel */}
                <div className="bg-white rounded-[24px] shadow-xl border border-gray-200 p-8 md:p-10 relative overflow-hidden mb-8">
                    <div className="mb-8 border-b border-gray-100 pb-4">
                        <h2 className="text-2xl font-extrabold text-black tracking-tight">Admin: Add Cryptocurrency</h2>
                        <p className="text-gray-500 font-medium text-sm mt-1">Add a new coin directly to the MongoDB backend</p>
                    </div>
                    
                    <form onSubmit={handleAddCrypto} className="flex flex-col gap-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input type="text" placeholder="Name (e.g. Polygon)" value={cryptoForm.name} onChange={e => setCryptoForm({...cryptoForm, name: e.target.value})} className="border border-gray-200 rounded-lg p-3 bg-gray-50 text-black font-medium focus:outline-none focus:border-[#0052ff] focus:ring-1 focus:ring-[#0052ff]" required />
                            <input type="text" placeholder="Symbol (e.g. MATIC)" value={cryptoForm.symbol} onChange={e => setCryptoForm({...cryptoForm, symbol: e.target.value})} className="border border-gray-200 rounded-lg p-3 bg-gray-50 text-black font-medium focus:outline-none focus:border-[#0052ff] focus:ring-1 focus:ring-[#0052ff]" required />
                            <input type="number" placeholder="Price (GHS)" value={cryptoForm.price} onChange={e => setCryptoForm({...cryptoForm, price: e.target.value})} className="border border-gray-200 rounded-lg p-3 bg-gray-50 text-black font-medium focus:outline-none focus:border-[#0052ff] focus:ring-1 focus:ring-[#0052ff]" required />
                            <input type="number" step="0.01" placeholder="24h Change (e.g. -2.5)" value={cryptoForm.change24h} onChange={e => setCryptoForm({...cryptoForm, change24h: e.target.value})} className="border border-gray-200 rounded-lg p-3 bg-gray-50 text-black font-medium focus:outline-none focus:border-[#0052ff] focus:ring-1 focus:ring-[#0052ff]" required />
                        </div>
                        <input type="text" placeholder="Image URL (Optional)" value={cryptoForm.image} onChange={e => setCryptoForm({...cryptoForm, image: e.target.value})} className="border border-gray-200 rounded-lg p-3 bg-gray-50 text-black font-medium focus:outline-none focus:border-[#0052ff] focus:ring-1 focus:ring-[#0052ff]" />
                        
                        <button disabled={isSubmittingCrypto} type="submit" className="w-full md:w-auto self-end px-8 py-3 bg-[#0052ff] text-white font-bold rounded-lg mt-4 shadow-md hover:bg-[#004bd6] transition-all disabled:opacity-50 disabled:cursor-not-allowed">
                            {isSubmittingCrypto ? 'Adding...' : 'Add Cryptocurrency'}
                        </button>
                    </form>
                </div>

                {/* Mock Portfolio Layout section */}
                <div className="bg-black rounded-[24px] shadow-xl border border-gray-900 p-8 md:p-12 text-white relative overflow-hidden group">
                     <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-white/10 to-transparent rounded-full blur-3xl transform translate-x-20 -translate-y-20 pointer-events-none group-hover:bg-white/20 transition-all duration-700" />
                     <span className="text-sm font-bold text-gray-400 tracking-wider">TOTAL BALANCE</span>
                     <h2 className="text-4xl md:text-5xl font-extrabold mt-2 mb-8">GHS 0.00</h2>
                     <div className="flex items-center justify-center h-32 bg-[#121212] rounded-[16px] border border-white/5 border-dashed z-10 relative">
                         <span className="text-gray-500 font-medium tracking-wide">No assets yet. Explore the market to buy crypto!</span>
                     </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
