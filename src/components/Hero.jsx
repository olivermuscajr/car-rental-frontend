import React from 'react';
import { ChevronRight } from 'lucide-react';
import BookingForm from './BookingForm';

export default function Hero() {
    return (
        <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8 animate-fade-in">
                        <div className="inline-block">
                            <span className="bg-cyan-500/10 text-cyan-400 px-4 py-2 rounded-full text-sm font-semibold border border-cyan-500/20">
                                Premium Car Rental Service
                            </span>
                        </div>

                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                            Drive Your
                            <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                                Dream Car
                            </span>
                            Today
                        </h1>

                        <p className="text-xl text-slate-300 leading-relaxed">
                            Experience luxury and freedom with our premium fleet. From electric sedans to exotic sports cars, find your perfect ride.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <button className="group bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 flex items-center justify-center">
                                Explore Fleet
                                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button className="px-8 py-4 rounded-full text-lg font-semibold border-2 border-slate-600 hover:border-cyan-500 hover:bg-cyan-500/10 transition-all duration-300">
                                Learn More
                            </button>
                        </div>

                        <div className="flex gap-8 pt-4">
                            <div>
                                <div className="text-3xl font-bold text-cyan-400">500+</div>
                                <div className="text-slate-400">Premium Cars</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-cyan-400">50K+</div>
                                <div className="text-slate-400">Happy Customers</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-cyan-400">4.9</div>
                                <div className="text-slate-400">Average Rating</div>
                            </div>
                        </div>
                    </div>

                    <BookingForm />
                </div>
            </div>
        </section>
    );
}