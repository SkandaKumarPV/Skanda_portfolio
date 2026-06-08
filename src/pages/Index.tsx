
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, BookOpen, CircuitBoard, GraduationCap } from 'lucide-react';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import FeaturedProjects from '../components/FeaturedProjects';
import { profile } from '../content/profile';

const Index = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <>
      <div className="bg-background">
        <Hero />
        <AboutSection />
        <FeaturedProjects />

        <section className="section-padding">
          <div className="container mx-auto">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-display font-bold mb-4">Resume Highlights</h2>
              <p className="text-muted-foreground">
                The portfolio reflects the strongest parts of the resume: robotics systems, AI products, academic work, and applied problem solving.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {[
                { icon: CircuitBoard, title: 'Robotics', text: 'ROS2, SLAM, Nav2, MoveIt2, Gazebo, and mobile manipulation.' },
                { icon: GraduationCap, title: 'ExamBridge', text: 'Accessible online examination platform with role-based dashboards and lockdown controls.' },
                { icon: Award, title: 'Achievement', text: profile.achievements[0] },
                { icon: BookOpen, title: 'Education', text: 'RV University B.Sc. Hons. Computer Science, CGPA 8.56/10.' }
              ].map((item) => (
                <div key={item.title} className="glass-card rounded-2xl p-6">
                  <item.icon className="w-10 h-10 text-primary mb-4" />
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/skills" className="cta-button">
                Explore Skills
              </Link>
              <Link to="/connect" className="secondary-button inline-flex items-center">
                Get In Touch
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Index;
