import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Linkedin, Mail, ArrowRight, CheckCircle } from 'lucide-react';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { profile } from '../content/profile';

const Connect = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionCount, setSubmissionCount] = useState(0);
  const [lastSubmissionTime, setLastSubmissionTime] = useState(0);
  const [emailError, setEmailError] = useState('');
  const { toast } = useToast();
  
  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Check localStorage for previous submission data
    const storedCount = localStorage.getItem('submission_count');
    const storedTime = localStorage.getItem('last_submission_time');
    
    if (storedCount) setSubmissionCount(parseInt(storedCount));
    if (storedTime) setLastSubmissionTime(parseInt(storedTime));
  }, []);
  
  const sendToLambda = async (data: { name: string; email: string; message: string }) => {
    try {
      const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;
      if (!accessKey) {
        console.error('Missing VITE_WEB3FORMS_KEY. Get a free key at https://web3forms.com');
        toast({
          title: 'Not configured',
          description: 'Contact form is not set up yet. Please try again later.',
          variant: 'destructive',
        });
        return false;
      }

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Portfolio contact from ${data.name}`,
          from_name: data.name,
          replyto: data.email,
          message: data.message,
        }),
      });

      const result = await response.json();

      if (!result.success) {
        console.error('Web3Forms error:', result);
        toast({
          title: 'Error sending message',
          description: result.message || 'Something went wrong. Please try again.',
          variant: 'destructive',
        });
        return false;
      }

      return true;
    } catch (error) {
      console.error('Error submitting contact form:', error);
      toast({
        title: 'Network error',
        description: 'Could not reach the mail service. Check your connection.',
        variant: 'destructive',
      });
      return false;
    }
  };
  
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValid = emailRegex.test(email);
    if (!isValid) {
      setEmailError('Please enter a valid email address');
    } else {
      setEmailError('');
    }
    return isValid;
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check rate limiting (3 submissions per hour)
    const currentTime = Date.now();
    const oneHourAgo = currentTime - (60 * 60 * 1000);
    
    if (submissionCount >= 3 && lastSubmissionTime > oneHourAgo) {
      toast({
        title: "Too many submissions",
        description: "Please wait before sending another message (limit: 3 per hour).",
        variant: "destructive",
      });
      return;
    }
    
    // Validate inputs
    if (!name || !email || !message) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }
    
    if (!validateEmail(email)) {
      return;
    }
    
    // Basic content validation to prevent spam
    if (message.includes('http') || message.includes('www.')) {
      toast({
        title: "Potential spam detected",
        description: "Please remove any links from your message.",
        variant: "destructive",
      });
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const submissionResult = await sendToLambda({
        name,
        email,
        message
      });
      
      if (!submissionResult) {
        toast({
          title: "Error sending message",
          description: "Failed to deliver your message. Please try again later.",
          variant: "destructive",
        });
        setIsSubmitting(false);
        return;
      }

      // Update rate limiting data
      const newCount = submissionCount + 1;
      setSubmissionCount(newCount);
      setLastSubmissionTime(currentTime);
      localStorage.setItem('submission_count', newCount.toString());
      localStorage.setItem('last_submission_time', currentTime.toString());
      
      setIsSubmitting(false);
      setIsSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');

      toast({
        title: "Message sent successfully",
        description: "Thank you for reaching out. I'll get back to you soon!",
      });

      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (error: unknown) {
      console.error('Lambda submission failed:', error);
      toast({
        title: "Error sending message",
        description: "Failed to deliver your message. Please try again later.",
        variant: "destructive",
      });
      setIsSubmitting(false);
    }
  };
  
  return (
    <div className="min-h-screen bg-background pt-24 pb-16">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl font-display font-bold mb-4 animate-fade-in">Get In Touch</h1>
          <p className="text-muted-foreground animate-fade-in" style={{ animationDelay: '100ms' }}>
            Reach out for internships, robotics collaborations, full-stack work, or AI and automation projects.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Contact Methods */}
          <div className="space-y-8 animate-fade-in">
            <h2 className="text-2xl font-semibold mb-6">Contact Info</h2>
            
            <div className="space-y-6">
              <a 
                href={`mailto:${profile.email}`} 
                className="flex items-center p-4 rounded-xl transition-all hover:shadow-md bg-background border border-border"
              >
                <div className="bg-primary/10 p-3 rounded-full mr-4">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium">Email</h3>
                  <p className="text-sm text-muted-foreground">{profile.email}</p>
                </div>
              </a>
              
              <a 
                href={profile.linkedin} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center p-4 rounded-xl transition-all hover:shadow-md bg-background border border-border"
              >
                <div className="bg-primary/10 p-3 rounded-full mr-4">
                  <Linkedin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium">LinkedIn</h3>
                  <p className="text-sm text-muted-foreground">Connect on LinkedIn</p>
                </div>
              </a>

              <a 
                href={profile.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center p-4 rounded-xl transition-all hover:shadow-md bg-background border border-border"
              >
                <div className="bg-primary/10 p-3 rounded-full mr-4">
                  <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0.5C5.37 0.5 0 5.87 0 12.5c0 5.29 3.438 9.78 8.205 11.36.6.11.82-.26.82-.58v-2.17c-3.338.73-4.04-1.42-4.04-1.42-.546-1.39-1.333-1.76-1.333-1.76-1.09-.745.084-.73.084-.73 1.205.085 1.84 1.24 1.84 1.24 1.07 1.835 2.81 1.304 3.495.997.107-.775.42-1.305.763-1.605-2.665-.304-5.466-1.335-5.466-5.93 0-1.31.468-2.38 1.235-3.22-.124-.304-.535-1.53.117-3.187 0 0 1.008-.322 3.3 1.23a11.5 11.5 0 0 1 6 0c2.292-1.552 3.3-1.23 3.3-1.23.652 1.657.241 2.883.118 3.187.77.84 1.233 1.91 1.233 3.22 0 4.607-2.803 5.624-5.475 5.92.43.37.814 1.102.814 2.222v3.293c0 .322.218.694.825.576C20.565 22.278 24 17.79 24 12.5 24 5.87 18.63.5 12 .5z" /></svg>
                </div>
                <div>
                  <h3 className="font-medium">GitHub</h3>
                  <p className="text-sm text-muted-foreground">View repositories</p>
                </div>
              </a>
            </div>
            
            <div className="p-6 bg-secondary/50 rounded-xl border border-border">
              <h3 className="font-semibold mb-3">Career Interests</h3>
              <ul className="space-y-2">
                <li className="flex items-center text-sm text-muted-foreground">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mr-2"></span>
                  Robotics and automation projects
                </li>
                <li className="flex items-center text-sm text-muted-foreground">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mr-2"></span>
                  AI and full-stack collaborations
                </li>
                <li className="flex items-center text-sm text-muted-foreground">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mr-2"></span>
                  Internship and entry-level opportunities
                </li>
                <li className="flex items-center text-sm text-muted-foreground">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mr-2"></span>
                  Teams that value practical problem solving
                </li>
                <li className="flex items-center text-sm text-muted-foreground">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mr-2"></span>
                  Automation workflows for schools &amp; colleges
                </li>
              </ul>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="animate-fade-in" style={{ animationDelay: '200ms' }}>
            <h2 className="text-2xl font-semibold mb-6">Send a Message</h2>
            
            {isSubmitted ? (
              <div className="text-center py-8 bg-card rounded-2xl p-8 border border-border/50 shadow-sm">
                <CheckCircle className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-medium mb-2">Message Sent!</h3>
                <p className="text-muted-foreground">
                  Thank you for reaching out. I'll get back to you as soon as possible.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-1">
                    Name
                  </label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full"
                    placeholder="Your name"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-1">
                    Email
                  </label>
                  <Input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full"
                    placeholder="your.email@example.com"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-1">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={5}
                    className="w-full resize-none"
                    placeholder="I'm interested in discussing potential job opportunities..."
                    required
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="cta-button w-full flex items-center justify-center disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center">
                      Send Message
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </span>
                  )}
                </button>
                
                <p className="text-xs text-center text-muted-foreground">
                  Your information will be securely processed and I'll respond as soon as possible.
                </p>
              </form>
            )}
          </div>
        </div>
        
        <div className="mt-16 text-center">
          <a 
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer" 
            className="cta-button inline-flex items-center"
          >
            Visit GitHub
            <ArrowRight className="ml-2 w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Connect;
