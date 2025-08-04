import React from "react";
import Item from "./Item";
import Banner from "./Banner";

const Body = () => {
  return (
     <div className="container d-flex flex-column align-items-center my-5">
      <div className="w-100 mb-4 text-center">
        <Banner />
      </div>
      <div className="w-100 mb-4 text-center">
        <Item />
      </div>
    </div>
  );
}

export default Body;
