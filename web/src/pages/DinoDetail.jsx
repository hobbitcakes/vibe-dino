import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit, Trash2 } from 'lucide-react';
import { getDino, deleteDino } from '../services/api';

const DinoDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [dino, setDino] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDino = async () => {
            try {
                const data = await getDino(id);
                setDino(data);
            } catch (err) {
                setError('Failed to load dinosaur details.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchDino();
    }, [id]);

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete this dinosaur?')) {
            try {
                await deleteDino(id);
                navigate('/');
            } catch (err) {
                console.error('Failed to delete dinosaur:', err);
                alert('Failed to delete dinosaur.');
            }
        }
    };

    if (loading) return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-vibe-600"></div></div>;
    if (error) return <div className="text-center py-12 text-red-600">{error}</div>;
    if (!dino) return <div className="text-center py-12">Dinosaur not found.</div>;

    return (
        <div>
            <div className="mb-6">
                <Link to="/" className="inline-flex items-center text-sm text-gray-400 hover:text-white transition-colors">
                    <ArrowLeft className="h-4 w-4 mr-1" />
                    Back to Dashboard
                </Link>
            </div>

            <div className="bg-dino-card shadow-2xl rounded-2xl border border-dino-border overflow-hidden">
                <div className="px-6 py-8 sm:px-8 flex justify-between items-center bg-gradient-to-b from-white/[0.02] to-transparent">
                    <div>
                        <h3 className="text-3xl font-extrabold text-white tracking-tight">{dino.name}</h3>
                        <p className="mt-1 text-sm font-medium text-vibe-500">{dino.species}</p>
                    </div>
                    <div className="flex space-x-3">
                        <Link
                            to={`/dinos/${id}/edit`}
                            className="btn btn-secondary"
                        >
                            <Edit className="h-4 w-4 mr-2" />
                            Edit
                        </Link>
                        <button
                            onClick={handleDelete}
                            className="btn bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white border border-red-500/20 transition-all"
                        >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                        </button>
                    </div>
                </div>
                <div className="border-t border-dino-border px-6 py-8 sm:px-8">
                    <dl className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2">
                        <div className="sm:col-span-1">
                            <dt className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Age</dt>
                            <dd className="mt-1 text-lg text-gray-200">{dino.age} years</dd>
                        </div>
                        <div className="sm:col-span-2">
                            <dt className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Description</dt>
                            <dd className="mt-2 text-base text-gray-300 leading-relaxed whitespace-pre-wrap bg-dino-black/50 p-4 rounded-lg border border-dino-border">
                                {dino.description || "No description provided."}
                            </dd>
                        </div>
                    </dl>
                </div>
            </div>
        </div>
    );
};

export default DinoDetail;
