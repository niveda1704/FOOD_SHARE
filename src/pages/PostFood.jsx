import { useNavigate } from 'react-router-dom';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';

const PostFood = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        foodType: '',
        quantity: '',
        location: '',
        timeAvailable: '',
        urgency: 'Normal',
        contact: '',
        safetyConfirmed: false
    });

    const urgencyOptions = [
        { value: 'Normal', color: 'text-green-600 bg-green-50 border-green-200' },
        { value: 'Urgent', color: 'text-orange-600 bg-orange-50 border-orange-200' },
        { value: 'Very Urgent', color: 'text-red-600 bg-red-50 border-red-200' }
    ];

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.safetyConfirmed) {
            setError("Please confirm food safety.");
            return;
        }

        setLoading(true);
        setError('');

        try {
            const docRef = await addDoc(collection(db, "foods"), {
                ...formData,
                collected: false,
                createdAt: serverTimestamp() // Use server timestamp
            });

            // Save to local storage for "soft" ownership
            const myPosts = JSON.parse(localStorage.getItem('my_food_posts') || '[]');
            myPosts.push(docRef.id);
            localStorage.setItem('my_food_posts', JSON.stringify(myPosts));
            setSuccess(true);
            setTimeout(() => {
                navigate('/listings');
            }, 2000);
        } catch (err) {
            console.error("Error adding document: ", err);
            setError("Failed to post food. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="min-h-[80vh] flex items-center justify-center p-4">
                <div className="text-center space-y-4 animate-fade-in-up">
                    <div className="mx-auto w-16 h-16 bg-nature-100 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-10 h-10 text-nature-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">Thank you!</h2>
                    <p className="text-gray-600">Your food post is now visible to NGOs and people nearby.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-gray-50 flex items-center justify-center">
            <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                <div>
                    <h2 className="text-center text-3xl font-extrabold text-gray-900">Share Food</h2>
                    <p className="mt-2 text-center text-sm text-gray-600">
                        Post food in 1 minute
                    </p>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="foodType" className="block text-sm font-medium text-gray-700">Food Type</label>
                            <input
                                id="foodType"
                                name="foodType"
                                type="text"
                                required
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-nature-500 focus:border-nature-500 sm:text-sm"
                                placeholder="e.g., Cooked rice, Veg meals"
                                value={formData.foodType}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label htmlFor="quantity" className="block text-sm font-medium text-gray-700">Quantity / Serving Size</label>
                            <input
                                id="quantity"
                                name="quantity"
                                type="text"
                                required
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-nature-500 focus:border-nature-500 sm:text-sm"
                                placeholder="Serves approx. 20 people"
                                value={formData.quantity}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label htmlFor="location" className="block text-sm font-medium text-gray-700">Pickup Location</label>
                            <input
                                id="location"
                                name="location"
                                type="text"
                                required
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-nature-500 focus:border-nature-500 sm:text-sm"
                                placeholder="Area / locality name"
                                value={formData.location}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label htmlFor="timeAvailable" className="block text-sm font-medium text-gray-700">Time Available</label>
                            <input
                                id="timeAvailable"
                                name="timeAvailable"
                                type="text"
                                required
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-nature-500 focus:border-nature-500 sm:text-sm"
                                placeholder="6 PM – 9 PM"
                                value={formData.timeAvailable}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label htmlFor="urgency" className="block text-sm font-medium text-gray-700">Urgency Level</label>
                            <select
                                id="urgency"
                                name="urgency"
                                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-nature-500 focus:border-nature-500 sm:text-sm rounded-lg"
                                value={formData.urgency}
                                onChange={handleChange}
                            >
                                {urgencyOptions.map(opt => (
                                    <option key={opt.value} value={opt.value}>{opt.value}</option>
                                ))}
                            </select>
                            <div className={cn("mt-2 text-xs px-2 py-1 rounded inline-block", urgencyOptions.find(o => o.value === formData.urgency)?.color)}>
                                {formData.urgency} Priority
                            </div>
                        </div>

                        <div>
                            <label htmlFor="contact" className="block text-sm font-medium text-gray-700">Contact Number</label>
                            <input
                                id="contact"
                                name="contact"
                                type="tel"
                                required
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-nature-500 focus:border-nature-500 sm:text-sm"
                                placeholder="+91 98765 43210"
                                value={formData.contact}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="flex items-start">
                            <div className="flex items-center h-5">
                                <input
                                    id="safetyConfirmed"
                                    name="safetyConfirmed"
                                    type="checkbox"
                                    required
                                    className="focus:ring-nature-500 h-4 w-4 text-nature-600 border-gray-300 rounded"
                                    checked={formData.safetyConfirmed}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="ml-3 text-sm">
                                <label htmlFor="safetyConfirmed" className="font-medium text-gray-700">Food Safety Confirmation</label>
                                <p className="text-gray-500">I confirm the food was prepared recently and is safe for consumption.</p>
                            </div>
                        </div>
                    </div>

                    {error && (
                        <div className="rounded-md bg-red-50 p-4">
                            <div className="flex">
                                <div className="flex-shrink-0">
                                    <AlertCircle className="h-5 w-5 text-red-400" aria-hidden="true" />
                                </div>
                                <div className="ml-3">
                                    <h3 className="text-sm font-medium text-red-800">{error}</h3>
                                </div>
                            </div>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-sm font-medium text-white bg-nature-600 hover:bg-nature-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-nature-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Post Food Information"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default PostFood;
