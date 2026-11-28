interface ExperienceCardProps {
  icon: any;
  hoverIcon?: any;
  title: string;
  dateRange: string;
  description: string;
  href?: string;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({
    icon,
    hoverIcon,
    title,
    dateRange,
    description,
    href,
}) => {
  return (
    /* Container */
    <div 
      className="
        group w-[1168px] h-[200px] flex flex-col gap-7 py-7 px-6
        border-2 rounded-lg border-zinc-500
        hover:bg-zinc-800 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]
      "
    >
        {/* Logo, Title, Date */}
        <div className="w-[1120px] flex flex-row justify-center">
            <div className="flex flex-row items-center gap-7">
                <a href={href}>
                  <img className="h-[32px] group-hover:hidden" src={icon} />
                  <img className="h-[32px] hidden group-hover:block" src={hoverIcon ?? icon} />
                </a>
                <p className="text-2xl font-semibold transition-colors duration-300 group-hover:text-white">{title}</p>
            </div>
            <p className="ml-auto self-center text-zinc-500 transition-colors duration-300 group-hover:text-zinc-400">{dateRange}</p>
        </div>

        {/* Description */}
        <p className="text-zinc-500 transition-colors duration-300 group-hover:text-zinc-400">{description}</p>
    </div>
  )
}

export default ExperienceCard;
