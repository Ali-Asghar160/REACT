import React from "react";
import Section1 from "./components/Section1/Section1";
import Section2 from "./components/Section2/Section2";

const App = () => {
  const users = [
    {
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D",
      tag: "Prime Customers, that have access to bank credit and are satisfied with the current product",
      details: "Satisfied",
      color: "royalblue"
    },
    {
      image:
        "https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D",
      tag: "Prime Customers, that have access to bank credit and are not satisfied with the current product",
      details: "UnderServed",
      color: "lightseagreen"
    },
    {
      image:
        "https://images.unsplash.com/photo-1600275669439-14e40452d20b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D",
      tag: "Customers from near-prime and sub-prime segments with no access to bank credit",
      details: "UnderBanked",
      color: "pink"
    },
    {
      image:
        "https://images.unsplash.com/photo-1546979859-b7d45d499dd6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjd8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D",
      tag: "Customers from near-prime and sub-prime segments with no access to bank credit",
      details: "UnderBanked",
      color: "orange"
    },
  ];
  return (
    <div>
      <Section1 user={users} />
      <Section2 />
    </div>
  );
};

export default App;
