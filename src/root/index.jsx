import Body from "../components/body"
import Navbar from "../components/navbar"

const Root = () => {
  return (
    <div className="relative min-h-screen bg-white dark:bg-slate-700 transition-all duration-300">
      <Navbar/>
      <Body/>
    </div>
  )
}

export default Root
