import Child3 from "../child3";
import Child4 from "../child4";

const Content2 = ({ num, setNum, adder }) => {
  return (
    <div className="border-[3px] border-red-500 p-5 rounded-md">
      <div className="flex justify-center mb-3">
        <h3 className="text-red-500 text-3xl md:text-4xl">Container 2</h3>
      </div>
      <div className="flex flex-col sm:flex-row items-center gap-6">
        <Child3 num={num} setNum={setNum} adder={adder} />
        <Child4 num={num} setNum={setNum} adder={adder} />
      </div>
    </div>
  );
};

export default Content2;
