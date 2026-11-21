import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import Layout from './Layout'

describe('Layout', () => {
  it('exposes a skip link and a prominent brief link', () => {
    render(
      <MemoryRouter>
        <Layout />
      </MemoryRouter>,
    )

    expect(screen.getByRole('link', { name: /lewati ke konten utama/i })).toHaveAttribute(
      'href',
      '#main-content',
    )
    expect(
      screen.getByRole('link', { name: /pesan aset khusus/i }),
    ).toHaveAttribute('href', '/pesan-aset-khusus')
    expect(document.getElementById('main-content')).toBeInTheDocument()
  })
})
