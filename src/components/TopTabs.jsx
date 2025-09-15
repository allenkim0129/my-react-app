import { Nav } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';

export default function TopTabs() {
  const { pathname } = useLocation();
  
  const tabs = [
    { path: "/", label: "For You" },
    { path: "/games", label: "Game" },
  ];

  return (
    <Nav variant="tabs" className="justify-content-center bg-white sticky-top">
      {tabs.map(tab => (
        <Nav.Item key={tab.path}>
          <Link
            to={tab.path}
            className={`nav-link ${pathname === tab.path ? 'active' : ''}`}
          >
            {tab.label}
          </Link>
        </Nav.Item>
      ))}
    </Nav>
  );
}
