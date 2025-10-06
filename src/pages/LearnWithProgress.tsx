import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ExternalLink, FileText, Video, Map } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';
import { saveLearningProgress, getLearningProgress } from '@/lib/storage';
import { useToast } from '@/hooks/use-toast';

const learningCategories = [
  {
    name: 'Programming',
    subcategories: [
      {
        name: 'Java',
        resources: [
          { type: 'video', title: 'Java Full Course by Bro Code', url: 'https://www.youtube.com/watch?v=xk4_1vDrzzo' },
          { type: 'roadmap', title: 'Java Developer Roadmap', url: 'https://roadmap.sh/java' },
          { type: 'pdf', title: 'Oracle Java Docs', url: 'https://docs.oracle.com/javase/tutorial/' },
          { type: 'pdf', title: 'Java Tutorial - GeeksforGeeks', url: 'https://www.geeksforgeeks.org/java/' },
        ]
      },
      {
        name: 'Python',
        resources: [
          { type: 'video', title: 'Python Full Course by freeCodeCamp', url: 'https://www.youtube.com/watch?v=rfscVS0vtbw' },
          { type: 'roadmap', title: 'Python Developer Roadmap', url: 'https://roadmap.sh/python' },
          { type: 'pdf', title: 'Python.org Official Docs', url: 'https://docs.python.org/3/tutorial/' },
          { type: 'pdf', title: 'Python - GeeksforGeeks', url: 'https://www.geeksforgeeks.org/python-programming-language/' },
        ]
      },
      {
        name: 'C Programming',
        resources: [
          { type: 'video', title: 'C Programming Tutorial', url: 'https://www.youtube.com/watch?v=KJgsSFOSQv0' },
          { type: 'pdf', title: 'C Programming - GeeksforGeeks', url: 'https://www.geeksforgeeks.org/c-programming-language/' },
        ]
      },
    ]
  },
  {
    name: 'Web Development',
    subcategories: [
      {
        name: 'HTML/CSS/JavaScript',
        resources: [
          { type: 'video', title: 'Traversy Media - Web Dev', url: 'https://www.youtube.com/@TraversyMedia' },
          { type: 'pdf', title: 'W3Schools', url: 'https://www.w3schools.com/' },
          { type: 'pdf', title: 'freeCodeCamp', url: 'https://www.freecodecamp.org/' },
          { type: 'roadmap', title: 'Frontend Developer Roadmap', url: 'https://roadmap.sh/frontend' },
        ]
      },
      {
        name: 'Full Stack',
        resources: [
          { type: 'roadmap', title: 'Full Stack Roadmap', url: 'https://roadmap.sh/full-stack' },
          { type: 'roadmap', title: 'Backend Developer Roadmap', url: 'https://roadmap.sh/backend' },
        ]
      },
    ]
  },
  {
    name: 'Data Science & ML',
    subcategories: [
      {
        name: 'Machine Learning',
        resources: [
          { type: 'video', title: 'ML Course by freeCodeCamp', url: 'https://www.youtube.com/watch?v=Gv9_4yMHFhI' },
          { type: 'roadmap', title: 'Machine Learning Roadmap', url: 'https://roadmap.sh/machine-learning' },
          { type: 'pdf', title: 'Scikit-learn Guide', url: 'https://scikit-learn.org/stable/user_guide.html' },
        ]
      },
      {
        name: 'Data Structures & Algorithms',
        resources: [
          { type: 'video', title: 'NeetCode YouTube', url: 'https://www.youtube.com/@NeetCode' },
          { type: 'pdf', title: 'LeetCode Practice', url: 'https://leetcode.com/' },
          { type: 'pdf', title: 'GeeksforGeeks DSA', url: 'https://www.geeksforgeeks.org/data-structures/' },
        ]
      },
    ]
  },
  {
    name: 'Creative Arts',
    subcategories: [
      {
        name: 'Photography',
        resources: [
          { type: 'video', title: 'Photography Basics', url: 'https://www.youtube.com/watch?v=V7z7BAZdt2M' },
          { type: 'pdf', title: 'Photography Fundamentals', url: 'https://www.adobe.com/creativecloud/photography/discover/photography-basics.html' },
        ]
      },
      {
        name: 'Music',
        resources: [
          { type: 'video', title: 'Music Theory Basics', url: 'https://www.youtube.com/watch?v=rgaTLrZGlk0' },
        ]
      },
      {
        name: 'Art & Design',
        resources: [
          { type: 'video', title: 'Digital Art Tutorial', url: 'https://www.youtube.com/watch?v=iwRNeZUfXyI' },
        ]
      },
    ]
  },
  {
    name: 'Languages',
    subcategories: [
      {
        name: 'French',
        resources: [
          { type: 'video', title: 'Learn French', url: 'https://www.youtube.com/watch?v=EgWQ5HygGHY' },
          { type: 'pdf', title: 'Duolingo French', url: 'https://www.duolingo.com/course/fr/en/Learn-French' },
        ]
      },
      {
        name: 'English',
        resources: [
          { type: 'video', title: 'English Grammar', url: 'https://www.youtube.com/watch?v=cNMIEIYBU6A' },
        ]
      },
    ]
  },
  {
    name: 'Lifestyle',
    subcategories: [
      {
        name: 'Cooking',
        resources: [
          { type: 'video', title: 'Cooking Basics', url: 'https://www.youtube.com/watch?v=MNctsEFTHfI' },
          { type: 'pdf', title: 'Cooking Essentials', url: 'https://www.allrecipes.com/article/basic-cooking-skills/' },
        ]
      },
      {
        name: 'Fitness & Health',
        resources: [
          { type: 'video', title: 'Fitness Guide', url: 'https://www.youtube.com/watch?v=enYITYwvPAQ' },
          { type: 'pdf', title: 'Fitness Resources', url: 'https://www.nerdfitness.com/blog/' },
        ]
      },
    ]
  },
];

