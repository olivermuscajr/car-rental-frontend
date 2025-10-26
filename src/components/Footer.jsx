import React from 'react';
import { Car } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="border-t border-slate-800 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                            <Car className="w-6 h-6 text-cyan-400" />
                            <span className="text-xl font-bold">DriveElite</span>
                        </div>
                        <p className="text-slate-400 text-sm">Premium car rental service for the modern traveler.</p>
                    </div>

                    <FooterColumn title="Company" links={['About Us', 'Careers', 'Press']} />
                    <FooterColumn title="Support" links={['Help Center', 'Contact Us', 'FAQs']} />
                    <FooterColumn title="Legal" links={['Privacy Policy', 'Terms of Service', 'Cookie Policy']} />
                </div>

                <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
                    <p>&copy; 2025 DriveElite. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}

function FooterColumn({ title, links }) {
    return (
        <div>
            <h4 className="font-bold mb-4">{title}</h4>
            <div className="space-y-2 text-slate-400">
                {links.map((link, i) => (
                    <div key={i} className="hover:text-cyan-400 cursor-pointer transition-colors">
                        {link}
                    </div>
                ))}
            </div>
        </div>
    );
}