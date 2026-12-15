import React from 'react'
import Heading from './(components)/Heading'
import Container from './(components)/Container'
import Button from './(components)/Button'

const Banner = () => {
  return (
    <div style={{backgroundImage: "url('../banner.png')"}} className={"bg-cover bg-center bg-no-repeat py-32"}>
  <Container>
     <Heading className={"text-[#FFFFFF] font-bold leading-8 text-base "} text={"Welcome to our CHURCH"} as={"h4"}/>
     <Heading className={"text-[#FFFFFF] font-bold text-[64px] w-150 "} text={"Become a part of our community"} as={"h1"}/>

     <Button className={"my-6"} btn={"Learn more"}/>
     <p className={"text-[#FFFFFF] text-base my-6"}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do.</p>
  </Container>
    </div>
  )
}

export default Banner