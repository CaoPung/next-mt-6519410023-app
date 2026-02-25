export default function Projects() {
  return (
    <div className="flex flex-col justify-center h-full w-full pl-4">
      <h2 className="text-4xl font-bold mb-10">
        Featured <span className="text-[#ff5722]">Projects</span>
      </h2>

      <div className="flex flex-col gap-2">
        <h3 className="text-xl font-bold text-white">
          Manage Task App - fullstack web development
        </h3>
        
        <p className="text-[#8c8c8c] text-sm leading-relaxed max-w-2xl mb-6">
          Here&apos;s my latest project built with Next.js and Laravel, using TailwindCSS on the 
          front-end. Watch the video to see the responsive landing page in action!
        </p>

        <div className="w-full aspect-[16/10] bg-[#333333] rounded-1xl overflow-hidden border border-[#444444]">
          <img 
            src="/Featured Projects.jpg" 
            alt="Featured Projects" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}