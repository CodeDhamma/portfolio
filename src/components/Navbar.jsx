// import { cn } from "@/lib/utils"
// import { useEffect } from "react";
// import { useState } from "react"
// import { NavLink, Link } from "react-router-dom";
// import { ChevronLeft, ChevronRight } from "lucide-react"
// import { X } from "lucide-react";
// import { MenuIcon } from "lucide-react";


// const navItems = [
//     { name: "Home", NavLink: "/" },
//     { name: "About", NavLink: "about" },
//     { name: "Skills", NavLink: "skills" },
//     { name: "Projects", NavLink: "projects" },
// ]

// export const Navbar = () => {

//     const [isScrolled, setIsScrolled] = useState(false);
//     const [isMenuOpen, setIsMenuOpen] = useState(true);

//     useEffect(() => {
//         const handleScroll = () => {
//             setIsScrolled(window.screenY > 10)
//         }

//         window.addEventListener("scroll", handleScroll);

//     }, [])


//     return (
//         <nav className={cn("fixed w-full z-40 trasition-all duration-300",
//             isScrolled ? "py-3 bg-background/80 backdrop-blur-md shadow-xs"
//                 : "py-5 "

//         )}
//         >
//             <div className="container flex items-center justify-between ">
//                 <Link to={'#hero'} className="text-xl font-bold text-primary flex items-center" >
//                     <ChevronLeft /><span className="relative z-10">
//                         <span className="text-glow text-foreground"> Code</span> Dhamma
//                     </span>
//                     <ChevronRight />
//                 </Link>

//                 {/* desktop nav */}
//                 <div className="hidden md:flex space-x-8">
//                     {navItems.map((item, key) => (
//                         <NavLink key={key} to={item.NavLink} className={"text-foreground/80 hover:text-primary transition-colors duration-300 font-semibold " }>
//                             {item.name}
//                         </NavLink>
//                     ))}
//                 </div>

//                 {/* mobile nav */}

//                     <button onClick={() => setIsMenuOpen((prev) => !prev)} 
//                         className="md:hidden p-2 text-foreground z-50"
//                         aria-lable={isMenuOpen ? "Close Menu" : "Open Menu"}
//                         > 
//                         {isMenuOpen ? <X size={24} /> : <MenuIcon size={24} /> } 
//                     </button>

//                 <div className={cn("fixed inset-0 bg-background/95 backdrop-blur-md z-40 flex flex-col items-center justify-center",
//                      "transition-all duration-300 md:hidden",
//                      isMenuOpen 
//                      ? 
//                         "opacity-100 pointer-opacity-auto" 
//                      : 
//                         "opacity-0 pointer-events-none"

//                 )}>
//                     <div className="flex flex-col space-y-8 text-xl">
//                         {navItems.map((item, key) => (
//                             <NavLink 
//                             key={key} 
//                             to={item.NavLink} 
//                             className={"text-foreground/80 hover:text-primary transition-colors duration-300 cursor-pointer "}
//                             onClick={() => setIsMenuOpen(false)}
//                             >
//                                 {item.name}
//                             </NavLink>
//                         ))}
//                     </div>
//                 </div>


//             </div>

//         </nav>
//     )
// }




// /////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// import { cn } from "@/lib/utils"
// import { useEffect, useState } from "react"
// import { NavLink, Link } from "react-router-dom"
// import { ChevronLeft, ChevronRight, X, MenuIcon, Tally1 } from "lucide-react"

// const navItems = [
//   { name: "Home", path: "/" },
//   { name: "About", path: "/about" },
//   { name: "Skills", path: "/skills" },
//   { name: "Projects", path: "/projects" },
// ]

// export const Navbar = () => {
//   const [isScrolled, setIsScrolled] = useState(false)
//   const [isMenuOpen, setIsMenuOpen] = useState(false)

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 10)
//     }

//     window.addEventListener("scroll", handleScroll)
//     return () => window.removeEventListener("scroll", handleScroll)
//   }, [])

