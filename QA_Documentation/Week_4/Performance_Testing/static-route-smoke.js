import http from 'k6/http'
import { check, sleep } from 'k6'

const localBaseUrl = 'http://127.0.0.1:4173'

export const options = {
  vus: 1,
  duration: '10s',
}

export default function () {
  const response = http.get(`${localBaseUrl}/login`, { tags: { name: 'GET /login' } })
  check(response, {
    'login route returns HTTP 200': (res) => res.status === 200,
    'login route returns HTML': (res) => (res.headers['Content-Type'] || '').includes('text/html'),
  })
  sleep(1)
}
