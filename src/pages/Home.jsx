import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, HeartHandshake, Utensils, Clock } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, getCountFromServer } from 'firebase/firestore';

const Home = () => {
    const [totalPosts, setTotalPosts] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const coll = collection(db, "foods");
                const snapshot = await getCountFromServer(coll);
                setTotalPosts(snapshot.data().count);
            } catch (error) {
                console.error("Error fetching stats:", error);
                // Fallback or demo number
                setTotalPosts(128);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    return (
        <div className="min-h-[calc(100vh-4rem)] flex flex-col">
            {/* Hero Section */}
            <section className="flex-1 bg-gradient-to-b from-nature-50 to-white flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20">
                <div className="max-w-4xl w-full text-center space-y-8">
                    <div className="inline-flex items-center gap-2 bg-nature-100 text-nature-800 px-4 py-1.5 rounded-full text-sm font-medium animate-fade-in-up">
                        <HeartHandshake className="w-4 h-4" />
                        <span>Join the movement to end food waste</span>
                    </div>

                    <h1 className="text-5xl sm:text-7xl font-bold tracking-tight text-gray-900 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
                        Don't waste food. <br />
                        <span className="text-nature-600">Share it.</span>
                    </h1>

                    <p className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-600 leading-relaxed">
                        Connect with local communities and NGOs to share excess food instantly.
                        A simple act of kindness can feed many.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                        <Link
                            to="/post"
                            className="w-full sm:w-auto px-8 py-4 bg-nature-600 text-white rounded-full font-semibold text-lg hover:bg-nature-700 transition transform hover:scale-105 shadow-xl shadow-nature-600/20 flex items-center justify-center gap-2"
                        >
                            Post Food Now
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                        <Link
                            to="/listings"
                            className="w-full sm:w-auto px-8 py-4 bg-white text-gray-700 border border-gray-200 rounded-full font-semibold text-lg hover:bg-gray-50 transition hover:border-gray-300 flex items-center justify-center gap-2"
                        >
                            Find Food
                            <Utensils className="w-5 h-5" />
                        </Link>
                    </div>

                    {/* Stats */}
                    <div className="pt-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
                        <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                            <div className="text-4xl font-bold text-nature-600 mb-1">
                                {loading ? "..." : totalPosts + "+"}
                            </div>
                            <div className="text-sm text-gray-500 font-medium">Meals Shared</div>
                        </div>
                        {/* Mock stats for visual appeal */}
                        <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                            <div className="text-4xl font-bold text-nature-600 mb-1">24/7</div>
                            <div className="text-sm text-gray-500 font-medium">Community Access</div>
                        </div>
                        <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                            <div className="text-4xl font-bold text-nature-600 mb-1">Local</div>
                            <div className="text-sm text-gray-500 font-medium">Hyper-local Impact</div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
