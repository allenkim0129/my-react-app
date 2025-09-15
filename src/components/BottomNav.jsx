import { Nav } from 'react-bootstrap';
import { useLocation, Link } from 'react-router-dom';

export default function BottomNav() {
  const { pathname } = useLocation();

  const navItems = [
    { path: "/", label: "Home", icon: "bi-house-fill" },
    { path: "/games", label: "Games", icon: "bi-controller" },
    { path: "/remix", label: "Remix", icon: "bi-camera-reels-fill" },
    { path: "/history", label: "History", icon: "bi-clock-history" },
    { path: "/profile", label: "Profile", icon: "bi-person-circle" },
  ];

  return (
    <Nav className="justify-content-around bg-light fixed-bottom py-2 border-top">
      {navItems.map(item => (
        <Nav.Item key={item.path}>
          <Link to={item.path} className={`nav-link d-flex flex-column align-items-center ${pathname === item.path ? 'text-primary fw-bold' : 'text-muted'}`}>
            <i className={`bi ${item.icon} fs-4`}></i>
            <small>{item.label}</small>
          </Link>
        </Nav.Item>
      ))}
    </Nav>
  );
}
