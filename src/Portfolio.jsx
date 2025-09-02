import { useState } from "react";
import { motion } from "framer-motion";
import { Linkedin, Github, Mail } from "lucide-react";

export default function Portfolio() {
  const [certificates, setCertificates] = useState([]);

  const handleCertificateUpload = (e) => {
    const files = Array.from(e.target.files);
    const uploaded = files.map((file) => ({
      name: file.name,
      url: URL.createObjectURL(file),
    }));
    setCertificates([...certificates, ...uploaded]);
  };

  return (
    <div className="bg-gradient-to-b from-blue-50 via-white to-purple-50 min-h-screen text-gray-800">
      {/* Header */}
      <header className="p-6 shadow-md bg-gradient-to-r from-blue-600 to-purple-600 text-white flex flex-col md:flex-row items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Shivam Patel</h1>
          <p className="text-gray-100">DevOps Engineer | Cloud | CI/CD</p>
        </div>
        {/* Profile Picture */}
        <div className="mt-4 md:mt-0">
          <img
            src="/profile.jpg"
            alt="Shivam Patel Profile"
            className="w-24 h-24 rounded-full border-4 border-white shadow-lg object-cover"
          />
        </div>
      </header>

      {/* About */}
      <section className="p-8 max-w-4xl mx-auto">
        <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-2xl font-semibold mb-4 text-blue-700">
          About Me
        </motion.h2>
        <p>
          DevOps Engineer with 6+ years of experience designing, automating, and optimizing cloud
          infrastructure and CI/CD pipelines. Skilled in AWS, Azure, GCP, Kubernetes, and Infrastructure-as-Code
          with a proven track record of reducing costs and improving system reliability.
        </p>
      </section>

      {/* Experience */}
      <section className="p-8 bg-gradient-to-r from-purple-50 to-blue-50 shadow-sm">
        <h2 className="text-2xl font-semibold mb-4 text-purple-700">Experience</h2>
        <ul className="space-y-4">
          <li>
            <strong className="text-blue-800">Sr DevOps Engineer, Task Impetus (2024–2025)</strong>
            <p>Saved clients up to 25% in cloud spend, improved release reliability, and reduced MTTR by 35%.</p>
          </li>
          <li>
            <strong className="text-blue-800">DevOps Engineer, Kubefy (2021–2022)</strong>
            <p>Built Kubernetes clusters on GKE/AKS, integrated monitoring with Prometheus & Grafana.</p>
          </li>
          <li>
            <strong className="text-blue-800">DevOps Engineer, Diligenta (TCS) (2019–2021)</strong>
            <p>Improved deployment speed by 55% with automation and managed multi-environment setups.</p>
          </li>
          <li>
            <strong className="text-blue-800">Release Engineer, Westpac (TCS) (2018–2019)</strong>
            <p>Handled 26 production deployments with zero downtime; built CI/CD pipeline with Jenkins.</p>
          </li>
        </ul>
      </section>

      {/* Certifications */}
      <section className="p-8 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4 text-blue-700">Certifications</h2>
        <ul className="list-disc pl-5 mb-4">
          <li>Google Cloud Professional Cloud Architect</li>
          <li>Google Cloud Associate Cloud Engineer</li>
          <li>Advanced Certificate Programme in Data Science (IIIT Bangalore)</li>
        </ul>
        <input type="file" multiple onChange={handleCertificateUpload} className="border-blue-400" />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
          {certificates.map((cert, idx) => (
            <div key={idx} className="bg-gradient-to-r from-blue-100 to-purple-100 p-2 rounded shadow">
              <a href={cert.url} target="_blank" rel="noreferrer" className="text-blue-700 underline">
                {cert.name}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Socials */}
      <section className="p-8 bg-gradient-to-r from-blue-50 to-purple-50 shadow-sm">
        <h2 className="text-2xl font-semibold mb-4 text-purple-700">Connect with Me</h2>
        <div className="flex gap-6 text-blue-700">
          <a href="https://linkedin.com/in/shivam027" target="_blank" rel="noreferrer"><Linkedin /></a>
          <a href="https://github.com/" target="_blank" rel="noreferrer"><Github /></a>
          <a href="mailto:patelshivam214@gmail.com"><Mail /></a>
        </div>
      </section>

      {/* Contact */}
      <section className="p-8 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4 text-blue-700">Contact Me</h2>
        <form className="space-y-4">
          <input type="text" placeholder="Your Name" required className="border-blue-400 w-full p-2 rounded" />
          <input type="email" placeholder="Your Email" required className="border-blue-400 w-full p-2 rounded" />
          <textarea placeholder="Your Message" required className="border-blue-400 w-full p-2 rounded" />
          <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="p-6 bg-gradient-to-r from-purple-600 to-blue-600 text-center text-sm text-white">
        © {new Date().getFullYear()} Shivam Patel. All rights reserved.
      </footer>
    </div>
  );
}