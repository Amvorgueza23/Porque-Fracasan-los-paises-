function mostrarResultado(esInclusiva) {
  const resultado = document.getElementById("resultado");
  if (esInclusiva) {
    resultado.textContent = "¡Interesante! Aunque hay avances, aún existen muchas instituciones extractivas que obstaculizan el desarrollo sostenible.";
  } else {
    resultado.textContent = "Correcto. Las instituciones extractivas son un reto actual. Reformarlas es clave para un futuro inclusivo.";
  }
}

function mostrarResultado2(Positivo) {
    const resultado2 = document.getElementById("resultado2");
    if (Positivo) {
      resultado2.textContent = "Esto significa que Mexico garantiza legalmente que las personas (individuos o empresas) pueden poseer, usar y disponer de sus bienes, sin temor a que el gobierno u otros actores se los quiten arbitrariamente.";
    } else {
      resultado2.textContent = "Cuando un país no respeta los derechos de propiedad, ocurren varios problemas que afectan tanto a las personas como a la economía en general como la inseguridad judicial, la falta de inversion, economia informal y abuso de poder";
    }
  }

  function mostrarResultado3(Si) {
    const resultado3 = document.getElementById("resultado3");
    if (Si) {
      resultado3.textContent = "Si Mexico cuenta con pluralismo político es una señal positiva ya que es un pais muy diverso tanto en lenguas como culturas, a si mismo se evita el autoritarismo con la existencia de una oposicion real. De igual manera hay proteccion a los derechos humanos y una mejora notable en las decisiones del gobierno.";
    } else {
      resultado3.textContent = "El pluralismo político es necesario en México porque garantiza que el país sea más democrático, justo y representativo de su población tan diversa. Un solo partido o grupo político podría controlar todas las decisiones, lo que aumenta el riesgo de corrupción, abusos de poder y autoritarismo.";
    }
  }

  function mostrarResultado4(respuesta) {
    const resultado4 = document.getElementById("resultado4");

    switch (respuesta) {
      case 'sí':
        resultado4.textContent = "Sí, México cuenta con acceso a educación y oportunidades económicas para una buena parte de la población. Esto refleja avances importantes en el desarrollo social.";
        break;
      case 'a veces':
        resultado4.textContent = "A veces hay acceso, pero no es uniforme. Existen regiones con muchas carencias donde las oportunidades son limitadas.";
        break;
      case 'regularmente':
        resultado4.textContent = "Regularmente hay acceso, pero aún hay desafíos significativos para garantizar igualdad en todo el país.";
        break;
      case 'no':
        resultado4.textContent = "No, aún existen muchas barreras estructurales que impiden el acceso equitativo a educación y economía para toda la población.";
        break;
      default:
        resultado4.textContent = "Por favor selecciona una opción.";
    }
  }

  function mostrarResultado5(cinco) {
    const resultado3 = document.getElementById("resultado5");
    if (cinco) {
      resultado5.textContent = "Mexico ha pasado por distintos cambios como la revolucion Mexicana, algunos movimientos sociales y sucesos que unen a la poblacion como el terremoto del 85 y finalmente la llegada de AMLO al poder despues de decadas de victorias politicas por parte de partidos de derecha unicamente";
    } else {
      resultado5.textContent = "Hay estabilidad pero tambien estancamiento, el poder se concentra en unas pocas o una unica esfera, cambios lentos y acumulacion de tensiones";
    }
  }
// Gráfico de barras para México
const ctx1 = document.getElementById('graficoMexico').getContext('2d');
new Chart(ctx1, {
  type: 'bar',
  data: {
    labels: ['Educación', 'Justicia', 'Economía', 'Salud', 'Participación política'],
    datasets: [{
      label: 'Instituciones Inclusivas (%)',
      data: [50, 30, 40, 60, 35],
      backgroundColor: '#00796b'
    }, {
      label: 'Instituciones Extractivas (%)',
      data: [50, 70, 60, 40, 65],
      backgroundColor: '#c62828'
    }]
  },
  options: {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
        max: 100
      }
    }
  }
});

// Gráfico comparativo internacional
const ctx2 = document.getElementById('graficoComparativo').getContext('2d');
new Chart(ctx2, {
  type: 'radar',
  data: {
    labels: ['Educación', 'Justicia', 'Economía', 'Libertad política', 'Innovación'],
    datasets: [
      {
        label: 'México',
        data: [50, 30, 45, 40, 35],
        backgroundColor: 'rgba(0, 121, 107, 0.2)',
        borderColor: '#00796b',
        borderWidth: 2
      },
      {
        label: 'Corea del Sur',
        data: [85, 80, 90, 85, 80],
        backgroundColor: 'rgba(33, 150, 243, 0.2)',
        borderColor: '#2196f3',
        borderWidth: 2
      },
      {
        label: 'Corea del Norte',
        data: [10, 5, 15, 5, 10],
        backgroundColor: 'rgba(198, 40, 40, 0.2)',
        borderColor: '#c62828',
        borderWidth: 2
      }
    ]
  },
  options: {
    responsive: true,
    scales: {
      r: {
        angleLines: { display: false },
        suggestedMin: 0,
        suggestedMax: 100
      }
    }
  }
});
