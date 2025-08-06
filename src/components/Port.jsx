import React from 'react'
import Port2 from './Port2'
import Port3 from './Port3'
function Port() {

  
  return (
    
    <div className='text-white'>
      <div className='bg-black w-[99vw] h-[10vh] flex hover:cursor-pointer '>
        <div className='font-bold ml-3 mt-4 text-3xl hover:text-orange-200'><i>Vaishnavi</i></div>
        <div className='flex gap-8 ml-[1000px]  mt-5 align-center'>
            <p className='hover:underline'>Home</p>
            <p className='hover:underline'>About</p>
            <p className='hover:underline'>Projects</p>
            <p className='hover:underline'>Contact</p>
        </div>
      </div>
      <div className='flex'>
        <div className='h-[80vh] w-[190vh] bg-black'>
            <p className='text-5xl pt-40 font-bold ml-64'>Hello<span className='text-orange-400'>.</span> </p>
            <p className='text-4xl pt-5 font-semibold ml-72'>I'm <i>Vaishnavi</i></p>
            <p className='text-6xl pt-5 font-bold ml-64'>Software Developer</p>
            <div className=' flex ml-64 mt-40 gap-60 '>
                <div className='hover:cursor-pointer hover:text-2xl border-2 p-6 border-orange-500 hover:bg-orange-500'>Get my Project</div>
                <div className='hover:cursor-pointer hover:text-2xl border-2 p-6 border-orange-500 hover:bg-orange-500'>My resume</div>
            </div>
        </div>
        <div className='bg-black'>
            <img className='rounded-full mr-10 w-[500px] border-amber-50 border-2 mt-20 p-1 shadow-2xl shadow-amber-100 hover:border-0 hover:bg-orange-300  hover:shadow-amber-0' src="/1.png"></img>
        </div>
      </div>
      <div className='bg-gray-600 flex h-[10vh] justify-center text-2xl gap-40'>
        <p className='ml-10'>HTML</p>
        <p>CSS</p>
        <p>Javascript</p>
        <p>Node.js</p>
        <p>React</p>
        <p>Git</p>
        <p>Github</p>
      </div>
      <div className='flex'>
        <div className='h-[100vh] bg-black w-[50vw]'>

        <Port2 />

      </div>
        <div className='h-[100vh] flex flex-col gap-[80px] bg-black w-[50vw]'>
          <p className='font-bold text-5xl mt-50 hover:text-orange-300'>About me</p>
          <p className='text-[20px]'>I started my software journey from photography. Through that, I learned to
            love the process of creating from scratch, Since then, this has led me to 
            software development as it fullfills my love for learning and building things.
          </p>
          <div className='flex gap-6 text-3xl '>
            <p className='border-2'>120<span className='font-bold  text-orange-400'>+</span><br></br>
            Completed <br></br> projects</p>
            <p className='border-2'>95<span className='font-bold text-orange-400'>%</span><br></br>
            Client <br></br>
            satisfaction</p>
            <p className='border-2'>10<span className='font-bold text-orange-400'>+</span><br></br>
            Years of<br></br>
            experience</p>
          </div>


        </div>

      </div>
      <div>
        <Port3/>
      </div>
        
      
      
    </div>
    
  )
}

export default Port
