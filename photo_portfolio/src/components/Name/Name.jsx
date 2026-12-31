import { useMediaQuery } from '../../hooks/useMediaQuery';
import './Name.css';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { TextPlugin } from "gsap/TextPlugin";

gsap.registerPlugin(ScrambleTextPlugin);
gsap.registerPlugin(TextPlugin);


export default function Name() {
  const isPhone = useMediaQuery('(max-width: 768px)')

  useGSAP(() => {
    gsap.to('.main-header', {duration: 2, scrambleText: isPhone ? "F." : "FELICIANO." });
  }, [])

  return (
    <>
      {isPhone ? <h1 className="main-header">F.</h1> : <h1 className="main-header">FELICIANO.</h1>}
    </>
  )
}