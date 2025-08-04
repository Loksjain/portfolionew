import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building, Calendar, MapPin, TrendingUp, Users, Award } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: "Intel Unnati Industrial Training",
      company: "Intel",
      location: "Remote",
      duration: "02/2025 – 04/2025",
      type: "Training Program",
      achievements: [
        "Developed an AI-powered educational game platform, using Generative AI to create dynamic quizzes and challenges",
        "Implemented personalized learning paths with machine learning to adjust content based on user performance",
        "Integrated game mechanics like leaderboards and badges to enhance user engagement",
        "Built scalable backend infrastructure with TensorFlow, PyTorch, and Node.js for real-time data processing"
      ],
      technologies: ["TensorFlow", "PyTorch", "Node.js", "Generative AI", "Machine Learning"],
      icon: <Building className="w-6 h-6" />
    },
    {
      role: "Data Analytics Intern",
      company: "MyOperator",
      location: "Remote",
      duration: "06/2024 – 08/2024",
      type: "Internship",
      achievements: [
        "Generated actionable insights by analyzing datasets from multiple sources",
        "Established data cleaning and preprocessing workflows to ensure accuracy and reliability",
        "Designed and presented detailed reports and visualizations to inform key business decisions",
        "Collaborated with cross-functional teams to support strategic goals through data-driven solutions"
      ],
      technologies: ["Python", "SQL", "Data Visualization", "Analytics", "Business Intelligence"],
      icon: <TrendingUp className="w-6 h-6" />
    },
    {
      role: "CMO (Campus Marketing Officer)",
      company: "Coding Ninjas SRM 10X",
      location: "Chennai, Tamil Nadu",
      duration: "Ongoing",
      type: "Leadership Role",
      achievements: [
        "Managed 50+ members to drive cross-functional collaboration and execute tech campaigns",
        "Spearheaded campus outreach, branding, and student engagement initiatives",
        "Increased student participation in tech events by 150%",
        "Led strategic planning for multiple successful tech campaigns"
      ],
      technologies: ["Leadership", "Event Management", "Marketing", "Team Coordination"],
      icon: <Users className="w-6 h-6" />
    }
  ];

  return (
    <section id="experience" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Professional <span className="bg-gradient-primary bg-clip-text text-transparent">Experience</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            My journey through various roles, building expertise in AI/ML, data analytics, 
            and leadership while contributing to innovative technology solutions.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="glass-card hover-glow">
              <CardContent className="p-8">
                <div className="flex flex-col lg:flex-row gap-8">
                  {/* Left Column - Basic Info */}
                  <div className="lg:w-1/3 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="text-primary">{exp.icon}</div>
                      <Badge variant="secondary" className="bg-gradient-primary text-primary-foreground">
                        {exp.type}
                      </Badge>
                    </div>
                    
                    <div>
                      <h3 className="text-2xl font-bold text-foreground mb-2">{exp.role}</h3>
                      <p className="text-xl text-primary font-semibold mb-4">{exp.company}</p>
                    </div>

                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{exp.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column - Details */}
                  <div className="lg:w-2/3 space-y-6">
                    {/* Achievements */}
                    <div>
                      <h4 className="text-lg font-semibold text-primary mb-4 flex items-center gap-2">
                        <Award className="w-5 h-5" />
                        Key Achievements
                      </h4>
                      <ul className="space-y-3">
                        {exp.achievements.map((achievement, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                            <span className="text-muted-foreground leading-relaxed">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 className="text-lg font-semibold text-primary mb-4">Technologies Used</h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, idx) => (
                          <Badge key={idx} variant="outline" className="hover-scale">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;