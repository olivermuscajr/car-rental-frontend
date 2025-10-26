import React from 'react';
import { Car, Menu, X } from 'lucide-react';

export default function NavBar({ isMenuOpen, setIsMenuOpen, scrolled }) {
    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-900/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <div className="flex items-center space-x-2">
                        <Car className="w-8 h-8 text-cyan-400" />
                        <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                            DriveElite
                        </span>
                    </div>

                    <div className="hidden md:flex items-center space-x-8">
                        <a href="#fleet" className="hover:text-cyan-400 transition-colors">Fleet</a>
                        <a href="#features" className="hover:text-cyan-400 transition-colors">Features</a>
                        <a href="#pricing" className="hover:text-cyan-400 transition-colors">Pricing</a>
                        <button className="bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-2.5 rounded-full hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 font-semibold">
                            Book Now
                        </button>
                    </div>

                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
                        {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {isMenuOpen && (
                <div className="md:hidden bg-slate-900/98 backdrop-blur-lg border-t border-slate-700">
                    <div className="px-4 py-6 space-y-4">
                        <a href="#fleet" className="block hover:text-cyan-400 transition-colors">Fleet</a>
                        <a href="#features" className="block hover:text-cyan-400 transition-colors">Features</a>
                        <a href="#pricing" className="block hover:text-cyan-400 transition-colors">Pricing</a>
                        <button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-2.5 rounded-full font-semibold">
                            Book Now
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
}