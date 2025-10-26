import React, { useState } from 'react';
import CarCard from './CarCard';

const carsData = [
    { name: 'Tesla Model 3', type: 'Electric Sedan', price: '89', image: '🚗', rating: 4.9, trips: 2400 },
    { name: 'BMW X5', type: 'Luxury SUV', price: '129', image: '🚙', rating: 4.8, trips: 1800 },
    { name: 'Porsche 911', type: 'Sports Coupe', price: '199', image: '🏎️', rating: 5.0, trips: 950 },
    { name: 'Mercedes S-Class', type: 'Executive Sedan', price: '149', image: '🚘', rating: 4.9, trips: 1600 }
];

export default function Fleet() {
    const [selectedCar, setSelectedCar] = useState(0);

    return (
        <section id="fleet" className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl sm:text-5xl font-bold mb-4">Our Premium Fleet</h2>
                    <p className="text-xl text-slate-400">Choose from our collection of luxury vehicles</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {carsData.map((car, i) => (
                        <CarCard
                            key={i}
                            car={car}
                            isSelected={selectedCar === i}
                            onClick={() => setSelectedCar(i)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}