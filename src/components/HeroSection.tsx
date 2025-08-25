import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import heroImage from '@/assets/hero-banner.jpg';

export const HeroSection = () => {
  return (
    <section 
      className="relative overflow-hidden py-20 px-4 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `linear-gradient(135deg, hsl(245 58% 51% / 0.9), hsl(285 85% 70% / 0.8)), url(${heroImage})`
      }}
    >
      <div className="container mx-auto text-center relative z-10">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium border border-white/20 text-white">
            <Sparkles className="h-4 w-4 text-accent-glow" />
            New Collection Available
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            Premium Tech
            <span className="block text-accent-glow">
              For Everyone
            </span>
          </h1>
          
          <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
            Discover cutting-edge technology products designed to enhance your digital lifestyle. 
            From premium audio to smart devices, find everything you need.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-white text-primary hover:bg-white/90 shadow-button transition-all duration-200 transform hover:scale-105 px-8 py-3 text-lg font-semibold"
            >
              Shop Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-2 border-white/40 text-white hover:border-white hover:bg-white/10 backdrop-blur-sm px-8 py-3 text-lg font-semibold"
            >
              Explore Categories
            </Button>
          </div>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-white/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
    </section>
  );
};