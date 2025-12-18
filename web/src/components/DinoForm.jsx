import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, X } from 'lucide-react';

const DinoForm = ({ initialData, onSubmit, title }) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        species: '',
        age: '',
        description: '',
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (initialData) {
            setFormData({
                name: initialData.name || '',
                species: initialData.species || '',
                age: initialData.age || '',
                description: initialData.description || '',
            });
        }
    }, [initialData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'age' ? parseInt(value) || '' : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await onSubmit(formData);
        } catch (error) {
            console.error('Error submitting form:', error);
            alert('Failed to save dinosaur.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="md:flex md:items-center md:justify-between mb-8">
                <div className="flex-1 min-w-0">
                    <h2 className="text-3xl font-extrabold text-white tracking-tight sm:truncate">{title}</h2>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8 bg-dino-card shadow-2xl rounded-2xl p-8 border border-dino-border relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-vibe-500 to-vibe-700 opacity-50"></div>

                <div className="space-y-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Name</label>
                        <input
                            type="text"
                            name="name"
                            id="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            className="bg-dino-black border border-dino-border text-white text-sm rounded-lg focus:ring-vibe-500 focus:border-vibe-500 block w-full p-3 transition-all placeholder-gray-600"
                            placeholder="e.g. Rexy"
                        />
                    </div>

                    <div>
                        <label htmlFor="species" className="block text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Species</label>
                        <input
                            type="text"
                            name="species"
                            id="species"
                            required
                            value={formData.species}
                            onChange={handleChange}
                            className="bg-dino-black border border-dino-border text-white text-sm rounded-lg focus:ring-vibe-500 focus:border-vibe-500 block w-full p-3 transition-all placeholder-gray-600"
                            placeholder="e.g. Tyrannosaurus Rex"
                        />
                    </div>

                    <div>
                        <label htmlFor="age" className="block text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Age (Years)</label>
                        <input
                            type="number"
                            name="age"
                            id="age"
                            required
                            min="0"
                            value={formData.age}
                            onChange={handleChange}
                            className="bg-dino-black border border-dino-border text-white text-sm rounded-lg focus:ring-vibe-500 focus:border-vibe-500 block w-full p-3 transition-all"
                        />
                    </div>

                    <div>
                        <label htmlFor="description" className="block text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Description</label>
                        <textarea
                            id="description"
                            name="description"
                            rows={4}
                            value={formData.description}
                            onChange={handleChange}
                            className="bg-dino-black border border-dino-border text-white text-sm rounded-lg focus:ring-vibe-500 focus:border-vibe-500 block w-full p-3 transition-all placeholder-gray-600"
                            placeholder="Tell us about this dinosaur..."
                        />
                    </div>
                </div>

                <div className="flex justify-end space-x-4 pt-4 border-t border-dino-border">
                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="btn btn-secondary"
                    >
                        <X className="h-4 w-4 mr-2" />
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={loading}
                        className="btn btn-primary px-8"
                    >
                        <Save className="h-4 w-4 mr-2" />
                        {loading ? 'Saving...' : 'Save Dinosaur'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default DinoForm;
