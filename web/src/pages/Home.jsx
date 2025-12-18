import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Sparkles } from 'lucide-react';
import { getDinos, generateDino } from '../services/api';
import DinoCard from '../components/DinoCard';
import CSVUpload from '../components/CSVUpload';

const Home = () => {
    const [dinos, setDinos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [generating, setGenerating] = useState(false);

    const fetchDinos = async () => {
        try {
            const data = await getDinos();
            setDinos(data || []);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch dinosaurs.');
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDinos();
    }, []);

    const handleGenerate = async () => {
        setGenerating(true);
        try {
            await generateDino();
            await fetchDinos();
        } catch (err) {
            console.error('Failed to generate dinosaur:', err);
            alert('Failed to generate dinosaur.');
        } finally {
            setGenerating(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-vibe-600"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
                {error}
            </div>
        );
    }

    return (
        <div>
            <div className="sm:flex sm:items-center">
                <div className="sm:flex-auto">
                    <h1 className="text-3xl font-extrabold text-white tracking-tight">Dinosaurs</h1>
                    <p className="mt-2 text-sm text-gray-400">
                        A list of all the dinosaurs in our park.
                    </p>
                </div>
                <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none flex gap-3">
                    <button
                        onClick={handleGenerate}
                        disabled={generating}
                        className="btn btn-secondary"
                    >
                        <Sparkles className={`h-4 w-4 mr-2 ${generating ? 'animate-pulse' : ''}`} />
                        {generating ? 'Generating...' : 'Auto-generate'}
                    </button>
                    <Link
                        to="/add"
                        className="btn btn-primary"
                    >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Dinosaur
                    </Link>
                </div>
            </div>

            <CSVUpload onUploadSuccess={fetchDinos} />

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {dinos.map((dino) => (
                    <DinoCard key={dino.id} dino={dino} />
                ))}
                {dinos.length === 0 && (
                    <div className="col-span-full text-center py-12 bg-dino-card rounded-xl border border-dino-border border-dashed">
                        <p className="text-gray-500">No dinosaurs found. Start by adding one!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
