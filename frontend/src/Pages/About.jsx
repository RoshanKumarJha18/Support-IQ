import React from 'react'

const About = () => {


  return (
    <div className='bg-black text-white h-[100vh] w-full' id='about'>
      <div className='relative flex items-center h-30 w-full overflow-hidden bg-[linear-gradient(90deg,rgba(101,45,12,0.75),rgba(74,38,18,0.65))]
    backdrop-blur-xl'>
        <div className='marquee flex min-w-full gap-20 whitespace-nowrap text-black text-3xl font-bold uppercase tracking-[0.35em]'>
          <div className='marquee-group flex text-orange-400 gap-20'>
            <span className='inline-block'>Support-IQ</span>
            <span className='inline-block'>Support-IQ</span>
            <span className='inline-block'>Support-IQ</span>
            <span className='inline-block'>Support-IQ</span>
            <span className='inline-block'>Support-IQ</span>
          </div>
          <div className='marquee-group text-orange-400 flex gap-20'>
            <span className='inline-block'>Support-IQ</span>
            <span className='inline-block'>Support-IQ</span>
            <span className='inline-block'>Support-IQ</span>
            <span className='inline-block'>Support-IQ</span>
            <span className='inline-block'>Support-IQ</span>
          </div>
        </div>
      </div>
      <div className='mt-20 h-130 w-250 bg-orange-500'>

      </div>
    </div>
  )
}

export default About