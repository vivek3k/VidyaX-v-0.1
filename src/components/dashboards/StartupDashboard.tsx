import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Briefcase, Video, Search, BookOpen, Star, MapPin, CheckCircle } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { getUsers, getStartupNotes, saveStartupNote, getJobPostings } from '@/lib/storage';
import { User, StartupNote, JobPosting } from '@/lib/types';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { VideoCallModal } from '../VideoCallModal';
import { JobPostingModal } from '../JobPostingModal';

const StartupDashboard = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [candidates, setCandidates] = useState<User[]>([]);
  const [search, setSearch] = useState('');
  const [notes, setNotes] = useState<StartupNote[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [noteText, setNoteText] = useState('');
  const [videoCall, setVideoCall] = useState<{ link: string; name: string } | null>(null);
  const [showJobModal, setShowJobModal] = useState(false);
  const [jobPostings, setJobPostings] = useState<JobPosting[]>([]);

  useEffect(() => {
    loadData();
  }, [user]);

  const loadData = () => {
    const allUsers = getUsers();
    setCandidates(allUsers.filter(u => u.role === 'skill-exchange' && !u.banned));
    
    if (user) {
      setNotes(getStartupNotes(user.id));
      const jobs = getJobPostings().filter(j => j.startupUserId === user.id);
      setJobPostings(jobs);
    }
  };

  const filtered = candidates.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.skills?.some(s => s.toLowerCase().includes(search.toLowerCase())) ||
    c.location?.toLowerCase().includes(search.toLowerCase())
  );

  const handleShortlist = (candidate: User) => {
    const existingNote = notes.find(n => n.targetUserId === candidate.id);
    
    const note: StartupNote = {
      id: existingNote?.id || `note_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      startupUserId: user!.id,
      targetUserId: candidate.id,
      note: existingNote?.note || '',
      shortlisted: true,
      createdAt: existingNote?.createdAt || new Date().toISOString()
    };

    saveStartupNote(note);
    loadData();
    
    toast({
      title: "Candidate Shortlisted",
      description: `${candidate.name} has been added to your shortlist`,
    });
  };

  const handleSaveNote = () => {
    if (!selectedUser || !noteText.trim()) return;

    const existingNote = notes.find(n => n.targetUserId === selectedUser.id);
    
    const note: StartupNote = {
      id: existingNote?.id || `note_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      startupUserId: user!.id,
      targetUserId: selectedUser.id,
      note: noteText.trim(),
      shortlisted: existingNote?.shortlisted || false,
      createdAt: existingNote?.createdAt || new Date().toISOString()
    };

    saveStartupNote(note);
    loadData();
    setNoteText('');
    setSelectedUser(null);
    
    toast({
      title: "Note Saved",
      description: "Your note has been saved successfully",
    });
  };

  const handleStartInterview = (candidate: User) => {
    const roomLink = `https://meet.jit.si/VidyaX-Interview-${user!.id}-${candidate.id}`;
    setVideoCall({ link: roomLink, name: candidate.name });
  };

  const getCandidateNote = (candidateId: string) => {
    return notes.find(n => n.targetUserId === candidateId);
  };

  const isShortlisted = (candidateId: string) => {
    return notes.some(n => n.targetUserId === candidateId && n.shortlisted);
  };

  const shortlistedCount = notes.filter(n => n.shortlisted).length;

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Startup Dashboard</h1>
          <p className="text-muted-foreground">Find and hire talented professionals</p>
        </div>
        <Button 
          onClick={() => setShowJobModal(true)}
          className="bg-gradient-primary hover:opacity-90 glow-effect smooth-transition"
        >
          <Briefcase className="w-4 h-4 mr-2" />
          Post Job
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Card className="glass-card shadow-3d smooth-transition hover:shadow-glow">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Candidates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold gradient-text">{candidates.length}</div>
          </CardContent>
        </Card>
        <Card className="glass-card shadow-3d smooth-transition hover:shadow-glow">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Shortlisted</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-secondary">{shortlistedCount}</div>
          </CardContent>
        </Card>
        <Card className="glass-card shadow-3d smooth-transition hover:shadow-glow">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Job Postings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-accent">{jobPostings.length}</div>
          </CardContent>
        </Card>
      </div>

      <Card className="glass-card shadow-3d">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search by name, skills, or location..." 
              value={search} 
              onChange={(e) => setSearch(e.target.value)} 
              className="pl-10" 
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((candidate) => {
          const candidateNote = getCandidateNote(candidate.id);
          const shortlisted = isShortlisted(candidate.id);
          
          return (
            <Card 
              key={candidate.id} 
              className="glass-card shadow-3d smooth-transition hover:shadow-glow hover:scale-105"
            >
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {candidate.name}
                      {candidate.verified && (
                        <CheckCircle className="w-4 h-4 text-success" />
                      )}
                    </CardTitle>
                    {candidate.location && (
                      <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                        <MapPin className="w-3 h-3" />
                        {candidate.location}
                      </div>
                    )}
                  </div>
                  {shortlisted && (
                    <Badge className="neon-border">Shortlisted</Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex flex-wrap gap-1">
                  {candidate.skills?.map(s => (
                    <Badge key={s} variant="outline" className="smooth-transition hover:bg-primary hover:text-primary-foreground">
                      {s}
                    </Badge>
                  ))}
                </div>
                
                {candidate.rating && (
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-warning fill-warning" />
                    <span className="text-sm font-medium">{candidate.rating.toFixed(1)}</span>
                  </div>
                )}
                
                {candidateNote?.note && (
                  <div className="p-2 bg-muted/50 rounded text-sm">
                    <p className="text-muted-foreground italic">{candidateNote.note}</p>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => {
                          setSelectedUser(candidate);
                          setNoteText(candidateNote?.note || '');
                        }}
                      >
                        <BookOpen className="w-3 h-3 mr-1" />
                        Note
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="glass-card shadow-3d">
                      <DialogHeader>
                        <DialogTitle className="gradient-text">Add Note</DialogTitle>
                        <DialogDescription>
                          Add private notes about {candidate.name}
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label>Note</Label>
                          <Textarea
                            placeholder="Your observations and thoughts..."
                            value={noteText}
                            onChange={(e) => setNoteText(e.target.value)}
                            rows={5}
                          />
                        </div>
                        <Button 
                          onClick={handleSaveNote} 
                          className="w-full bg-gradient-primary hover:opacity-90"
                        >
                          Save Note
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>

                  {!shortlisted && (
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleShortlist(candidate)}
                      className="neon-border smooth-transition"
                    >
                      <Star className="w-3 h-3 mr-1" />
                      Shortlist
                    </Button>
                  )}

                  <Button 
                    size="sm"
                    onClick={() => handleStartInterview(candidate)}
                    className="col-span-2 bg-gradient-primary hover:opacity-90 glow-effect smooth-transition"
                  >
                    <Video className="w-3 h-3 mr-1" />
                    Interview
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <Card className="glass-card">
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">No candidates found matching your search</p>
          </CardContent>
        </Card>
      )}

      {videoCall && (
        <VideoCallModal
          open={!!videoCall}
          onClose={() => setVideoCall(null)}
          roomLink={videoCall.link}
          userName={videoCall.name}
        />
      )}

      <JobPostingModal
        open={showJobModal}
        onClose={() => setShowJobModal(false)}
        onSuccess={loadData}
      />
    </div>
  );
};

export default StartupDashboard;
