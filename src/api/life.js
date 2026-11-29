import { getStrategy } from './client'

export async function fetchLife() {
  return getStrategy().fetchJson('/life/life', '/life/life.json')
}
