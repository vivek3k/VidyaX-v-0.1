import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { MessageSquare, AlertTriangle } from 'lucide-react';
import { saveFeedback } from '@/lib/storage';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

interface FeedbackReportModalProps {
  open: boolean;
  onClose: () => void;
  targetUserId: string;
  targetUserName: string;
}

export const FeedbackReportModal = ({ open, onClose, targetUserId, targetUserName }: FeedbackReportModalProps) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [type, setType] = useState<'feedback' | 'report'>('feedback');
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    if (!message.trim()) {
      toast({
        title: "Error",
        description: "Please enter a message",
        variant: "destructive"
      });
      return;
    }

    const feedback = {
      id: `feedback_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId: user!.id,
      targetUserId,
      message: message.trim(),
      type,
      createdAt: new Date().toISOString()
    };

    saveFeedback(feedback);
    
    toast({
      title: type === 'feedback' ? "Feedback Sent" : "Report Submitted",
      description: type === 'feedback' 
        ? "Thank you for your feedback!" 
        : "Your report has been submitted to admins.",
    });

    setMessage('');
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md glass-card shadow-3d">
        <DialogHeader>
          <DialogTitle className="gradient-text">Feedback or Report</DialogTitle>
          <DialogDescription>
            Share your experience with {targetUserName}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Type</Label>
            <RadioGroup value={type} onValueChange={(v) => setType(v as 'feedback' | 'report')}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="feedback" id="feedback" />
                <Label htmlFor="feedback" className="flex items-center gap-2 cursor-pointer">
                  <MessageSquare className="w-4 h-4 text-primary" />
                  Feedback
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="report" id="report" />
                <Label htmlFor="report" className="flex items-center gap-2 cursor-pointer">
                  <AlertTriangle className="w-4 h-4 text-warning" />
                  Report Issue
                </Label>
              </div>
            </RadioGroup>
          </div>
          <div className="space-y-2">
            <Label>Message</Label>
            <Textarea
              placeholder={type === 'feedback' 
                ? "Share what you liked or what could be improved..." 
                : "Describe the issue you want to report..."}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              className="resize-none"
            />
          </div>
          <Button 
            onClick={handleSubmit} 
            className="w-full bg-gradient-primary hover:opacity-90 glow-effect smooth-transition"
          >
            {type === 'feedback' ? 'Send Feedback' : 'Submit Report'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
