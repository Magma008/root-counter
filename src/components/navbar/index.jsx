import Themeswitch from "../themeswitch"

const Navbar = () => {
  return (
    <div className="bg-white dark:bg-slate-800 sticky top-0 left-0 transition-all duration-200 py-4">
      <div className="main-container">
        <div className="flex items-center justify-between">
            <h1 className="text-2xl transition-all duration-300 dark:text-cyan-500 font-[600]">Root Counter</h1>
            <Themeswitch/>
        </div>
      </div>
    </div>
  )
}

export default Navbar
