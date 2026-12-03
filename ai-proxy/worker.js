// AI proxy stub — disabled by default (AI_CONFIG.enabled = false in script.js)
// To enable: set AI_CONFIG.enabled = true and AI_CONFIG.endpoint = '/ai-proxy/worker.js'
// then implement fetch() to call an LLM API with the user message.
export default {
  async fetch(request) {
    return new Response(JSON.stringify({ error: 'AI proxy is disabled.' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
