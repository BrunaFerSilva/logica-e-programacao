function somarDoisNumeros (valor1,valor2) {
   const resultado = valor1 + valor2
   return resultado;
}

function calcularMediaDeDoisNumeros (valor1, valor2) {
    //Soma todos os valores
    const resultadoDaSomaDeDoisValores = somarDoisNumeros(valor1, valor2)
    //Divide pela quantidade de numero de passados
    const resultadoDaMediaDeDoisValores = resultadoDaSomaDeDoisValores/2
    //Retornar o resultado
    return resultadoDaMediaDeDoisValores
}

module.exports = {
    somarDoisNumeros
}