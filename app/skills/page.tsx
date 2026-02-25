import { FaReact, FaFigma, FaHtml5, FaJs, FaGithub } from 'react-icons/fa';
import { SiNextdotjs } from 'react-icons/si';

export default function Skills() {
  const skills = [
    { name: "React", icon: FaReact, level: "60%" },
    { name: "Figma", icon: FaFigma, level: "85%" },
    { name: "HTML/CSS", icon: FaHtml5, level: "80%" },
    { name: "Next.js", icon: SiNextdotjs, level: "80%" },
    { name: "Java Script", icon: FaJs, level: "60%" },
    { name: "GitHub", icon: FaGithub, level: "90%" },
  ];

  return (
    <div className="flex flex-col justify-center h-full w-full pl-4 py-10">
      <h2 className="text-4xl font-bold mb-10 text-white">
        My <span className="text-[#ff5722]">Skills</span>
      </h2>

      <div className="grid grid-cols-4 gap-y-12 gap-x-4">
        {skills.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <div key={index} className="flex flex-col items-center group">
              {/* ส่วนวงรี: ขอบปกติสีเทา จะเปลี่ยนเป็นสีส้มตอน hover */}
              <div className="w-24 h-40 border border-[#333333] rounded-full flex flex-col items-center justify-center gap-6 transition-all duration-300 group-hover:border-[#ff5722] cursor-pointer">
                <Icon className="text-4xl text-white group-hover:text-[#ff5722] transition-colors" />
                
                {/* ตัวเลข % แสดงผลตลอดเวลา */}
                <span className="text-sm text-[#ff5722] font-medium">
                  {skill.level}
                </span>
              </div>
              
              <span className="text-[#8c8c8c] text-sm mt-4 group-hover:text-white transition-colors">
                {skill.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}