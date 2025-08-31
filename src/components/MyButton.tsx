
const MyButton = ({text}: {text: string}) => {
  const handleClick = () => {
    alert("Me diste click");
  }
  return (
    <button onClick={handleClick}>{text}</button>
  )
}

export default MyButton

/* const handleClick = (message: string) => {
  alert(message);
}
return (
  <button onClick={() => handleClick("Me diste click")}>{text}</button>
) */