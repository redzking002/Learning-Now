import React from "react";
import FilterBar from "../pages/FilterBar";
import Body from "../pages/Body";
const Home = () => {
  return (
    <>
      <div className="flex h-[calc(100vh-4rem)]">
        <div className="filterComponent  w-[21rem] h-screen max-[560px]:hidden">
          <FilterBar />
        </div>
        <div className="bodyComponent grid grid-cols-3 gap-8 p-4 overflow-y-auto max-[1220px]:grid-cols-2 max-[930px]:grid-cols-1 ">
          <Body />
        </div>
      </div>
    </>
  );
};

export default Home;
