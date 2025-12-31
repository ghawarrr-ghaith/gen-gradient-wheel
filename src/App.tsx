import { useState, useMemo, useEffect, useRef } from 'react';
import chroma from 'chroma-js';
import clsx from 'clsx';
import Bg from './components/Bg';
import Picker from './components/Picker';
import Pointer from './components/Pointer';
import Ratio from './components/Ratio';
import './styles/main.scss';

function App() {
  const [colorsOuter] = useState<string[]>(['#ff0000', '#ffff00', '#00ff00', '#00ffff', '#0000ff', '#ff00ff']);
  const [shift, setShift] = useState<number>(0.05);
  const [pointer, setPointer] = useState<number>(0);
  const [ratio, setRatio] = useState<number>(0.5);
  const [colorUI, setColorUI] = useState<string>('#212121');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [visibleUI, setVisibleUI] = useState<boolean>(true);
  const [animateUI, setAnimateUI] = useState<boolean>(false);
  const [didScroll, setDidScroll] = useState<boolean>(false);

  const playAnimationRef = useRef<number | null>(null);
  const listenRef = useRef<boolean>(false);

  const mod = useMemo(() => ({
    brighten: 4 - ratio * 4
  }), [ratio]);

  const colorsInner = useMemo(() =>
    colorsOuter.map(color => chroma(color).brighten(mod.brighten).hex()),
    [colorsOuter, mod.brighten]
  );

  const colorOuter = useMemo(() =>
    chroma(`hsl(${pointer * 360}, 100%, 50%)`).hex(),
    [pointer]
  );

  const colorInner = useMemo(() =>
    chroma(`hsl(${(pointer + shift) * 360 % 360}, 100%, 50%)`).brighten(mod.brighten).hex(),
    [pointer, shift, mod.brighten]
  );

  // CSS variables
  useEffect(() => {
    document.documentElement.style.setProperty('--colorInner', colorInner);
    document.documentElement.style.setProperty('--colorOuter', colorOuter);
    document.documentElement.style.setProperty('--colorUI', colorUI);
  }, [colorInner, colorOuter, colorUI]);

  // Mouse/Touch drag handlers
  const handleMove = (pageX: number, pageY: number) => {
    if (!listenRef.current) return;
    const radians = Math.atan2(pageY - window.innerHeight * 0.5, pageX - window.innerWidth * 0.5);
    const deg = radians * (180 / Math.PI);
    setPointer(((deg + 360 + 90) % 360) / 380);
  };

  const handleStart = (e: MouseEvent | TouchEvent) => {
    listenRef.current = true;
    if ('touches' in e) {
      handleMove(e.touches[0].pageX, e.touches[0].pageY);
    } else {
      handleMove(e.pageX, e.pageY);
    }
  };

  const handleStop = () => {
    listenRef.current = false;
  };

  const handleMouseMove = (e: MouseEvent) => {
    handleMove(e.pageX, e.pageY);
  };

  const handleTouchMove = (e: TouchEvent) => {
    handleMove(e.touches[0].pageX, e.touches[0].pageY);
  };

  // Wheel handler
  const handleWheel = (e: WheelEvent) => {
    setShift(prev => prev + Math.sign(e.deltaY) / 250);
    if (!didScroll && Math.abs(shift) > 0.05) {
      setDidScroll(true);
    }
  };

  // Keyboard handler
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.which === 38) { // up
      setShift(prev => prev + 0.005);
    } else if (e.which === 40) { // down
      setShift(prev => prev - 0.005);
    }
  };

  // Event listeners
  useEffect(() => {
    const actionsEl = document.querySelector('.actions');

    const stopProp = (e: Event) => {
      e.stopPropagation();
    };

    document.addEventListener('mousedown', handleStart as EventListener);
    document.addEventListener('touchstart', handleStart as EventListener);
    document.addEventListener('mouseup', handleStop);
    document.addEventListener('touchend', handleStop);
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('touchmove', handleTouchMove);
    document.addEventListener('wheel', handleWheel);
    document.addEventListener('keydown', handleKeyDown);

    if (actionsEl) {
      actionsEl.addEventListener('mousedown', stopProp);
      actionsEl.addEventListener('touchstart', stopProp);
      actionsEl.addEventListener('mouseup', stopProp);
      actionsEl.addEventListener('touchend', stopProp);
    }

    return () => {
      document.removeEventListener('mousedown', handleStart as EventListener);
      document.removeEventListener('touchstart', handleStart as EventListener);
      document.removeEventListener('mouseup', handleStop);
      document.removeEventListener('touchend', handleStop);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('wheel', handleWheel);
      document.removeEventListener('keydown', handleKeyDown);

      if (actionsEl) {
        actionsEl.removeEventListener('mousedown', stopProp);
        actionsEl.removeEventListener('touchstart', stopProp);
        actionsEl.removeEventListener('mouseup', stopProp);
        actionsEl.removeEventListener('touchend', stopProp);
      }
    };
  }, [shift, didScroll]);

  // Animation loop
  useEffect(() => {
    if (isPlaying) {
      const animate = () => {
        setPointer(prev => prev + 0.0001);
        setShift(prev => prev + 0.0025);
        playAnimationRef.current = requestAnimationFrame(animate);
      };
      playAnimationRef.current = requestAnimationFrame(animate);
    } else {
      if (playAnimationRef.current !== null) {
        cancelAnimationFrame(playAnimationRef.current);
      }
    }

    return () => {
      if (playAnimationRef.current !== null) {
        cancelAnimationFrame(playAnimationRef.current);
      }
    };
  }, [isPlaying]);

  const toggleDiscrete = () => {
    setColorUI(prev => prev === '#212121' ? 'transparent' : '#212121');
  };

  const togglePlay = () => {
    setIsPlaying(prev => !prev);
  };

  const copyToClipboard = async () => {
    const text = `linear-gradient(${colorOuter}, ${colorInner})`;
    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const exportAsImage = () => {
    // Create a canvas element
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size (1920x1080 for HD)
    canvas.width = 1920;
    canvas.height = 1080;

    // Create gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, colorOuter);
    gradient.addColorStop(1, colorInner);

    // Fill the canvas with the gradient
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Convert to blob and download
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.download = `gradient-${colorOuter.replace('#', '')}-${colorInner.replace('#', '')}.png`;
      link.href = url;
      link.click();
      URL.revokeObjectURL(url);
    }, 'image/png');
  };

  return (
    <div id="app" className="app">
      <div className={clsx('app__wrap', {
        'app--uihide': !visibleUI,
        'app--uianimate': animateUI
      })}>
        <Bg stop={colorInner} scrolled={didScroll} start={colorOuter} />

        <div className="controls">
          <Picker className="picker picker--outer" colors={colorsOuter} />
          <Picker className="picker picker--inner" colors={colorsInner} shift={shift} />
          <Pointer position={pointer} color={colorInner} />
          <Ratio ratio={ratio} color={colorInner} onChange={setRatio} />
        </div>

        <div className={clsx('actions', { 'actions--up': didScroll })}>
          <button
            title="copy to clipboard"
            onClick={copyToClipboard}
            className="button actions__button"
          >
            <i className="button__icon">
              <svg viewBox="0 0 1151.25 1440.625125" xmlns="http://www.w3.org/2000/svg">
                <path d="m-5932.9762 2569.7556-362.8126-.3168v-143.7479-143.7479h-143.75-143.75v-431.875-431.875h431.875 431.8751v143.75 143.75h143.75 143.75v432.5 432.5001l-69.0625-.3104c-37.9844-.1707-232.3282-.4529-431.875-.6271zm362.1875-432.3559v-293.2934l-292.1875.9223c-160.7032.5072-292.3696 1.0931-292.5921 1.302-.2224.2089-.5457 131.7759-.7183 292.3711l-.3139 291.9914h292.9059 292.9059zm-725.0001-212.9567v-218.75h218.75 218.7501v-74.0625-74.0625l-292.4948.3177-292.4948.3178-.3177 292.4948-.3178 292.4948 74.0625-.0001h74.0625z" transform="translate(6583.2887 -1418.193)" />
              </svg>
            </i>
            <span className="button__text">copy</span>
          </button>

          <button onClick={toggleDiscrete} className="button actions__button">
            <i className="button__icon">
              <svg viewBox="0 0 1279.0173 1598.999125" xmlns="http://www.w3.org/2000/svg">
                <path d="m-2896.2791 556.86227c-20.5895-1.755-45.7549-4.81513-61.8496-7.521-232.2831-39.0512-423.5294-201.18751-500.3924-424.22668-14.6274-42.445313-25.1549-89.624913-31.0953-139.354163-3.2286-27.02832-3.2286-109.221637 0-136.249937 17.7073-148.2357 78.1511-276.1044 179.5379-379.8118 104.1372-106.5209 236.6946-170.9064 389.4244-189.1505 27.0283-3.2286 109.2216-3.2286 136.2499 0 152.7298 18.2441 285.2872 82.6296 389.4244 189.1505 101.3868 103.7074 161.8306 231.5761 179.5379 379.8118 3.2286 27.0283 3.2286 109.221617 0 136.249937-17.7073 148.235623-78.1511 276.104363-179.5379 379.811793-103.9338 106.31275-236.9979 171.02105-388.7994 189.07092-15.9852 1.90075-97.3955 3.5065-112.4999 2.21913zm98.1754-162.3659c184.4382-21.39347 338.9126-145.55761 399.6544-321.235943 10.9472-31.66149 19.6053-71.03906 23.6366-107.49999 2.1674-19.60284 2.1674-76.647147 0-96.249947-9.7254-87.9607-41.1265-169.0733-91.8694-237.3086-87.3017-117.397-220.3349-187.8181-366.7341-194.1305l-19.113-.8241v480.388147 480.388173l19.113-.82411c10.5121-.45326 26.4027-1.66967 35.3125-2.70313z" transform="translate(3492.0379 721.87326)" />
              </svg>
            </i>
            <span className="button__text">lightmode</span>
          </button>

          <button onClick={exportAsImage} title="export as image" className="button actions__button">
            <i className="button__icon">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
            </i>
            <span className="button__text">export</span>
          </button>

          <button onClick={togglePlay} className="button button--play actions__button">
            <i className="button__icon">
              <svg viewBox="0 0 560.62432 1401.56075" xmlns="http://www.w3.org/2000/svg">
                <path d="m-1464.3832 828.28949v-560.6243l280.3122 280.3121 280.31211 280.3122-280.31211 280.31211-280.3122 280.3122z" transform="translate(1464.3832 -267.66519)" />
              </svg>
            </i>
            <span className="button__text">play</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
