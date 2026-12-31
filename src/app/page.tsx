"use client";
import Image from "next/image";
import BotonesSociales from "@/app/components/BotonesSociales";
import QuienSoy from "@/app/components/QuienSoy";
import Stack from "@/app/components/Stack";
import CardWork from "@/app/components/CardWork";
import Link from "next/link";
import { useRef } from "react";

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);
  function calcularEdad(nacimiento: Date) {
    const hoy = new Date();
    let años = hoy.getFullYear() - nacimiento.getFullYear();
    let meses = hoy.getMonth() - nacimiento.getMonth();
    let dias = hoy.getDate() - nacimiento.getDate();

    if (dias < 0) {
      meses -= 1;
      dias += new Date(hoy.getFullYear(), hoy.getMonth(), 0).getDate();
    }

    if (meses < 0) {
      años -= 1;
      meses += 12;
    }

    return { años, meses, dias };
  }

  const nacimiento = new Date(2003, 5, 17);
  const edad = calcularEdad(nacimiento);

  return (
    <>
      <header className="site-header shell">
        <a
          className="brand"
          href="#cabecera"
          aria-label="Tupac Rodríguez, volver al inicio"
        >
          TR<span>.</span>
        </a>
        <nav className="site-nav" aria-label="Navegación principal">
          <a href="#section1">Sobre mí</a>
          <a href="#section2">Trabajos</a>
          <a className="nav-contact" href="mailto:tupacrodriguez2003@gmail.com">
            Contacto <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>
      <main>
        <section id="cabecera" className="hero shell">
          <div className="hero-copy">
            <p className="section-label hero-label">
              <span></span> Portfolio personal
            </p>
            <h1 className="hero-title">
              Tupac
              <br />
              <span>Rodríguez</span>
              <span className="title-dot">.</span>
            </h1>
            <p className="hero-age">
              <strong>{edad.años}</strong> años
            </p>
            <div className="hero-roles">
              <p
                onClick={() =>
                  window.fbq?.("trackCustom", "ClickProgramador", {
                    event: "Click en el texto que solo hace hover",
                    timestamp: new Date().toISOString(),
                  })
                }
              >
                Programador
              </p>
              <p
                onClick={() =>
                  window.fbq?.("trackCustom", "ClickTecnico", {
                    event: "Click en el texto que solo hace hover",
                    timestamp: new Date().toISOString(),
                  })
                }
              >
                Técnico Electrónico
              </p>
              <p
                onClick={() =>
                  window.fbq?.("trackCustom", "ClickFotografo", {
                    event: "Click en el texto que solo hace hover",
                    timestamp: new Date().toISOString(),
                  })
                }
              >
                Fotógrafo
              </p>
            </div>
            <BotonesSociales />
          </div>
          <div className="portrait-wrap">
            <div className="portrait-caption">
              <span>CREAR</span>
              <span> / </span>
              <span>RESOLVER</span>
            </div>
            <div
              onMouseEnter={() => {
                window.fbq?.("trackCustom", "HoverImage", {
                  event: "Hover sobre la imagen",
                  timestamp: new Date().toISOString(),
                });
                if (
                  window.matchMedia("(prefers-reduced-motion: no-preference)")
                    .matches &&
                  videoRef.current
                ) {
                  videoRef.current.currentTime = 0;
                  void videoRef.current.play().catch(() => {});
                }
              }}
              onMouseLeave={() => videoRef.current?.pause()}
              onClick={() => {
                window.fbq?.("trackCustom", "ClickImage", {
                  event: "Click en la imagen",
                  timestamp: new Date().toISOString(),
                });
              }}
              className="image-container group"
            >
              <Image
                src="/TupirfilBYN.png"
                width={698}
                height={698}
                alt="Retrato de Tupac Rodríguez"
                className="portrait-image"
                priority
              />
              <video
                ref={videoRef}
                className="portrait-video"
                src="/Tupirfil.mp4"
                loop
                muted
                preload="none"
                playsInline
                aria-hidden="true"
              ></video>
            </div>
            <span className="portrait-index" aria-hidden="true">
              TR / 03
            </span>
          </div>
          <a className="scroll-hint" href="#section1">
            Deslizá para conocerme <span aria-hidden="true">↓</span>
          </a>
        </section>
        <section id="section1" className="about-section shell">
          <QuienSoy />
          <Stack />
        </section>
        <section id="section2" className="work-section shell">
          <div className="work-heading">
            <div>
              <p className="section-label">Una selección de proyectos</p>
              <h2>
                Trabajos<span>.</span>
              </h2>
            </div>
            <span className="work-arrow" aria-hidden="true">
              ↘
            </span>
          </div>
          <div className="work-grid">
            {/* <CardWork
            title="Full Stack"
            content={
              <>
                <p>
                  Identifiqué procesos manuales y repetitivos, y desarrollé una
                  extensión web para automatizarlos. Uso privado.
                </p>
                <p>
                  + Agendar a clientes desde whatsapp directo a google contacts.
                </p>
                <p>+ Creacion de reportes automaticos.</p>
                <p>+ Exportacion de tablas HTML a XLSX.</p>
                <p>
                  + Inyeccion de codigo y este modificaba la pagina para acceder
                  a sus metodos y realizar peticiones de manera mas rapida y
                  sencilla.
                </p>
              </>
            }
          /> */}

            <CardWork
              title="Proyecto Final"
              content={
                <>
                  <p>Proyecto realizado como entrega final de la UTN</p>
                  <p>
                    + ABM de empleados, clientes, productos, ventas y reportes.
                  </p>
                  <p>+ Reportes Segun ROL de usuario</p>
                  <p>Credenciales de prueba:</p>
                  <p>Administrador: eve.gen 12345</p>
                  <p>Encargado: tupi.rodriguez 12345</p>
                  <p>Vendedor: juan.martel 12345</p>
                  <p>Supervisor: nico.lope 12345</p>
                </>
              }
              footer={
                <Link
                  onClick={() => {
                    window.fbq?.("trackCustom", "ClickDemoProyectoFinal", {
                      event: "Click en el demo de proyecto final",
                      timestamp: new Date().toISOString(),
                    });
                  }}
                  className="text-orange-400 hover:text-orange-500"
                  href="https://tupacrodriguez.com.ar/ProyectoFinal"
                  aria-label="Ver demo de Proyecto Final"
                >
                  Demo
                </Link>
              }
            />
            {/* <CardWork
            title="EightyOne"
            content={
              <>
                <p>E-Commerce | Wordpress</p>
                <p>+ Creacion de tema.</p>
                <p>+ Configuracion de tienda.</p>
                <p>+ Hosting y dominio.</p>
                <p>+ Redireccion de dominios.</p>
              </>
            }
            footer={
              <Link
                onClick={() => {
                  window.fbq("trackCustom", "ClickEightyOne", {
                    event: "Click en EightyOne",
                    timestamp: new Date().toISOString(),
                  });
                }}
                className="text-orange-400 hover:text-orange-500"
                href="https://eightyone.com.ar/"
              >
                Demo
              </Link>
            }
          /> */}
            <CardWork
              title="LiafControl"
              content={
                <>
                  <p>Soporte y mantenimiento</p>
                </>
              }
              footer={
                <Link
                  onClick={() => {
                    window.fbq?.("trackCustom", "ClickLiafControl", {
                      event: "Click en LiafControl",
                      timestamp: new Date().toISOString(),
                    });
                  }}
                  className="text-orange-400 hover:text-orange-500"
                  href="https://liafcontrol.com/"
                  aria-label="Ver demo de LiafControl"
                >
                  Demo
                </Link>
              }
            />
          </div>
        </section>
      </main>
      <footer className="site-footer shell">
        <a className="brand" href="#cabecera">
          TR<span>.</span>
        </a>
        <p>Tupac Rodríguez</p>
        <div>
          <Link href="/privacidad">Privacidad</Link>
          <Link href="/terminos-y-condiciones">Términos y condiciones</Link>
        </div>
      </footer>
    </>
  );
}
