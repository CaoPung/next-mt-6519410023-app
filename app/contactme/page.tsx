export default function ContactMe() {
  return (
    <div className="flex flex-col justify-center h-full w-full pl-4">
      <h2 className="text-4xl font-bold mb-10">
        Contact <span className="text-[#ff5722]">Me</span>
      </h2>

      <form className="flex flex-col gap-6 max-w-lg">
        <div className="flex gap-4">
          <div className="flex flex-col gap-2 flex-1">
            <label className="text-xs uppercase tracking-widest text-white font-semibold">Full Name</label>
            <input 
              type="text" 
              placeholder="Your Name" 
              className="bg-transparent border-b border-[#333333] py-2 focus:border-[#ff5722] outline-none text-sm transition-colors"
            />
          </div>
          <div className="flex flex-col gap-2 flex-1">
            <label className="text-xs uppercase tracking-widest text-white font-semibold">Email Address</label>
            <input 
              type="email" 
              placeholder="Your Email" 
              className="bg-transparent border-b border-[#333333] py-2 focus:border-[#ff5722] outline-none text-sm transition-colors"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs uppercase tracking-widest text-white font-semibold">Subject</label>
          <input 
            type="text" 
            placeholder="Subject" 
            className="bg-transparent border-b border-[#333333] py-2 focus:border-[#ff5722] outline-none text-sm transition-colors"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs uppercase tracking-widest text-white font-semibold">Message</label>
          <textarea 
            placeholder="Write your message here..." 
            rows={4}
            className="bg-transparent border-b border-[#333333] py-2 focus:border-[#ff5722] outline-none text-sm transition-colors resize-none"
          ></textarea>
        </div>

        <button 
          type="submit"
          className="bg-[#ff5722] text-black font-bold py-4 rounded-xl mt-4 uppercase text-sm tracking-widest hover:bg-orange-600 transition-all shadow-lg shadow-orange-900/20"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}