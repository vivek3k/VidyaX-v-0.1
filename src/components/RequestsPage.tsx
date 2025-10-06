import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/contexts/AuthContext';
import { getSkillRequests, getUsers, updateSkillRequest, saveConnection, getConnections, updateConnection } from '@/lib/storage';
import { SkillExchangeRequest, User, Connection } from '@/lib/types';
import { CheckCircle, XCircle, Clock, Video, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { VideoCallModal } from './VideoCallModal';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';

export const RequestsPage = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [requests, setRequests] = useState<SkillExchangeRequest[]>([]);
  const [connections, setConnections] = useState<Connection[]>([]);
  const [selectedCall, setSelectedCall] = useState<{ link: string; name: string } | null>(null);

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

  const handleAcceptRequest = (request: SkillExchangeRequest) => {
    const roomLink = `https://meet.jit.si/VidyaX-${request.fromUserId}-${request.toUserId}`;
    
    updateSkillRequest(request.id, {
      status: 'accepted',
      roomLink
    });

    const newConnection: Connection = {
      id: `conn_${Date.now()}`,
      users: [request.fromUserId, request.toUserId],
      roomLink,
      createdAt: new Date().toISOString()
    };

    saveConnection(newConnection);
    loadData();

    toast({
      title: "Request Accepted",
      description: "You can now connect via video call!",
    });
  };

  const handleRejectRequest = (requestId: string) => {
    updateSkillRequest(requestId, { status: 'rejected' });
    loadData();
    
    toast({
      title: "Request Rejected",
      description: "The request has been declined.",
    });
  };

  const handleDeleteConnection = (connectionId: string) => {
    const allConnections = getConnections();
    const filtered = allConnections.filter(c => c.id !== connectionId);
    localStorage.setItem('vidyax_connections', JSON.stringify(filtered));
    loadData();
    
    toast({
      title: "Connection Deleted",
      description: "The connection has been removed.",
    });
  };

  const getUserById = (userId: string): User | undefined => {
    return getUsers().find(u => u.id === userId);
  };

  const sentRequests = requests.filter(r => r.fromUserId === user?.id);
  const receivedRequests = requests.filter(r => r.toUserId === user?.id && r.status === 'pending');

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Requests & Connections</h1>
        <p className="text-muted-foreground">Manage your skill exchange requests and active connections</p>
      </div>

      <Tabs defaultValue="received" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="received">Received ({receivedRequests.length})</TabsTrigger>
          <TabsTrigger value="sent">Sent ({sentRequests.length})</TabsTrigger>
          <TabsTrigger value="connections">Connections ({connections.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="received" className="space-y-4">
          {receivedRequests.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center text-muted-foreground">
                No pending requests
              </CardContent>
            </Card>
          ) : (
            receivedRequests.map((request) => {
              const fromUser = getUserById(request.fromUserId);
              return (
                <Card key={request.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle>{fromUser?.name}</CardTitle>
                        <CardDescription>{fromUser?.email}</CardDescription>
                      </div>
                      <Badge><Clock className="w-3 h-3 mr-1" />Pending</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm font-medium mb-1">Skill: {request.skill}</p>
                      <p className="text-sm text-muted-foreground">{request.message}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        onClick={() => handleAcceptRequest(request)}
                        className="bg-gradient-primary hover:opacity-90"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Accept
                      </Button>
                      <Button 
                        variant="destructive"
                        onClick={() => handleRejectRequest(request.id)}
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Reject
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </TabsContent>

        <TabsContent value="sent" className="space-y-4">
          {sentRequests.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center text-muted-foreground">
                No sent requests
              </CardContent>
            </Card>
          ) : (
            sentRequests.map((request) => {
              const toUser = getUserById(request.toUserId);
              return (
                <Card key={request.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle>{toUser?.name}</CardTitle>
                        <CardDescription>{toUser?.email}</CardDescription>
                      </div>
                      <Badge variant={
                        request.status === 'pending' ? 'secondary' :
                        request.status === 'accepted' ? 'default' : 'destructive'
                      }>
                        {request.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm font-medium mb-1">Skill: {request.skill}</p>
                    <p className="text-sm text-muted-foreground">{request.message}</p>
                    {request.status === 'accepted' && request.roomLink && (
                      <Button 
                        className="mt-4 bg-gradient-primary hover:opacity-90"
                        onClick={() => setSelectedCall({ link: request.roomLink!, name: toUser?.name || 'User' })}
                      >
                        <Video className="w-4 h-4 mr-2" />
                        Join Video Call
                      </Button>
                    )}
                  </CardContent>
                </Card>
              );
            })
          )}
        </TabsContent>

        <TabsContent value="connections" className="space-y-4">
          {connections.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center text-muted-foreground">
                No active connections
              </CardContent>
            </Card>
          ) : (
            connections.map((connection) => {
              const otherUserId = connection.users.find(uid => uid !== user?.id);
              const otherUser = getUserById(otherUserId || '');
              
              return (
                <Card key={connection.id}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-success" />
                      Connected with {otherUser?.name}
                    </CardTitle>
                    <CardDescription>
                      Skills: {otherUser?.skills?.join(', ') || 'No skills listed'}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button 
                      className="w-full bg-gradient-primary hover:opacity-90 glow-effect smooth-transition"
                      onClick={() => setSelectedCall({ link: connection.roomLink, name: otherUser?.name || 'User' })}
                    >
                      <Video className="w-4 h-4 mr-2" />
                      Start Video Call
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="destructive" className="w-full">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete Connection
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent className="glass-card shadow-3d">
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete Connection?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This will permanently remove your connection with {otherUser?.name}. This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction 
                            onClick={() => handleDeleteConnection(connection.id)}
                            className="bg-destructive text-destructive-foreground"
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </CardContent>
                </Card>
              );
            })
          )}
        </TabsContent>
      </Tabs>

      {selectedCall && (
        <VideoCallModal
          open={!!selectedCall}
          onClose={() => setSelectedCall(null)}
          roomLink={selectedCall.link}
          userName={selectedCall.name}
        />
      )}
    </div>
  );
};
