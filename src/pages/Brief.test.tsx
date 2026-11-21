import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import Brief from './Brief'

describe('Brief page', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('shows validation errors and blocks an invalid brief', async () => {
    const user = userEvent.setup()
    render(<Brief />)

    await user.click(screen.getByRole('button', { name: 'Kirim brief' }))

    expect(screen.getByText('Nama wajib diisi.')).toBeInTheDocument()
    expect(screen.queryByText('Ringkasan brief')).not.toBeInTheDocument()
  })

  it('creates a summary with a prefilled WhatsApp link and saved draft', async () => {
    const user = userEvent.setup()
    render(<Brief />)

    await user.type(screen.getByLabelText('Nama atau nama studio'), 'Rani')
    await user.type(screen.getByLabelText('Email'), 'rani@example.com')
    await user.selectOptions(
      screen.getByLabelText('Jenis aset'),
      'Sprite karakter',
    )
    await user.type(
      screen.getByLabelText('Deskripsi kebutuhan'),
      'Membutuhkan sprite karakter untuk prototype game.',
    )
    await user.click(screen.getByRole('button', { name: 'Kirim brief' }))

    expect(screen.getByText('Ringkasan brief')).toBeInTheDocument()

    const href =
      screen.getByRole('link', { name: /kirim via whatsapp/i }).getAttribute('href') ??
      ''
    expect(href).toContain('https://wa.me/')
    expect(new URL(href).searchParams.get('text')).toContain('Nama: Rani')

    const draft = window.localStorage.getItem('studio-pixel-art:brief-draft:v1')
    expect(draft).toContain('Rani')
  })
})
