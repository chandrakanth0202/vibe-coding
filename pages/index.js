import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const projects = [
  {
    id: "ai-influencer",
    title: "AI Influencer Tracker",
    short: "Tracked 50+ creators, analyzed engagement trends.",
    details: "Built a dataset of 50+ AI influencers across LinkedIn and YouTube. Used automation tools to track engagement metrics and visualize top-performing creators.",
    tools: ["Python", "Notion API", "Google Sheets", "Pandas"],
  },
  {
    id: "stack-showdown",
    title: "Stack Showdown",
    short: "Compared top AI tech stacks with data visuals.",
    details: "Created comparison dashboards showing performance differences between GPT, Claude, Gemini, and local models using charts.",
    tools: ["Next.js", "Chart.js", "TailwindCSS"],
  },
  {
    id: "content-forge",
    title: "AI Content Forge",
    short: "Built agent that turns articles into viral posts.",
    details: "Designed an AI agent that summarizes long content into high-engagement LinkedIn and Twitter posts automatically.",
    tools: ["OpenAI API", "LangChain", "Python"],
  },
  {
    id: "vibe-sprint",
    title: "Vibe Coding Sprint",
    short: "Developed SPA that searches and parses HTML content.",
    details: "Created a single-page React app that extracts top DOM content chunks from websites based on queries.",
    tools: ["React", "BeautifulSoup", "FastAPI"],
  },
  {
    id: "viral-replicator",
    title: "Viral Replicator",
    short: "Simulated trending AI posts using automated content agents.",
    details: "Used trend analysis and AI generation to reproduce viral AI-related posts, studying engagement triggers.",
    tools: ["GPT-4", "Notion AI", "Canva"],
  },
  {
    id: "ai-agent-challenge",
    title: "AI Agent Challenge",
    short: "Created AI agent that repurposes content into multiple formats.",
    details: "Developed an intelligent agent capable of scanning existing blogs and converting them into summaries, tweets, and short scripts.",
    tools: ["Python", "LangChain", "OpenAI API"],
  },
  {
    id: "automation-arena",
    title: "Automation Arena",
    short: "Automated content posting workflows using n8n/Gumloop.",
    details: "Connected AI content generation with automation tools to schedule and post content automatically on LinkedIn.",
    tools: ["n8n", "Zapier", "Gumloop"],
  },
];

export default function Home() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <div className="min-h-screen bg-dark text-white font-sans">
      {/* Header */}
      <header className="text-center py-10">
        <h1 className="text-4xl font-bold text-primary">Vibe Coding Portfolio</h1>
        <p className="text-gray-400 mt-2">
          Showcasing AI Innovation, Automation, and Content Intelligence
        </p>
      </header>

      {/* Project Grid */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 px-10 pb-10">
        {projects.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="bg-gray-800 rounded-2xl p-6 hover:bg-gray-700 shadow-md hover:shadow-xl transition-all"
          >
            <h2 className="text-xl font-semibold mb-2 text-primary">{p.title}</h2>
            <p className="text-gray-300 mb-4">{p.short}</p>
            <button
              onClick={() => setActiveProject(p)}
              className="bg-primary text-dark px-4 py-2 rounded-md font-medium hover:bg-cyan-400 transition"
            >
              View Details
            </button>
          </motion.div>
        ))}
      </section>

      {/* Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-gray-900 rounded-2xl p-8 max-w-lg w-full mx-4 relative"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <button
                className="absolute top-3 right-4 text-gray-400 hover:text-white text-2xl"
                onClick={() => setActiveProject(null)}
              >
                ✕
              </button>
              <h2 className="text-2xl font-bold text-primary mb-3">{activeProject.title}</h2>
              <p className="text-gray-300 mb-4">{activeProject.details}</p>
              <div className="mb-4">
                <h3 className="text-gray-400 font-semibold mb-2">Tools Used:</h3>
                <div className="flex flex-wrap gap-2">
                  {activeProject.tools.map((tool) => (
                    <span
                      key={tool}
                      className="bg-gray-700 px-3 py-1 rounded-full text-sm text-gray-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-3">
                <button
                  className="bg-primary text-dark px-4 py-2 rounded-md font-medium hover:bg-cyan-400 transition"
                  onClick={() => window.open("https://github.com/", "_blank")}
                >
                  GitHub
                </button>
                <button
                  className="border border-primary text-primary px-4 py-2 rounded-md font-medium hover:bg-primary hover:text-dark transition"
                  onClick={() => window.open("https://example.com/demo", "_blank")}
                >
                  View Demo
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="text-center py-6 border-t border-gray-700 text-gray-400">
        © 2025 Vibe Coding • Built by You 🚀
      </footer>
    </div>
  );
}
