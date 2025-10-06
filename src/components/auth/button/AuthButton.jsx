import Styles from "./authButton.module.css";
export default function AuthButton({ text , clicked ,  type = "submit" , disabled = false}) {
  return (
    <button disabled={disabled} type={type} 
    onClick={()=> clicked != null ?  clicked() : null} 
    className={Styles['submit-btn']}>
      {text}
    </button>
  );
}