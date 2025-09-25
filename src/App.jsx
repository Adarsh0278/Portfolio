import { GrInstagram } from "react-icons/gr";
import { FaFacebookF, FaYoutube } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";
import { useEffect, useState } from "react";

export default function Portfolio() {
  const testimonials = [
    {
      name: "Alex Johnson",
      title: "CEO, TechStart Inc.",
      quote:
        "Sahil delivered an exceptional e-commerce platform that exceeded our expectations. His attention to detail and technical expertise made the entire process smooth and professional.",
      letter: "A",
      gradient: "from-cyan-500 to-blue-600",
    },
    {
      name: "Sarah Mitchell",
      title: "Director, EduTech Solutions",
      quote:
        "Working with Sahil was a game-changer for our business. The learning management system he built has transformed how we deliver education to our students.",
      letter: "S",
      gradient: "from-purple-500 to-pink-600",
    },
    {
      name: "Michael Chen",
      title: "Marketing Manager, Digital Boost",
      quote:
        "Incredible work on our social media dashboard! Sahil's expertise in both frontend and backend development really shows in the final product.",
      letter: "M",
      gradient: "from-green-500 to-teal-600",
    },
    {
      name: "Emily Rodriguez",
      title: "Project Manager, InnovateCorp",
      quote:
        "The task management application Sahil developed has streamlined our entire workflow. His communication throughout the project was excellent.",
      letter: "E",
      gradient: "from-orange-500 to-red-600",
    },
    {
      name: "David Park",
      title: "Founder, RetailPro",
      quote:
        "Professional, reliable, and incredibly skilled. Sahil transformed our outdated website into a modern, responsive platform that our customers love.",
      letter: "D",
      gradient: "from-indigo-500 to-purple-600",
    },
    {
      name: "Lisa Thompson",
      title: "CTO, WeatherTech",
      quote:
        "Sahil's expertise in modern web technologies is impressive. The weather dashboard he created is both beautiful and highly functional.",
      letter: "L",
      gradient: "from-pink-500 to-rose-600",
    },
  ];

  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <main
      className="min-h-screen text-white"
      style={{
        background: "#001731",
      }}
    >
      {/* Main Hero Section */}
      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-16">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12 w-full">
          {/* Profile Image Section */}
          <div className="flex-shrink-0 md:w-1/2 lg:p-[50px] p-3">
            <div className="relative flex items-end justify-center">
              {/* Glow effects */}
              <div className="absolute inset-0 bg-cyan-500/20 rounded-full blur-3xl scale-140"></div>
              <div className="absolute inset-0 bg-blue-600/30 rounded-full blur-2xl scale-115"></div>

              {/* Decorative borders */}
              <div className="absolute w-10/12 w-[400px] h-[80%] border-8 border-white"></div>
              <div className="absolute self-start -right-12 -top-12 items-end right-0 w-[100px] h-[100px] border-8 border-white"></div>

              <div className="relative">
                <div className="w-full h-full">
                  <img
                    src="/assets/sahil.png" // Assumes 'assets' is in your 'public' folder
                    alt="Sahil Suleman"
                    className="w-full h-full z-[1] border-b-8 border-white"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="flex-1 text-center lg:text-left max-w-2xl w-full">
            <p className="text-base sm:text-lg text-gray-300 mb-2 sm:mb-4">
              Hello, I&apos;m
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-2 sm:mb-4 leading-tight">
              Sahil Suleman
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl mb-4 sm:mb-8">
              And I&apos;m a{" "}
              <span className="text-cyan-400 font-semibold">
                Software Developer
              </span>
            </p>
            <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed mb-6 sm:mb-8 max-w-md mx-auto lg:mx-0">
              Welcome to Freelance Society, your trusted partner in the world
              of digital marketing, education, and freelance solutions.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start mb-6 sm:mb-8">
              <button className="px-6 sm:px-8 py-2 sm:py-3 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold rounded-lg transition-colors shadow-lg shadow-cyan-500/25 text-sm sm:text-base">
                Resume
              </button>
              <button className="px-6 sm:px-8 py-2 sm:py-3 border-2 border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white font-semibold rounded-lg transition-colors text-sm sm:text-base">
                Contact Me
              </button>
            </div>

            {/* Social Media Icons */}
            <div className="flex justify-center lg:justify-start gap-3 sm:gap-4">
              {isClient && (
                <>
                  <a
                    href="https://www.instagram.com/freelancesociety.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border p-2 bg-white rounded-lg hover:scale-110 transition-transform duration-200"
                    aria-label="Instagram"
                  >
                    <GrInstagram className="text-pink-600 w-5 h-5 sm:w-6 sm:h-6" />
                  </a>
                  <a
                    href="https://www.facebook.com/freelancesociety1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border p-2 bg-white rounded-lg hover:scale-110 transition-transform duration-200"
                    aria-label="Facebook"
                  >
                    <FaFacebookF className="text-blue-600 w-5 h-5 sm:w-6 sm:h-6" />
                  </a>
                  <a
                    href="https://www.youtube.com/@sahilsuleman-y1r"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border p-2 bg-white rounded-lg hover:scale-110 transition-transform duration-200"
                    aria-label="YouTube"
                  >
                    <FaYoutube className="text-red-600 w-5 h-5 sm:w-6 sm:h-6" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/sahil-suleman-254a34283"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border p-2 bg-white rounded-lg hover:scale-110 transition-transform duration-200"
                    aria-label="LinkedIn"
                  >
                    <CiLinkedin className="text-blue-800 w-5 h-5 sm:w-6 sm:h-6" />
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="border-t border-gray-700/50">
        <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
            <div className="text-center flex flex-row items-center gap-3 sm:gap-5 lg:border-r lg:border-gray-700/50 px-4 justify-center">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">10+</div>
              <div className="text-gray-400 text-center sm:text-left">
                <div className="font-medium text-sm sm:text-base">Years of</div>
                <div className="font-medium text-sm sm:text-base">experience</div>
              </div>
            </div>
            <div className="text-center flex flex-row items-center gap-3 sm:gap-5 lg:border-r lg:border-gray-700/50 px-4 justify-center">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">70+</div>
              <div className="text-gray-400 text-center sm:text-left">
                <div className="font-medium text-sm sm:text-base">Completed</div>
                <div className="font-medium text-sm sm:text-base">Projects</div>
              </div>
            </div>
            <div className="text-center flex flex-row items-center gap-3 sm:gap-5 lg:border-r lg:border-gray-700/50 px-4 justify-center">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">99%</div>
              <div className="text-gray-400 text-center sm:text-left">
                <div className="font-medium text-sm sm:text-base">Client</div>
                <div className="font-medium text-sm sm:text-base">satisfaction</div>
              </div>
            </div>
            <div className="text-center flex flex-row items-center gap-3 sm:gap-5 lg:border-r-0 px-4 justify-center">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">7+</div>
              <div className="text-gray-400 text-center sm:text-left">
                <div className="font-medium text-sm sm:text-base">Technologies</div>
                <div className="font-medium text-sm sm:text-base">mastered</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skills Section */}
      <div className="border-t border-gray-700/50">
        <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <h2 className="text-2xl sm:text-3xl pb-4 sm:pb-5 text-left">
            Skills
          </h2>
          <div className="flex flex-wrap gap-3 sm:gap-4 lg:gap-5 justify-start items-center">
            {[
              "Python", "JavaScript", "React", "Next.js", "Node.js", "TypeScript", "HTML/CSS", "MongoDB", "PostgreSQL", "Git", "Docker", "AWS", "Tailwind CSS", "Express.js", "+",
            ].map((skill, index) => (
              <span
                key={index}
                className="bg-[#f4f2ee] text-black px-3 sm:px-4 lg:px-5 py-1 sm:py-2 rounded-md text-sm sm:text-base font-medium hover:bg-white transition-colors duration-300 hover:transform hover:scale-105"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Projects Section */}
      <div className="border-t border-gray-700/50">
        <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <h2 className="text-2xl sm:text-3xl pb-6 sm:pb-8 text-left">
            Featured Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Project 1 */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:transform hover:scale-105">
              <div className="relative h-48 sm:h-52 bg-gradient-to-br from-cyan-500/20 to-blue-600/20">
                <img
                  src="/assets/portfolio_P1.png"
                  alt="E-Commerce Platform"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2">E-Commerce Platform</h3>
                <p className="text-gray-300 text-sm sm:text-base mb-4 leading-relaxed">A full-stack e-commerce solution with user authentication, payment integration, and admin dashboard.</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-medium">React</span>
                  <span className="px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-medium">Node.js</span>
                  <span className="px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-medium">MongoDB</span>
                  <span className="px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-medium">Stripe</span>
                </div>
                <div className="flex gap-3">
                  <a href="#" className="flex-1 text-center px-3 py-2 bg-cyan-500 hover:bg-cyan-600 text-white text-sm font-medium rounded-lg transition-colors">Live Demo</a>
                  <a href="#" className="flex-1 text-center px-3 py-2 border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white text-sm font-medium rounded-lg transition-colors">Source Code</a>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:transform hover:scale-105">
              <div className="relative h-48 sm:h-52 bg-gradient-to-br from-purple-500/20 to-pink-600/20">
                <img
                  src="/assets/portfolio_P1.png"
                  alt="Task Management App"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2">Task Management App</h3>
                <p className="text-gray-300 text-sm sm:text-base mb-4 leading-relaxed">A collaborative task management application with real-time updates, team collaboration, and progress tracking.</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-medium">React</span>
                  <span className="px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-medium">TypeScript</span>
                  <span className="px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-medium">Prisma</span>
                  <span className="px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-medium">Socket.io</span>
                </div>
                <div className="flex gap-3">
                  <a href="#" className="flex-1 text-center px-3 py-2 bg-cyan-500 hover:bg-cyan-600 text-white text-sm font-medium rounded-lg transition-colors">Live Demo</a>
                  <a href="#" className="flex-1 text-center px-3 py-2 border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white text-sm font-medium rounded-lg transition-colors">Source Code</a>
                </div>
              </div>
            </div>

            {/* Project 3 */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:transform hover:scale-105">
              <div className="relative h-48 sm:h-52 bg-gradient-to-br from-green-500/20 to-teal-600/20">
                <img
                  src="/assets/portfolio_P1.png"
                  alt="Weather Dashboard"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2">Weather Dashboard</h3>
                <p className="text-gray-300 text-sm sm:text-base mb-4 leading-relaxed">A responsive weather application with location-based forecasts, interactive maps, and detailed analytics.</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-medium">React</span>
                  <span className="px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-medium">Chart.js</span>
                  <span className="px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-medium">OpenWeather API</span>
                  <span className="px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-medium">Tailwind</span>
                </div>
                <div className="flex gap-3">
                  <a href="#" className="flex-1 text-center px-3 py-2 bg-cyan-500 hover:bg-cyan-600 text-white text-sm font-medium rounded-lg transition-colors">Live Demo</a>
                  <a href="#" className="flex-1 text-center px-3 py-2 border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white text-sm font-medium rounded-lg transition-colors">Source Code</a>
                </div>
              </div>
            </div>

            {/* Project 4 */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:transform hover:scale-105">
              <div className="relative h-48 sm:h-52 bg-gradient-to-br from-orange-500/20 to-red-600/20">
                <img
                  src="/assets/portfolio_P1.png"
                  alt="Social Media Dashboard"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2">Social Media Dashboard</h3>
                <p className="text-gray-300 text-sm sm:text-base mb-4 leading-relaxed">A comprehensive social media management tool with analytics, post scheduling, and engagement tracking.</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-medium">Vue.js</span>
                  <span className="px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-medium">Python</span>
                  <span className="px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-medium">FastAPI</span>
                  <span className="px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-medium">PostgreSQL</span>
                </div>
                <div className="flex gap-3">
                  <a href="#" className="flex-1 text-center px-3 py-2 bg-cyan-500 hover:bg-cyan-600 text-white text-sm font-medium rounded-lg transition-colors">Live Demo</a>
                  <a href="#" className="flex-1 text-center px-3 py-2 border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white text-sm font-medium rounded-lg transition-colors">Source Code</a>
                </div>
              </div>
            </div>

            {/* Project 5 */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:transform hover:scale-105">
              <div className="relative h-48 sm:h-52 bg-gradient-to-br from-indigo-500/20 to-purple-600/20">
                <img
                  src="/assets/portfolio_P1.png"
                  alt="Learning Management System"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2">Learning Management System</h3>
                <p className="text-gray-300 text-sm sm:text-base mb-4 leading-relaxed">An educational platform with course management, video streaming, quizzes, and progress tracking features.</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-medium">React</span>
                  <span className="px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-medium">Supabase</span>
                  <span className="px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-medium">Stripe</span>
                  <span className="px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-medium">Video.js</span>
                </div>
                <div className="flex gap-3">
                  <a href="#" className="flex-1 text-center px-3 py-2 bg-cyan-500 hover:bg-cyan-600 text-white text-sm font-medium rounded-lg transition-colors">Live Demo</a>
                  <a href="#" className="flex-1 text-center px-3 py-2 border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white text-sm font-medium rounded-lg transition-colors">Source Code</a>
                </div>
              </div>
            </div>

            {/* Project 6 */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:transform hover:scale-105">
              <div className="relative h-48 sm:h-52 bg-gradient-to-br from-pink-500/20 to-rose-600/20">
                <img
                  src="/assets/portfolio_P1.png"
                  alt="Portfolio Website"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2">Portfolio Website</h3>
                <p className="text-gray-300 text-sm sm:text-base mb-4 leading-relaxed">A modern, responsive portfolio website with smooth animations, dark mode, and optimized performance.</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-medium">React</span>
                  <span className="px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-medium">Framer Motion</span>
                  <span className="px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-medium">Tailwind CSS</span>
                  <span className="px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-medium">Vercel</span>
                </div>
                <div className="flex gap-3">
                  <a href="#" className="flex-1 text-center px-3 py-2 bg-cyan-500 hover:bg-cyan-600 text-white text-sm font-medium rounded-lg transition-colors">Live Demo</a>
                  <a href="#" className="flex-1 text-center px-3 py-2 border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white text-sm font-medium rounded-lg transition-colors">Source Code</a>
                </div>
              </div>
            </div>
          </div>

          {/* View All Projects Button */}
          <div className="text-center mt-8 sm:mt-12">
            <a
              href="#"
              className="inline-flex items-center px-6 sm:px-8 py-3 bg-transparent border-2 border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white font-semibold rounded-lg transition-all duration-300 hover:transform hover:scale-105"
            >
              View All Projects
              <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="border-t border-gray-700/50">
        <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <h2 className="text-2xl sm:text-3xl pb-6 sm:pb-8 text-center lg:text-left">
            What Clients Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-300 text-sm sm:text-base mb-6 leading-relaxed italic">
                  &quot;{testimonial.quote}&quot;
                </p>
                <div className="flex items-center">
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${testimonial.gradient} rounded-full flex items-center justify-center text-white font-bold text-lg mr-4`}
                  >
                    {testimonial.letter}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm sm:text-base">
                      {testimonial.name}
                    </h4>
                    <p className="text-gray-400 text-xs sm:text-sm">
                      {testimonial.title}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-8 sm:mt-12">
            <p className="text-gray-300 text-sm sm:text-base mb-4">Ready to work together?</p>
            <a
              href="#"
              className="inline-flex items-center px-6 sm:px-8 py-3 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold rounded-lg transition-all duration-300 hover:transform hover:scale-105 shadow-lg shadow-cyan-500/25"
            >
              Start Your Project
              <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}