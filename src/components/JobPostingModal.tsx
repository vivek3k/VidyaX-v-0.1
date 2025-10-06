import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Briefcase, X } from 'lucide-react';
import { saveJobPosting } from '@/lib/storage';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

interface JobPostingModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const JobPostingModal = ({ open, onClose, onSuccess }: JobPostingModalProps) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [skillInput, setSkillInput] = useState('');
  const [skills, setSkills] = useState<string[]>([]);

  const handleAddSkill = () => {
    const trimmed = skillInput.trim();
    if (trimmed && !skills.includes(trimmed)) {
      setSkills([...skills, trimmed]);
      setSkillInput('');
    }
  };

  const handleRemoveSkill = (skill: string) => {
    setSkills(skills.filter(s => s !== skill));
  };

  const handleSubmit = () => {
    if (!title.trim() || !description.trim() || skills.length === 0) {
      toast({
        title: "Error",
        description: "Please fill all fields and add at least one skill",
        variant: "destructive"
      });
      return;
    }

    const job = {
      id: `job_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      startupUserId: user!.id,
      title: title.trim(),
      description: description.trim(),
      skillsRequired: skills,
      createdAt: new Date().toISOString()
    };

    saveJobPosting(job);
    
    toast({
      title: "Job Posted",
      description: "Your job posting is now live!",
    });

    setTitle('');
    setDescription('');
    setSkills([]);
    onSuccess?.();
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg glass-card shadow-3d">
        <DialogHeader>
          <DialogTitle className="gradient-text flex items-center gap-2">
            <Briefcase className="w-5 h-5" />
            Post a Job
          </DialogTitle>
          <DialogDescription>
            Create a job posting to hire skilled professionals
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Job Title</Label>
            <Input
              placeholder="e.g., Full Stack Developer"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea
              placeholder="Describe the role, responsibilities, and requirements..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={5}
              className="resize-none"
            />
          </div>
          <div className="space-y-2">
            <Label>Required Skills</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Add a skill"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
              />
              <Button type="button" onClick={handleAddSkill} variant="outline">
                Add
              </Button>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {skills.map(skill => (
                <Badge key={skill} variant="secondary" className="gap-1 neon-border smooth-transition">
                  {skill}
                  <X 
                    className="w-3 h-3 cursor-pointer hover:text-destructive" 
                    onClick={() => handleRemoveSkill(skill)}
                  />
                </Badge>
              ))}
            </div>
          </div>
          <Button 
            onClick={handleSubmit} 
            className="w-full bg-gradient-primary hover:opacity-90 glow-effect smooth-transition"
          >
            Post Job
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
