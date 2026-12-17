import React from 'react'
import Heading from './(components)/Heading'
import Container from './(components)/Container'
import Button from './(components)/Button'

const Banner = () => {
  return (
    <div style={{backgroundImage: "url('/banner.png')"}} className={"bg-cover bg-center bg-no-repeat py-16 sm:py-24 lg:py-32"}>
  <Container>
     <Heading className={"text-[#FFFFFF] font-bold leading-8 text-sm sm:text-base "} text={"Welcome to our CHURCH"} as={"h4"}/>
     <Heading className={"text-[#FFFFFF] font-bold text-3xl sm:text-5xl lg:text-[64px] w-full max-w-150 "} text={"Become a part of our community"} as={"h1"}/>

     <Button className={"my-4 sm:my-6"} btn={"Learn more"}/>
     <p className={"text-[#FFFFFF] text-sm sm:text-base my-4 sm:my-6 max-w-md sm:max-w-none"}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do.</p>
  </Container>
    </div>
  )
}

export default Banner