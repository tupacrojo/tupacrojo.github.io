import React from "react";

interface MyComponentProps {
  title?: string;
  children: React.ReactNode;
}

function BotonTecno({ title, children }: MyComponentProps) {
  return (
    <div className="tech-item" aria-label={title || "C y C++"}>
      <span className="tech-icon" aria-hidden="true">
        {children}
      </span>
      {title && <p>{title}</p>}
    </div>
  );
}

export default BotonTecno;
