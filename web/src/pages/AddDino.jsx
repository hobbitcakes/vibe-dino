import React from 'react';
import { useNavigate } from 'react-router-dom';
import DinoForm from '../components/DinoForm';
import { createDino } from '../services/api';

const AddDino = () => {
    const navigate = useNavigate();

    const handleSubmit = async (dinoData) => {
        await createDino(dinoData);
        navigate('/');
    };

    return (
        <DinoForm
            title="Add New Dinosaur"
            onSubmit={handleSubmit}
        />
    );
};

export default AddDino;
