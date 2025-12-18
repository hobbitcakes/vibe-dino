import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const DinoCard = ({ dino }) => {
    return (
        <div className="card hover:border-vibe-500/50 hover:shadow-vibe-600/10 transition-all duration-300 group">
            <div className="p-6">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="text-lg font-bold text-white group-hover:text-vibe-400 transition-colors">{dino.name}</h3>
                        <p className="text-sm text-vibe-500 font-medium">{dino.species}</p>
                    </div>
                    <span className="inline-flex items-center rounded-full bg-vibe-500/10 px-2.5 py-0.5 text-xs font-medium text-vibe-400 border border-vibe-500/20">
                        Age: {dino.age}
                    </span>
                </div>
                <p className="mt-4 text-sm text-gray-400 line-clamp-3 leading-relaxed">
                    {dino.description || "No description available."}
                </p>
                <div className="mt-6">
                    <Link
                        to={`/dinos/${dino.id}`}
                        className="inline-flex items-center text-sm font-semibold text-vibe-500 hover:text-vibe-400 transition-colors"
                    >
                        View Details
                        <ArrowRight className="ml-1 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default DinoCard;
