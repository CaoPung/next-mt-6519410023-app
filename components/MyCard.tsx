import { FaFacebook, FaXTwitter, FaInstagram, FaLinkedin, FaGoogle } from 'react-icons/fa6';

export default function MyCard() {
  return (
    <div className="bg-[#1e1e1e] p-8 rounded-[35px] w-full flex flex-col items-center border border-[#333333]">
      <div className="w-full text-left mb-6">
        <h2 className="text-3xl font-bold tracking-tight text-white">
          <span className="text-[#ff5722]">T</span>hunwa
        </h2>
      </div>

      <div className="w-full h-85 bg-white rounded-3xl mb-8 overflow-hidden flex items-end justify-center">
        <img 
          src="/tea.png" 
          alt="Profile" 
          className="w-full h-full object-cover object-bottom" 
        />
      </div>

      <div className="text-center mb-8">
        <p className="text-white text-lg font-semibold mb-1">STU ID: 6519410023</p>
        <p className="text-[#8c8c8c] text-sm">Fullstack Web Developer</p>
      </div>
      
      <div className="flex justify-center gap-4 w-full mb-10 text-2xl text-white">
        <FaFacebook className="hover:text-[#ff5722] cursor-pointer transition-colors" />
        <FaXTwitter className="hover:text-[#ff5722] cursor-pointer transition-colors" />
        <FaInstagram className="hover:text-[#ff5722] cursor-pointer transition-colors" />
        <FaLinkedin className="hover:text-[#ff5722] cursor-pointer transition-colors" />
        <FaGoogle className="hover:text-[#ff5722] cursor-pointer transition-colors" />
      </div>
      
      <button className="bg-[#ff5722] text-black w-full py-4 rounded-full font-bold uppercase text-base tracking-widest hover:bg-[#ff7043] transition-all">
        HIRE ME !
      </button>
    </div>
  );
}