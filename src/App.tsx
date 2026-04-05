import { useState } from 'react';
import { 
  MapPin, 
  Clock, 
  Star, 
  Instagram, 
  Phone, 
  ChevronRight, 
  Music, 
  Users, 
  Award,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const ACADEMY_INFO = {
  name: "Pratiksha Dance Academy",
  address: "L-5, Pratiksha Nagar Rd, near Dr. Mala Garden, Pratiksha Nagar, Sion East, Sion, Mumbai, Maharashtra 400022",
  category: "Dance School",
  rating: 5.0,
  reviews: 21,
  hours: "Closes at 12 am",
  instagram: "https://instagram.com",
  maps: "https://www.google.com/maps/search/?api=1&query=2VRC+Q8+Mumbai+Maharashtra",
};

const DANCE_STYLES = [
  { name: "Bollywood", description: "High-energy fusion of traditional and modern Indian dance.", icon: Music },
  { name: "Contemporary", description: "Expressive dance that combines elements of several genres.", icon: Users },
  { name: "Hip Hop", description: "Street dance styles primarily performed to hip hop music.", icon: Award },
  { name: "Classical", description: "Traditional Indian classical dance forms with grace and precision.", icon: Star },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-zinc-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-rose-600 rounded-full flex items-center justify-center text-white font-bold text-xl">P</div>
              <span className="font-display font-bold text-xl tracking-tight text-zinc-900">Pratiksha Dance</span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#about" className="text-sm font-medium text-zinc-600 hover:text-rose-600 transition-colors">About</a>
              <a href="#classes" className="text-sm font-medium text-zinc-600 hover:text-rose-600 transition-colors">Classes</a>
              <a href="#location" className="text-sm font-medium text-zinc-600 hover:text-rose-600 transition-colors">Location</a>
              <button className="bg-rose-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-rose-700 transition-colors shadow-lg shadow-rose-200">
                Join Now
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Nav Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-20 px-4 md:hidden"
          >
            <div className="flex flex-col gap-6 text-center">
              <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-2xl font-display font-semibold">About</a>
              <a href="#classes" onClick={() => setIsMenuOpen(false)} className="text-2xl font-display font-semibold">Classes</a>
              <a href="#location" onClick={() => setIsMenuOpen(false)} className="text-2xl font-display font-semibold">Location</a>
              <button className="bg-rose-600 text-white py-4 rounded-xl text-lg font-bold">Join Now</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-grow pt-16">
        {/* Hero Section */}
        <section className="relative h-[85vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=2000" 
              alt="Dance Class" 
              className="w-full h-full object-cover brightness-[0.6]"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 bg-rose-600/90 backdrop-blur-sm px-4 py-1 rounded-full text-sm font-bold mb-6">
                <Star className="w-4 h-4 fill-current" />
                <span>5.0 RATED ACADEMY</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6">
                Dance Your Heart Out <br />
                <span className="text-rose-400">In The Heart Of Sion.</span>
              </h1>
              <p className="text-lg md:text-xl text-zinc-200 max-w-2xl mb-10 leading-relaxed">
                Join Mumbai's top-rated dance school. From Bollywood to Contemporary, 
                discover your rhythm with professional instructors in a vibrant atmosphere.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-rose-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-rose-700 transition-all transform hover:scale-105 shadow-xl shadow-rose-900/20">
                  Book Free Trial
                </button>
                <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white/20 transition-all">
                  View Schedule
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats/Quick Info */}
        <section className="py-12 bg-zinc-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex items-center gap-4 p-6 rounded-2xl bg-zinc-800/50">
                <div className="p-3 bg-rose-600 rounded-xl">
                  <Star className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold">5.0 / 5.0</div>
                  <div className="text-zinc-400 text-sm">{ACADEMY_INFO.reviews} Google Reviews</div>
                </div>
              </div>
              <div className="flex items-center gap-4 p-6 rounded-2xl bg-zinc-800/50">
                <div className="p-3 bg-rose-600 rounded-xl">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold">Open Late</div>
                  <div className="text-zinc-400 text-sm">{ACADEMY_INFO.hours}</div>
                </div>
              </div>
              <div className="flex items-center gap-4 p-6 rounded-2xl bg-zinc-800/50">
                <div className="p-3 bg-rose-600 rounded-xl">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold">Sion East</div>
                  <div className="text-zinc-400 text-sm">Near Dr. Mala Garden</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dance Styles */}
        <section id="classes" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-display font-bold text-zinc-900 mb-4">Our Dance Styles</h2>
              <p className="text-zinc-600 max-w-2xl mx-auto">
                Whether you're a beginner or an advanced dancer, we have the perfect class for you.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {DANCE_STYLES.map((style, index) => (
                <motion.div 
                  key={style.name}
                  whileHover={{ y: -10 }}
                  className="p-8 rounded-3xl bg-zinc-50 border border-zinc-100 hover:shadow-xl transition-all"
                >
                  <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center mb-6">
                    <style.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{style.name}</h3>
                  <p className="text-zinc-600 text-sm leading-relaxed mb-6">
                    {style.description}
                  </p>
                  <button className="text-rose-600 font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                    Learn More <ChevronRight className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Location Section */}
        <section id="location" className="py-24 bg-zinc-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl shadow-zinc-200 flex flex-col lg:flex-row">
              <div className="lg:w-1/2 p-12 lg:p-16">
                <h2 className="text-4xl font-display font-bold mb-8">Visit Our Studio</h2>
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Address</h4>
                      <p className="text-zinc-600 leading-relaxed">
                        {ACADEMY_INFO.address}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Hours</h4>
                      <p className="text-zinc-600">
                        Monday - Sunday <br />
                        Open until 12:00 AM
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-wrap gap-4">
                    <a 
                      href={ACADEMY_INFO.maps} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-zinc-900 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-zinc-800 transition-colors"
                    >
                      <MapPin className="w-4 h-4" /> Get Directions
                    </a>
                    <a 
                      href={ACADEMY_INFO.instagram} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="border border-zinc-200 text-zinc-900 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-zinc-50 transition-colors"
                    >
                      <Instagram className="w-4 h-4" /> Instagram
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="lg:w-1/2 h-[400px] lg:h-auto relative bg-zinc-200">
                {/* Placeholder for Map - in a real app we'd use Google Maps Embed */}
                <div className="absolute inset-0 flex items-center justify-center text-zinc-400 font-medium text-center p-8">
                  <div className="space-y-4">
                    <MapPin className="w-12 h-12 mx-auto opacity-20" />
                    <p>Interactive Map View <br /> (Sion East, Mumbai)</p>
                    <a 
                      href={ACADEMY_INFO.maps}
                      target="_blank"
                      className="text-rose-600 font-bold underline"
                    >
                      View on Google Maps
                    </a>
                  </div>
                </div>
                {/* Decorative overlay */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-4 py-2 rounded-lg shadow-sm border border-white/20 text-xs font-bold text-zinc-500">
                  2VRC+Q8 Mumbai
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-zinc-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-rose-600 rounded-full flex items-center justify-center text-white font-bold">P</div>
                <span className="font-display font-bold text-xl tracking-tight">Pratiksha Dance Academy</span>
              </div>
              <p className="text-zinc-400 max-w-md leading-relaxed">
                Empowering dancers of all ages through professional training, 
                creative expression, and a passion for movement. Join our community today.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-zinc-400 text-sm">
                <li><a href="#about" className="hover:text-rose-400 transition-colors">About Us</a></li>
                <li><a href="#classes" className="hover:text-rose-400 transition-colors">Our Classes</a></li>
                <li><a href="#location" className="hover:text-rose-400 transition-colors">Location</a></li>
                <li><a href="#" className="hover:text-rose-400 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6">Contact</h4>
              <ul className="space-y-4 text-zinc-400 text-sm">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" /> +91 (Inquiry)
                </li>
                <li className="flex items-center gap-2">
                  <Instagram className="w-4 h-4" /> @pratikshadance
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-zinc-800 text-center text-zinc-500 text-xs">
            © {new Date().getFullYear()} Pratiksha Dance Academy. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
