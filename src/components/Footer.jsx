import { ArrowUp } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'

export const Footer = () => {
  return (
    <footer>
         <div className='py-12 px-4 bg-card relative border-t border-border mt-12 pt-8 flex flex-wrap justify-between items-center'>
            <p className='text-muted-foreground text-sm '>
                &copy; {new Date().getFullYear()} CodeDhamma | All Rights Reserved !
            </p>
          
            <a href={'#hero'}>
                <ArrowUp size={26} className='text-primary' />         
            
            </a>
         </div>
    </footer>
  )
}


