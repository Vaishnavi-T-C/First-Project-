import React from 'react'
import Port from './Port'
import { FaTwitter } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaPinterest } from "react-icons/fa";
import { FaPhoneSquareAlt } from "react-icons/fa";
import { MdOutlineTextsms } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";



import { SiPaloaltonetworks } from "react-icons/si";

const Port3 = () => {
    
  return (
    <div className='h-[50vh] bg-white text-black'>
        <div className='flex '>
            <div >
                <img src='1.png' className='rounded-[5000px] ml-60 mt-5' ></img>
            </div>
            <div className='font-bold flex mt-44 ml-28 '>
                <div className='mt-5'>
                    <SiPaloaltonetworks size={50}/>
                </div>
                    <div className='flex flex-col border-r-4 mr-10'>
                        <p className='text-4xl'>COMPANY <span className='text-orange-400'>Wipro</span></p>
                        <p className='text-2xl'>"Ambitions Realized"</p>
                        <div className='flex mt-24 gap-4'>
                            <button ><FaTwitter size={30} className='hover:size-10 transition' /></button>
                            <button ><FaPinterest size={30} className='hover:size-10 transition'/></button>
                            <button ><FaYoutube size={30} className='hover:size-10 transition'/></button>
                            <button ><FaLinkedin size={30} className='hover:size-10 transition'/></button>

                        </div>
      
                    </div>
                    <div className='ml-24 '>
                             <p className='text-5xl'>VAISHNAVI</p>
                             <p className='text-3xl'>SOFTWARE DEVELOPER</p>

                             <div className='flex flex-col'>

                                <FaPhoneSquareAlt /> +91866045849
                                <MdOutlineTextsms /> vaishnavi05@gmail.com
                                <FaLocationDot /> Chitradurga, INDIA
                                
                             </div>

                    </div>
                   
           
                </div>
        </div>
        
    </div>
  )
}

export default Port3
