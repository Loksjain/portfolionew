import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Trophy, Brain, Shield, TrendingUp } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Smart Security System with Voice Bot",
      description: "AI-powered security system with object and face detection capabilities, featuring voice interaction through fine-tuned LLaMA 3.1 models.",
      longDescription: "Built a comprehensive security solution using YOLO + CNN for real-time object and face detection. Implemented voice interaction capabilities using fine-tuned LLaMA 3.1 models for natural communication. Delivered real-time threat alerts through low-latency data pipelines.",
      technologies: ["YOLO", "CNN", "LLaMA 3.1", "Python", "TensorFlow", "Computer Vision"],
      achievement: "Best Paper Award (NCICIS 2025)",
      icon: <Shield className="w-8 h-8" />,
      category: "AI/ML",
      featured: true,
      highlights: [
        "Real-time object and face detection",
        "Voice interaction with AI",
        "Low-latency threat alerts",
        "Award-winning research"
      ]
    },
    {
      title: "Gen AI Interactive Learning Games",
      description: "Educational platform built during Intel Unnati Program featuring personalized learning experiences powered by AI and gamification.",
      longDescription: "Developed a comprehensive MERN stack educational platform integrating ChatGPT API for dynamic content generation. Implemented personalized learning paths using TensorFlow and PyTorch-based ML models. Added gamification features including leaderboards, progress tracking, and achievement badges.",
      technologies: ["React.js", "Node.js", "MongoDB", "Express.js", "Redux", "ChatGPT API", "TensorFlow", "PyTorch"],
      achievement: "Intel Unnati Program",
      icon: <Brain className="w-8 h-8" />,
      category: "Full Stack + AI",
      featured: true,
      highlights: [
        "MERN stack architecture",
        "AI-powered content generation",
        "Personalized learning paths",
        "Gamification features"
      ]
    },
    {
      title: "Walmart Sales Forecasting",
      description: "Predictive analytics model for sales forecasting using advanced machine learning algorithms and comprehensive data analysis.",
      longDescription: "Developed a sophisticated predictive model using historical sales data and store-level features. Implemented regression algorithms including XGBoost and Random Forest for accurate predictions. Performed advanced feature engineering and utilized interactive visualizations with Plotly.",
      technologies: ["Python", "XGBoost", "Random Forest", "Plotly", "Pandas", "Scikit-learn", "K-Fold CV"],
      achievement: "High Accuracy Forecasting",
      icon: <TrendingUp className="w-8 h-8" />,
      category: "Data Science",
      featured: false,
      highlights: [
        "Advanced ML algorithms",
        "Feature engineering",
        "Interactive visualizations",
        "Cross-validation techniques"
      ]
    }
  ];

  const ProjectCard = ({ project, index }: { project: any, index: number }) => (
    <Card className={`glass-card hover-glow group ${project.featured ? 'lg:col-span-2' : ''}`}>
      <CardContent className="p-8 h-full flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="text-primary group-hover:text-accent transition-colors duration-300">
              {project.icon}
            </div>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                {project.achievement && (
                  <Badge className="bg-gradient-primary text-primary-foreground">
                    <Trophy className="w-3 h-3 mr-1" />
                    Award
                  </Badge>
                )}
              </div>
              <Badge variant="outline" className="mb-4">{project.category}</Badge>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-muted-foreground mb-6 leading-relaxed">
          {project.featured ? project.longDescription : project.description}
        </p>

        {/* Achievement */}
        {project.achievement && (
          <div className="mb-6 p-4 rounded-lg bg-gradient-primary/10 border border-primary/20">
            <div className="flex items-center gap-2 text-primary font-semibold">
              <Trophy className="w-4 h-4" />
              {project.achievement}
            </div>
          </div>
        )}

        {/* Highlights */}
        {project.featured && (
          <div className="mb-6">
            <h4 className="font-semibold text-primary mb-3">Key Features:</h4>
            <ul className="space-y-2">
              {project.highlights.map((highlight: string, idx: number) => (
                <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0"></div>
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Technologies */}
        <div className="mb-6 flex-1">
          <h4 className="font-semibold text-primary mb-3">Technologies:</h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech: string, idx: number) => (
              <Badge key={idx} variant="secondary" className="hover-scale">
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mt-auto">
          <Button variant="outline" className="hover-glow flex-1">
            <Github className="w-4 h-4 mr-2" />
            Code
          </Button>
          <Button className="bg-gradient-primary hover-glow flex-1">
            <ExternalLink className="w-4 h-4 mr-2" />
            Demo
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <section id="projects" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Featured <span className="bg-gradient-primary bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A showcase of innovative projects spanning AI/ML, full-stack development, 
            and data science, demonstrating practical application of cutting-edge technologies.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>

        {/* Additional Projects CTA */}
        <div className="text-center">
          <Card className="glass-card hover-glow inline-block">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4 text-primary">More Projects</h3>
              <p className="text-muted-foreground mb-6 max-w-md">
                Explore more projects on my GitHub profile, including personal experiments, 
                open-source contributions, and academic work.
              </p>
              <Button className="bg-gradient-primary hover-glow">
                <Github className="w-4 h-4 mr-2" />
                View All Projects
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Projects;