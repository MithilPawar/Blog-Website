import React from "react";

function Logo({ width = "100px" }) {
  return (
    <div style={{ width }} className="inline-flex items-center">
      <span className="text-xl font-extrabold tracking-tight text-blue-600">
        MegaBlog
      </span>
    </div>
  );
}

export default Logo;
