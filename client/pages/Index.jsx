import { useState, useEffect } from "react";
import {
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
  Award,
  Briefcase,
  Code2,
  Palette,
  Smartphone,
  Globe,
} from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Index() {
  const [activeTab, setActiveTab] = useState("all");

  useEffect(() => {
    AOS.init({
      duration: 800,
      offset: 100,
      easing: "ease-in-out",
      once: false,
    });
  }, []);

  const smoothScrollTo = (elementId) => {
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const projects = [
    {
      id: 1,
      title: "Movie App",
      category: "development",
      image: "movie.png",
      description:
        "A Nice Movie App Made In React Using TMDB Api ",
      tech: ["React", "Tailwind CSS"],
      link: "https://react-movie-website-xi.vercel.app/",
    },
    {
      id: 2,
      title: "E‑commerce Monsta Store",
      category: "development",
      image: "monsta.png",
      description:
        "A E Commerce store with product pages, cart, checkout .",
      tech: ["Next.js", "Tailwind CSS", "Redux"],
      link: "https://next-monsta-website.vercel.app/",
    },
    {
      id: 3,
      title: "Blinkit Clone",
      category: "development",
      image: "/blinkit.png",
      description: "A Blink iT Clone Made In React Using Free Api And Context API",
      tech: ["React", "Tailwind CSS", "Context API"],
      link: "https://react-binkit-project.vercel.app/",
    },
  ];

  const filteredProjects =
    activeTab === "all"
      ? projects
      : projects.filter((p) => p.category === activeTab);

  return (
    <>
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-gray-900">Jitendra</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <button
                onClick={() => smoothScrollTo("home")}
                className="text-gray-900 hover:text-blue-600 transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => smoothScrollTo("about")}
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                About
              </button>
              <button
                onClick={() => smoothScrollTo("services")}
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                Service
              </button>
              <button
                onClick={() => smoothScrollTo("portfolio")}
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                Portfolio
              </button>
            </nav>
            <div className="flex items-center space-x-4">
              <a
                href="https://www.linkedin.com/in/jitendra-prajapat-5089041b1/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/Star-codding"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <button
                onClick={() => smoothScrollTo("contact")}
                className="bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
              >
                Contact Me
              </button>
            </div>
          </div>
        </div>
      </header>
      <div className="min-h-screen bg-gray-50 overflow-hidden">
        {/* Hero Section */}
        <section id="home" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div data-aos="fade-right">
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                  Hello! I'm Jitendra
                  <br />
                  <span className="text-gray-600">Prajapat</span>
                </h1>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  Frontend Developer • React & Next.js
                </p>
                <p className="text-gray-500 mb-8 leading-relaxed">
                  I Can build high‑performance, accessible web apps using React,
                  Next.js and Tailwind CSS. I focus on clean architecture, and
                  great User Experience.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="/Jitendra_Prajapat_Resume.pdf"
                    download
                    className="bg-gray-900 text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors text-center"
                  >
                    Download CV
                  </a>
                </div>
              </div>
              <div className="flex justify-center " data-aos="fade-left">
                <div className="relative">
                  <img
                    src="/my-image.jpg"
                    alt="Jitendra Prajapat"
                    className="w-80 h-96 object-cover rounded-2xl shadow-2xl"
                  />
                  <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-xl shadow-lg">
                    <p className="text-sm text-gray-600">Frontend Developer</p>
                    <p className="text-xs text-gray-400">
                      Based in Jodhpur, India
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About/Skills Section */}
        <section id="about" className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12" data-aos="fade-up">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                React & Next.js Focused Frontend Developer
              </h2>
            </div>
            {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div
                className="text-center"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center mx-auto mb-4">
                  <Code2 className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">20+</h3>
                <p className="text-gray-600 text-sm">
                  Small Js Projects Completed
                </p>
              </div>
            </div> */}
            {/* Skills badges */}
            <div
              className="mt-8 flex flex-wrap gap-2 justify-center"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              {[
                "React",
                "Next.js",
                "JavaScript",
                "Tailwind CSS",
                "Redux",
                "REST APIs",
                "HTML5",
                "CSS3",
                "Git / GitHub",
                "Vite",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 bg-white text-gray-700 border border-gray-200 rounded-full text-sm transition-all duration-200 hover:bg-gray-900 hover:text-white hover:border-gray-900 hover:shadow-sm hover:-translate-y-0.5"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12" data-aos="fade-up">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                I Can Help You With
              </h2>
            </div>
            <div className=" gap-8">
              <div className="bg-gray-50 p-8 rounded-2xl" data-aos="fade-right">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                  <Code2 className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  React & Next.js Website Development
                </h3>
                <p className="text-gray-600 mb-6 capitalize">
                  Building modern websites with React and Next.js. Clean
                  architecture, reusable UI, and best practices.
                </p>
                <button
                  onClick={() => smoothScrollTo("portfolio")}
                  className="text-blue-600 font-semibold hover:text-blue-700 transition-colors"
                >
                  View Work →
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section id="portfolio" className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12" data-aos="fade-up">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                My Recent Projects
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
              {filteredProjects.map((project, index) => (
                <div
                  key={project.id}
                  className="group bg-white rounded-xl shadow-sm overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-bold text-gray-900 mb-2">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <a
                      href={project.link}
                      target="_blank"
                      className="mt-auto w-full bg-gray-900 text-white py-2 px-4 rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                    >
                      View Project <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience & Awards */}
        {/* <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12"> */}
        {/* Work Experience */}
        {/* <div data-aos="fade-right">
                <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                  <Briefcase className="w-6 h-6" />
                  Work Experience
                </h2> */}

        {/* <div className="space-y-6">
                  {experiences.map((exp, index) => (
                    <div
                      key={index}
                      className="border-l-2 border-gray-200 pl-6 pb-6"
                      data-aos="fade-up"
                      data-aos-delay={index * 100}
                    >
                      <div className="relative">
                        <div className="absolute -left-8 w-3 h-3 bg-gray-400 rounded-full"></div>
                        <h3 className="font-semibold text-gray-900">
                          {exp.title}
                        </h3>
                        <p className="text-sm text-gray-500 mb-2">
                          {exp.period}
                        </p>
                        <p className="text-gray-600">{exp.description}</p>
                      </div>
                    </div>
                  ))}
                </div> */}
        {/* </div> */}

        {/* Awards & Recognition */}
        {/* <div data-aos="fade-left">
                <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                  <Award className="w-6 h-6" />
                  Awards & Recognition
                </h2>
                <div className="space-y-6">
                  {awards.map((award, index) => (
                    <div
                      key={index}
                      className="border-l-2 border-gray-200 pl-6 pb-6"
                      data-aos="fade-up"
                      data-aos-delay={index * 100}
                    >
                      <div className="relative">
                        <div className="absolute -left-8 w-3 h-3 bg-yellow-400 rounded-full"></div>
                        <h3 className="font-semibold text-gray-900">
                          {award.title}
                        </h3>
                        <p className="text-sm text-gray-500 mb-1">
                          {award.organization}
                        </p>
                        <p className="text-xs text-gray-400">{award.year}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div> */}
        {/* </div>
          </div>
        </section> */}

        {/* Contact Section */}
        <section id="contact" className="py-16 bg-gray-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-4" data-aos="fade-up">
              Let's Work Together!
            </h2>
            <p
              className="text-gray-300 mb-8 max-w-2xl mx-auto"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              Have a project in mind? Let's discuss how we can bring your ideas
              to life with clean, efficient code and beautiful design.
            </p>
            <div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <button
                onClick={() =>
                  (window.location.href = "mailto:jitendraprajapat@gmail.com")
                }
                className="bg-white text-gray-900 px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
              >
                <Mail className="w-5 h-5" />
                Send Email
              </button>
              <button
                onClick={() => (window.location.href = "tel:+6378643867")}
                className="border border-gray-600 text-white px-8 py-3 rounded-lg hover:border-gray-500 transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-400 py-8 border-t border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center mb-4 md:mb-0">
                <span className="text-white text-xl font-bold mr-8">
                  Jitendra
                </span>
                <div className="flex space-x-6">
                  <button
                    onClick={() => smoothScrollTo("home")}
                    className="hover:text-white transition-colors"
                  >
                    Home
                  </button>
                  <button
                    onClick={() => smoothScrollTo("about")}
                    className="hover:text-white transition-colors"
                  >
                    About
                  </button>
                  <button
                    onClick={() => smoothScrollTo("services")}
                    className="hover:text-white transition-colors"
                  >
                    Service
                  </button>
                  <button
                    onClick={() => smoothScrollTo("portfolio")}
                    className="hover:text-white transition-colors"
                  >
                    Portfolio
                  </button>
                </div>
              </div>
              <div className="flex space-x-4">
                <a
                  href="https://www.linkedin.com/in/jitendra-prajapat-5089041b1/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://github.com/Star-codding"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-gray-800 text-center">
              <p>&copy; 2025 Jitendra Prajapat. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
