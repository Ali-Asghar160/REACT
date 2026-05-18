import React from "react";
import RightCardContent from "./RightCardContent";

const RightCard = (props) => {
  return (
    <div className="h-full w-80 shrink-0 bg-red-300 rounded-4xl overflow-hidden relative">
      <img
        className="h-full object-cover"
        src={props.img}
        alt=""
      />
      <RightCardContent details = {props.details} tags = {props.tags} id = {props.id} color = {props.color}/>
    </div>
  );
};

export default RightCard;
