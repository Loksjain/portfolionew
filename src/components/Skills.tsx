import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Code, Palette, Server, Database, Brain, Users, MessageCircle, Clock } from 'lucide-react';

const Skills = () => {
  const technicalSkills = [
    {
      category: "Programming Languages",
      icon: <Code className="w-6 h-6" />,
      skills: [
        { name: "Python", level: 90 },
        { name: "JavaScript", level: 85 },
        { name: "TypeScript", level: 80 },
        { name: "Java", level: 75 },
        { name: "C++", level: 85 },
        { name: "C", level: 80 }
      ]
    },
    {
      category: "Frontend Development",
      icon: <Palette className="w-6 h-6" />,
      skills: [
        { name: "React.js", level: 90 },
        { name: "Redux", level: 85 },
        { name: "HTML/CSS", level: 95 },
        { name: "Tailwind CSS", level: 90 },
        { name: "Bootstrap", level: 85 },
        { name: "jQuery", level: 75 }
      ]
    },
    {
      category: "Backend Development",
      icon: <Server className="w-6 h-6" />,
      skills: [
        { name: "Node.js", level: 85 },
        { name: "Express.js", level: 85 },
        { name: "GraphQL", level: 75 },
        { name: "REST APIs", level: 90 },
        { name: "MVC Architecture", level: 80 }
      ]
    },
    {
      category: "Database & Cloud",
      icon: <Database className="w-6 h-6" />,
      skills: [
        { name: "MongoDB", level: 85 },
        { name: "MySQL", level: 80 },
        { name: "AWS", level: 75 },
        { name: "Oracle Cloud", level: 70 },
        { name: "Git/GitHub", level: 90 }
      ]
    },
    {
      category: "AI/ML & Tools",
      icon: <Brain className="w-6 h-6" />,
      skills: [
        { name: "TensorFlow", level: 80 },
        { name: "PyTorch", level: 75 },
        { name: "Machine Learning", level: 85 },
        { name: "Data Science", level: 80 },
        { name: "Figma", level: 75 }
      ]
    }
  ];

  const softSkills = [
    { name: "Communication", icon: <MessageCircle className="w-5 h-5" />, description: "Excellent verbal and written communication skills" },
    { name: "Leadership", icon: <Users className="w-5 h-5" />, description: "Led 50+ team members in various projects" },
    { name: "Teamwork", icon: <Users className="w-5 h-5" />, description: "Collaborative approach to problem-solving" },
    { name: "Time Management", icon: <Clock className="w-5 h-5" />, description: "Efficient task prioritization and execution" },
    { name: "Multitasking", icon: <Brain className="w-5 h-5" />, description: "Handle multiple projects simultaneously" },
    { name: "Decision-Making", icon: <Brain className="w-5 h-5" />, description: "Data-driven decision making approach" },
    { name: "Adaptability", icon: <Users className="w-5 h-5" />, description: "Quick adaptation to new technologies" }
  ];

  const certifications = [
    "Oracle Cloud Infrastructure 2024 Certified Foundations Associate",
    "AWS Academy Machine Learning Foundations", 
    "AWS Certified AI Practitioner",
    "Web Development (Front End)",
    "Data Structure and Algorithm",
    "Complete Data Science, Machine Learning, DL, NLP Bootcamp",
    "Data Mining (NPTEL)"
  ];

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Skills & <span className="bg-gradient-primary bg-clip-text text-transparent">Expertise</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A comprehensive skill set spanning full-stack development, AI/ML technologies, 
            and leadership capabilities built through hands-on experience and continuous learning.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Technical Skills */}
          <div>
            <h3 className="text-3xl font-bold mb-8 text-center">Technical Skills</h3>
            <div className="space-y-8">
              {technicalSkills.map((category, index) => (
                <Card key={index} className="glass-card hover-glow">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="text-primary">{category.icon}</div>
                      <h4 className="text-xl font-semibold text-primary">{category.category}</h4>
                    </div>
                    <div className="space-y-4">
                      {category.skills.map((skill, idx) => (
                        <div key={idx} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="font-medium text-foreground">{skill.name}</span>
                            <span className="text-sm text-muted-foreground">{skill.level}%</span>
                          </div>
                          <Progress value={skill.level} className="h-2" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Soft Skills & Certifications */}
          <div className="space-y-8">
            {/* Soft Skills */}
            <div>
              <h3 className="text-3xl font-bold mb-8 text-center">Soft Skills</h3>
              <Card className="glass-card hover-glow">
                <CardContent className="p-6">
                  <div className="grid gap-4">
                    {softSkills.map((skill, index) => (
                      <div key={index} className="flex items-start gap-4 p-4 rounded-lg bg-secondary/50 hover:bg-secondary/70 transition-colors">
                        <div className="text-primary mt-1">{skill.icon}</div>
                        <div>
                          <h5 className="font-semibold text-foreground mb-1">{skill.name}</h5>
                          <p className="text-sm text-muted-foreground">{skill.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Certifications */}
            <div>
              <h3 className="text-3xl font-bold mb-8 text-center">Certifications</h3>
              <Card className="glass-card hover-glow">
                <CardContent className="p-6">
                  <div className="space-y-3">
                    {certifications.map((cert, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0"></div>
                        <span className="text-foreground">{cert}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Technology Stack Overview */}
        <Card className="glass-card hover-glow">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold text-center mb-8 text-primary">Technology Stack</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "React.js", "Node.js", "Express.js", "MongoDB", "Python", "TensorFlow", 
                "PyTorch", "AWS", "Git", "Docker", "REST APIs", "GraphQL", "Redux", 
                "Tailwind CSS", "TypeScript", "MySQL", "Machine Learning", "Data Science"
              ].map((tech, index) => (
                <Badge key={index} variant="outline" className="hover-scale text-sm px-4 py-2">
                  {tech}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Skills;