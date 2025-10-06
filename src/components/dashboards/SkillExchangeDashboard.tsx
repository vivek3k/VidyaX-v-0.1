import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, Send, CheckCircle, Clock, Star } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { getSkillRequests, getConnections } from '@/lib/storage';
import { SkillExchangeRequest, Connection } from '@/lib/types';
import { Link } from 'react-router-dom';

const SkillExchangeDashboard = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState<SkillExchangeRequest[]>([]);
  const [connections, setConnections] = useState<Connection[]>([]);

  useEffect(() => {
    loadData();
  }, [user]);

  const loadData = () => {
    const allRequests = getSkillRequests();
    const myRequests = allRequests.filter(
      r => r.fromUserId === user?.id || r.toUserId === user?.id
    );
    setRequests(myRequests);

    const allConnections = getConnections();
    const myConnections = allConnections.filter(
      c => c.users.includes(user?.id || '')
    );
    setConnections(myConnections);
  };

  const pendingRequests = requests.filter(r => r.status === 'pending' && r.toUserId === user?.id);
  const sentRequests = requests.filter(r => r.status === 'pending' && r.fromUserId === user?.id);

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Skill Exchange Dashboard</h1>
        <p className="text-muted-foreground">Connect and exchange skills with other learners</p>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Card><CardHeader className="pb-3"><CardTitle className="text-sm font-medium">Pending Requests</CardTitle></CardHeader><CardContent><div className="flex items-center gap-2"><Clock className="w-5 h-5 text-warning" /><span className="text-2xl font-bold">{pendingRequests.length}</span></div></CardContent></Card>
        <Card><CardHeader className="pb-3"><CardTitle className="text-sm font-medium">Sent Requests</CardTitle></CardHeader><CardContent><div className="flex items-center gap-2"><Send className="w-5 h-5 text-primary" /><span className="text-2xl font-bold">{sentRequests.length}</span></div></CardContent></Card>
        <Card><CardHeader className="pb-3"><CardTitle className="text-sm font-medium">Active Connections</CardTitle></CardHeader><CardContent><div className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-success" /><span className="text-2xl font-bold">{connections.length}</span></div></CardContent></Card>
        <Card><CardHeader className="pb-3"><CardTitle className="text-sm font-medium">Your Rating</CardTitle></CardHeader><CardContent><div className="flex items-center gap-2"><Star className="w-5 h-5 text-warning fill-warning" /><span className="text-2xl font-bold">{user?.rating?.toFixed(1) || '0.0'}</span></div></CardContent></Card>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent"><CardHeader><CardTitle className="flex items-center gap-2"><Users className="w-5 h-5" />Find Partners</CardTitle><CardDescription>Connect with other users</CardDescription></CardHeader><CardContent><Link to="/find-users"><Button className="w-full bg-gradient-primary hover:opacity-90">Browse Users</Button></Link></CardContent></Card>
        <Card className="border-secondary/20 bg-gradient-to-br from-secondary/5 to-transparent"><CardHeader><CardTitle className="flex items-center gap-2"><CheckCircle className="w-5 h-5" />Manage Requests</CardTitle><CardDescription>View and respond to requests</CardDescription></CardHeader><CardContent><Link to="/requests"><Button variant="outline" className="w-full">View Requests{pendingRequests.length > 0 && <Badge className="ml-2">{pendingRequests.length}</Badge>}</Button></Link></CardContent></Card>
      </div>
    </div>
  );
};

export default SkillExchangeDashboard;
