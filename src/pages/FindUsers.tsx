import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getUsers } from '@/lib/storage';
import { User } from '@/lib/types';
import { Search, Send, MessageSquare, Flag } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { saveSkillRequest } from '@/lib/storage';
import { toast } from 'sonner';
import { FeedbackReportModal } from '@/components/FeedbackReportModal';

const FindUsers = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [requestMessage, setRequestMessage] = useState('');
  const [requestSkill, setRequestSkill] = useState('');
  const [feedbackUser, setFeedbackUser] = useState<{ id: string; name: string } | null>(null);

  useEffect(() => {
    const allUsers = getUsers().filter(u => 
      u.role === 'skill-exchange' && u.id !== user?.id
    );
    setUsers(allUsers);
  }, [user]);

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.skills?.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleSendRequest = () => {
    if (!selectedUser || !requestSkill || !requestMessage) {
      toast.error('Please fill all fields');
      return;
    }

    const request = {
      id: `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      fromUserId: user!.id,
      toUserId: selectedUser.id,
      skill: requestSkill,
      message: requestMessage,
      status: 'pending' as const,
      createdAt: new Date().toISOString(),
    };

    saveSkillRequest(request);
    toast.success('Request sent successfully');
    setSelectedUser(null);
    setRequestMessage('');
    setRequestSkill('');
  };

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Find Users</h1>
        <p className="text-muted-foreground">Connect with skill exchange partners</p>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search by name or skills..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredUsers.map(foundUser => (
          <Card key={foundUser.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle>{foundUser.name}</CardTitle>
              <CardDescription>{foundUser.email}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {foundUser.bio && (
                <p className="text-sm text-muted-foreground">{foundUser.bio}</p>
              )}
              {foundUser.skills && foundUser.skills.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {foundUser.skills.map(skill => (
                    <Badge key={skill} variant="secondary">{skill}</Badge>
                  ))}
                </div>
              )}
              <div className="space-y-2">
                {user.role === 'skill-exchange' && (
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        className="w-full bg-gradient-primary hover:opacity-90 glow-effect smooth-transition" 
                        size="sm"
                        onClick={() => setSelectedUser(foundUser)}
                      >
                        <Send className="w-4 h-4 mr-2" />
                        Send Request
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="glass-card shadow-3d">
                      <DialogHeader>
                        <DialogTitle className="gradient-text">Send Skill Exchange Request</DialogTitle>
                        <DialogDescription>
                          Request to exchange skills with {foundUser.name}
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 pt-4">
                        <div className="space-y-2">
                          <Label>Select Skill</Label>
                          <Select value={requestSkill} onValueChange={setRequestSkill}>
                            <SelectTrigger>
                              <SelectValue placeholder="Choose a skill" />
                            </SelectTrigger>
                            <SelectContent>
                              {foundUser.skills?.map(skill => (
                                <SelectItem key={skill} value={skill}>{skill}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Message</Label>
                          <Textarea
                            placeholder="Introduce yourself and explain what you'd like to learn..."
                            value={requestMessage}
                            onChange={(e) => setRequestMessage(e.target.value)}
                            rows={4}
                          />
                        </div>
                        <Button onClick={handleSendRequest} className="w-full bg-gradient-primary hover:opacity-90">
                          Send Request
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                )}
                {foundUser.role !== 'admin' && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                    onClick={() => setFeedbackUser({ id: foundUser.id, name: foundUser.name })}
                  >
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Feedback / Report
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">No users found matching your search</p>
          </CardContent>
        </Card>
      )}

      {feedbackUser && (
        <FeedbackReportModal
          open={!!feedbackUser}
          onClose={() => setFeedbackUser(null)}
          targetUserId={feedbackUser.id}
          targetUserName={feedbackUser.name}
        />
      )}
    </div>
  );
};

export default FindUsers;
