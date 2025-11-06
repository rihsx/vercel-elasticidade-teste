// api/stress.js

// Esta função força o processador a trabalhar intensamente por um tempo determinado.
function simulateCPULoad(durationSeconds) {
  const start = Date.now();
  const end = start + durationSeconds * 1000; // Converte segundos para milissegundos
  let count = 0;

  // O loop roda continuamente, consumindo CPU, até que o tempo expire.
  while (Date.now() < end) {
    count++;
  }
  return count;
}

// Este é o ponto de entrada (handler) da função serverless da Vercel.
export default function handler(req, res) {
  const cpuLoadTime = 5; // Escolhemos 5 segundos de esforço
  const iterations = simulateCPULoad(cpuLoadTime);

  // A função responde que terminou o trabalho.
  res.status(200).json({ 
    message: `Simulação de ${cpuLoadTime}s de CPU concluída com sucesso.`,
    iterations: iterations,
    timestamp: new Date().toISOString()
  });
}