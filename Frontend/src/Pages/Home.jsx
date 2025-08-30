import { useNavigate } from 'react-router-dom';
import Prism from '../components/Prism';
import { FaLocationArrow } from "react-icons/fa";
const Home = () => {
    const navigate = useNavigate();
  return (
    <div className="bg-black w-full h-screen relative">
      <Prism
        animationType="hover"
        timeScale={0.4}
        height={3}
        baseWidth={5}
        scale={2.5}
        hueShift={0.5}
        colorFrequency={1.5}
        noise={0}
        glow={0.5}
        bloom={1.2}
        suspendWhenOffscreen={true}
      />
      <div className="absolute flex flex-col gap-y-5 items-center justify-center w-full h-full top-0 left-0">
        <h1 className="text-white font-Chillax font-medium text-7xl">
          Wellcome to ROXI AI
        </h1>
        <p className="text-zinc-400 max-w-2xl font-Satoshi text-center">
          Create without limits, Ask without fear, Research without borders, and
          Gather infinite knowledge — All Powered by Next-Gen AI.
        </p>
        <button
          onClick={() => navigate("/chat")}
          className="bg-white relative group overflow-hidden after:absolute after:w-full after:scale-105 after:h-full after:top-0 after:-left-[105%] after:bg-black hover:after:left-0 after:transition-all after:duration-500 cursor-pointer font-Satoshi font-semibold mt-5 px-10 rounded-full py-3">
          <span className="flex items-center gap-x-2 relative z-20 group-hover:text-white transition-all duration-500">
            Start Chat Now
            <FaLocationArrow />
          </span>
        </button>
        <h6 className="absolute bottom-5 font-Satoshi text-zinc-500">
          Copyright &copy; by Sc-Designs {new Date().getFullYear()}{" "}
        </h6>
      </div>
    </div>
  );
}

export default Home