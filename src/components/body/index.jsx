import { useState } from "react";
import Content1 from "../content1";
import Content2 from "../content2";

const Body = () => {
    const [num, setNum] = useState(0)
    const [adder, setAdder] = useState(1)
  return (
    <div className="transition-all duration-300 dark:bg-slate-700">
      <div className="main-container">
        <div className="flex justify-center items-center">
          <div className="flex items-center gap-4">
            <h1 className="text-[60px] dark:text-white transition-all duration-300 font-semibold">
              {num}
            </h1>
            <select onChange={(e) => setAdder(Number(e.target.value))} className="bg-slate-300 dark:bg-emerald-500 outline-0 px-2">
              <option value="1">1</option>
              <option value="5">5</option>
              <option value="7">7</option>
              <option value="10">10</option>
              <option value="15">15</option>
              <option value="17">17</option>
              <option value="20">20</option>
            </select>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-0 justify-between items-center">
          <Content1 num={num} setNum={setNum} adder={adder} />
          <Content2 num={num} setNum={setNum} adder={adder} />
        </div>
      </div>
    </div>
  );
};

export default Body;
