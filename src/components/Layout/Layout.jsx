import { Link, useLocation } from "react-router-dom";
import "./Layout.scss";

const Layout = ({ children }) => {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "대시보드" },
    { path: "/ml-surprise", label: "ML 서프라이즈" },
    { path: "/backtest", label: "백테스트" },
    { path: "/top-picks", label: "추천 종목" },
    { path: "/signals", label: "매매 시그널" },
  ];

  return (
    <div className="layout">
      <header className="header">
        <div className="header-content">
          <h1 className="logo">ExportSignal</h1>
        </div>
      </header>

      <div className="layout-body">
        <nav className="sidebar">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`nav-link ${
                    location.pathname === item.path ? "active" : ""
                  }`}
                >
                  <span className="nav-label">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <main className="main-content">{children}</main>
      </div>
    </div>
  );
};

export default Layout;
