import React from 'react'
import Container from "../(components)/Container"
import Flex from  "../(components)/Flex"
import Image from 'next/image'
import logu from "../../public/Vector.png"
import Link from 'next/link'
import Button from "../(components)/Button"

const Header = () => {
  return (
    <div className={"py-6 bg-[#0D0D0D]"}>
        <Container>
            <Flex>
                <div className="flex items-center gap-x-25">
                    <Image src={logu} alt=' logu' height={300} width={150}/>
                <ul className={"flex gap-x-12"}>
                    <li className={"text-[#FFFFFF] text-base font-normal"} ><Link href={"/"}>Home</Link></li>
                    <li className={"text-[#FFFFFF] text-base font-normal"} ><Link href={"/about"}>About us</Link></li>
                    <li className={"text-[#FFFFFF] text-base font-normal"} ><Link href={"/sermon"}>Sermon</Link></li>
                    <li className={"text-[#FFFFFF] text-base font-normal"} ><Link href={"blog"}>Blog</Link></li>
                    
               
                </ul>
                </div>
                <Button btn={"Contact us"}/>
            </Flex>
        </Container>
    </div>
  )
}

export default Header