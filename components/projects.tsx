import { ExternalLink, FolderOpen } from "lucide-react"

const projects = [
  {
    title: "MindMate",
    description:
      "A stigma-free platform that supports students dealing with stress and depression. Built to provide accessible mental health resources and community support.",
    techStack: ["HTML", "CSS", "JAVASCRIPT","PYTHON"],
  },
  {
    title: "Crypto Price Tracking",
    description:
      "CryptoTrack to solve the problem of fragmented crypto price tracking. The app uses real-time APIs to fetch live data, provides an intuitive dashboard for analysis.",
    techStack: ["HTML", "CSS", "JavaScript"],
  },
]

export function Projects() {
  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        {/* Section header */}
        <div className="mb-12 flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <FolderOpen size={20} className="text-primary" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
              Projects
            </h2>
            <div className="mt-1 h-0.5 w-12 bg-primary" />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
            >
              {/* Project number */}
              <span className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-md bg-primary/10 font-mono text-sm font-bold text-primary">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3 className="mt-2 text-xl font-bold text-foreground">
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              {/* Tech stack */}
              <div className="mt-5 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Hover indicator */}
              <div className="mt-5 flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors group-hover:text-primary">
                <ExternalLink size={14} />
                <span>View Project</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
