import React from "react";
import "./card.css";
const card = () => {
  const Cards = [
    {
      name: "software developer",
      address: "lucknow",
      time: "part time",
      limit: 23,
      btn: "enter details",
    },
    {
      name: "app developer",
      address: "benglore",
      time: "part time",
      limit: 28,
      btn: "click now",
    },
  ];

  return (
    <div id="flex">
      {Cards.map((item , index) => (
        <div id="card" key={index}>
          <p>{item.name}</p>
          <h1>{item.address}</h1>
          <div>{item.time}</div> <div>{item.limit}</div>
          <button>{item.btn} </button>
        </div>
      ))}
    </div>
  );
};

export default card;