//   return (
//     <nav
//       className={cn(
//         "fixed w-full z-40 transition-all duration-300",
//         isScrolled
//           ? "py-3 bg-background/80 backdrop-blur-md shadow-xs"
//           : "py-5"
//       )}
//     >
//       <div className="container flex items-center justify-between">
//         {/* Logo */}
//         <Link
//           to="/"
//           className="text-xl font-bold text-amber-400 flex items-center"
//         >
//           <ChevronLeft />
//           <span className="relative z-10">
//             <span className="text-glow text-foreground"> Code</span> Dhamma
//           </span> 
//           <ChevronRight />
//         </Link>

//         {/* Desktop Nav */}
//         <div className="hidden md:flex space-x-8">
//           {navItems.map((item, key) => (
//             <NavLink
//               key={key}
//               to={item.path}
//               className="text-foreground/80 hover:text-primary transition-colors duration-300 font-semibold"
//             >
//               {item.name}
//             </NavLink>
//           ))}
//         </div>

//         {/* Mobile Nav Toggle */}
//         <button
//           onClick={() => setIsMenuOpen((prev) => !prev)}
//           className="md:hidden p-2 text-foreground z-50"
//           aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
//         >
//           {isMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
//         </button>

//         {/* Mobile Nav Menu */}
//         <div
//           className={cn(
//             "fixed inset-0 bg-background/95 backdrop-blur-md z-40 flex flex-col items-center justify-center",
//             "transition-all duration-300 md:hidden",
//             isMenuOpen
//               ? "opacity-100 pointer-events-auto"
//               : "opacity-0 pointer-events-none"
//           )}
//         >
//           <div className="flex flex-col space-y-8 text-xl">
//             {navItems.map((item, key) => (
//               <NavLink
//                 key={key}
//                 to={item.path}
//                 className="text-foreground/80 hover:text-primary transition-colors duration-300 cursor-pointer"
//                 onClick={() => setIsMenuOpen(false)}
//               >
//                 {item.name}
//               </NavLink>
              
//             ))}
//           </div>
          
//         </div>

//       </div>
//     </nav>
//   )
// }




// /////////////////////////////////////////////////////////////////////////


import { cn } from "@/lib/utils"
import { useEffect, useState } from "react"
import { NavLink, Link } from "react-router-dom"
import { ChevronLeft, ChevronRight, X, MenuIcon } from "lucide-react"
import { ThemeToggle } from "./ThemeToggle" // ✅ import toggle

const navItems = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
]

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={cn(
        "fixed w-full z-40 transition-all duration-300",
        isScrolled
          ? "py-3 bg-background/80 backdrop-blur-md shadow-xs"
          : "py-5"
      )}
    >
      <div className="container flex items-center justify-between">
        {/* Logo */}
        <a href="#hero">
          <img src="public/logo.png" alt="" width={250} height={110} />
        </a>
        {/* <a
          to="#hero"
          className="text-xl font-bold text-amber-400 flex items-center"
        >
          <ChevronLeft />
          <span className="relative z-10">
            <span className="text-glow text-foreground"> Code</span> Dhamma
          </span> 
          <ChevronRight />
        </a> */}

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-6">
          {navItems.map((item, key) => (
            <a
              key={key}
              href={item.href}
              className="text-foreground/80 hover:text-primary transition-colors duration-300 font-semibold"
            >
              {item.name}
            </a>
          ))}
          {/* ✅ Theme toggle visible on desktop */}
          <ThemeToggle />
        </div>

        {/* Mobile Nav Toggle */}
        <button
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="md:hidden p-2 text-foreground z-50"
          aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
        >
          {isMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
        </button>

        {/* Mobile Nav Menu */}
        <div
          className={cn(
            "fixed inset-0 bg-background/95 backdrop-blur-md z-40 flex flex-col items-center justify-center",
            "transition-all duration-300 md:hidden",
            isMenuOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          )}
        >
          <div className="flex flex-col space-y-8 text-xl">
            {navItems.map((item, key) => (
              <a
                key={key}
                href={item.href}
                className="text-foreground/80 hover:text-primary transition-colors duration-300 cursor-pointer"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* ✅ Theme toggle also visible inside mobile menu */}
          <div className="mt-10">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  )
}
