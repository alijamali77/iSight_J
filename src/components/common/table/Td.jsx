import React from "react";

export default function Td({children , className , onClick , style}) {
  return (
    <td onClick={onClick} className={`py-2 border-b border-gray text-base td-text ${className}`} style={style}>
      {children}
      <span className="loading-td"></span>
    </td>
  );
}
