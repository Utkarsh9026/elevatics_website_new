"use client"
import React, { useEffect } from 'react'
import HeroPage from './components/HeroPage'
import Header from '@/src/landing/components/Header'
import AboutElevatics from './components/AboutElevatics'
import PedigreePage from './components/PedigreePage'
import CtaPage from './components/CtaPage'
import DesingPhelospyPage from './components/DesingPhelospyPage'
import NewFooter from '@/src/landing/components/NewFooter'
import './animations.css'
import { initAllAnimations } from './animations'

const ClientPage = () => {
  useEffect(() => {
    initAllAnimations();
  }, []);

  return (
    <div className="w-full h-screen">
     <div className="relative">
        <HeroPage />
        <div className="absolute top-0 left-0 w-full z-50">
          <Header />
        </div>
      </div>
      <AboutElevatics />
      <PedigreePage />
      <DesingPhelospyPage />
      <CtaPage />
      <NewFooter />
    </div>
  )
}

export default ClientPage