import React from "react";
import Cards from "./components/Cards";

const App = () => {
  return (
    <div className="parent">
      <Cards
        user="Ali Asghar"
        age={22}
        img="https://images.unsplash.com/photo-1776715139720-c9d5be775331?q=80&w=1175&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      />
      <Cards
        user="M.Abbas"
        age={20}
        img="https://images.unsplash.com/photo-1617897945982-31f86670bef1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDN8fHxlbnwwfHx8fHw%3D"
      />
    </div>
  );
};

export default App;
