import React from 'react';
import { Star } from 'lucide-react';

export default function CarCard({ car, isSelected, onClick }) {
    return (
        <div
            onClick={onClick}
            className={`group cursor-pointer bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl p-6 border transition-all duration-300 hover:transform hover:scale-105 ${isSelected ? 'border-cyan-500 shadow-lg shadow-cyan-500/20' : 'border-slate-700/50 hover:border-cyan-500/50'
                }`}
        >
            <div className="text-7xl mb-4 group-hover:scale-110 transition-transform">{car.image}</div>
            <h3 className="text-xl font-bold mb-1">{car.name}</h3>
            <p className="text-slate-400 text-sm mb-4">{car.type}</p>

            <div className="flex items-center gap-2 mb-4">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <span className="font-semibold">{car.rating}</span>
                <span className="text-slate-400 text-sm">({car.trips} trips)</span>
            </div>

            <div className="flex items-end justify-between pt-4 border-t border-slate-700">
                <div>
                    <div className="text-3xl font-bold text-cyan-400">${car.price}</div>
                    <div className="text-slate-400 text-sm">per day</div>
                </div>
                <button className="bg-cyan-500/20 hover:bg-cyan-500 px-4 py-2 rounded-lg transition-colors font-semibold text-sm">
                    Book
                </button>
            </div>
        </div>
    );
}