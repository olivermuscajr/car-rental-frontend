import React from 'react';
import { ChevronRight } from 'lucide-react';

export default function CTA() {
    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
                <div className="relative bg-gradient-to-r from-cyan-600 to-blue-700 rounded-3xl p-12 md:p-16 overflow-hidden">
                    <div className="relative z-10 text-center space-y-6">
                        <h2 className="text-4xl md:text-5xl font-bold">Ready to Hit the Road?</h2>
                        <p className="text-xl text-cyan-50 max-w-2xl mx-auto">
                            Join thousands of satisfied customers and experience the joy of driving premium vehicles
                        </p>
                        <button className="bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-slate-100 transition-colors inline-flex items-center">
                            Start Your Journey
                            <ChevronRight className="ml-2 w-5 h-5" />
                        </button>
                    </div>
                    <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-900/30 rounded-full blur-3xl"></div>
                </div>
            </div>
        </section>
    );
}
