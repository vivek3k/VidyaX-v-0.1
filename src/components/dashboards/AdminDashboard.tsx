import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, Trash2, Ban, CheckCircle } from 'lucide-react';
import { getUsers, updateUser, deleteUser } from '@/lib/storage';
import { User } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

const AdminDashboard = () => {
  const { toast } = useToast();
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    setUsers(getUsers());
  }, []);

  const handleBan = (userId: string) => {
    updateUser(userId, { banned: true });
    setUsers(getUsers());
    toast({ title: "User banned" });
  };

  const handleUnban = (userId: string) => {
    updateUser(userId, { banned: false });
    setUsers(getUsers());
    toast({ title: "User unbanned" });
  };

  const handleDelete = (userId: string) => {
    if (confirm('Delete this user?')) {
      deleteUser(userId);
      setUsers(getUsers());
      toast({ title: "User deleted", variant: "destructive" });
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      
      <Card><CardHeader><CardTitle><Users className="w-5 h-5 inline mr-2" />Total Users: {users.length}</CardTitle></CardHeader></Card>

      <div className="space-y-3">
        {users.map((u) => (
          <Card key={u.id}><CardContent className="p-4 flex items-center justify-between"><div><p className="font-medium">{u.name}</p><p className="text-sm text-muted-foreground">{u.email} • {u.role}</p>{u.banned && <Badge variant="destructive" className="mt-1">Banned</Badge>}</div><div className="flex gap-2">{u.banned ? <Button size="sm" variant="outline" onClick={() => handleUnban(u.id)}><CheckCircle className="w-4 h-4" /></Button> : <Button size="sm" variant="outline" onClick={() => handleBan(u.id)}><Ban className="w-4 h-4" /></Button>}<Button size="sm" variant="destructive" onClick={() => handleDelete(u.id)}><Trash2 className="w-4 h-4" /></Button></div></CardContent></Card>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
