import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { Tent } from 'lucide-react';

const Layout = () => {
    return (
        <div className="min-h-screen flex flex-col bg-dino-black">
            <header className="bg-dino-black/80 backdrop-blur-md border-b border-dino-border sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex">
                            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
                                <Tent className="h-8 w-8 text-vibe-500" />
                                <span className="text-xl font-bold text-white tracking-tight">Vibe Dino</span>
                            </Link>
                            <nav className="ml-8 flex space-x-8">
                                <Link
                                    to="/"
                                    className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-400 hover:text-white hover:border-vibe-500 transition-colors"
                                >
                                    Dashboard
                                </Link>
                                <Link
                                    to="/add"
                                    className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-400 hover:text-white hover:border-vibe-500 transition-colors"
                                >
                                    Add Dino
                                </Link>
                            </nav>
                        </div>
                    </div>
                </div>
            </header>

            <main className="flex-1 py-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Outlet />
                </div>
            </main>

            <footer className="bg-dino-black border-t border-dino-border mt-auto">
                <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                    <p className="text-center text-sm text-gray-500">
                        &copy; {new Date().getFullYear()} Vibe Dino. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