const LearnWithProgress = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState(learningCategories[0]);
  const [skillProgress, setSkillProgress] = useState<{ [key: string]: number }>({});

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  const handleProgressChange = (skillName: string, value: number[]) => {
    const newProgress = { ...skillProgress, [skillName]: value[0] };
    setSkillProgress(newProgress);

    saveLearningProgress({
      userId: user.id,
      skill: skillName,
      progress: value[0],
      lastUpdated: new Date().toISOString()
    });

    toast({
      title: "Progress Updated",
      description: `${skillName}: ${value[0]}% complete`,
    });
  };

  const getSkillProgress = (skillName: string): number => {
    if (skillProgress[skillName] !== undefined) {
      return skillProgress[skillName];
    }
    
    const savedProgress = getLearningProgress(user.id);
    const found = savedProgress.find(p => p.skill === skillName);
    return found?.progress || 0;
  };

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Learning Resources</h1>
        <p className="text-muted-foreground">Explore curated educational content and track your progress</p>
      </div>

      <Tabs defaultValue={learningCategories[0].name} className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6">
          {learningCategories.map(cat => (
            <TabsTrigger 
              key={cat.name} 
              value={cat.name}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat.name}
            </TabsTrigger>
          ))}
        </TabsList>

        {learningCategories.map(category => (
          <TabsContent key={category.name} value={category.name} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              {category.subcategories.map(sub => {
                const progress = getSkillProgress(sub.name);
                
                return (
                  <Card key={sub.name}>
                    <CardHeader>
                      <CardTitle>{sub.name}</CardTitle>
                      <CardDescription>{sub.resources.length} resources available</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Progress Tracker */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium">Your Progress</span>
                          <span className="text-muted-foreground">{progress}%</span>
                        </div>
                        <Progress value={progress} className="h-2" />
                        <Slider
                          value={[progress]}
                          onValueChange={(value) => handleProgressChange(sub.name, value)}
                          max={100}
                          step={5}
                          className="mt-2"
                        />
                      </div>

                      {/* Resources */}
                      <div className="space-y-2">
                        {sub.resources.map((resource, idx) => (
                          <a
                            key={idx}
                            href={resource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 p-3 rounded-lg border hover:bg-secondary transition-colors"
                          >
                            {resource.type === 'video' && <Video className="w-4 h-4 text-accent" />}
                            {resource.type === 'pdf' && <FileText className="w-4 h-4 text-primary" />}
                            {resource.type === 'roadmap' && <Map className="w-4 h-4 text-success" />}
                            <span className="flex-1 text-sm">{resource.title}</span>
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default LearnWithProgress;
