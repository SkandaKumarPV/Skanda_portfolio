import { useEffect, useState } from 'react';
import { profile, type Project, type Experience, type Skill } from '../content/profile';

export type { Project, Experience, Skill } from '../content/profile';

export type WorkStatus = 'Open to Work' | 'Currently Employed';

const skills: Skill[] = [
  { id: 'automation', name: 'Automation', category: 'Core Focus', proficiency: 5 },
  { id: 'robotics', name: 'Robotics', category: 'Core Focus', proficiency: 5 },
  { id: 'full-stack', name: 'Full Stack Development', category: 'Core Focus', proficiency: 4 },
  { id: 'software-development', name: 'Software Development', category: 'Core Focus', proficiency: 4 },
  { id: 'python', name: 'Python', category: 'Programming', proficiency: 5 },
  { id: 'typescript', name: 'TypeScript', category: 'Programming', proficiency: 4 },
  { id: 'react', name: 'React', category: 'Programming', proficiency: 4 },
  { id: 'nodejs', name: 'Node.js', category: 'Programming', proficiency: 4 },
  { id: 'ros2', name: 'ROS 2', category: 'Robotics', proficiency: 5 },
  { id: 'nav2', name: 'Nav2', category: 'Robotics', proficiency: 4 },
  { id: 'moveit2', name: 'MoveIt2', category: 'Robotics', proficiency: 4 },
  { id: 'slam', name: 'SLAM', category: 'Robotics', proficiency: 4 },
  { id: 'machine-learning', name: 'Machine Learning', category: 'AI', proficiency: 4 },
  { id: 'nlp', name: 'NLP', category: 'AI', proficiency: 4 },
  { id: 'fastapi', name: 'FastAPI', category: 'Backend', proficiency: 4 },
  { id: 'flask', name: 'Flask', category: 'Backend', proficiency: 4 },
  { id: 'django', name: 'Django', category: 'Backend', proficiency: 4 },
  { id: 'git', name: 'Git', category: 'Workflow', proficiency: 5 },
  { id: 'cicd', name: 'CI/CD', category: 'Workflow', proficiency: 4 }
];

export const useProjects = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false);
  }, []);

  return { projects: profile.projects as Project[], loading };
};

export const useExperience = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false);
  }, []);

  return { experience: profile.experiences as Experience[], loading };
};

export const useSkills = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false);
  }, []);

  return { skills, loading };
};

export const useWorkStatus = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false);
  }, []);

  return { status: profile.status as WorkStatus, loading };
};
