import { ReactNode } from "react";
import NavBar from "./components/NavBar";
import "./Layout.css";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="layout">
      <NavBar />
      <main className="layout-content">{children}</main>
    </div>
  );
};

export default Layout;
