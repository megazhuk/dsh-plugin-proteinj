const BASE = '/api/proteinj'

export class ProteinjApiError extends Error {
  constructor(code, message, details) {
    super(message)
    this.name = 'ProteinjApiError'
    this.code = code
    this.details = details
  }
}

async function parseResponse(response, t) {
  let payload
  try {
    payload = await response.json()
  } catch (error) {
    if (error?.name === 'AbortError') throw error
    throw new ProteinjApiError('bad-response', t('api.badResponse', { status: response.status }))
  }
  if (!response.ok || payload.ok === false) {
    const error = payload.error ?? {}
    throw new ProteinjApiError(error.code ?? 'request-failed', error.message ?? t('api.requestFailed', { status: response.status }), error.details)
  }
  return payload
}

export function createApi(i18n) {
  const t = i18n?.t ?? ((key, params) => (params ? `${key} ${JSON.stringify(params)}` : key))
  const state = async (sessionId, signal) => {
    const url = `${BASE}/state?sessionId=${encodeURIComponent(sessionId)}`
    const response = await fetch(url, { credentials: 'same-origin', cache: 'no-store', signal })
    const payload = await parseResponse(response, t)
    return payload.state
  }
  const history = async (sessionId, params, signal) => {
    const search = new URLSearchParams({ sessionId })
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null && value !== '') search.set(key, String(value))
    }
    const response = await fetch(`${BASE}/history?${search.toString()}`, {
      credentials: 'same-origin',
      cache: 'no-store',
      signal,
    })
    return await parseResponse(response, t)
  }
  const rpc = async (sessionId, method, payload = {}) => {
    const response = await fetch(`${BASE}/rpc`, {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ sessionId, method, payload }),
    })
    const result = await parseResponse(response, t)
    return result.result
  }
  return { state, history, rpc }
}
