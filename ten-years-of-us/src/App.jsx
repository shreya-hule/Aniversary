
import { useRef, useState } from "react";
import Home from "./pages/Home";
import MusicPlayer from "./components/MusicPlayer";

function App() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
      } catch (error) {
        console.error("Music could not play:", error);
      }
    } else {
      audio.pause();
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/music/song.mp3"
        loop
        preload="auto"
        onPause={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
      />

      <Home />

      <MusicPlayer
        playing={playing}
        onToggle={toggleMusic}
      />
    </>
  );
}

export default App;
