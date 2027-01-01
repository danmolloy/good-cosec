'use client'
import Link from "next/link"
import { motion } from 'motion/react'
import { menuLinks } from "./header";


export default function Menu(props: {
  closeMenu: () => void
}) {
  const { closeMenu } = props

  return (
<div className="flex flex-col justify-evenly w-screen h-screen text-xl text-center bg-zinc-900 text-zinc-100 fixed top-20 right-0 z-40 pt-12 text-light pb-20">                
                {menuLinks.map(i => (
                                  <Link onClick={() => setTimeout(() => closeMenu(), 250)} href={i.path} key={i.key} className=" tracking-wide transition-colors duration-500 hover:underline mx-1 p-2  font-medium">

                   <motion.p >{i.label}</motion.p></Link>
                ))}
                
    </div>
  )
}