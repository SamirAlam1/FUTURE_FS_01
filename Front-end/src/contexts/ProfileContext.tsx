import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { API_BASE } from '../lib/api'

export type Profile = {
  name?: string
  firstName?: string
  title?: string
  location?: string
  email?: string
  bio?: string
  github?: string
  linkedin?: string
}

export type Resume = { title?: string; url?: string }

const ProfileContext = createContext<{ profile: Profile; resume: Resume }>({ profile: {}, resume: {} })

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile>({})
  const [resume, setResume] = useState<Resume>({})

  useEffect(() => {
    Promise.all([
      fetch(`${API_BASE}/profile`).then(r => r.ok ? r.json() : null).catch(() => null),
      fetch(`${API_BASE}/resume`).then(r => r.ok ? r.json() : null).catch(() => null),
    ]).then(([profileResult, resumeResult]) => {
      setProfile(profileResult?.data ?? {})
      setResume(resumeResult?.data ?? {})
    })
  }, [])

  return (
    <ProfileContext.Provider value={{ profile, resume }}>
      {children}
    </ProfileContext.Provider>
  )
}

export const useProfile = () => useContext(ProfileContext)
