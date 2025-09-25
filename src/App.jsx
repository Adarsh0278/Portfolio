import { useEffect, useState } from "react";
import { GrInstagram } from "react-icons/gr";
import { FaFacebookF, FaYoutube } from "react-icons/fa6";
import { CiLinkedin } from "react-icons/ci";

export default function Profile() {
  const user = {
    firstname: "Sahil",
    lastname: "Suleman",
    title: "Fullstack Developer",
    description:
      "I specialize in creating modern, scalable, and user-friendly web applications.",
    experience: 5,
    T_Projects: 20,
    S_Client_satisfaction: 95,
  };

  const userSkills = [
    { id: 1, skill: { name: "React" } },
    { id: 2, skill: { name: "Next.js" } },
    { id: 3, skill: { name: "Node.js" } },
    { id: 4, skill: { name: "GraphQL" } },
  ];

  const projects = [
    {
      id: 1,
      title: "E-commerce Platform",
      description: "A modern e-commerce website with full checkout system.",
      technologies: ["React", "Next.js", "Stripe"],
      link: "https://example.com",
    },
    {
      id: 2,
      title: "LMS Platform",
      description: "Learning management system with video support.",
      technologies: ["Node.js", "MongoDB", "Express"],
      link: "#",
    },
  ];

  const testimonials = [
    {
      text: "Sahil delivered an exceptional e-commerce platform.",
      name: "Alex Johnson",
      role: "CEO, TechStart Inc.",
      avatarBg: "from-cyan-500 to-blue-600",
      initial: "A",
    },
    {
      text: "Working with Sahil was a game-changer.",
      name: "Sarah Mitchell",
      role: "Director, EduTech Solutions",
      avatarBg: "from-purple-500 to-pink-600",
      initial: "S",
    },
    {
      text: "One of the best developers I’ve collaborated with.",
      name: "Michael Lee",
      role: "CTO, DevWorks",
      avatarBg: "from-green-500 to-emerald-600",
      initial: "M",
    },
  ];

  const [current, setCurrent] = useState(0);
  const slidesPerView = 2;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) =>
        prev < testimonials.length - slidesPerView ? prev + 1 : 0
      );
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="min-h-screen text-white" style={{ background: "#001731" }}>
      {/* Hero */}
      <div className="container mx-auto px-6 py-12 flex flex-col lg:flex-row gap-12 items-center">
        <div className="relative w-full max-w-[400px] aspect-square">
          <img
            src="/react.svg" // place your image inside public/react.svg
            alt={`${user.firstname} ${user.lastname}`}
            className="object-cover rounded-2xl border-4 border-white shadow-lg w-full h-full"
          />
        </div>
        <div>
          <h1 className="text-4xl font-bold mb-2">
            {user.firstname} {user.lastname}
          </h1>
          <p className="text-xl mb-6">
            I&apos;m a <span className="text-cyan-400">{user.title}</span>
          </p>
          <p className="text-gray-300 mb-6">{user.description}</p>

          {/* Buttons */}
          <div className="flex gap-4 mb-6">
            <a
              href="/resume.pdf"
              target="_blank"
              className="px-6 py-2 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold rounded"
            >
              Resume
            </a>
            <a
              href="#contact"
              className="px-6 py-2 border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white rounded"
            >
              Contact Me
            </a>
          </div>

          {/* Social Links */}
          <div className="flex gap-3">
            <a href="https://www.instagram.com/" target="_blank">
              <GrInstagram className="text-pink-600 w-6 h-6 bg-white p-1 rounded" />
            </a>
            <a href="https://www.facebook.com/" target="_blank">
              <FaFacebookF className="text-blue-600 w-6 h-6 bg-white p-1 rounded" />
            </a>
            <a href="https://www.youtube.com/" target="_blank">
              <FaYoutube className="text-red-600 w-6 h-6 bg-white p-1 rounded" />
            </a>
            <a href="https://www.linkedin.com/" target="_blank">
              <CiLinkedin className="text-blue-800 w-6 h-6 bg-white p-1 rounded" />
            </a>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="container mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="text-center">
          <div className="text-4xl font-bold">{user.experience}+</div>
          <p className="text-gray-400">Years Experience</p>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold">{user.T_Projects}+</div>
          <p className="text-gray-400">Projects</</p>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold">{user.S_Client_satisfaction}%</div>
          <p className="text-gray-400">Client Satisfaction</p>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold">{userSkills.length}+</div>
          <p className="text-gray-400">Technologies</p>
        </div>
      </div>

      {/* Skills */}
      <div className="container mx-auto px-6 py-12">
        <h2 className="text-2xl mb-6">Skills</h2>
        <div className="flex flex-wrap gap-3">
          {userSkills.map((s) => (
            <span
              key={s.id}
              className="bg-[#f4f2ee] text-black px-4 py-2 text-sm font-medium rounded hover:scale-105 transition"
            >
              {s.skill.name}
            </span>
          ))}
        </div>
      </div>

      {/* Projects */}
      <div className="container mx-auto px-6 py-12">
        <h2 className="text-2xl mb-6">Featured Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-gray-800 p-6 border border-gray-700 rounded-lg"
            >
              <h3 className="text-xl font-bold mb-2">{project.title}</h3>
              <p className="text-gray-300 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href={project.link}
                target="_blank"
                className="px-4 py-2 bg-cyan-500 text-white text-sm font-medium hover:bg-cyan-600 rounded"
              >
                Live Demo
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div className="container mx-auto px-6 py-12">
        <h2 className="text-2xl mb-6">What Clients Say</h2>
        <div className="overflow-hidden relative">
          <div
            className="flex transition-transform duration-700"
            style={{
              transform: `translateX(-${current * (100 / slidesPerView)}%)`,
              width: `${(testimonials.length / slidesPerView) * 100}%`,
            }}
          >
            {testimonials.map((t, idx) => (
              <div key={idx} className="w-1/2 p-4 flex-shrink-0">
                <div className="bg-gray-800 p-6 h-full rounded-lg flex flex-col justify-between">
                  <p className="italic mb-6">"{t.text}"</p>
                  <div className="flex items-center">
                    <div
                      className={`w-12 h-12 bg-gradient-to-br ${t.avatarBg} rounded-full flex items-center justify-center text-white mr-4`}
                    >
                      {t.initial}
                    </div>
                    <div>
                      <h4 className="font-semibold">{t.name}</h4>
                      <p className="text-sm text-gray-400">{t.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
