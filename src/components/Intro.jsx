import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowDownRight, Pause, Play, ArrowClockwise } from '@phosphor-icons/react';
import { gsap } from 'gsap';
import { Logo } from './Layout';

const seenIntro = () => { try { return sessionStorage.getItem('lw-intro-seen') === 'yes'; } catch { return false; } };
const rememberIntro = () => { try { sessionStorage.setItem('lw-intro-seen','yes'); } catch { /* Storage is optional. */ } };
export function Intro({ motionPaused = false }) {
  const root = useRef(null), timeline = useRef(null), progress = useRef(null), clock = useRef(null);
  const mayAdvance = useRef(true), playing = useRef(false);
  const [reduce, setReduce] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [status, setStatus] = useState('loading');
  const quiet = reduce || motionPaused;
  const quietRef = useRef(quiet); quietRef.current = quiet;
  const goToHero = (focus = false) => {
    mayAdvance.current = false;
    timeline.current?.pause(); playing.current = false; rememberIntro(); setStatus('complete');
    window.dispatchEvent(new CustomEvent('loadwindow:hero', { detail: { instant: quietRef.current } }));
    if (focus) document.querySelector('.home-hero h1')?.focus({preventScroll:true});
  };
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setReduce(media.matches);
    media.addEventListener('change',change);
    return () => media.removeEventListener('change',change);
  },[]);
  useLayoutEffect(() => {
    let cancelled = false;
    const stage = root.current;
    const deepLink = location.hash && !['#main','#intro'].includes(location.hash);
    const still = quiet || seenIntro() || deepLink;
    mayAdvance.current = !still;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({paused:true, onUpdate:() => {
        if(progress.current) progress.current.style.transform = `scaleX(${tl.progress()})`;
        if(clock.current) clock.current.textContent = `00:${String(Math.floor(tl.time())).padStart(2,'0')} / 00:10`;
      },onComplete:() => {
        playing.current = false; setStatus('complete'); rememberIntro();
        if(mayAdvance.current && stage.getBoundingClientRect().top > -60 && !document.hidden) goToHero();
      }});
      timeline.current = tl;
      tl.fromTo('.intro-art',{clipPath:'inset(0 49.8% 0 49.8%)',opacity:.3},{clipPath:'inset(0 0% 0 0%)',opacity:1,duration:3.1,ease:'power3.inOut'},0)
        .fromTo('.intro-world',{scale:1.09},{scale:1,duration:10,ease:'power1.out'},0)
        .fromTo('.intro-clouds-near',{xPercent:-22,yPercent:0},{xPercent:9,yPercent:3,duration:10,ease:'none'},0)
        .fromTo('.intro-clouds-far',{xPercent:5},{xPercent:-14,duration:10,ease:'none'},0)
        .fromTo('.intro-copy h1 span',{y:48,opacity:0},{y:0,opacity:1,duration:1.25,stagger:.22,ease:'power3.out'},1.3)
        .fromTo('.intro-copy em,.intro-copy p',{y:20,opacity:0},{y:0,opacity:1,duration:1,stagger:.25,ease:'power2.out'},2.7);
      if(still) {tl.progress(1,true).pause(); setStatus('complete'); if(clock.current)clock.current.textContent='00:10 / 00:10'; if(progress.current)progress.current.style.transform='scaleX(1)';}
      else {
        setStatus('loading');
        Promise.all([...stage.querySelectorAll('img')].map(img => img.decode?.().catch(()=>{}) || Promise.resolve())).then(() => {
          if(cancelled || !mayAdvance.current) return;
          playing.current=true; setStatus('playing'); tl.play(0);
        });
      }
    },stage);
    const onScroll = () => {
      if(stage.getBoundingClientRect().top < -80 && mayAdvance.current) {
        mayAdvance.current=false; timeline.current?.progress(1,true).pause(); playing.current=false;
        rememberIntro(); setStatus('complete'); if(clock.current)clock.current.textContent='00:10 / 00:10'; if(progress.current)progress.current.style.transform='scaleX(1)';
      }
    };
    const visibility = () => {
      if(document.hidden) timeline.current?.pause();
      else if(playing.current) timeline.current?.resume();
    };
    window.addEventListener('scroll',onScroll,{passive:true});
    document.addEventListener('visibilitychange',visibility);
    return () => {cancelled=true;window.removeEventListener('scroll',onScroll);document.removeEventListener('visibilitychange',visibility);ctx.revert();};
  },[quiet]);
  function toggle() {
    if(status === 'playing') {timeline.current?.pause();playing.current=false;setStatus('paused');}
    else if(status === 'paused') {timeline.current?.resume();playing.current=true;setStatus('playing');}
    else {mayAdvance.current=true;playing.current=true;timeline.current?.restart();setStatus('playing');}
  }
  return <section id="intro" ref={root} className={`intro-film ${quiet?'intro-quiet':''}`} aria-label="LoadWindow opening film" data-state={status}>
    <div className="intro-art" aria-hidden="true"><div className="intro-world">
      <img className="intro-scene" src="/assets/intro-aperture.webp" alt="" fetchPriority="high"/>
      <div className="intro-sky"><img className="intro-clouds-far" src="/assets/intro-clouds.webp" alt=""/><img className="intro-clouds-near" src="/assets/intro-clouds.webp" alt=""/></div>
    </div></div>
    <div className="intro-top"><Logo light/><button className="intro-skip" onClick={()=>goToHero(true)}>{quiet||status==='complete'?'Continue':'Skip intro'} <ArrowDownRight size={18}/></button></div>
    <div className="intro-copy"><h1><span>A window</span><span>of possibility.</span></h1><em>Within human boundaries.</em><p>POWER. COMPUTE. HUMAN AUTHORITY.</p></div>
    <div className="intro-bottom">
      <div className="intro-playback"><div className="intro-progress" aria-hidden="true"><i ref={progress}/></div><span ref={clock} aria-hidden="true">00:00 / 00:10</span></div>
      <span className="intro-caption">CONCEPT FILM · ILLUSTRATIVE INFRASTRUCTURE</span>
      <div className="intro-controls"><button className="intro-motion-choice" aria-pressed={quiet} onClick={()=>setReduce(!reduce)}>{quiet?'Reduced motion':'Reduce motion'}</button>
      {!quiet && <button className="intro-play" disabled={status==='loading'} onClick={toggle} aria-label={status==='playing'?'Pause intro':status==='paused'?'Resume intro':'Replay intro'}>{status==='playing'?<Pause size={19}/>:status==='paused'?<Play size={19}/>:<ArrowClockwise size={19}/>}</button>}</div>
    </div>
  </section>;
}
