// composables/useAuth.js
import { ref } from 'vue'

export const useAuth = () => {
  const token = ref(localStorage.getItem('auth_token') || null)
  const isLoggedIn = ref(!!token.value)

  // optional: reactive token check
  const refresh = () => {
    token.value = localStorage.getItem('auth_token')
    isLoggedIn.value = !!token.value
  }

  return { token, isLoggedIn, refresh }
}
