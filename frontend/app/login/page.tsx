"use client";

import { DotBackgroundDemo } from '@/components/dotBackground'
import { PlaceholdersAndVanishInput } from '@/components/ui/placeholders-and-vanish-input'
import { RainbowButton } from '@/components/ui/rainbow-button'
import { Spotlight } from '@/components/ui/spotlight'
import React, { useEffect } from 'react'
import { loginWithSpotifyClick, initializeAuth } from '@/lib/spotify-auth';

const placeholder = [
  'Enter your spotify playlist URL.......',
  'Are you ready to get roasted?.......',
  'Paste your playlist link here.......',
]

const tempFunc = () => {
  console.log("Backend function called");
}

const Login = () => {
  useEffect(() => {
    initializeAuth();
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden">
      <DotBackgroundDemo />
      <div className="absolute inset-0">
        <Spotlight />
      </div>

      <div className='absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none px-4 py-8'>
        <div className='flex flex-col items-center space-y-6 md:space-y-8 w-full max-w-lg'>
          <div className='pointer-events-auto'>
            <RainbowButton className="!bg-gradient-to-r !from-gray-800 !to-gray-900 hover:!from-gray-700 hover:!to-gray-800 !text-white !border !border-gray-600 shadow-lg hover:shadow-xl transition-all duration-300 !px-4 !py-3 !text-sm md:!px-8 md:!py-4 md:!text-lg !h-10 md:!h-12 w-full" onClick={loginWithSpotifyClick}>
                  Connect Spotify
            </RainbowButton>
          </div>

          <div className='text-white text-xl md:text-3xl font-bold'>
            OR
          </div>

          <div className='pointer-events-auto w-full dark'>
            <PlaceholdersAndVanishInput placeholders={placeholder} onChange={tempFunc} onSubmit={tempFunc}/>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login