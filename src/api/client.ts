import type { Cat, Pair, User } from './types'

const API_BASE = '/mimimimetr/api'

export class ApiError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.status = status
    this.name = 'ApiError'
  }
}

function readCookie(name: string): string | null {
  const prefix = `${name}=`
  for (const part of document.cookie.split(';')) {
    const value = part.trim()
    if (value.startsWith(prefix)) {
      return decodeURIComponent(value.slice(prefix.length))
    }
  }
  return null
}

function friendlyMessage(status: number, fallback: string): string {
  if (status === 401) return 'Неверный логин или пароль'
  if (status === 409) return 'Пользователь с таким именем уже существует'
  if (status === 400) return 'Проверь введённые данные'
  return fallback
}

async function ensureCsrfToken(): Promise<string | null> {
  let token = readCookie('XSRF-TOKEN')
  if (!token) {
    // любой GET заставит сервер выдать XSRF-cookie заново
    await fetch(`${API_BASE}/auth/me`, { credentials: 'include' }).catch(() => undefined)
    token = readCookie('XSRF-TOKEN')
  }
  return token
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const method = (init.method ?? 'GET').toUpperCase()
  const headers = new Headers(init.headers)

  if (method !== 'GET' && method !== 'HEAD') {
    headers.set('Content-Type', 'application/json')
    const token = await ensureCsrfToken()
    if (token) {
      headers.set('X-XSRF-TOKEN', token)
    }
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    method,
    headers,
    credentials: 'include',
  })

  if (!response.ok) {
    let message = 'Что-то пошло не так'
    try {
      const data = await response.json()
      message = data.message ?? data.error ?? message
    } catch {
      // тело ответа не JSON — оставляем запасное сообщение
    }
    throw new ApiError(response.status, friendlyMessage(response.status, message))
  }

  if (response.status === 204) {
    return undefined as T
  }

  return (await response.json()) as T
}

export const api = {
  me: () => request<User>('/auth/me'),
  login: (username: string, password: string) =>
    request<User>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),
  register: (username: string, password: string) =>
    request<User>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),
  logout: () => request<void>('/auth/logout', { method: 'POST' }),
  pair: () => request<Pair>('/pair'),
  vote: (catId: number) =>
    request<Pair>('/votes', {
      method: 'POST',
      body: JSON.stringify({ catId }),
    }),
  restart: () => request<void>('/restart', { method: 'POST' }),
  top: () => request<Cat[]>('/top'),
}

export function pictureUrl(picture: string): string {
  return `/mimimimetr/pictures/${picture}`
}
