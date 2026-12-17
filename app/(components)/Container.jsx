


const Container = ({children,className = ""}) => {
  return (
    <div className={`w-full max-w-330 mx-auto px-4 sm:px-6 lg:px-8 min-[1384px]:px-0 ${className}`}>{children}</div>
  )
}

export default Container