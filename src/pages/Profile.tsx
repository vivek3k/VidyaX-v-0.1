import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Upload, X } from 'lucide-react';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [skills, setSkills] = useState<string[]>(user?.skills || []);
  const [newSkill, setNewSkill] = useState('');

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  const handleSave = () => {
    updateUser({ name, bio, skills });
    toast.success('Profile updated successfully');
  };

  const addSkill = () => {
    if (newSkill && !skills.includes(newSkill)) {
      setSkills([...skills, newSkill]);
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter(s => s !== skill));
  };

  const handleResumeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        updateUser({
          resumeFileName: file.name,
          resumeFileData: event.target?.result as string,
        });
        toast.success('Resume uploaded successfully');
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-3xl">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Profile</h1>
          <p className="text-muted-foreground">Manage your account information</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
            <CardDescription>Update your personal details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label className="text-foreground font-semibold">Email</Label>
              <Input value={user.email} disabled className="text-foreground" />
            </div>
            <div className="space-y-2">
              <Label className="text-foreground font-semibold">Role</Label>
              <Input value={user.role} disabled className="capitalize text-foreground" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="name" className="text-foreground font-semibold">Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="text-foreground"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bio" className="text-foreground font-semibold">Bio</Label>
              <Textarea
                id="bio"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Tell us about yourself"
                rows={4}
                className="text-foreground"
              />
            </div>
          </CardContent>
        </Card>

        {(user.role === 'skill-exchange' || user.role === 'learn-only') && (
          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Skills</CardTitle>
              <CardDescription className="text-muted-foreground">Add skills you want to share or learn</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Enter a skill"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                />
                <Button onClick={addSkill}>Add</Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="gap-1">
                    {skill}
                    <button onClick={() => removeSkill(skill)}>
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {user.role === 'skill-exchange' && (
          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Resume</CardTitle>
              <CardDescription className="text-muted-foreground">Upload your resume (PDF or DOCX)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Label htmlFor="resume" className="cursor-pointer">
                  <div className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-secondary transition-colors">
                    <Upload className="w-4 h-4" />
                    <span>Upload Resume</span>
                  </div>
                  <Input
                    id="resume"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleResumeUpload}
                    className="hidden"
                  />
                </Label>
                {user.resumeFileName && (
                  <span className="text-sm text-muted-foreground">{user.resumeFileName}</span>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        <Button onClick={handleSave} className="w-full bg-gradient-primary hover:opacity-90">
          Save Changes
        </Button>
      </div>
    </div>
  );
};

export default Profile;
