import { Link } from "react-router-dom";


function Header() {
return(


<div>
   <div class="topbar">
    <div class="top-left">
      <span><i class="fas fa-map-marker-alt"></i> 123 Street, New York, USA</span>
      <span><i class="fas fa-envelope"></i> info@example.com</span>
    </div>
    <div class="top-right">
      <span>Follow us:</span>
      <a href="#"><i class="fab fa-facebook-f"></i></a>
      <a href="#"><i class="fab fa-twitter"></i></a>
      <a href="#"><i class="fab fa-linkedin-in"></i></a>
      <a href="#"><i class="fab fa-instagram"></i></a>
    </div>
  </div>


  <header class="header">
    <div class="logo">Foody</div>
    <nav class="navbar" id="navbar">
      <ul>
        <li><Link to='/'>Home</Link></li>
        <li><Link to='/about'>About</Link></li>
        <li><a href="#">Products</a></li>
        <div class="dropdown">
          <a href="#">Pages</a>
          <div class="dropdown-menu">
            <li><Link to='/pages/bloggrid'>Bloggrid</Link></li>
            <li><a href="#">Our Features</a></li>
            <li><a href="#">Testimonial</a></li>
            <li><a href="#">404 Page</a></li>
          </div>
        </div>
        <li><a href="#">Contact Us</a></li>
      </ul>
    </nav>
    <div class="icons">
      <button class="icon-btn"><i class="fas fa-search"></i></button>
      <button class="icon-btn"><i class="fas fa-user"></i></button>
      <button class="icon-btn"><i class="fas fa-lock"></i></button>
      <button class="toggle-btn" onclick="toggleMenu()"><i class="fas fa-bars"></i></button>
    </div>
  </header>


  <section class="hero">
    <div class="hero-content">
      <h1>Organic Food Is Good For Health</h1>
      <div class="hero-buttons">
        <a href="#" class="btn green">Products</a>
        <a href="#" class="btn red">Services</a>
      </div>
    </div>
    <div class="hero-image">
      <img src="https://i.ibb.co/b1R3c0W/vegetable-basket.png" alt="Vegetable Basket"/>
    </div>
  </section>
  </div>
)

   
  
}

export default Header;
