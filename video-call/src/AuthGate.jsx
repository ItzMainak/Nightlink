import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'
import Auth from './Auth'
import App from './App'

export default function AuthGate() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const { data: listener } =
      supabase.auth.onAuthStateChange((_event, session) => {
        setSession(session)
        setLoading(false)
      })

    return () => listener.subscription.unsubscribe()
  }, [])

  if (loading) return <p>Loading Nightlink...</p>

  return session ? <App /> : <Auth />
}