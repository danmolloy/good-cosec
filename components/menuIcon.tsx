'use client'
import { useState } from "react";
import Menu from "./menu";
import { useSpring, animated } from "react-spring";


export default function MenuIcon() {
    const [showMenu, setShowMenu] = useState(false)


  const props1 = useSpring({
    to: {
      transform: showMenu
        ? "scaleX(1) translate(0px, 0px) rotate(42deg)"
        : "scaleX(1) translate(0px, 0px) rotate(0deg)",
    },
    from: { transform: "scaleX(1) translate(0px, 0px) rotate(0deg)" },
  });
  const props2 = useSpring({
    to: { opacity: showMenu ? 0 : 1 },
    from: { opacity: 1 },
  }); /* ({ to: {transform: "translate(10px, 0px) "}, from: {transform: "translate(0px, 0px) " } }) */
  const props3 = useSpring({
    to: {
      transform: showMenu
        ? "scaleX(1) translate(-12px, 8px) rotate(-43deg)"
        : "scaleX(1) translate(0px, 0px) rotate(0deg)",
    },
    from: { transform: "scaleX(1) translate(0px, 0px) rotate(0deg)" },
  });

  return (
        <div className="relative lg:hidden">

    <button
      data-testid="menu-icon"
      className={` m-2 hover:fill-green-600 active:fill-green-500  lg:hidden`}
      onClick={() => setShowMenu(!showMenu)}
    >
      <svg width="30" height="22" className="m-2">
        <animated.rect style={props1} width="30" height="2" rx="2" />
        <animated.rect style={props2} y="8" width="30" height="2" rx="2" />
        <animated.rect style={props3} y="17" width="30" height="2" rx="2" />
      </svg>
      <p className="hidden">Menu</p>
    </button>
    {showMenu && <Menu closeMenu={() => setShowMenu(false)} />}
    </div>
  );
}