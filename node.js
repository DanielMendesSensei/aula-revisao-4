const FATOR_KM_MILHAS = 0.621371;
const FATOR_KG_LIBRAS = 2.20462;

// 10, km, M
function converter(valor, origem, destino) {
  let resultado = 0;

  // Normalização dos dados de entrada
  const origemMinuscula = origem.toLowerCase();
  const destinoMinuscula = destino.toLowerCase();

  //             V              AND         V        = V
  //   if (origemMinuscula === "km" && destinoMinuscula === "milhas") {
  //     resultado = valor * FATOR_KM_MILHAS; // Valor => 10 * 0.621371
  //     return resultado;
  //   }

  //   if (origemMinuscula === "kg" && destinoMinuscula === "lbs") {
  //     resultado = valor * FATOR_KG_LIBRAS; //
  //     return resultado;
  //   }

  //             km_milhas
  switch (`${origemMinuscula}_${destinoMinuscula}`) {
    case "km_milhas":
      resultado = valor * FATOR_KM_MILHAS; // Valor => 10 * 0.621371
      break; // Encerra
    case "milhas_km":
      resultado = valor / FATOR_KM_MILHAS; // Valor => 10 / 0.621371
      break; // Encerra
    case "kg_lbs":
      resultado = valor * FATOR_KG_LIBRAS; //
      break;
    case "lbs_kg":
      resultado = valor / FATOR_KG_LIBRAS; //
      break;
    default:
      return `Não temos como converter de ${origemMinuscula} para ${destinoMinuscula}`;
  }
  return resultado;
}

const saida = converter(10, "kg", "lbs");

console.log(saida);
