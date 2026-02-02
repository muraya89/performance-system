import { createFetch } from '@vueuse/core'

const BASE_URL = 'http://localhost:8000/api'

// helper to get token from localStorage
async function getMyToken() {
  return localStorage.getItem('auth_token') || null
}

export const useMyFetch = createFetch({
  baseUrl: BASE_URL,
  options: {
    async beforeFetch({ options }) {
      const token = await getMyToken()
      if (token) {
        options.headers = {
          ...options.headers,
          Authorization: `Bearer ${token}`,
        }
      }
      options.headers = {
        'Content-Type': 'application/json',
        ...options.headers,
      }

      return { options }
    },
  },
  fetchOptions: {
    mode: 'cors', // optional
    credentials: 'same-origin', // optional
  },
})
