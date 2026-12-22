import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { useState } from 'react'
import { Navigation } from '../src/components/Navigation'
import { Dialog } from '../src/components/Dialog'
import { PreferencesProvider, usePreferences } from '../src/hooks/usePreferences'
import Skills from '../src/sections/Skills'
import Projects from '../src/sections/Projects'
import Education from '../src/sections/Education'
import Resume from '../src/sections/Resume'
import Contact from '../src/sections/Contact'
import NetworkScene from '../src/visualizations/NetworkScene'
import ProjectVisual from '../src/visualizations/ProjectVisual'

describe('portfolio interactions', () => {
  it('opens mobile navigation, wraps focus, and restores the trigger on Escape', async () => {
    const user = userEvent.setup()
    render(<Navigation />)
    const toggle = screen.getByRole('button', { name: 'Open navigation' })
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    const menu = document.getElementById('mobile-navigation')!
    expect(within(menu).getByRole('link', { name: 'Home' })).toHaveFocus()
    const last = within(menu).getByRole('link', { name: 'Contact' })
    last.focus()
    await user.tab()
    expect(toggle).toHaveFocus()
    await user.tab({ shift: true })
    expect(last).toHaveFocus()
    await user.keyboard('{Escape}')
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveFocus()
    expect(document.body.style.overflow).toBe('')
  })

  it('closes mobile navigation after choosing a section', async () => {
    const user = userEvent.setup()
    render(
      <>
        <Navigation />
        <section id="projects" tabIndex={-1} />
      </>,
    )
    await user.click(screen.getByRole('button', { name: 'Open navigation' }))
    await user.click(
      within(document.getElementById('mobile-navigation')!).getByRole('link', { name: 'Projects' }),
    )
    expect(screen.getByRole('button', { name: 'Open navigation' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
    await waitFor(() => expect(document.getElementById('projects')).toHaveFocus())
  })

  it('supports arrow, Home, and End keys in the skills tabs', async () => {
    const user = userEvent.setup()
    render(
      <PreferencesProvider>
        <Skills />
      </PreferencesProvider>,
    )
    const networking = screen.getByRole('tab', { name: 'Networking' })
    networking.focus()
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Cybersecurity' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    await waitFor(() =>
      expect(screen.getByRole('tabpanel')).toHaveAttribute('id', 'panel-security'),
    )
    expect(screen.getByText('Wazuh SIEM')).toBeInTheDocument()
    await user.keyboard('{End}')
    await waitFor(() =>
      expect(screen.getByRole('tabpanel')).toHaveAttribute('id', 'panel-virtualization'),
    )
    await user.keyboard('{Home}')
    expect(networking).toHaveFocus()
    expect(networking).toHaveAttribute('aria-selected', 'true')
  })

  it('filters work without inventing projects and opens the selected case study', async () => {
    const user = userEvent.setup()
    render(<Projects />)
    await user.click(screen.getByRole('button', { name: 'Security' }))
    expect(screen.queryByText('Multi-Branch Enterprise Network Lab')).not.toBeInTheDocument()
    const trigger = screen.getByRole('button', { name: 'Explore Secure Private Clinic Network' })
    await user.click(trigger)
    const dialog = screen.getByRole('dialog', { name: 'Secure Private Clinic Network' })
    expect(within(dialog).getByText('Key contributions')).toBeInTheDocument()
    expect(within(dialog).getByText('Engineering takeaways')).toBeInTheDocument()
    expect(within(dialog).queryByRole('link', { name: 'View repository' })).not.toBeInTheDocument()
    await user.click(within(dialog).getByRole('button', { name: 'Close dialog' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
    await user.click(screen.getByRole('button', { name: 'All work' }))
    expect(screen.getAllByRole('button', { name: /^Explore / })).toHaveLength(3)
  })

  it('selects hero devices using the keyboard and explains the device', async () => {
    const user = userEvent.setup()
    render(<NetworkScene />)
    const servers = screen.getByRole('button', { name: 'Internal servers' })
    servers.focus()
    await user.keyboard('{Enter}')
    expect(servers).toHaveAttribute('aria-pressed', 'true')
    expect(
      screen.getByText('Provides internal services with access limited by network policy.'),
    ).toBeInTheDocument()
  })

  it('explains selected components of the simulated enterprise architecture', async () => {
    const user = userEvent.setup()
    render(<ProjectVisual variant="enterprise" />)
    const services = screen.getByRole('button', { name: 'Internal services' })
    await user.click(services)
    expect(services).toHaveAttribute('aria-pressed', 'true')
    expect(
      screen.getByText(/Internal DNS, automated DHCP, and a secure SFTP server support/),
    ).toBeInTheDocument()
    expect(screen.getByText('Simulated environment')).toBeInTheDocument()
  })

  it('opens the public CV and provides an independent download fallback', async () => {
    const user = userEvent.setup()
    render(<Resume />)
    const trigger = screen.getByRole('button', { name: 'Preview CV' })
    expect(screen.getByRole('link', { name: 'Download CV' })).toHaveAttribute('download')
    await user.click(trigger)
    const dialog = screen.getByRole('dialog')
    const preview = within(dialog).getByRole('img', { name: /one-page CV/ })
    expect(preview).toHaveAttribute('src', '/documents/Mohammad_Daher_CV-preview.png')
    expect(dialog.querySelector('iframe')).toBeNull()
    expect(within(dialog).getByRole('link', { name: 'Open PDF' })).toHaveAttribute(
      'href',
      '/documents/Mohammad_Daher_CV.pdf',
    )
    fireEvent(dialog, new Event('cancel', { bubbles: true, cancelable: true }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  it('keeps a direct PDF fallback when the preview cannot load', async () => {
    const user = userEvent.setup()
    render(<Resume />)
    await user.click(screen.getByRole('button', { name: 'Preview CV' }))
    fireEvent.error(screen.getByRole('img', { name: /one-page CV/ }))
    expect(screen.getByRole('status')).toHaveTextContent('Use Open PDF')
    const download = within(screen.getByRole('dialog')).getByRole('link', { name: 'Download' })
    expect(download).toHaveAttribute('download', 'Mohammad_Daher_CV.pdf')
    expect(download).toHaveAttribute('target', '_blank')
  })

  it('distinguishes certification, training, and ongoing study', () => {
    render(<Education />)
    expect(screen.getByText('Certification in progress')).toBeInTheDocument()
    expect(screen.getByText('Training course')).toBeInTheDocument()
    expect(screen.getByText('Ongoing practical training')).toBeInTheDocument()
    const card = screen
      .getByRole('heading', { name: 'Fortinet NSE 4' })
      .closest<HTMLElement>('.certification-card')!
    expect(within(card).getByText('In progress')).toBeInTheDocument()
    fireEvent.click(within(card).getByText('Details'))
    expect(within(card).getByText(/not presented as an earned certification/)).toBeInTheDocument()
    expect(within(card).queryByRole('link', { name: /Verify credential/ })).not.toBeInTheDocument()
  })

  it('copies the actual email and exposes real contact links', async () => {
    const user = userEvent.setup()
    const write = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue()
    render(<Contact />)
    await user.click(screen.getByRole('button', { name: 'Copy email address' }))
    expect(write).toHaveBeenCalledWith('mdaher293@gmail.com')
    expect(screen.getByRole('status')).toHaveTextContent('Email copied to clipboard.')
    expect(screen.getByRole('link', { name: 'Email me' })).toHaveAttribute(
      'href',
      'mailto:mdaher293@gmail.com',
    )
  })

  it('shows a usable fallback when clipboard access fails', async () => {
    const user = userEvent.setup()
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('Not allowed'))
    render(<Contact />)
    await user.click(screen.getByRole('button', { name: 'Copy email address' }))
    expect(screen.getByRole('status')).toHaveTextContent(
      'Select the email address to copy it, or use Email me.',
    )
  })

  it('persists the reduced-motion setting', async () => {
    const user = userEvent.setup()
    function Preference() {
      const { reduced, toggle } = usePreferences()
      return <button onClick={toggle}>Motion {reduced ? 'reduced' : 'full'}</button>
    }
    const view = render(
      <PreferencesProvider>
        <Preference />
      </PreferencesProvider>,
    )
    await user.click(screen.getByRole('button', { name: 'Motion full' }))
    expect(localStorage.getItem('md-reduced-motion')).toBe('true')
    expect(document.documentElement.dataset.reducedMotion).toBe('true')
    view.unmount()
    render(
      <PreferencesProvider>
        <Preference />
      </PreferencesProvider>,
    )
    expect(screen.getByRole('button', { name: 'Motion reduced' })).toBeInTheDocument()
  })

  it('restores body scroll and trigger focus after a native dialog cancellation', () => {
    function Harness() {
      const [open, setOpen] = useState(false)
      return (
        <>
          <button onClick={() => setOpen(true)}>Open case study</button>
          {open && (
            <Dialog title="Case study" onClose={() => setOpen(false)}>
              <p>Details</p>
            </Dialog>
          )}
        </>
      )
    }
    render(<Harness />)
    const opener = screen.getByRole('button', { name: 'Open case study' })
    opener.focus()
    fireEvent.click(opener)
    expect(document.body.style.overflow).toBe('hidden')
    expect(screen.getByRole('button', { name: 'Close dialog' })).toHaveFocus()
    act(() => {
      screen
        .getByRole('dialog')
        .dispatchEvent(new Event('cancel', { bubbles: true, cancelable: true }))
    })
    expect(document.body.style.overflow).toBe('')
    expect(opener).toHaveFocus()
  })
})
