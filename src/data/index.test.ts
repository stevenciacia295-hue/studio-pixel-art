import { describe, expect, it } from 'vitest'
import { assetPackages, portfolioItems, services } from './index'

describe('content data', () => {
  it('provides the five required services', () => {
    expect(services).toHaveLength(5)
  })

  it('provides portfolio and package content', () => {
    expect(portfolioItems.length).toBeGreaterThan(0)
    expect(assetPackages.length).toBeGreaterThan(0)
  })
})
