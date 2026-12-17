import React from 'react'
import Container from '../(components)/Container'
import Flex from "../(components)/Flex"
import Heading from "../(components)/Heading"
import Image from 'next/image'
import blog from "../../public/blog.png"
import Button from  "../(components)/Button"

const page = () => {
  return (
    <div className={"py-14 sm:py-20 lg:py-30 bg-[#FFD2A4]"}>
          
          <Container >
             <div className={"text-center pb-6 sm:pb-10"}>
                 <Heading className={"text-[#161722] text-sm sm:text-base font-bold"} text={"OUR BLOG"} as={"h5"}/>
          <Heading className={"text-[#161722] text-3xl sm:text-4xl lg:text-5xl font-bold my-2 sm:my-3"} text={"most recent post"} as={"h1"}/>
             </div>
           
            <div   className={"bg-white p-4 sm:p-6 lg:p-5 rounded-3xl lg:rounded-4xl"}>
                <Flex className={"flex-col lg:flex-row gap-6 lg:gap-8"}>
                  <div className={"w-full lg:w-1/2"}>
                  <Image className={"w-full max-w-100 lg:w-100 h-auto mx-auto lg:mx-0"} src={blog} alt=''/>
                  </div>
                  <div className={"w-full lg:w-1/2"}>
                   
                  <ul className={"flex flex-wrap justify-between items-center gap-2 text-sm sm:text-base"}>
                     <li>Tuesday 13 May, 2022</li>
                    <li>By John Hunau Deo</li>
                  </ul>
                  <Heading  className={"text-[#161722] font-bold text-2xl sm:text-3xl lg:text-4xl py-3 sm:py-4 lg:py-5"} text={"Church was doing what he often did when dropped An oracle "} as={"h2"}/>
                  <p className={"text-[#161722] text-sm sm:text-base font-normal py-3 sm:py-4 lg:py-5"}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor.</p>
                  <Button  btn={"Read more"}/>
                  </div>   
            </Flex>
            </div>
          </Container>

    </div>
  )
}

export default page