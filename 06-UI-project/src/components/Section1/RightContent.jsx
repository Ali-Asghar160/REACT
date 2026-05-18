import React from "react";
import RightCard from "./RightCard";

const RightContent = (props) => {

  return (
    <div id="right" className="overflow-x-auto h-full p-6 w-3/4 flex flex-nowrap justify-between gap-5">
      {props.user.map((el , idx)=>{
        return <RightCard key = {idx} id={idx} img = {el.image} tags = {el.tag} details = {el.details} color = {el.color} />
      })}
    </div>
  );
};

export default RightContent;
