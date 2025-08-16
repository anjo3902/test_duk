const Navbar: React.FC = () => {
  // You can add user info/avatar here in the future
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src="/logo192.svg" alt="WhatTheDUK Logo" style={{ height: 36, marginRight: 12, verticalAlign: 'middle' }} />
        <span className="navbar-title">WhatTheDUK</span>
      </div>
      <div className="navbar-actions">
        {/* Example: show user avatar or login/logout button here */}
        {/* <button className="navbar-btn">Login</button> */}
      </div>
    </nav>
  );
};

export default Navbar;