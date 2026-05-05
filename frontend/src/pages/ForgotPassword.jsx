import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logoDark from '../assets/logo-dark.svg';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState('');
    const [resetUrl, setResetUrl] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setMessage('');
        setResetUrl('');

        try {
            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
            const res = await fetch(`${API_URL}/api/forgotpassword`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            });
            const data = await res.json();
            
            if (res.ok) {
                setMessage('Password reset link generated for testing:');
                if (data.devResetUrl) {
                    setResetUrl(data.devResetUrl);
                }
            } else {
                setMessage(data.message || 'Something went wrong.');
            }
        } catch (error) {
            console.error('API Error:', error);
            setMessage('Cannot connect to backend server. Please verify it is running.');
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
                <h1 className="text-3xl md:text-3xl font-extrabold text-left w-full mb-4 tracking-tight">
                    Reset your password
                </h1>
                <p className="text-left w-full text-gray-400 mb-8 font-medium">
                    Enter the email address associated with your account, and we'll send you a link to reset your password.
                </p>

                <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5">
                    {/* Email Input */}
                    <div className="flex flex-col gap-2 group">
                        <label className="text-sm font-bold text-gray-400 group-focus-within:text-[#0052ff] transition-colors">Email</label>
                        <div className="relative">
                            <input
                                type="email"
                                name="email"
                                placeholder="name@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-[#121212] border border-white/10 rounded-xl p-4 text-white focus:border-[#0052ff] focus:ring-1 focus:ring-[#0052ff] outline-none transition-all placeholder:text-gray-600 font-medium"
                                required
                            />
                        </div>
                    </div>

                    {message && !resetUrl && (
                        <div className="p-4 bg-[#121212] border border-white/10 rounded-xl text-sm font-medium">
                            {message}
                        </div>
                    )}

                    {resetUrl && (
                        <div className="p-4 bg-green-900/30 border border-green-500/50 rounded-xl flex flex-col gap-2">
                            <span className="text-sm font-bold text-green-400">Mock Email Sent!</span>
                            <span className="text-sm font-medium text-gray-300">Click the link below to reset your password (since we are testing locally):</span>
                            <a href={resetUrl} target="_blank" rel="noopener noreferrer" className="text-[#0052ff] hover:underline font-bold text-sm bg-black/40 p-3 rounded-lg break-all border border-white/5 mt-1">
                                {resetUrl}
                            </a>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={!email || isSubmitting}
                        className={`w-full py-4 rounded-full font-bold text-lg mt-4 transition-all shadow-lg active:scale-[0.98] flex items-center justify-center gap-2 ${(!email || isSubmitting)
                            ? 'bg-white/5 text-white/20 cursor-not-allowed'
                            : 'bg-[#0052ff] text-white hover:bg-[#004bd6] hover:shadow-[0_0_20px_rgba(0,82,255,0.4)]'
                        }`}
                    >
                        {isSubmitting ? (
                            <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        ) : (
                            'Reset Password'
                        )}
                    </button>
                    
                    <p className="text-center text-gray-400 text-sm font-medium mt-4">
                        Remember your password? <Link to="/signin" className="text-[#0052ff] hover:underline">Sign in</Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default ForgotPassword;
