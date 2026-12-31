import React from "react";
import TextoResaltado from "./TextoResaltado";

function QuienSoy() {
  return (
    <div className="about-copy">
      <p className="section-label">Un poco sobre mí</p>
      <h2 className="section-title">
        Soy<span>.</span>
      </h2>
      <div className="bio-text">
        <TextoResaltado
          texto="En el que piensan cuando se tiene que solucionar algo tecnológico quizás porque desde chico me interese en todo, demasiado curioso."
          palabrasResaltadas={["solucionar", "tecnológico", "curioso"]}
        />
        <TextoResaltado
          texto="Me gusta resolver problemas, la creatividad y el pensamiento lógico siempre presente, me gusta crear, soluciones o nuevos problemas. "
          palabrasResaltadas={[
            "resolver",
            "problemas",
            "creatividad",
            "pensamiento",
            "lógico",
            "crear",
            "soluciones",
          ]}
        />
        <TextoResaltado
          texto="Siempre estoy creando, pienso mucho y me apasiona poder resolver problemas, mientras más complejos mejor. Ya que me al resolverlos obtengo la mejor sensación."
          palabrasResaltadas={[
            "resolver",
            "problemas",
            "resolverlos",
            "sensación",
          ]}
        />
        <TextoResaltado
          texto="Estudie Programación, Electrónica y Fotografía. La creación está en todas."
          palabrasResaltadas={["Programación", "Electrónica", "Fotografía"]}
        />
        <TextoResaltado
          texto="La gente me describe como alguien carismático, extrovertido y gracioso, pero yo se que hablo poco y solo cuando lo creo necesario."
          palabrasResaltadas={["carismático", "extrovertido", "gracioso"]}
        />
      </div>
    </div>
  );
}

export default QuienSoy;
