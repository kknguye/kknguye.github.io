import ProjectCard from "../components/ProjectCard";
import VariableWeightText from "../components/VariableWeightText";
import DocSearchIcon from "../assets/icn-doc-search.svg";

const projectsData = [
  {
    title: "ResumeMatch",
    stack: "Next.js · TypeScript",
    icon: DocSearchIcon,
    href: "https://github.com/kknguye/resume-analyzer",
    demo: "https://resumematch-dev.vercel.app",
    description: `
      ResumeMatch is an AI-powered resume analyzer built with Next.js, TypeScript, Tailwind, and the Google Gemini API.
      Upload a PDF resume, paste a job description, and get a fit score, matching skills, and missing skills before you apply.
    `,
  },
]

const Projects = () => {
  return (
    <section id="projects" className="w-full h-auto p-[60px_80px_100px] !max-w-none bg-black flex justify-center items-center scroll-mt-24">
      <div className="w-[1280px] h-auto flex flex-col gap-8 items-center px-0 md:px-4 lg:px-8">
        <span className="mb-6 text-white"><VariableWeightText regularText="My" extraBoldText="Projects" /></span>

        {
          projectsData.map((project) => {
            return (
              <ProjectCard
                key={project.title}
                icon={project.icon}
                title={project.title}
                stack={project.stack}
                description={project.description}
                href={project.href}
                demo={project.demo}
              />
            )
          })
        }
      </div>
    </section>
  )
}

export default Projects;
