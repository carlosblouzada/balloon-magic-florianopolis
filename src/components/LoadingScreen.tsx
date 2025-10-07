import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

const LoadingScreen = ({ onLoadingComplete }: LoadingScreenProps) => {
  const [isVideoEnded, setIsVideoEnded] = useState(false);

  useEffect(() => {
    const video = document.getElementById('loading-video') as HTMLVideoElement;
    
    if (video) {
      video.play().catch((error) => {
        console.log("Autoplay prevented:", error);
        // Se o autoplay falhar, termina o loading após 3 segundos
        setTimeout(() => {
          setIsVideoEnded(true);
          setTimeout(onLoadingComplete, 500);
        }, 3000);
      });
    }
  }, [onLoadingComplete]);

  const handleVideoEnd = () => {
    setIsVideoEnded(true);
    setTimeout(onLoadingComplete, 500);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
      >
        <video
          id="loading-video"
          className="w-full h-full object-cover"
          playsInline
          muted
          onEnded={handleVideoEnd}
          preload="auto"
        >
          <source src="/videos/loading.mp4" type="video/mp4" />
        </video>
      </motion.div>
    </AnimatePresence>
  );
};

export default LoadingScreen;
