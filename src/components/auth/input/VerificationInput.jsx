import React from "react";
export default function VerificationInput({ index, handleChange , setRef,handleKeyUp }) {
  const styles = {
    width: "calc(1.5vw + 30.6px)",
    padding: "12px calc(0.75vw + 10px)",
    borderRadius: "16px",
    border: "1px solid #F2F2F3",
    fontSize: "15px",
  };
  return (
    <input
      type="text"
      style={styles}
      placeholder="-"
      maxLength="1"
      onChange={(e) => handleChange(e)}
      onKeyUp={(e)=>handleKeyUp(e)}
      ref={(el) => setRef(el)}
    />
  );
}
