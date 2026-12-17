import React from 'react'
import Heading from '../(components)/Heading'
import Container from '../(components)/Container'

const Page = () => {
  return (
    <div style={{backgroundImage:"url('/about.png')"}} className={"py-20 sm:py-28 lg:py-40 bg-cover bg-no-repeat bg-center"}>

          <Container>
            <Heading className={"text-[#161722] text-sm sm:text-base font-bold"} text={"About us"} as={"h5"}/>
          <Heading className={"text-[#161722] text-3xl sm:text-4xl lg:text-5xl font-bold my-4 sm:my-6 lg:my-9"} text={"Serving the world around us"} as={"h1"}/>
          </Container>
        
    </div>
  )
}

export default Page