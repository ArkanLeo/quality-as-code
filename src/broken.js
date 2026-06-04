// ATENÇÃO: erro PROPOSITAL para o "Teste de Fogo" do Quality Gate.
// Este arquivo viola regras do ESLint de forma intencional para provar
// que o portão de qualidade aborta o build e bloqueia o merge.

export function brokenFunction() {
  // Viola 'no-var' e 'prefer-const'
  var resultado = 42;
  // Viola 'no-unused-vars' (variável declarada e nunca usada)
  const naoUsada = "isto vai reprovar o ESLint";
  // Viola 'eqeqeq' (comparação não estrita)
  if (resultado == "42") {
    return true;
  }
  return resultado;
}
