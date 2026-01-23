import { Component } from "react";
import "./NavBar.css";
import { MenuItems } from "./MenuItems";


class Navbar extends Component {
  state = {clicked:false};
  handleClick = () => {
    this.setState({clicked: !this.state.clicked})
  }
  render() {
    return (
      <nav className="NavbarItems">
        <h1 className="navbar-logo">Trippy</h1>
        <div className="menu-icons" onClick={this.handleClick}>
          <i className={this.state.clicked ? "fas fa-times":"fas fa-bars"}></i>
          {/* <i className="fas fa-bars"></i>
          <i className="fas fa-times"></i> */}
        </div>

        <ul className={this.state.clicked ? "nav-menu active" :"nav-menu"}>
            {MenuItems.map((item,index)=>(
                <li key={index}>
                    <a className={item.cName} href={item.url}>
                        <i className={item.icon}></i> {item.title}
                    </a>
                </li>
            ))}
        </ul>
        <button>Sign up</button>
      </nav>
    );
  }
}

export default Navbar;
