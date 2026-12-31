// src/components/MyComponent.tsx
import Link from "next/link";
import React from "react";

interface MyComponentProps {
  href: string;
  children: React.ReactNode;
  nombrePixel?: string;
}

const BotonSocial: React.FC<MyComponentProps> = ({
  href,
  children,
  nombrePixel,
}) => {
  return (
    <Link
      onClick={() => {
        if (nombrePixel) {
          window.fbq?.("trackCustom", `Click${nombrePixel}`, {
            event: `Click en ${nombrePixel}`,
            timestamp: new Date().toISOString(),
          });
        }
      }}
      href={href}
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
      aria-label={
        nombrePixel === "Mail" ? "Enviar correo a Tupac Rodríguez" : nombrePixel
      }
      className="social-link"
    >
      {children}
    </Link>
  );
};

export default BotonSocial;
