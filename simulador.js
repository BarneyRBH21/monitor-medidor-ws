const WebSocket = require('ws');
const ws = new WebSocket('wss://monitor-medidor-ws.onrender.com');

let energiaAcumulada = 12.40;

ws.on('open', () => {
  console.log('Simulador conectado. Enviando 8 variables cada 100 ms...');
  setInterval(() => {
    energiaAcumulada += 0.001;
    const payload = {
      irr: +(780 + Math.random() * 40).toFixed(2),
      viento: +(3.2 + Math.random() * 1.5).toFixed(2),
      v: +(126.5 + Math.random() * 1.5).toFixed(2),
      i: +(4.5 + Math.random() * 0.8).toFixed(2),
      e: +energiaAcumulada.toFixed(2),
      f: +(59.95 + Math.random() * 0.1).toFixed(2),
      fp: +(0.92 + Math.random() * 0.05).toFixed(2),
      ang: +(-20.0 + Math.random() * 5.0).toFixed(2)
    };
    ws.send(JSON.stringify(payload));
  }, 100);
});

ws.on('error', (err) => console.error('Error:', err.message));