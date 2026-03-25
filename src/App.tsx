/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import { 
  ShoppingBag, 
  MapPin, 
  ChevronRight, 
  Instagram, 
  Twitter, 
  Facebook, 
  Zap, 
  Star, 
  ArrowRight,
  Menu,
  X
} from "lucide-react";
import { useState, useRef } from "react";

const PRODUCTS = [
  {
    id: 1,
    name: "Original Drip",
    tagline: "The 23-flavor masterpiece.",
    color: "from-brand-primary to-blue-600",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=400",
    price: "$2.99"
  },
  {
    id: 2,
    name: "Neon Cherry",
    tagline: "Electric tartness for the bold.",
    color: "from-brand-secondary to-pink-600",
    image: "https://images.unsplash.com/photo-1543253687-c931c8e01820?auto=format&fit=crop&q=80&w=400",
    price: "$3.49"
  },
  {
    id: 3,
    name: "Midnight Vanilla",
    tagline: "Smooth, dark, and mysterious.",
    color: "from-purple-600 to-indigo-900",
    image: "https://images.unsplash.com/photo-1527960669566-f882ba85a4c6?auto=format&fit=crop&q=80&w=400",
    price: "$3.49"
  }
];

const REVIEWS = [
  { name: "Alex Z.", text: "The only drink that keeps up with my energy. Neon Cherry is a vibe.", rating: 5 },
  { name: "Sarah K.", text: "Finally, a flavor that isn't just 'sweet'. It's complex.", rating: 5 },
  { name: "Marcus T.", text: "Drip is my daily ritual. The Midnight Vanilla is insane.", rating: 4 },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [quizStep, setQuizStep] = useState(0);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);

  return (
    <div ref={containerRef} className="relative overflow-hidden selection:bg-brand-primary selection:text-brand-dark">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-brand-dark/80 backdrop-blur-lg border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="text-brand-primary fill-brand-primary" />
            <span className="font-display text-2xl tracking-tighter">DRIP</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold uppercase tracking-widest">
            <a href="#products" className="hover:text-brand-primary transition-colors">Products</a>
            <a href="#about" className="hover:text-brand-primary transition-colors">About</a>
            <a href="#campaigns" className="hover:text-brand-primary transition-colors">Campaigns</a>
            <a href="#locator" className="hover:text-brand-primary transition-colors">Find Us</a>
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden sm:flex items-center gap-2 bg-brand-primary text-brand-dark px-6 py-2 rounded-full font-bold hover:scale-105 transition-transform active:scale-95">
              <ShoppingBag size={18} />
              SHOP NOW
            </button>
            <button 
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-0 z-40 bg-brand-dark pt-24 px-6 flex flex-col gap-8 text-3xl font-display"
        >
          <a href="#products" onClick={() => setIsMenuOpen(false)}>PRODUCTS</a>
          <a href="#about" onClick={() => setIsMenuOpen(false)}>ABOUT</a>
          <a href="#campaigns" onClick={() => setIsMenuOpen(false)}>CAMPAIGNS</a>
          <a href="#locator" onClick={() => setIsMenuOpen(false)}>FIND US</a>
          <button className="w-full bg-brand-primary text-brand-dark py-4 rounded-2xl font-bold text-xl">
            SHOP NOW
          </button>
        </motion.div>
      )}

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        <motion.div 
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="relative z-10 text-center px-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block mb-6 px-4 py-1 rounded-full border border-brand-primary/30 bg-brand-primary/10 text-brand-primary text-xs font-bold tracking-[0.2em] uppercase"
          >
            The New Standard of Flavor
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-7xl md:text-[12rem] leading-[0.85] mb-8"
          >
            DRIP <br /> <span className="text-brand-primary text-glow">DIFFERENT</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="max-w-xl mx-auto text-gray-400 text-lg md:text-xl mb-10 font-medium"
          >
            Unconventional, bold, and unapologetically unique. 23 flavors, one mission: to break the ordinary.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button className="w-full sm:w-auto bg-brand-primary text-brand-dark px-10 py-5 rounded-full font-black text-lg hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all">
              EXPLORE FLAVORS
            </button>
            <button className="w-full sm:w-auto bg-white/5 hover:bg-white/10 px-10 py-5 rounded-full font-black text-lg border border-white/10 transition-all">
              FIND A STORE
            </button>
          </motion.div>
        </motion.div>

        {/* Background Elements */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-primary/20 blur-[120px] rounded-full" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-brand-secondary/20 blur-[120px] rounded-full" />
        </div>
      </section>

      {/* Product Highlight */}
      <section id="products" className="py-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-7xl mb-6">CHOOSE YOUR <br /> <span className="text-brand-secondary">VIBE</span></h2>
            <p className="text-gray-400 text-lg">Every can is a curated experience. From the classic complexity of Original to the electric shock of Neon Cherry.</p>
          </div>
          <button className="group flex items-center gap-2 text-brand-primary font-bold tracking-widest uppercase text-sm">
            View All Flavors <ChevronRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRODUCTS.map((product, idx) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative h-[600px] rounded-[2rem] overflow-hidden bg-white/5 border border-white/10"
            >
              <img 
                src={product.image} 
                alt={product.name}
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${product.color} opacity-40 group-hover:opacity-60 transition-opacity`} />
              
              <div className="absolute inset-0 p-10 flex flex-col justify-end">
                <span className="text-xs font-bold tracking-widest uppercase mb-2 opacity-70">Premium Series</span>
                <h3 className="text-4xl mb-2">{product.name}</h3>
                <p className="text-white/80 mb-8 font-medium">{product.tagline}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-display">{product.price}</span>
                  <button className="bg-white text-brand-dark p-4 rounded-full hover:scale-110 transition-transform">
                    <ShoppingBag size={24} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Brand Story */}
      <section id="about" className="py-32 bg-white/5 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="aspect-square rounded-[3rem] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=800" 
                alt="Brand Story"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-brand-primary rounded-full flex items-center justify-center p-8 text-brand-dark text-center font-display text-2xl leading-tight rotate-12">
              ESTABLISHED IN THE FUTURE
            </div>
          </div>
          
          <div>
            <h2 className="text-5xl md:text-7xl mb-8">NOT FOR <br /> EVERYONE. <br /> <span className="text-brand-primary">JUST FOR YOU.</span></h2>
            <p className="text-gray-400 text-xl mb-8 leading-relaxed">
              We didn't set out to make another soda. We set out to make a statement. DRIP is for the misfits, the creators, and the ones who refuse to settle for the bland.
            </p>
            <div className="grid grid-cols-2 gap-8 mb-10">
              <div>
                <div className="text-4xl font-display text-brand-primary mb-2">23</div>
                <div className="text-sm font-bold tracking-widest uppercase opacity-50">Unique Flavors</div>
              </div>
              <div>
                <div className="text-4xl font-display text-brand-primary mb-2">0</div>
                <div className="text-sm font-bold tracking-widest uppercase opacity-50">Compromises</div>
              </div>
            </div>
            <button className="flex items-center gap-3 bg-white text-brand-dark px-8 py-4 rounded-full font-bold hover:bg-brand-primary transition-colors">
              OUR MANIFESTO <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Quiz Section */}
      <section className="py-32 px-6 max-w-5xl mx-auto text-center">
        <div className="bg-glass p-12 md:p-20 rounded-[3rem] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-primary animate-pulse" />
          
          <h2 className="text-4xl md:text-6xl mb-6">FIND YOUR <br /> <span className="text-brand-primary">DRIP SOULMATE</span></h2>
          <p className="text-gray-400 mb-12 max-w-lg mx-auto">Answer 3 questions and we'll tell you which flavor matches your current energy.</p>

          <div className="min-h-[200px] flex flex-col items-center justify-center">
            {quizStep === 0 ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <p className="text-2xl mb-8 font-semibold">How's your current energy level?</p>
                <div className="flex flex-wrap justify-center gap-4">
                  {["Low & Chill", "Vibrant & Social", "Hyper & Productive"].map((opt) => (
                    <button 
                      key={opt}
                      onClick={() => setQuizStep(1)}
                      className="px-8 py-3 rounded-full border border-white/20 hover:border-brand-primary hover:text-brand-primary transition-all font-bold"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : quizStep === 1 ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <p className="text-2xl mb-8 font-semibold">What's your preferred vibe?</p>
                <div className="flex flex-wrap justify-center gap-4">
                  {["Neon City Lights", "Dark Jazz Club", "Sunny Beach Party"].map((opt) => (
                    <button 
                      key={opt}
                      onClick={() => setQuizStep(2)}
                      className="px-8 py-3 rounded-full border border-white/20 hover:border-brand-primary hover:text-brand-primary transition-all font-bold"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                <div className="text-brand-primary text-sm font-bold tracking-widest uppercase mb-4">Your Match:</div>
                <h3 className="text-5xl mb-6">NEON CHERRY</h3>
                <button 
                  onClick={() => setQuizStep(0)}
                  className="text-white/50 underline text-sm hover:text-white"
                >
                  Retake Quiz
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-7xl mb-4">LOVED BY <span className="text-brand-secondary">MILLIONS</span></h2>
            <div className="flex items-center justify-center gap-1 text-brand-primary">
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <span className="ml-2 text-white font-bold">4.9/5 Average Rating</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((review, idx) => (
              <div key={idx} className="bg-white/5 p-10 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
                <p className="text-lg italic mb-6">"{review.text}"</p>
                <div className="font-bold text-brand-primary">— {review.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Store Locator CTA */}
      <section id="locator" className="py-20 px-6">
        <div className="max-w-7xl mx-auto bg-brand-primary rounded-[3rem] p-12 md:p-20 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="text-brand-dark">
            <h2 className="text-5xl md:text-7xl mb-6">GRAB A CAN <br /> NEAR YOU</h2>
            <p className="text-brand-dark/70 text-xl font-medium max-w-md">Available in over 50,000 locations worldwide. Find your nearest DRIP station.</p>
          </div>
          <div className="w-full md:w-auto flex flex-col gap-4">
            <div className="relative">
              <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-dark/50" />
              <input 
                type="text" 
                placeholder="Enter Zip Code" 
                className="w-full md:w-80 bg-white/20 border-2 border-brand-dark/10 rounded-full py-5 pl-14 pr-6 placeholder:text-brand-dark/40 text-brand-dark font-bold focus:outline-none focus:border-brand-dark/30"
              />
            </div>
            <button className="bg-brand-dark text-white py-5 rounded-full font-black text-lg hover:scale-105 transition-transform active:scale-95">
              SEARCH STORES
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-dark pt-32 pb-10 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-8">
                <Zap className="text-brand-primary fill-brand-primary" />
                <span className="font-display text-3xl tracking-tighter">DRIP</span>
              </div>
              <p className="text-gray-500 max-w-sm mb-8">
                The unconventional beverage brand for those who dare to be different. 23 flavors of pure attitude.
              </p>
              <div className="flex items-center gap-6">
                <a href="#" className="text-gray-400 hover:text-brand-primary transition-colors"><Instagram /></a>
                <a href="#" className="text-gray-400 hover:text-brand-primary transition-colors"><Twitter /></a>
                <a href="#" className="text-gray-400 hover:text-brand-primary transition-colors"><Facebook /></a>
              </div>
            </div>
            
            <div>
              <h4 className="text-white mb-6 tracking-widest text-sm">EXPLORE</h4>
              <ul className="flex flex-col gap-4 text-gray-500 font-medium">
                <li><a href="#" className="hover:text-white transition-colors">All Flavors</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Limited Editions</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Merch Store</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Drip Rewards</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white mb-6 tracking-widest text-sm">SUPPORT</h4>
              <ul className="flex flex-col gap-4 text-gray-500 font-medium">
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Store Locator</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between pt-10 border-t border-white/5 gap-6">
            <div className="text-gray-600 text-sm">
              © 2026 DRIP BEVERAGE CO. ALL RIGHTS RESERVED.
            </div>
            <div className="flex items-center gap-8 text-gray-600 text-xs font-bold tracking-widest">
              <span>DESIGNED FOR THE BOLD</span>
              <span>STAY UNCONVENTIONAL</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
