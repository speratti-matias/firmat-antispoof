const axios = require('axios');

const HF_API_KEY = process.env.HF_API_KEY;
const HF_API_URL = 'https://api-inference.huggingface.co/models/facebook/bart-large-mnli';

/**
 * Clasifica el texto usando zero-shot classification de Hugging Face.
 * Etiquetas: fraudulento, sospechoso, legítimo.
 */
async function classifyText(text) {
  if (!HF_API_KEY) {
    console.warn('HF_API_KEY no configurada, saltando clasificación AI');
    return { label: 'unknown', score: 0 };
  }

  if (!text || text.trim().length < 10) {
    return { label: 'insufficient', score: 0 };
  }

  try {
    const response = await axios.post(HF_API_URL, {
      inputs: text,
      parameters: {
        candidate_labels: ['fraudulento', 'sospechoso', 'legítimo']
      }
    }, {
      headers: {
        'Authorization': `Bearer ${HF_API_KEY}`,
        'Content-Type': 'application/json'
      },
      timeout: 10000 // 10 segundos timeout
    });

    const result = response.data;
    if (result && result.labels && result.labels.length > 0) {
      const topLabel = result.labels[0];
      const topScore = result.scores[0];

      return { label: topLabel, score: topScore };
    }
  } catch (error) {
    console.error('Error en clasificación AI:', error.message);
    return { label: 'error', score: 0 };
  }

  return { label: 'unknown', score: 0 };
}

module.exports = { classifyText };