
import { ArrowDown, ArrowRight, Github, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useWorkStatus } from '../utils/markdown';
import { profile } from '../content/profile';
import profilePhoto from '../assets/placeholder.jpg';

const Hero = () => {
  const { status, loading } = useWorkStatus();

  return (
    <section className="min-h-screen flex items-center pt-24 pb-16 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.18),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(16,185,129,0.14),_transparent_28%),linear-gradient(180deg,_rgba(2,6,23,0.02),_transparent_40%)]"></div>
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 z-10 relative">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] items-center">
          <div className="max-w-3xl space-y-8">
            {!loading && (
              <div className={`status-badge ${status === 'Open to Work' ? 'available' : 'working'} animate-fade-in`}>
                {status}
              </div>
            )}

            <div className="space-y-4 animate-fade-in">
              <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Portfolio of {profile.name}</p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight">
                Automation, Robotics<br />
                <span className="text-primary">AI and Full Stack Development</span>
              </h1>
              <p className="text-sm text-muted-foreground mt-2">Automation workflows for schools &amp; colleges</p>
            </div>

            <p className="text-lg text-muted-foreground max-w-2xl animate-fade-in" style={{ animationDelay: '200ms' }}>
              {profile.summary}
            </p>

            <div className="flex flex-wrap gap-3 animate-fade-in" style={{ animationDelay: '300ms' }}>
              {profile.interests.slice(0, 4).map((item) => (
                <span key={item} className="rounded-full border border-border bg-background/70 px-4 py-2 text-sm text-foreground/80 backdrop-blur-sm">
                  {item}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-start gap-4 pt-4 animate-fade-in" style={{ animationDelay: '400ms' }}>
              <Link to="/projects" className="cta-button">
                View Projects
              </Link>
              <Link to="/connect" className="secondary-button inline-flex items-center">
                Connect With Me
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 animate-fade-in" style={{ animationDelay: '500ms' }}>
              {profile.stats.map((stat) => (
                <div key={stat.label} className="glass-card rounded-2xl p-4 text-left">
                  <div className="text-2xl font-semibold text-primary">{stat.value}</div>
                  <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-fade-in lg:justify-self-end" style={{ animationDelay: '300ms' }}>
            <div className="absolute -inset-4 rounded-[2rem] bg-primary/10 blur-2xl"></div>
            <div className="relative glass-card rounded-[2rem] p-6 shadow-xl overflow-hidden">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(14,165,233,0.08),transparent_40%,rgba(16,185,129,0.08))]"></div>
              <div className="relative space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Current focus</p>
                    <h2 className="text-2xl font-semibold mt-1">Automation workflows for schools &amp; colleges</h2>
                  </div>
                  <div className="flex gap-3 text-primary">
                    <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-full border border-border p-2 hover:bg-secondary transition-colors">
                      <Github className="w-4 h-4" />
                    </a>
                    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-full border border-border p-2 hover:bg-secondary transition-colors">
                      <Linkedin className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="h-20 w-20 rounded-full bg-background/70 border border-border flex items-center justify-center text-2xl font-semibold text-muted-foreground">
                      {profile.name.split(/\s+/).map(p => p[0]).slice(0,2).join('').toUpperCase()}
                    </div>
                    <div className="leading-tight">
                      <p className="text-sm text-muted-foreground">Current focus</p>
                      <p className="font-medium">Automation workflows for schools &amp; colleges</p>
                      <p className="text-xs text-muted-foreground mt-1">{profile.location}</p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-border bg-background/70 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Education</p>
                    <p className="mt-2 font-medium">RV University</p>
                    <p className="text-sm text-muted-foreground">B.Sc. Hons. Computer Science</p>
                  </div>
                  <div className="rounded-2xl border border-border bg-background/70 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Contact</p>
                    <p className="mt-2 font-medium">{profile.phone}</p>
                    <p className="text-sm text-muted-foreground">{profile.email}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-0 right-0 flex justify-center animate-bounce">
          <a
            href="#about"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="Scroll down"
          >
            <ArrowDown className="w-6 h-6" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
