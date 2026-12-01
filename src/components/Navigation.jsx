import "./Navigation.css";

export function Navigation({money}) {
  return (
    <nav>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#e3e3e3"><path d="M3,18V16H21v2H3Zm0-5V11H21v2H3ZM3,8V6H21V8H3Z"/></svg>

      <h2>{Number(money).toLocaleString('en-US', {style: 'currency', currency: 'USD'} )}</h2>

      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#e3e3e3"><path d="M4,19H8V11H4v8Zm6,0h4V5H10V19Zm6,0h4V13H16v6ZM2,21V9H8V3h8v8h6V21H2Z"/></svg>
    </nav>
  )
} 

export default Navigation;