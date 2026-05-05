import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logoDark from '../assets/logo-dark.svg';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const Signin = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({ email: '', password: '' });
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => { setIsLoading(false); }, 800);
        return () => clearTimeout(timer);
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const isFormValid = formData.email.trim() !== '' && formData.password.trim() !== '';

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
            const res = await fetch(`${API_URL}/api/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: formData.email, password: formData.password })
            });
            const data = await res.json();
            
            if (res.ok) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                navigate('/profile');
            } else {
                alert(data.message || 'Signin failed');
            }
        } catch (error) {
            console.error('API Error:', error);
            alert('Cannot connect to backend server. Please verify it is running on port 5000.');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isLoading) {
        return (
            <div className="fixed inset-0 bg-black flex items-center justify-center z-[9999]">
                <img src={logoDark} alt="CryptoEx" className="h-10 animate-pulse" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-white flex flex-col items-center p-6 relative overflow-y-auto w-full">
            <div className="absolute top-6 left-6 md:top-10 md:left-10">
                <Link to="/">
                    <img src={logoDark} alt="CryptoEx" className="h-8 md:h-9" />
                </Link>
            </div>

            <div className="w-full max-w-[440px] mx-auto flex flex-col items-center mt-24 md:mt-32">
                <p className="w-full text-center text-yellow-400 text-xs font-semibold bg-yellow-400/10 border border-yellow-400/30 rounded-xl px-4 py-3 mb-6">
                    ⚠️ Demo app – do not use your real password
                </p>
                <h1 className="text-3xl md:text-3xl font-extrabold text-left w-full mb-8 tracking-tight">
                    Sign in to CryptoEx
                </h1>

                <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5">
                    {/* Email Input */}
                    <div className="flex flex-col gap-2 group">
                        <label className="text-sm font-bold text-gray-400 group-focus-within:text-[#0052ff] transition-colors">Email</label>
                        <div className="relative">
                            <input
                                type="email"
                                name="email"
                                placeholder="name@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full bg-[#121212] border border-white/10 rounded-xl p-4 text-white focus:border-[#0052ff] focus:ring-1 focus:ring-[#0052ff] outline-none transition-all placeholder:text-gray-600 font-medium"
                            />
                        </div>
                    </div>

                    {/* Password Input */}
                    <div className="flex flex-col gap-2 group">
                        <label className="text-sm font-bold text-gray-400 group-focus-within:text-[#0052ff] transition-colors">Password</label>
                        <div className="relative flex items-center bg-[#121212] border border-white/10 rounded-xl focus-within:border-[#0052ff] focus-within:ring-1 focus-within:ring-[#0052ff] transition-all">
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full bg-transparent p-4 text-white outline-none placeholder:text-gray-600 font-medium"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="pr-4 text-gray-500 hover:text-white transition-colors"
                            >
                                {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
                            </button>
                        </div>
                    </div>

                    <div className="flex justify-between items-center px-1">
                        <label className="flex items-center gap-3 cursor-pointer group">
                            <div className="w-5 h-5 rounded border-2 border-white/20 group-hover:border-white/40 transition-colors flex items-center justify-center bg-[#121212]">
                            </div>
                            <span className="text-sm text-gray-400 font-medium group-hover:text-white transition-colors">Keep me signed in</span>
                        </label>
                        <Link to="/forgot-password" className="text-sm text-[#0052ff] font-bold hover:underline cursor-pointer">
                            Forgot password?
                        </Link>
                    </div>

                    <button
                        type="submit"
                        disabled={!isFormValid || isSubmitting}
                        className={`w-full py-4 rounded-full font-bold text-lg mt-4 transition-all shadow-lg active:scale-[0.98] flex items-center justify-center gap-2 ${(!isFormValid || isSubmitting)
                            ? 'bg-white/5 text-white/20 cursor-not-allowed'
                            : 'bg-[#0052ff] text-white hover:bg-[#004bd6] hover:shadow-[0_0_20px_rgba(0,82,255,0.4)]'
                        }`}
                    >
                        {isSubmitting ? (
                            <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        ) : (
                            'Continue'
                        )}
                    </button>
                    
                    <p className="text-center text-gray-400 text-sm font-medium mt-4">
                        Don't have an account? <Link to="/signup" className="text-[#0052ff] hover:underline">Sign up</Link>
                    </p>


                </form>
            </div>
        </div>
    );
};

export default Signin;
