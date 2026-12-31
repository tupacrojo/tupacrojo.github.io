import React from "react";

interface CardProps {
  title: string;
  content: React.ReactNode;
  footer?: React.ReactNode;
}

const CardWork: React.FC<CardProps> = ({ title, content, footer }) => {
  return (
    <article className="work-card">
      <div className="work-card-top">
        <span>Proyecto</span>
        <span aria-hidden="true">↗</span>
      </div>
      <h3>{title}</h3>
      <div className="work-content">{content}</div>
      {footer && (
        <div className="work-link">
          {footer}
          <span aria-hidden="true">↗</span>
        </div>
      )}
    </article>
  );
};

export default CardWork;
