import React from 'react'
import { DotBackgroundDemo } from '@/components/dotBackground'
import { Spotlight } from '@/components/ui/spotlight'

const Roast = () => {
  return (
    <div className='relative h-screen w-full overflow-hidden'>
      <DotBackgroundDemo />

<div className="absolute inset-0">
        <Spotlight />
      </div>
    </div>
  )
}

export default Roast