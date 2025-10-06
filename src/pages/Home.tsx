import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Users, BookOpen, Briefcase, Star } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-primary opacity-10" />
        <div className="container mx-auto px-4 py-20 relative">
          <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold">
              Welcome to{' '}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                VidyaX
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A revolutionary platform connecting learners, skill exchangers, and job seekers.
              Exchange skills, access quality learning resources, and discover opportunities.
            </p>
            <div className="flex gap-4 justify-center pt-4">
              <Link to="/auth?mode=signup">
                <Button size="lg" className="bg-gradient-primary hover:opacity-90 shadow-glow">
                  Get Started
                </Button>
              </Link>
              <Link to="/auth?mode=login">
                <Button size="lg" variant="outline">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary/20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">
            Choose Your Path
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-2">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold">Skill Exchange</h3>
                <p className="text-muted-foreground">
                  Connect with others to exchange skills, learn from each other, and grow together.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-2">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 bg-gradient-secondary rounded-lg flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-semibold">Learn</h3>
                <p className="text-muted-foreground">
                  Access curated learning resources across multiple domains. Upgrade to exchange skills later.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-2">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 bg-gradient-success rounded-lg flex items-center justify-center">
                  <Briefcase className="w-6 h-6 text-success-foreground" />
                </div>
                <h3 className="text-xl font-semibold">Hire Talent</h3>
                <p className="text-muted-foreground">
                  Post job opportunities and find skilled candidates for your startup or company.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-2">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <Star className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold">Admin</h3>
                <p className="text-muted-foreground">
                  Manage the platform, moderate content, and ensure quality experiences for all users.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-4xl font-bold">Ready to Start Your Journey?</h2>
            <p className="text-xl text-muted-foreground">
              Join VidyaX today and unlock endless possibilities for learning and growth.
            </p>
            <Link to="/auth?mode=signup">
              <Button size="lg" className="bg-gradient-primary hover:opacity-90 shadow-glow">
                Create Your Account
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
