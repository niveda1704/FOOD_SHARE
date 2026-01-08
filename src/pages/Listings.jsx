import React, { useEffect, useState } from 'react';
import { collection, query, orderBy, onSnapshot, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { MapPin, Clock, Phone, Check, Search, Trash2, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';
import { formatDistanceToNow, differenceInHours } from 'date-fns';

const Listings = () => {
    const [foods, setFoods] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterUrgency, setFilterUrgency] = useState('All');
    const [searchLocation, setSearchLocation] = useState('');
    const [sortBy, setSortBy] = useState('newest');
    const [myPosts, setMyPosts] = useState([]);

    useEffect(() => {
        // Load my posts from local storage
        const storedPosts = JSON.parse(localStorage.getItem('my_food_posts') || '[]');
        setMyPosts(storedPosts);

        const q = query(collection(db, "foods"), orderBy("createdAt", "desc"));

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const foodData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setFoods(foodData);
            setLoading(false);
        }, (error) => {
            console.error("Error fetching foods:", error);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const handleToggleCollected = async (id, currentStatus) => {
        try {
            const foodRef = doc(db, "foods", id);
            await updateDoc(foodRef, {
                collected: !currentStatus
            });
        } catch (error) {
            console.error("Error updating status:", error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this post?")) return;
        try {
            await deleteDoc(doc(db, "foods", id));
            // Optional: Cleanup local storage, though not strictly necessary as id won't match anymore
        } catch (error) {
            console.error("Error deleting document:", error);
        }
    }

    const filteredFoods = foods
        .filter(food => {
            // 1. Filter Check: Expiry (24 hours)
            if (food.createdAt) {
                const hoursDiff = differenceInHours(new Date(), food.createdAt.toDate());
                if (hoursDiff >= 24) return false;
            }

            // 2. Filter Check: Urgency
            if (filterUrgency !== 'All' && food.urgency !== filterUrgency) return false;

            // 3. Filter Check: Location
            if (searchLocation && !food.location.toLowerCase().includes(searchLocation.toLowerCase())) return false;

            return true;
        })
        .sort((a, b) => {
            if (a.collected === b.collected) {
                if (sortBy === 'urgency') {
                    const urgencyOrder = { 'Very Urgent': 3, 'Urgent': 2, 'Normal': 1 };
                    return urgencyOrder[b.urgency] - urgencyOrder[a.urgency];
                }
                return 0; // Default is already by createdAt desc
            }
            return a.collected ? 1 : -1; // Collected items move to bottom
        });

    const getUrgencyColor = (level) => {
        switch (level) {
            case 'Very Urgent': return 'bg-red-100 text-red-800 border-red-200';
            case 'Urgent': return 'bg-orange-100 text-orange-800 border-orange-200';
            default: return 'bg-green-100 text-green-800 border-green-200';
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Filters */}
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-4 justify-between items-center">
                    <div className="relative w-full sm:w-96">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                        <input
                            type="text"
                            placeholder="Search by location..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-nature-500"
                            value={searchLocation}
                            onChange={(e) => setSearchLocation(e.target.value)}
                        />
                    </div>

                    <div className="flex gap-4 w-full sm:w-auto">
                        <select
                            className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-nature-500 bg-white text-gray-700"
                            value={filterUrgency}
                            onChange={(e) => setFilterUrgency(e.target.value)}
                        >
                            <option value="All">All Urgencies</option>
                            <option value="Normal">Normal</option>
                            <option value="Urgent">Urgent</option>
                            <option value="Very Urgent">Very Urgent</option>
                        </select>

                        <select
                            className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-nature-500 bg-white text-gray-700"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                        >
                            <option value="newest">Newest First</option>
                            <option value="urgency">Urgency Priority</option>
                        </select>
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {loading ? (
                        // Skeleton loading
                        [...Array(6)].map((_, i) => (
                            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow h-64 animate-pulse">
                                <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                                <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                                <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                            </div>
                        ))
                    ) : filteredFoods.length === 0 ? (
                        <div className="col-span-full text-center py-20">
                            <div className="mx-auto w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                                <Search className="w-10 h-10 text-gray-400" />
                            </div>
                            <h3 className="text-xl font-medium text-gray-900">No active food posts</h3>
                            <p className="text-gray-500 mt-2">Posts expire automatically after 24 hours.</p>
                        </div>
                    ) : (
                        filteredFoods.map((food) => {
                            const isOwner = myPosts.includes(food.id);
                            const hoursLeft = food.createdAt ? 24 - differenceInHours(new Date(), food.createdAt.toDate()) : 24;

                            return (
                                <div
                                    key={food.id}
                                    className={cn(
                                        "bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 flex flex-col relative overflow-hidden",
                                        food.collected && "opacity-75 bg-gray-50"
                                    )}
                                >
                                    {/* Owner Badge */}
                                    {isOwner && (
                                        <div className="absolute top-0 right-0 bg-nature-500 text-white text-[10px] uppercase font-bold px-2 py-1 rounded-bl-lg">
                                            You Posted This
                                        </div>
                                    )}

                                    <div className="flex justify-between items-start mb-4">
                                        <span className={cn(
                                            "px-2.5 py-0.5 rounded-full text-xs font-medium border",
                                            getUrgencyColor(food.urgency)
                                        )}>
                                            {food.urgency}
                                        </span>
                                        <span className="text-xs text-gray-400 flex items-center gap-1">
                                            <Clock className="w-3 h-3" />
                                            {food.createdAt && formatDistanceToNow(food.createdAt.toDate(), { addSuffix: true })}
                                        </span>
                                    </div>

                                    <h3 className="text-lg font-bold text-gray-900 mb-2 truncate" title={food.foodType}>
                                        {food.foodType}
                                    </h3>

                                    <div className="space-y-3 flex-1">
                                        <div className="flex items-start gap-2 text-sm text-gray-600">
                                            <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                                            <span className="line-clamp-2">{food.location}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-gray-600">
                                            <Clock className="w-4 h-4 shrink-0" />
                                            <span>{food.timeAvailable}</span>
                                        </div>
                                        <div className="p-3 bg-gray-50 rounded-lg text-sm text-gray-700 flex justify-between items-center">
                                            <div>
                                                <span className="font-medium">Qty:</span> {food.quantity}
                                            </div>
                                            {hoursLeft < 6 && !food.collected && (
                                                <span className="text-xs text-orange-600 font-medium flex items-center gap-1">
                                                    <AlertCircle className="w-3 h-3" />
                                                    Expires in {hoursLeft}h
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                                        {food.collected ? (
                                            <div className="w-full flex gap-2">
                                                <div className="flex-1 py-2 bg-gray-200 text-gray-600 rounded-lg text-sm font-medium text-center flex items-center justify-center gap-2">
                                                    <Check className="w-4 h-4" /> Collected
                                                </div>
                                                {isOwner && (
                                                    <button
                                                        onClick={() => handleToggleCollected(food.id, true)} // Undo
                                                        className="px-3 py-2 bg-white border border-gray-200 text-gray-500 rounded-lg hover:bg-gray-50"
                                                        title="Mark as Available"
                                                    >
                                                        UNDO
                                                    </button>
                                                )}
                                            </div>
                                        ) : (
                                            <>
                                                <a
                                                    href={`tel:${food.contact}`}
                                                    className="flex-1 py-2 px-3 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 text-center flex items-center justify-center gap-2 transition-colors"
                                                >
                                                    <Phone className="w-4 h-4" /> Call
                                                </a>

                                                {isOwner ? (
                                                    <>
                                                        <button
                                                            onClick={() => handleToggleCollected(food.id, false)}
                                                            className="flex-1 py-2 px-3 bg-nature-600 text-white rounded-lg text-sm font-medium hover:bg-nature-700 text-center flex items-center justify-center gap-2 transition-colors shadow-sm"
                                                        >
                                                            <Check className="w-4 h-4" /> Done
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(food.id)}
                                                            className="px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                                                            title="Delete Post"
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </button>
                                                    </>
                                                ) : (
                                                    <div className="flex-1 py-2 px-3 bg-gray-100 text-gray-400 rounded-lg text-sm font-medium text-center">
                                                        Contact to Claim
                                                    </div>
                                                )}
                                            </>
                                        )}
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>
        </div>
    );
};

export default Listings;
