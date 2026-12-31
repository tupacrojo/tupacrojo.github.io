import React from "react";

interface MyComponentProps {
  title?: string;
  children: React.ReactNode;
}

function FilaStack({ title, children }: MyComponentProps) {
  return (
    <div className="stack-group">
      {title && (
        <h3>{title}</h3>
      )}
      <div className="stack-items">
        {children}
      </div>
    </div>
  );
}

export default FilaStack;
