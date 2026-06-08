
import { GraduationCap, MapPin, Sparkles, Bot, Laptop, Cpu } from 'lucide-react';
import { profile } from '../content/profile';

const AboutSection = () => {
  const expertise = [
    {
      icon: <Bot className="w-10 h-10 text-primary" />,
      title: 'Automation',
      description: 'Automation pipelines, DevSecOps checks, and workflow improvements that cut manual effort.'
    },
    {
      icon: <Cpu className="w-10 h-10 text-primary" />,
      title: 'Robotics',
      description: 'ROS2-based navigation, motion planning, SLAM, and simulation-first robotic systems.'
    },
    {
      icon: <Laptop className="w-10 h-10 text-primary" />,
      title: 'Full Stack Development',
      description: 'React, TypeScript, Node.js, and accessible interfaces for real-world products.'
    },
    {
      icon: <Sparkles className="w-10 h-10 text-primary" />,
      title: 'AI Systems',
      description: 'Machine learning, NLP, and multimodal modeling across career, safety, and diagnostics projects.'
    }
  ];

  return (
    <section id="about" className="section-padding bg-secondary/50">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl font-display font-bold mb-4">Profile Snapshot</h2>
          <p className="text-muted-foreground">
            {profile.summary}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {expertise.map((item, index) => (
            <div 
              key={index} 
              className="glass-card rounded-2xl p-6 text-center transition-transform hover:translate-y-[-5px] animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex justify-center mb-4">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="bg-primary/5 border border-primary/10 rounded-2xl p-8 animate-blur-in">
            <h3 className="text-2xl font-semibold mb-4">Education and focus</h3>
            <div className="space-y-4">
              {profile.education.map((item) => (
                <div key={item.school} className="rounded-xl border border-border bg-background/70 p-4">
                  <div className="flex items-start gap-3">
                    <GraduationCap className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <h4 className="font-semibold">{item.school}</h4>
                        <span className="text-sm text-muted-foreground">{item.period}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{item.detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-background border border-border rounded-2xl p-8 animate-blur-in">
            <h3 className="text-2xl font-semibold mb-4">Quick facts</h3>
            <div className="space-y-3 text-sm text-muted-foreground">
              <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" />{profile.location}</p>
              <p><span className="font-medium text-foreground">Phone:</span> {profile.phone}</p>
              <p><span className="font-medium text-foreground">Email:</span> {profile.email}</p>
              <p><span className="font-medium text-foreground">Languages:</span> {profile.languages.join(', ')}</p>
              <p><span className="font-medium text-foreground">Interests:</span> {profile.interests.join(', ')}</p>
            </div>
            <div className="mt-6">
              <a href="/connect" className="cta-button">
                Start a Conversation
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
