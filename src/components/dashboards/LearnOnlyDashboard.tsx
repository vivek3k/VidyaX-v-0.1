import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { BookOpen, Video, Map, ArrowRight, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { getLearningProgress } from '@/lib/storage';
import { LearningProgress } from '@/lib/types';

const skillRoadmaps = [
  { name: 'Web Development', url: 'https://roadmap.sh/full-stack', icon: '🌐' },
  { name: 'Java Developer', url: 'https://roadmap.sh/java', icon: '☕' },
  { name: 'Python Developer', url: 'https://roadmap.sh/python', icon: '🐍' },
  { name: 'Machine Learning', url: 'https://roadmap.sh/machine-learning', icon: '🤖' },
  { name: 'Frontend Developer', url: 'https://roadmap.sh/frontend', icon: '🎨' },
  { name: 'Backend Developer', url: 'https://roadmap.sh/backend', icon: '⚙️' },
];

const LearnOnlyDashboard = () => {
  const { user } = useAuth();
  const [progressData, setProgressData] = useState<LearningProgress[]>([]);

  useEffect(() => {
    if (user) {
      const progress = getLearningProgress(user.id);
      setProgressData(progress);
    }
  }, [user]);

  const getProgressForSkill = (skillName: string) => {
    const progress = progressData.find(p => p.skill === skillName);
    return progress?.progress || 0;
  };

  const averageProgress = progressData.length > 0
    ? progressData.reduce((sum, p) => sum + p.progress, 0) / progressData.length
    : 0;

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Learning Hub</h1>
        <p className="text-muted-foreground">Track your progress and access quality learning resources</p>
      </div>

      {/* Overall Progress */}
      <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Your Learning Progress
          </CardTitle>
          <CardDescription>
            Overall progress across all skills you're learning
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold">{Math.round(averageProgress)}%</span>
            <span className="text-sm text-muted-foreground">
              {progressData.length} skill{progressData.length !== 1 ? 's' : ''} in progress
            </span>
          </div>
          <Progress value={averageProgress} className="h-2" />
        </CardContent>
      </Card>

      {/* Upgrade CTA */}
      <Card className="border-secondary/20 bg-gradient-to-br from-secondary/5 to-transparent">
        <CardHeader>
          <CardTitle>Ready to Exchange Skills?</CardTitle>
          <CardDescription>
            Upgrade your account to start exchanging skills with other learners
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Link to="/profile">
            <Button className="bg-gradient-primary hover:opacity-90">
              Upgrade Account
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </CardContent>
      </Card>

      {/* Learning Roadmaps */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Learning Roadmaps</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillRoadmaps.map((roadmap) => {
            const progress = getProgressForSkill(roadmap.name);
            return (
              <Card key={roadmap.name} className="hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-3xl mb-2">{roadmap.icon}</div>
                      <CardTitle className="text-lg">{roadmap.name}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {progress > 0 && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium">{progress}%</span>
                      </div>
                      <Progress value={progress} className="h-1.5" />
                    </div>
                  )}
                  <a href={roadmap.url} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="w-full">
                      <Map className="w-4 h-4 mr-2" />
                      View Roadmap
                    </Button>
                  </a>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Quick Access */}
      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <div className="w-12 h-12 bg-gradient-secondary rounded-lg flex items-center justify-center mb-2">
              <Video className="w-6 h-6 text-accent-foreground" />
            </div>
            <CardTitle>Video Resources</CardTitle>
            <CardDescription>Curated courses and tutorials</CardDescription>
          </CardHeader>
          <CardContent>
            <Link to="/learn">
              <Button variant="outline" className="w-full">Browse Videos</Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="w-12 h-12 bg-gradient-success rounded-lg flex items-center justify-center mb-2">
              <BookOpen className="w-6 h-6 text-success-foreground" />
            </div>
            <CardTitle>Learning Materials</CardTitle>
            <CardDescription>PDFs, articles, and documentation</CardDescription>
          </CardHeader>
          <CardContent>
            <Link to="/learn">
              <Button variant="outline" className="w-full">Explore Resources</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LearnOnlyDashboard;
