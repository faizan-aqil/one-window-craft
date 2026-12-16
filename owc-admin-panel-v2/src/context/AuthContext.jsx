import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { api, tokenStore } from '../lib/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => tokenStore.getUser())
  const [token, setToken] = useState(() => tokenStore.get())
  const [loading, setLoading] = useState(Boolean(tokenStore.get()))

  useEffect(() => {
    let active = true
    if (!tokenStore.get()) {
      setLoading(false)
      return
    }
    api.auth
      .me()
      .then((res) => {
        if (!active) return
        setUser(res.user)
        tokenStore.setUser(res.user)
      })
      .catch(() => {
        if (!active) return
        tokenStore.clear()
        setUser(null)
        setToken(null)
      })
      .finally(() => active && setLoading(false))
    return () => {
      active = false
    }
  }, [])

  const login = useCallback(async (credentials) => {
    const res = await api.auth.login(credentials)
    tokenStore.set(res.token)
    tokenStore.setUser(res.user)
    setToken(res.token)
    setUser(res.user)
    return res.user
  }, [])

  const logout = useCallback(async () => {
    try {
      await api.auth.logout()
    } catch {
      /* ignore network errors on logout */
    }
    tokenStore.clear()
    setToken(null)
    setUser(null)
  }, [])

  const role = user?.role || null
  const isSuperAdmin = role === 'superadmin' || role === 'admin'
  const isClient = role === 'client'

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      role,
      isSuperAdmin,
      isClient,
      isAuthenticated: Boolean(token),
      login,
      logout,
    }),
    [user, token, loading, role, isSuperAdmin, isClient, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
