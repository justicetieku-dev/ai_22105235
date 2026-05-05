import React from 'react';
import { Link } from 'react-router-dom';

const learnArticles = [
    { id: 1, title: 'What is Cryptocurrency?', category: 'Beginner', duration: '5 min read', gradient: 'from-blue-500 to-purple-500' },
    { id: 2, title: 'How to setup a Crypto Wallet', category: 'Tutorial', duration: '8 min read', gradient: 'from-emerald-400 to-teal-500' },
    { id: 3, title: 'Understanding Blockchain Tech', category: 'Advanced', duration: '12 min read', gradient: 'from-orange-400 to-red-500' },
    { id: 4, title: 'What is a Smart Contract?', category: 'Intermediate', duration: '6 min read', gradient: 'from-pink-500 to-rose-500' },
    { id: 5, title: 'Intro to Decentralized Finance (DeFi)', category: 'Intermediate', duration: '10 min read', gradient: 'from-indigo-500 to-blue-600' },
    { id: 6, title: 'Crypto Taxes: What you need to know', category: 'Guides', duration: '15 min read', gradient: 'from-slate-600 to-gray-800' },
];

const Learn = () => {
    return (
        <div className="min-h-screen bg-white py-16">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16 max-w-2xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-black mb-6 tracking-tight">Learn about Crypto</h1>
                    <p className="text-lg text-gray-500 font-medium">
                        Your essential guide to the world of cryptocurrency. Whether you're a beginner or a veteran, there's always more to learn.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {learnArticles.map(article => (
                        <div key={article.id} className="group cursor-pointer flex flex-col gap-4">
                            <div className={`w-full h-48 md:h-56 rounded-[24px] bg-gradient-to-br ${article.gradient} p-6 flex flex-col justify-end shadow-md group-hover:shadow-xl group-hover:scale-[1.02] transition-all duration-300 relative overflow-hidden`}>
                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl transform translate-x-10 -translate-y-10 group-hover:bg-white/20 transition-colors" />
                                <span className="bg-white/20 w-fit px-3 py-1 rounded-full text-white text-xs font-bold uppercase tracking-wider backdrop-blur-sm mb-auto">
                                    {article.category}
                                </span>
                            </div>
                            <div className="px-2 block">
                                <h3 className="font-extrabold text-xl text-black leading-tight group-hover:text-[#0052ff] transition-colors line-clamp-2">
                                    {article.title}
                                </h3>
                                <p className="text-gray-400 font-bold text-sm mt-2">{article.duration}</p>
                            </div>
                        </div>
                    ))}
                </div>
                
                <div className="mt-16 flex justify-center">
                    <Link to="/signup" className="px-8 py-4 bg-black text-white font-bold rounded-full text-lg hover:bg-gray-800 transition active:scale-[0.98] shadow-xl">
                        Sign up to start learning
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Learn;
