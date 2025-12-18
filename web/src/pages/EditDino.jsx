import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DinoForm from '../components/DinoForm';
import { getDino, updateDino } from '../services/api';

const EditDino = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [dino, setDino] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDino = async () => {
            try {
                const data = await getDino(id);
                setDino(data);
            } catch (error) {
                console.error('Failed to fetch dinosaur:', error);
                alert('Failed to load dinosaur details.');
                navigate('/');
            } finally {
                setLoading(false);
            }
        };

        fetchDino();
    }, [id, navigate]);

    const handleSubmit = async (dinoData) => {
        await updateDino(id, dinoData);
        navigate(`/dinos/${id}`);
    };

    if (loading) return <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-vibe-600"></div></div>;

    return (
        <DinoForm
            title={`Edit ${dino?.name}`}
            initialData={dino}
            onSubmit={handleSubmit}
        />
    );
};

export default EditDino;
