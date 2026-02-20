import { useState, useEffect } from 'react';
import { Button } from '@/components/core/Button';
import { Menu, X, Globe, User, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { AuthModal } from '@/components/auth/AuthModal';

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);

        // Load user from local storage
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        setIsMobileMenuOpen(false);
    };

    return (
        <nav
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
                isScrolled
                    ? 'bg-white/80 backdrop-blur-md shadow-sm py-3'
                    : 'bg-transparent py-5'
            )}
        >
            <div className="container mx-auto px-4 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2">
                    <div className="bg-primary-600 p-2 rounded-xl text-white">
                        <Globe className="h-6 w-6" />
                    </div>
                    <span className="text-xl font-heading font-bold text-slate-900">
                        Solotrip<span className="text-primary-600">.AI</span>
                    </span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8">
                    <Link
                        to="/"
                        className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors"
                    >
                        Home
                    </Link>
                    <Link
                        to="/trips"
                        className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors"
                    >
                        My Trips
                    </Link>
                    <Link
                        to="/community"
                        className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors"
                    >
                        Community
                    </Link>

                    {user ? (
                        <div className="flex items-center gap-4 border-l border-slate-200 pl-8">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 text-xs font-bold ring-2 ring-white shadow-sm">
                                    {user.name.charAt(0)}
                                </div>
                                <span className="text-sm font-bold text-slate-900">{user.name}</span>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                                title="Log Out"
                            >
                                <LogOut className="h-4 w-4" />
                            </button>
                        </div>
                    ) : (
                        <Button
                            variant="primary"
                            size="sm"
                            className="gap-2 rounded-xl"
                            onClick={() => setIsAuthModalOpen(true)}
                        >
                            <User className="h-4 w-4" />
                            Sign In
                        </Button>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden p-2 text-slate-600"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? (
                        <X className="h-6 w-6" />
                    ) : (
                        <Menu className="h-6 w-6" />
                    )}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg p-4 flex flex-col gap-4 border-t border-slate-100 animate-slide-up">
                    <Link
                        to="/"
                        className="text-base font-medium text-slate-600 px-4 py-2 hover:bg-slate-50 rounded-lg"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        Home
                    </Link>
                    <Link
                        to="/trips"
                        className="text-base font-medium text-slate-600 px-4 py-2 hover:bg-slate-50 rounded-lg"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        My Trips
                    </Link>
                    <Link
                        to="/community"
                        className="text-base font-medium text-slate-600 px-4 py-2 hover:bg-slate-50 rounded-lg"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        Community
                    </Link>

                    {user ? (
                        <div className="flex items-center justify-between px-4 py-3 bg-slate-50 rounded-2xl border border-slate-100 mt-2">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 text-sm font-bold">
                                    {user.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-slate-900 leading-none">{user.name}</p>
                                    <p className="text-[10px] text-slate-400 mt-1 uppercase font-bold tracking-wider">Active Member</p>
                                </div>
                            </div>
                            <Button variant="ghost" size="sm" onClick={handleLogout} className="text-red-500 hover:bg-red-50">
                                Logout
                            </Button>
                        </div>
                    ) : (
                        <Button
                            className="w-full gap-2 rounded-xl h-12"
                            onClick={() => {
                                setIsMobileMenuOpen(false);
                                setIsAuthModalOpen(true);
                            }}
                        >
                            <User className="h-4 w-4" />
                            Sign In
                        </Button>
                    )}
                </div>
            )}

            <AuthModal
                isOpen={isAuthModalOpen}
                onClose={() => setIsAuthModalOpen(false)}
                onSuccess={(user) => {
                    setUser(user);
                    setIsAuthModalOpen(false);
                }}
            />
        </nav>
    );
}
