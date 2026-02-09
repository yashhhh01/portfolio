import { User } from "lucide-react"

export function About() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        {/* Section header */}
        <div className="mb-12 flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <User size={20} className="text-primary" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
              About Me
            </h2>
            <div className="mt-1 h-0.5 w-12 bg-primary" />
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-5">
          <div className="md:col-span-3">
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {
                "I'm a Computer Science student with a deep passion for web development and software engineering. My journey started with curiosity about how websites work, and has grown into a commitment to building elegant, scalable applications."
              }
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              I love solving complex problems, learning new technologies, and
              building products that make a difference. When I'm not coding, you
              can find me exploring open-source projects and sharpening my
              problem-solving skills.
            </p>
          </div>

          {/* Quick facts */}
          <div className="flex flex-col gap-4 md:col-span-2">
            {[
              { label: "Name", value: "Yash Vardhan Singh" },
              { label: "Role", value: "Full Stack Developer" },
              { label: "Status", value: "CS Student" },
              { label: "Focus", value: "Web Development" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-border bg-card p-4"
              >
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {item.label}
                </p>
                <p className="mt-1 font-semibold text-foreground">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
