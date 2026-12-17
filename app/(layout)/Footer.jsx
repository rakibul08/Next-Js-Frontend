import React from 'react'
import Container from '../(components)/Container'
import Flex from '../(components)/Flex'
import Image from 'next/image'
import navlogu from "../../public/Vectornav.png"
import facbeok  from "../../public/facebook.png"
import linkedin  from "../../public/linkdin.png"
import Heading  from "../(components)/Heading"

const Footer = () => {
  return (
    <div className={"py-12 sm:py-16 bg-[#161722]"}>

         <Container>
            <div className="flex flex-col items-start gap-8 sm:grid sm:grid-cols-2 sm:gap-10 lg:flex lg:flex-row lg:justify-between lg:items-center lg:gap-6">
                {/* section one  */}
                <div className="">
                    <div className="">
                        <Image src={navlogu} className={"h-auto w-32 sm:w-[150px]"} alt='navloguimage' width={150} height={300}/>
                    <p className={"text-[#FFFFFF] py-3 text-xs font-normal"}>© Copyright Finsweet 2022</p>
                    </div>
                   <div className={"mt-3"}>
                     <p className={"text-[#FFFFFF] py-1 text-xs font-normal"}>(480) 555-0103</p>
                    <p className={"text-[#FFFFFF] py-1 text-xs font-normal"}>4517 Washington Ave. </p>
                    <p className={"text-[#FFFFFF] py-1 text-xs font-normal"}>finsweet@example.com</p>
                   </div>
                 
                </div>
                {/* section 2      */}
                <div className="">
                    <h5 className={"text-[#FFFFFF] py-4 text-base font-normal"}>Quicklinks</h5>
                    <h5 className={"text-[#FFFFFF] py-1 text-xs font-normal"}>About us</h5>
                    <h5 className={"text-[#FFFFFF] py-1 text-xs font-normal"}>Sermons</h5>
                    <h5 className={"text-[#FFFFFF] py-1 text-xs font-normal"}>Events</h5>
                    <h5 className={"text-[#FFFFFF] py-1 text-xs font-normal"}>Blog</h5>
                </div>
                {/* section 3  */}
<div className="">
    <p className={"text-[#FFFFFF] text-base py-4 font-normal"}>Connect </p>
    <Flex className="justify-start gap-4">
        <Image src={facbeok} alt='facbeok-png' width={20} height={20}/>
        <Image src={linkedin} alt='facbeok-png' width={20} height={20}/>
    </Flex>
</div>

{/* section 4  */}
<div className="sm:col-span-2 lg:col-span-1">
    <Heading  className={"text-[#FFFFFF] text-2xl sm:text-3xl lg:text-4xl font-bold w-full max-w-100"} text={"Subscribe to get Latest Updates and News"} as={"h1"}/>
  
</div>
            </div>
         </Container>




    </div>
  )
}

export default Footer
