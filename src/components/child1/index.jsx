const Child1 = ({ num, setNum, adder }) => {
  // console.log(num, setNum)
  return (
    <div className="border-2 border-green-500 p-5 rounded-md">
      <div className="flex justify-center">
        <p className="text-3xl text-green-500 pb-6 py-5">Child 1</p>
      </div>
      <div className="flex items-center gap-3">
        <button onClick={() => setNum(num > 0 ? num - ( (num - adder) < 0 ? 1 : adder ) : 0)} className="px-6 transition-all duration-300 dark:hover:text-sky-600 dark:hover:bg-transparent border border-sky-500 dark:text-white pb-[4px] py-[2.5px] cursor-pointer bg-sky-600 text-2xl rounded-md leading-6">
          -
        </button>
        <button onClick={() => setNum(num + adder)} className="px-6 transition-all duration-300 dark:hover:text-sky-600 dark:hover:bg-transparent border border-sky-500 dark:text-white pb-[4px] py-[2.5px] cursor-pointer bg-sky-600 text-2xl rounded-md leading-6">
          +
        </button>
      </div>
    </div>
  );
};

export default Child1;
