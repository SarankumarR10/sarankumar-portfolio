import cert1 from "./assets/cer1.jpg";
import cert2 from "./assets/cer2.jpg";
import cert3 from "./assets/cer3.jpg";
import cert4 from "./assets/cer4.jpg";
import cert5 from "./assets/cer5.jpg";
import cert6 from "./assets/cer6.jpg";
import cert7 from "./assets/cer7.jpg";
import profile from "./assets/profile.jpg";
export default function Portfolio() {
  const skills = {
    Frontend: ["HTML", "CSS", "JavaScript", "React.js"],
    Backend: ["Java", "Node.js", "PHP", "Python"],
    Database: ["MySQL", "MongoDB"],
    Tools: ["Git", "GitHub", "VS Code"],
  };

  const projects = [
    {
      title: "Medical Web Consultation System",
      desc: "Real-time healthcare consultation platform with video calls, e-prescriptions, appointments, and health records.",
      tech: "React.js, Spring Boot, MySQL, WebRTC, WebSocket",
    },
    {
      title: "Psychologist Portfolio Website",
      desc: "Designed and developed a modern psychologist portfolio website featuring appointment booking, mental wellness information, therapy services, responsive UI, and contact integration.",
      tech: "React.js, Tailwind CSS, JavaScript",
    },
  ];

  const certifications = [
    {
      title: "The Complete Full-Stack Web Development Bootcamp",
      provider: "Udemy",
      image: cert1,
    },
    {
      title: "KRIYA 2025 - SpeedDrifters 2.0",
      provider: "PSG College of Technology",
      image: cert2,
    },
    {
      title: "Artificial Intelligence Internship",
      provider: "NoviTech R&D Pvt Ltd",
      image: cert3,
    },
    {
      title: "Java 17 Masterclass",
      provider: "Udemy",
      image: cert4,
    },
    {
      title: "Microsoft Certified: Power BI Data Analyst",
      provider: "Microsoft",
      image: cert5,
    },
    {
      title: "Data Science for Beginners",
      provider: "Board Infinity",
      image: cert6,
    },
    {
      title: "Master SQL Development",
      provider: "LinkedIn Learning",
      image: cert7,
    },
  ];

  return (
    <div className="bg-black text-white min-h-screen font-sans scroll-smooth">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-black/40 backdrop-blur-lg border-b border-white/10 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-2xl font-bold text-cyan-400">
            Sarankumar
          </h1>

          <div className="hidden md:flex gap-6 text-sm">
            <a href="#home" className="hover:text-cyan-400">Home</a>
            <a href="#about" className="hover:text-cyan-400">About</a>
            <a href="#skills" className="hover:text-cyan-400">Skills</a>
            <a href="#projects" className="hover:text-cyan-400">Projects</a>
            <a href="#certifications" className="hover:text-cyan-400">Certifications</a>
            <a href="#contact" className="hover:text-cyan-400">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center px-6"
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-cyan-400 text-lg mb-3">Hello, I'm</p>

            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
              Sarankumar R
            </h1>

            <h2 className="text-2xl md:text-3xl text-gray-300 mb-6">
              Computer Science Engineering Student
            </h2>

            <p className="text-gray-400 leading-8 text-lg mb-8">
              Passionate Full Stack Developer with strong interest in
              real-time applications, cybersecurity, and modern web
              technologies.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="px-6 py-3 bg-cyan-500 rounded-2xl hover:bg-cyan-400 transition"
              >
                View Projects
              </a>

              <a
                href="/resume.pdf"
                className="px-6 py-3 border border-cyan-400 rounded-2xl hover:bg-cyan-500/20 transition"
              >
                Download Resume
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-80 h-80 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 p-1 shadow-2xl shadow-cyan-500/40">
              <div className="w-full h-full rounded-full bg-black flex items-center justify-center text-7xl font-bold text-cyan-400">
                <img
                  src={profile}
                  alt="profile"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-10 text-cyan-400">
            About Me
          </h2>

          <div className="bg-white/5 border border-white/10 backdrop-blur-lg rounded-3xl p-10 leading-8 text-gray-300 text-lg">
            I am a Computer Science Engineering student at Velammal
            College of Engineering and Technology, Madurai. I enjoy
            building scalable web applications using React.js, Java,
            Spring Boot, MySQL, and WebRTC.
            <br />
            <br />
            I have experience developing real-time applications including
            doctor-patient consultation systems with video calling,
            e-prescriptions, health records, and live communication.
            I am also interested in cybersecurity and software
            development.
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-24 px-6 bg-white/5">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-cyan-400">
            Skills
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Object.entries(skills).map(([category, items]) => (
              <div
                key={category}
                className="bg-black/40 border border-white/10 rounded-3xl p-6 backdrop-blur-lg hover:scale-105 transition"
              >
                <h3 className="text-2xl font-semibold mb-6 text-cyan-300">
                  {category}
                </h3>

                <div className="flex flex-wrap gap-3">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="px-4 py-2 rounded-full bg-cyan-500/20 border border-cyan-400/30 text-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-cyan-400">
            Projects
          </h2>

          <div className="grid md:grid-cols-2 gap-10">
            {projects.map((project) => (
              <div
                key={project.title}
                className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-lg hover:-translate-y-2 transition duration-300"
              >
                <h3 className="text-3xl font-bold mb-4 text-white">
                  {project.title}
                </h3>

                <p className="text-gray-400 leading-7 mb-5">
                  {project.desc}
                </p>

                <div className="text-cyan-300 text-sm mb-6">
                  {project.tech}
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
   <section
     id="certifications"
     className="py-24 px-6 bg-white/5"
   >
     <div className="max-w-7xl mx-auto">
       <h2 className="text-4xl font-bold mb-14 text-cyan-400 text-center">
         Certifications
       </h2>

       <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
         {certifications.map((cert) => (
           <div
             key={cert.title}
             className="bg-black/40 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-lg hover:scale-105 hover:shadow-cyan-500/30 hover:shadow-2xl transition duration-300"
           >
             <div className="overflow-hidden">
               <img
                 src={cert.image}
                 alt={cert.title}
                 className="w-full h-64 object-cover hover:scale-110 transition duration-500"
               />
             </div>

             <div className="p-6">
               <h3 className="text-xl font-bold text-white mb-3 leading-8">
                 {cert.title}
               </h3>

               <p className="text-cyan-300 mb-5">
                 {cert.provider}
               </p>

               <a
                 href={cert.image}
                 target="_blank"
                 rel="noreferrer"
                 className="block text-center py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition font-semibold"
               >
                 View Certificate
               </a>
             </div>
           </div>
         ))}
       </div>
     </div>
   </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-10 text-cyan-400">
            Contact Me
          </h2>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-10 backdrop-blur-lg">
            <p className="text-lg mb-4 text-gray-300">
              📧 23csec56.sarankumar@gmail.com
            </p>

            <p className="text-lg mb-8 text-gray-300">
              📱 +91 70921 34075
            </p>

            <div className="flex justify-center gap-6 flex-wrap">
              <a
                href="https://github.com/SarankumarR10"
                target="_blank"
                className="px-6 py-3 bg-cyan-500 rounded-2xl hover:bg-cyan-400 transition"
              >
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/sarankumar-r-9558b3298"
                target="_blank"
                className="px-6 py-3 border border-cyan-400 rounded-2xl hover:bg-cyan-500/20 transition"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-500 border-t border-white/10">
        © 2026 Sarankumar R • Computer Science Engineering Student
      </footer>
    </div>
  );
}
