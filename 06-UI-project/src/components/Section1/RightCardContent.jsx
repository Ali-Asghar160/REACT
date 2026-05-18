import React from "react";

const RightCardContent = (props) => {
  return (
    <div className="absolute top-0 left-0 h-full w-full p-6  flex flex-col justify-between">
      <h1 className="bg-white h-12 w-12 rounded-full flex items-center justify-center text-3xl">
        {props.id+1}
      </h1>
      <div>
        <p className="text-white text-lg mb-7">{props.tags}</p>
        <div className="flex items-center justify-between">
          <button style={{backgroundColor:props.color}} className="text-white px-6 rounded-full py-2">
            {props.details}
          </button>
          <button style={{backgroundColor:props.color}} className="text-white text-2xl rounded-full px-2">
            <i className="ri-arrow-right-line"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RightCardContent;
