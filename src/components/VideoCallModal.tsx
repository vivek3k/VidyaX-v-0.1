import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';

interface VideoCallModalProps {
  open: boolean;
  onClose: () => void;
  roomLink: string;
  userName: string;
}

export const VideoCallModal = ({ open, onClose, roomLink, userName }: VideoCallModalProps) => {
  const handleJoinCall = () => {
    window.open(roomLink, '_blank');
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Video Call with {userName}</DialogTitle>
          <DialogDescription>
            Click the button below to join the video call. The call will open in a new tab.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="p-4 bg-secondary/20 rounded-lg">
            <p className="text-sm font-medium mb-2">Room Link:</p>
            <p className="text-xs text-muted-foreground break-all">{roomLink}</p>
          </div>
          <Button 
            onClick={handleJoinCall} 
            className="w-full bg-gradient-primary hover:opacity-90"
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Join Video Call
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
