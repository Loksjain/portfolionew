import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, MapPin, Calendar, Award } from 'lucide-react';

const About = () => {
  const education = [
    {
      degree: "B Tech Fourth Year Computer Science Student",
      institution: "SRM Institute of Science and Technology",
      location: "Chennai, Tamil Nadu",
      duration: "09/2022 – present",
      icon: <GraduationCap className="w-6 h-6" />
    },
    {
      degree: "Higher Secondary Education",
      institution: "Vidhya Sagar SR Sec School",
      location: "Jaipur, Rajasthan", 
      duration: "04/2019 – 07/2021",
      icon: <GraduationCap className="w-6 h-6" />
    },
    {
      degree: "Secondary Education",
      institution: "Delhi Public School Dimapur",
      location: "Dimapur, Nagaland",
      duration: "04/2017 – 05/2019",
      icon: <GraduationCap className="w-6 h-6" />
    }
  ];

  const achievements = [
    "Best Paper Award (NCICIS 2025)",
    "Oracle Cloud Infrastructure 2024 Certified",
    "AWS Certified AI Practitioner",
    "CMO at Coding Ninjas SRM 10X"
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="bg-gradient-primary bg-clip-text text-transparent">Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Passionate about creating innovative solutions that bridge the gap between 
            cutting-edge technology and real-world impact.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Profile */}
          <div className="space-y-8">
            <Card className="glass-card hover-glow">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-primary">My Story</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Self-driven Computer Science undergraduate passionate about designing and implementing 
                  impactful AI-driven technology solutions. Proficient in the MERN stack, with hands-on 
                  experience building scalable applications, integrating RESTful APIs, and developing 
                  robust backend infrastructure.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Eager to leverage strong programming skills, Data Structures & Algorithms, and cloud 
                  computing concepts to contribute to client-focused solutions in a fast-paced environment.
                </p>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="glass-card hover-glow">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-primary">Quick Facts</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">15+</div>
                    <div className="text-sm text-muted-foreground">Technologies</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">5+</div>
                    <div className="text-sm text-muted-foreground">Major Projects</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">50+</div>
                    <div className="text-sm text-muted-foreground">Team Members Led</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">2+</div>
                    <div className="text-sm text-muted-foreground">Years Experience</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Education & Achievements */}
          <div className="space-y-8">
            {/* Education */}
            <Card className="glass-card hover-glow">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-primary">Education</h3>
                <div className="space-y-6">
                  {education.map((edu, index) => (
                    <div key={index} className="flex gap-4 p-4 rounded-lg bg-secondary/50 hover:bg-secondary/70 transition-colors">
                      <div className="text-primary mt-1">{edu.icon}</div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground mb-1">{edu.degree}</h4>
                        <p className="text-primary font-medium mb-2">{edu.institution}</p>
                        <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {edu.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {edu.duration}
                          </span>
                          {edu.gpa && (
                            <Badge variant="secondary" className="bg-gradient-primary text-primary-foreground">
                              {edu.gpa}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Key Achievements */}
            <Card className="glass-card hover-glow">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-primary">Key Achievements</h3>
                <div className="space-y-3">
                  {achievements.map((achievement, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <Award className="w-5 h-5 text-accent" />
                      <span className="text-foreground">{achievement}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;