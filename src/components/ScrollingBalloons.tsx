import { useState, useEffect } from 'react';
import FloatingBalloon from './FloatingBalloon';
import balloonGold from '@/assets/balloon-gold.png';

const ScrollingBalloons = () => {
  const [mounted, setMounted] = useState(false);
  const [balloonPopped, setBalloonPopped] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleBalloonPop = () => {
    setBalloonPopped(true);
    // Optional: Reset after some time to show a new balloon
    setTimeout(() => {
      setBalloonPopped(false);
    }, 5000); // 5 seconds
  };

  if (!mounted) return null;

  return (
    <>
      {!balloonPopped && (
        <FloatingBalloon
          src={balloonGold}
          alt="Golden balloon - Click to pop!"
          className="top-1/2 right-[10%]"
          size="lg"
          delay={0}
          opacity={0.9}
          followScroll={true}
          onPop={handleBalloonPop}
        />
      )}
    </>
  );
};

export default ScrollingBalloons;