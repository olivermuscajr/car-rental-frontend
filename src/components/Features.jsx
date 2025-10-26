import React from 'react';
import { Shield, Clock, Star, MapPin } from 'lucide-react';

const featuresData = [
    { icon: Shield, title: 'Fully Insured', desc: 'Comprehensive coverage on all vehicles' },
    { icon: Clock, title: '24/7 Support', desc: 'Round-the-clock customer assistance' },
    { icon: Star, title: 'Premium Fleet', desc: 'Newest models, meticulously maintained' },
    { icon: MapPin, title: 'Multiple Locations', desc: 'Pick up and drop off anywhere' }
];

export default function Features() {
    return (
        <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl sm:text-5xl font-bold mb-4">Why Choose DriveElite</h2>
                    <p className="text-xl text-slate-400">Premium service, unbeatable experience</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {featuresData.map((feature, i) => (
                        <FeatureCard key={i} feature={feature} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function FeatureCard({ feature }) {
    const Icon = feature.icon;

    return (
        <div className="group bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl p-8 border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:transform hover:scale-105">
            <div className="bg-gradient-to-br from-cyan-500/20 to-blue-600/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Icon className="w-8 h-8 text-cyan-400" />
            </div>
            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
            <p className="text-slate-400">{feature.desc}</p>
        </div>
    );
}
