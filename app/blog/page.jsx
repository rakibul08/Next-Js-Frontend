import React from 'react'
import Container from '../(components)/Container'
import Flex from "../(components)/Flex"
import Heading from "../(components)/Heading"
import Image from 'next/image'
import blog from "../../public/blog.png"
import Button from  "../(components)/Button"

const page = () => {
  return (
    <div className={"py-30 bg-[#FFD2A4]"}>
          
          <Container >
             <div className={"text-center pb-10"}>
                 <Heading className={"text-[#161722] text-base font-bold"} text={"OUR BLOG"} as={"h5"}/>
          <Heading className={"text-[#161722] text-5xl font-bold my-3"} text={"most recent post"} as={"h1"}/>
             </div>
           
            <div   className={"bg-white p-5 rounded-4xl"}>
                <Flex>
                  <div className={"w-1/2"}>
                  <Image className={"w-100"} src={blog} height={100} width={100} alt=''/>
                  </div>
                  <div className={"w-1/2"}>
                   
                  <ul className={"flex justify-between items-center"}>
                     <li>Tuesday 13 May, 2022</li>
                    <li>By John Hunau Deo</li>
                  </ul>
                  <Heading  className={"text-[#161722] font-bold text-4xl py-5"} text={"Church was doing what he often did when dropped An oracle "} as={"h2"}/>
                  <p className={"text-[#161722] text-base font-normal py-5"}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor.</p>
                  <Button  btn={"Read more"}/>
                  </div>   
            </Flex>
            </div>
          </Container>

    </div>
  )
}

export default page