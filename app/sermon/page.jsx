import React from 'react'
import Container from "../(components)/Container"
import Heading from "../(components)/Heading"
const page = () => {
  return (
    <div style={{backgroundImage:"url('/Sermon.png')"}} className={"py-20 sm:py-28 lg:py-40 bg-no-repeat bg-cover bg-center"}>
        <Container>
            <Heading className={"text-[#161722] text-sm sm:text-base font-bold"} text={"SERMON"} as={"h5"}/>
          <Heading className={"text-[#161722] text-3xl sm:text-4xl lg:text-5xl font-bold my-4 sm:my-6 lg:my-9"} text={"take part in OUR SERMON"} as={"h1"}/>
          </Container>

    </div>
  )
}

export default page

