import React, { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import logoDark from '../assets/logo-dark.svg';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const ResetPassword = () => {
    const { token } = useParams();
    const navigate = useNavigate();
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setMessage('');

        try {
            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
            const res = await fetch(`${API_URL}/api/resetpassword/${token}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password })
            });
            const data = await res.json();

            if (res.ok) {
                setMessage('Password reset successful! Redirecting to profile...');
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                setTimeout(() => navigate('/profile'), 2000);
            } else {
                setMessage(data.message || 'Invalid or expired token.');
            }
        } catch (error) {
            console.error('API Error:', error);
            setMessage('Cannot connect to backend server.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-black text-white flex flex-col items-center p-6 relative overflow-y-auto w-full">
            <div className="absolute top-6 left-6 md:top-10 md:left-10">
                <Link to="/">
                    <img src={logoDark} alt="CryptoEx" className="h-8 md:h-9" />
                </Link>
            </div>

            <div className="w-full max-w-[440px] mx-auto flex flex-col items-center mt-24 md:mt-32">
                <h1 className="text-3xl md:text-3xl font-extrabold text-left w-full mb-8 tracking-tight">
                    Create new password
                </h1>

                <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5">
                    {/* Password Input */}
                    <div className="flex flex-col gap-2 group">
                        <label className="text-sm font-bold text-gray-400 group-focus-within:text-[#0052ff] transition-colors">New Password</label>
                        <div className="relative flex items-center bg-[#121212] border border-white/10 rounded-xl focus-within:border-[#0052ff] focus-within:ring-1 focus-within:ring-[#0052ff] transition-all">
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-transparent p-4 text-white outline-none placeholder:text-gray-600 font-medium"
                                required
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

                    {message && (
                        <div className={`p-4 border rounded-xl text-sm font-medium ${message.includes('successful') ? 'bg-green-900/30 border-green-500/50 text-green-400' : 'bg-[#121212] border-white/10'}`}>
                            {message}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={!password || isSubmitting}
                        className={`w-full py-4 rounded-full font-bold text-lg mt-4 transition-all shadow-lg active:scale-[0.98] flex items-center justify-center gap-2 ${(!password || isSubmitting)
                            ? 'bg-white/5 text-white/20 cursor-not-allowed'
                            : 'bg-[#0052ff] text-white hover:bg-[#004bd6] hover:shadow-[0_0_20px_rgba(0,82,255,0.4)]'
                            }`}
                    >
                        {isSubmitting ? (
                            <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        ) : (
                            'Update Password'
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ResetPassword;
