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
    <div className={"py-16 bg-[#161722]"}>

         <Container>
            <Flex>
                {/* section one  */}
                <div className="">
                    <div className="">
                        <Image src={navlogu} className={""} alt='navloguimage' width={150} height={300}/>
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
    <p className={"text-[#FFFFFF] py-1 text-base py-4 font-normal"}>Connect </p>
    <Flex>
        <Image src={facbeok} alt='facbeok-png' width={20} height={20}/>
        <Image src={linkedin} alt='facbeok-png' width={20} height={20}/>
    </Flex>
</div>

{/* section 4  */}
<div className="">
    <Heading  className={"text-[#FFFFFF] text-4xl font-bold w-100"} text={"Subscribe to get Latest Updates and News"} as={"h1"}/>
  
</div>
            </Flex>
         </Container>




    </div>
  )
}

export default Footer