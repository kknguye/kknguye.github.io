interface ProjectCardProps {
  icon: string;
  title: string;
  stack: string;
  description: string;
  href: string;
  demo?: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
    icon,
    title,
    stack,
    description,
    href,
    demo,
}) => {
  return (
    /* Container */
    <div 
      className="
        group w-[1168px] min-h-[200px] flex flex-col gap-7 py-7 px-6 bg-zinc-900
        border-2 rounded-lg border-zinc-500
        hover:bg-zinc-100 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]
      "
    >
        {/* Logo, Title, Stack */}
        <div className="w-[1120px] flex flex-row justify-center text-white">
            <div className="flex flex-row items-center gap-7">
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${title} on GitHub`}>
                  <img className="h-[32px] brightness-0 invert group-hover:invert-0 transition-[filter] duration-300" src={icon} />
                </a>
                <p className="text-2xl font-semibold transition-colors duration-300 group-hover:text-black">{title}</p>
            </div>
            <p className="ml-auto self-center text-zinc-400 transition-colors duration-300 group-hover:text-zinc-500">{stack}</p>
        </div>

        {/* Description */}
        <p className="text-zinc-400 transition-colors duration-300 group-hover:text-zinc-500">
          {description}
          {demo && (
            <>
              {" "}
              <a href={demo} target="_blank" rel="noopener noreferrer" className="underline">
                Live demo
              </a>
            </>
          )}
        </p>
    </div>
  )
}

export default ProjectCard;
