import React, { useState } from 'react';

const API_BASE = 'http://localhost:4000/api';

function App() {
  const [phone, setPhone] = useState('');
  const [reason, setReason] = useState('fraude');
  const [note, setNote] = useState('');
  const [country, setCountry] = useState('AR');
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [expectedCall, setExpectedCall] = useState(null); // null, true, false

  // Función para leer texto en voz alta
  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES'; // Español
      utterance.rate = 0.8; // Más lento para mayores
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleCheck = async () => {
    if (!phone) return;
    const resp = await fetch(`${API_BASE}/check/${encodeURIComponent(phone.trim())}`);
    const data = await resp.json();
    setResult({ type: 'check', data });
    speakText(`Resultado de verificación: ${data.status === 'blocked' ? 'Número bloqueado' : 'Número limpio'}`);
  };

  const handleReport = async () => {
    if (!phone || expectedCall === null) return;
    const resp = await fetch(`${API_BASE}/reports`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: phone.trim(), reason, note, source: 'app-frontend' }),
    });
    const data = await resp.json();
    setResult({ type: 'report', data });
    speakText('Reporte enviado exitosamente');
  };

  const handleIncomingCall = async () => {
    if (!phone) return;
    const resp = await fetch(`${API_BASE}/calls`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: phone.trim(), country, text }),
    });
    const data = await resp.json();
    setResult({ type: 'incoming', data });
    speakText(`Evaluación de llamada: ${data.assessment.status}`);
  };

  return (
    <div style={{
      padding: '32px',
      fontFamily: 'Arial, sans-serif',
      maxWidth: '720px',
      margin: '0 auto',
      backgroundColor: '#f9f9f9',
      color: '#000',
      fontSize: '18px',
      lineHeight: '1.6'
    }}>
      <h1 style={{ fontSize: '28px', color: '#000', textAlign: 'center' }}>FIrmat Santa Fe Anti-Spoofing</h1>
      <p style={{ fontSize: '20px', textAlign: 'center' }}>
        Sistema para proteger a adultos mayores de estafas telefónicas.
        <button onClick={() => speakText('Sistema para proteger a adultos mayores de estafas telefónicas')} style={{ marginLeft: '10px', fontSize: '16px' }}>🔊 Leer</button>
      </p>

      <div style={{ marginBottom: '24px' }}>
        <label style={{ fontSize: '20px', fontWeight: 'bold' }}>Número de teléfono (E.164):</label>
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+543464123456"
          style={{
            width: '100%',
            fontSize: '22px',
            padding: '12px',
            marginTop: '8px',
            border: '2px solid #000',
            borderRadius: '8px'
          }}
        />
      </div>

      <div style={{ marginBottom: '24px' }}>
        <button onClick={handleCheck} style={{
          fontSize: '24px',
          padding: '16px 24px',
          marginRight: '12px',
          backgroundColor: '#007bff',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer'
        }}>
          Verificar número
        </button>
        <button onClick={() => setExpectedCall(false)} style={{
          fontSize: '24px',
          padding: '16px 24px',
          backgroundColor: '#dc3545',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer'
        }}>
          Reportar como sospechoso
        </button>
      </div>

      {expectedCall === false && (
        <div style={{ marginBottom: '24px', padding: '16px', border: '2px solid #dc3545', borderRadius: '8px' }}>
          <h3 style={{ fontSize: '22px' }}>¿Esperaste esta llamada?</h3>
          <button onClick={() => { setExpectedCall(true); speakText('Sí, esperé esta llamada'); }} style={{
            fontSize: '20px',
            padding: '12px 20px',
            marginRight: '12px',
            backgroundColor: '#28a745',
            color: '#fff',
            border: 'none',
            borderRadius: '8px'
          }}>
            Sí
          </button>
          <button onClick={() => { setExpectedCall(false); handleReport(); speakText('No, no esperé esta llamada. Reportando'); }} style={{
            fontSize: '20px',
            padding: '12px 20px',
            backgroundColor: '#dc3545',
            color: '#fff',
            border: 'none',
            borderRadius: '8px'
          }}>
            No
          </button>
        </div>
      )}

      <div style={{ marginBottom: '24px' }}>
        <h3 style={{ fontSize: '22px' }}>Simular llamada entrante</h3>
        <label style={{ fontSize: '18px' }}>País:</label>
        <input value={country} onChange={(e) => setCountry(e.target.value)} style={{
          marginLeft: '8px',
          width: '100px',
          fontSize: '20px',
          padding: '8px',
          border: '2px solid #000'
        }} />
        <br />
        <label style={{ fontSize: '18px' }}>Texto de la llamada:</label>
        <textarea value={text} onChange={(e) => setText(e.target.value)} style={{
          width: '100%',
          minHeight: '100px',
          fontSize: '20px',
          marginTop: '8px',
          padding: '12px',
          border: '2px solid #000',
          borderRadius: '8px'
        }} />
        <button onClick={handleIncomingCall} style={{
          fontSize: '22px',
          padding: '14px 22px',
          marginTop: '12px',
          backgroundColor: '#ffc107',
          color: '#000',
          border: '2px solid #000',
          borderRadius: '8px',
          cursor: 'pointer'
        }}>
          Evaluar llamada entrante
        </button>
      </div>

      <div style={{ marginBottom: '24px' }}>
        <label style={{ fontSize: '18px' }}>Motivo:</label>
        <input value={reason} onChange={(e) => setReason(e.target.value)} style={{
          width: '100%',
          fontSize: '20px',
          padding: '12px',
          marginTop: '8px',
          border: '2px solid #000',
          borderRadius: '8px'
        }} />
        <label style={{ fontSize: '18px' }}>Nota:</label>
        <input value={note} onChange={(e) => setNote(e.target.value)} style={{
          width: '100%',
          fontSize: '20px',
          padding: '12px',
          marginTop: '8px',
          border: '2px solid #000',
          borderRadius: '8px'
        }} />
      </div>

      {result && (
        <div style={{
          marginTop: '32px',
          padding: '20px',
          border: '3px solid #000',
          borderRadius: '12px',
          background: '#fff'
        }}>
          <h3 style={{ fontSize: '24px' }}>Resultado - {result.type}</h3>
          <pre style={{ fontSize: '18px' }}>{JSON.stringify(result.data, null, 2)}</pre>
          <button onClick={() => speakText(`Resultado: ${JSON.stringify(result.data, null, 2)}`)} style={{
            fontSize: '18px',
            padding: '10px 16px',
            backgroundColor: '#17a2b8',
            color: '#fff',
            border: 'none',
            borderRadius: '8px'
          }}>
            🔊 Leer resultado
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
