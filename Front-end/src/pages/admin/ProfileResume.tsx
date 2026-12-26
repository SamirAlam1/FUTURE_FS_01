import { useEffect, useState, type FormEvent } from 'react'
import { apiRequest } from '../../lib/api'

export default function ProfileResume() {
  const [profile, setProfile] = useState({
    name: '',
    firstName: '',
    title: '',
    location: '',
    email: '',
    bio: '',
    github: '',
    linkedin: '',
  })

  const [resume, setResume] = useState({
    title: "Samir's Resume",
    url: "/Samir's_Resume.pdf",
  })

  const [status, setStatus] = useState('')

  useEffect(() => {
    Promise.all([
      apiRequest<{ data: typeof profile }>('/profile').catch(() => null),
      apiRequest<{ data: typeof resume }>('/resume').catch(() => null),
    ]).then(([p, r]) => {
      if (p?.data) setProfile(current => ({ ...current, ...p.data }))
      if (r?.data) setResume(current => ({ ...current, ...r.data }))
    })
  }, [])

  const saveProfile = async (event: FormEvent) => {
    event.preventDefault()

    try {
      await apiRequest('/admin/profile', {
        method: 'PUT',
        body: JSON.stringify(profile),
      })

      setStatus('Profile saved.')
    } catch (error) {
      setStatus(
        error instanceof Error ? error.message : 'Unable to save profile.'
      )
    }
  }

  const saveResume = async (event: FormEvent) => {
    event.preventDefault()

    try {
      await apiRequest('/admin/resume', {
        method: 'PUT',
        body: JSON.stringify(resume),
      })

      setStatus('Resume saved.')
    } catch (error) {
      setStatus(
        error instanceof Error ? error.message : 'Unable to save resume.'
      )
    }
  }

  const input = (
    label: string,
    key: keyof typeof profile,
    textarea = false
  ) => (
    <label className="block">
      <span className="text-caption block mb-1">{label}</span>

      {textarea ? (
        <textarea
          value={profile[key]}
          onChange={e =>
            setProfile({ ...profile, [key]: e.target.value })
          }
          className="w-full border rounded-lg p-3 min-h-32"
        />
      ) : (
        <input
          value={profile[key]}
          onChange={e =>
            setProfile({ ...profile, [key]: e.target.value })
          }
          className="w-full border rounded-lg p-3"
        />
      )}
    </label>
  )

  return (
    <div className="space-y-8 max-w-3xl">
      <h1 className="text-h2">Profile & Resume</h1>

      {status && <p role="status">{status}</p>}

      <form
        onSubmit={saveProfile}
        className="space-y-4 border rounded-xl p-5"
      >
        <h2 className="text-h3">Profile</h2>

        {input('Name', 'name')}
        {input('First name', 'firstName')}
        {input('Title', 'title')}
        {input('Location', 'location')}
        {input('Email', 'email')}
        {input('GitHub URL', 'github')}
        {input('LinkedIn URL', 'linkedin')}
        {input('Bio', 'bio', true)}

        <button className="btn-primary" type="submit">
          Save profile
        </button>
      </form>

      <form
        onSubmit={saveResume}
        className="space-y-4 border rounded-xl p-5"
      >
        <h2 className="text-h3">Resume</h2>

        <label className="block">
          <span className="text-caption block mb-1">Title</span>
          <input
            value={resume.title}
            onChange={e =>
              setResume({ ...resume, title: e.target.value })
            }
            className="w-full border rounded-lg p-3"
          />
        </label>

        <label className="block">
          <span className="text-caption block mb-1">Resume URL</span>
          <input
            value={resume.url}
            onChange={e =>
              setResume({ ...resume, url: e.target.value })
            }
            className="w-full border rounded-lg p-3"
          />
        </label>

        <p className="text-caption">
          Resume file: Frontend/public/Samir's_Resume.pdf
        </p>

        <button className="btn-primary" type="submit">
          Save resume
        </button>
      </form>
    </div>
  )
}
