export default function EduExp() {
  return (
    <div className="flex flex-col justify-center h-full w-full pl-4">
      <h2 className="text-4xl font-bold mb-10">
        Education & <span className="text-[#ff5722]">Experience</span>
      </h2>
      
      <div className="flex flex-col gap-8">
        <div>
          <span className="text-[#ff5722] text-sm font-medium">2022 - Present</span>
          <h3 className="text-white font-bold text-lg mt-1">UI/UX Designer</h3>
          <p className="text-[#8c8c8c] text-sm">Freelance</p>
          <h3 className="text-white font-bold text-lg mt-2">Fullstack Web Developer</h3>
          <p className="text-[#8c8c8c] text-sm">Freelance</p>
        </div>

        <div>
          <span className="text-[#8c8c8c] text-sm">2022- 2025</span>
          <h3 className="text-white font-bold text-lg mt-1">Bachelor Degree in Technology Digital and Innovation</h3>
          <p className="text-[#8c8c8c] text-sm">Southeast Asia University</p>
        </div>

        <div>
          <span className="text-[#8c8c8c] text-sm">2016- 2021</span>
          <h3 className="text-white font-bold text-lg mt-1">High school</h3>
          <p className="text-[#8c8c8c] text-sm">Taweethapiseck School</p>
        </div>
      </div>
    </div>
  );
}