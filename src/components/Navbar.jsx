function Navbar({ cartCount }) {
 const links = ["Home", "Shop", "Categories", "AI Customization", "Artists", "Contact"];

  return (
    <nav>
      <div><strong>Ceramic Creations</strong><br />From Clay to Art</div>
      <div className="links">
        {links.map((link) => <a key={link} href="#">{link}</a>)}
        <input placeholder="Search Products" />
        <button>♡</button>
        <button>🛒 {cartCount}</button>
      </div>
    </nav>
  );
}

export default Navbar;