'use client'

import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      // Prevent body scroll when menu is open on mobile
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/farm-process', label: 'Our Farm & Process' },
    { href: '/products', label: 'Products' },
    { href: '/quality', label: 'Quality & Safety' },
    { href: '/business', label: 'For Businesses' },
    { href: '/faq', label: 'FAQ' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 w-full" ref={menuRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          <Link 
            href="/" 
            className="flex items-center space-x-2 flex-shrink-0 min-w-0"
            onClick={() => setIsOpen(false)}
          >
            <span className="text-xl md:text-2xl font-bold text-farm-green flex-shrink-0">🐐</span>
            <span className="text-base sm:text-lg md:text-xl font-bold text-farm-green truncate">
              Pure Goat Dairy
            </span>
          </Link>

          {/* Desktop Navigation - Full width */}
          <div className="hidden lg:flex items-center space-x-4 xl:space-x-6 flex-shrink-0">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm xl:text-base text-farm-green hover:text-farm-light-green transition-colors font-medium whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden text-farm-green p-2 flex-shrink-0 hover:bg-farm-cream rounded-md transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile/Tablet Navigation Dropdown */}
        {isOpen && (
          <div className="lg:hidden pb-4 pt-2 border-t border-gray-200 animate-fade-in-up">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block py-2 px-2 text-farm-green hover:text-farm-light-green hover:bg-farm-cream transition-colors rounded-md text-base font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

