import React from "react";

export default function TeamMembers({ data }) {
  return (
    <ul className="divide-bottom">
      {data.map((item , index) => (
        <li className="flex gap-5 items-center py-3">
          <span className="color-4 text-xl">{index < 10 ? '0' + (index + 1) : index + 1}</span>
          <p className="text-lg">{item.firstname} {item.lastname}</p>
          {item.isTeamLead && <span className="text-base" style={{background:'#FFCB0514' , color:'#906E3E'}}>Team Lead</span>}
        </li>
      ))}
    </ul>
  );
}
