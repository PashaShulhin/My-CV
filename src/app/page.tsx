"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import  Badge from "@/components/ui/badge";
import { Github, Linkedin, Mail, ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/hello")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch((err) => console.error("Flask fetch error:", err));
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* ✅ check Flask connection*/}
      <div className="bg-green-100 text-green-700 p-4 text-center">
        <p>
          <strong>Flask answers:</strong>{" "}
          {message || "Waiting for a response..."}
        </p>
      </div>

      {/* Hero Section */}
      <section
        className="bg-primary text-primary-foreground py-20 px-4"
        style={{
          backgroundImage: "url('/pexels-pok-rie-33563-2049422.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <img
              src="/young-developer-headshot.png"
              alt="Developer Profile"
              className="w-32 h-32 rounded-full mx-auto mb-6 border-4 border-primary-foreground/20"
            />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Pavlo Shulhin</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 font-bold">
            Crafting Interactive Experiences
          </p>
          <p className="text-2xl max-w-4xl mx-auto opacity-100 font-bold">
            Junior Frontend Developer passionate about creating beautiful,
            user-friendly web applications with modern technologies.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-4 bg-muted">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
            About Me
          </h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                I'm a passionate junior frontend developer with a love for
                creating engaging digital experiences. With a strong foundation
                in modern web technologies, I enjoy turning creative ideas into
                functional, beautiful applications.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                When I'm not coding, you can find me exploring new design
                trends, contributing to open-source projects, or learning the
                latest frontend frameworks and tools.
              </p>
            </div>
            <div className="flex justify-center">
              <img
                src="/developer-coding.png"
                alt="Developer at work"
                className="rounded-lg shadow-lg w-[500px] h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
            Skills & Technologies
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "HTML5",
              "CSS3",
              "JavaScript",
              "TypeScript",
              "React",
              "Next.js",
              "Tailwind CSS",
              "Git",
              "Responsive Design",
              "REST APIs",
              "Node.js",
              "Figma",
            ].map((skill) => (
              <Card key={skill} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4 text-center">
                  <Badge variant="secondary" className="text-4xl font-medium">
                    {skill}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-16 px-4 bg-muted">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Todo List 2.0",
                description: `Todo List App (Vite + React)
A modern, interactive task management app built with Vite and React to demonstrate front-end development skills, UI design, and state management.`,
                image: "/todo.png",
                tech: ["React", "JavaScript", "CSS3"],
                link: "https://todo-list2-0-eight.vercel.app/",
              },
              {
                title: "Weather App",
                description: "Responsive weather application with geolocation",
                image: "/weather-app-forecast.png",
                tech: ["JavaScript", "API Integration", "CSS3"],
              },
              {
                title: "CalendarApp",
                description: `A sleek, interactive calendar application developed with Vite and React to demonstrate frontend development proficiency, UI craftsmanship, and efficient state handling.`,
                image: "/calendar.png",
                tech: ["Next.js", "React", "Local Storage"],
                link: "https://calendar-phi-five.vercel.app/",
              },
            ].map((project, index) => {
              const ProjectCard = (
                <Card
                  key={index}
                  className="group hover:shadow-lg transition-all duration-300 cursor-pointer"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {project.link && (
                      <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <ExternalLink className="text-primary-foreground w-8 h-8" />
                      </div>
                    )}
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-2">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );

              return project.link ? (
                <a
                  key={index}
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  {ProjectCard}
                </a>
              ) : (
                ProjectCard
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8 text-foreground">
            Let's Connect
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            I'm always interested in new opportunities and collaborations. Let's
            discuss how we can work together! +1 249 989 52 85
            pavelshulgin2009@gmail.com
          </p>
          <div className="flex justify-center gap-4 mb-8">
            <Button size="lg" className="gap-2">
              <Mail className="w-5 h-5" />
              Get In Touch
            </Button>
          </div>
          <div className="flex justify-center gap-6">
            <a
              href="https://github.com/PashaShulhin"
              className="text-muted-foreground hover:text-primary transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="w-6 h-6" />
              <span className="sr-only">GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/pavlo-shulhin-17a87a1ba/"
              className="text-muted-foreground hover:text-primary transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="w-6 h-6" />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a
              href="mailto:pavelshulgin2009@gmail.com"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Send an email"
            >
              <Mail className="w-6 h-6" />
              <span className="sr-only">Email</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-sidebar py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sidebar-foreground/80">
            © 2025 Pavlo Shulhin. Built with Next.js, Tailwind CSS, Flask, and
            Python.
          </p>
        </div>
      </footer>
    </div>
  );
}
