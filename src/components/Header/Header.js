// recive the props
export default function Header({
  darkMode , 
  setDarkMode , 
  onOpenConfig , 
  onOpenCommand
}) 
//toggleDarkMode function 
{
  function toggleDarkMode() {
    setDarkMode(!darkMode)

  }

  //render 

  return (
    <header className= "header">
      <h1>Slide Show</h1>

      <div className = "header-buttons">
        <button className = "secondary" onClick = {toggleDarkMode}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

        <button onClick = {onOpenConfig}>Open Config</button>
        <button onClick = {onOpenCommand}>Open Command</button>
      </div>

    </header>
  )

}




























// export default function Header({
//   darkMode,
//   setDarkMode,
//   onOpenConfig,
//   onOpenCommand,
// }) {
//   function toggleDarkMode() {
//     setDarkMode(!darkMode);
//   }

//   return (
//     <header className="header">
//       <h1>Slide Show</h1>

//       <div className="header-buttons">
//         <button className="secondary" onClick={toggleDarkMode}>
//           {darkMode ? "Light Mode" : "Dark Mode"}
//         </button>

//         <button onClick={onOpenConfig}>Open Config</button>
//         <button onClick={onOpenCommand}>Open Command</button>
//       </div>
//     </header>
//   );
// }