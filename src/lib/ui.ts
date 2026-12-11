import { profile } from '../data/profile'

export const cn = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(' ')
export const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/đ/g, 'd')
export const readPreference = (key: string, fallback: string) => {
  try {
    return localStorage.getItem(key) || fallback
  } catch {
    return fallback
  }
}
export const savePreference = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* Private browsing can block storage. */
  }
}
export const externalProps = { target: '_blank', rel: 'noopener noreferrer' } as const
export const repositoryUrl = (id: string) => `${profile.github}/${id}`
