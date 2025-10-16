// Layout.jsx
import React from "react";

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#a1c4fd] via-[#c2e9fb] to-[#fcb69f] relative overflow-hidden">
      {/* Optional: soft blurred color blobs */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-[#fcb69f] opacity-30 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#a1c4fd] opacity-30 blur-[130px] rounded-full"></div>

      {/* Page content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default Layout;
