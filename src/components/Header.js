import "./Header.css";

function Header() {
  return (
    <div className="header">
      <h1>Family Wellness</h1>
      <p className="tag">MASSAGE THERAPY</p>

      <nav>
        <a className="active">HOME</a>
        <a>ABOUT</a>
        <a>SERVICES</a>
        <a>FAQ</a>
        <a>CONTACT</a>
      </nav>
    </div>
  );
}
export default Header;