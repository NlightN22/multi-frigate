import { MantineProvider } from '@mantine/core'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { observer } from 'mobx-react-lite'
import { useContext } from 'react'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'

vi.hoisted(() => {
    vi.stubEnv('REACT_APP_FRIGATE_PROXY', 'http://localhost:4000')
    vi.stubEnv('REACT_APP_OPENID_SERVER', 'http://localhost:8080')
    vi.stubEnv('REACT_APP_CLIENT_ID', 'c')
    vi.stubEnv('REACT_APP_REALM', 'r')
})

// the real root store imports pages (and monaco), only the recordings store is needed
vi.mock('../../..', async () => {
    const { createContext } = await import('react')
    const { RecordingsStore } = await import('../../stores/recordings.store')
    return { Context: createContext({ recordingsStore: new RecordingsStore() }) }
})
vi.mock('../players/VideoPlayer', () => ({ default: () => <div>video-player</div> }))
vi.mock('./DayEventsAccordion', () => ({ default: () => null }))
vi.mock('../../../widgets/VideoDownloader', () => ({ default: () => null }))
vi.mock('../../../services/frigate.proxy/frigate.api', () => ({
    frigateQueryKeys: { getFrigateHosts: 'hosts' },
    frigateApi: {
        getHosts: async () => [
            { id: '1', name: 'first-host', host: 'http://one:5000', enabled: true },
            { id: '2', name: 'second-host', host: 'http://two:5000', enabled: true },
        ],
    },
    mapHostToHostname: () => 'one:5000',
    proxyApi: { recordingURL: (...p: string[]) => `http://proxy/${p.join('/')}` },
}))

import { Context } from '../../..'
import RecordingsHostFilter from '../filters/RecordingsHostFilter'
import DayAccordion from './DayAccordion'

const wrap = (node: React.ReactNode) => render(
    <MantineProvider>
        <QueryClientProvider client={new QueryClient()}>
            <MemoryRouter>{node}</MemoryRouter>
        </QueryClientProvider>
    </MantineProvider>
)

afterEach(cleanup)

describe('recordings page', () => {
    it('"Enable Video" opens the player and "Stop" closes it', async () => {
        wrap(<DayAccordion
            host={{ id: '1' } as any}
            camera={{ id: 'c', name: 'cam' } as any}
            recordSummary={{ day: '2026-12-14', events: 0, hours: [{ hour: '11', events: 0, duration: 1 }] } as any}
        />)

        fireEvent.click(screen.getByText('player.startVideo', { exact: false }))
        expect(await screen.findByText('video-player')).toBeTruthy()

        fireEvent.click(screen.getByText('player.stopVideo', { exact: false }))
        expect(await screen.findByText('player.startVideo', { exact: false })).toBeTruthy()
        expect(screen.queryByText('video-player')).toBeNull()
    })

    it('selecting another host changes the selected host', async () => {
        const Selected = observer(() => {
            const { recordingsStore } = useContext(Context)
            return <div data-testid='selected'>{recordingsStore.filteredHost?.name}</div>
        })
        wrap(<><RecordingsHostFilter /><Selected /></>)

        for (const name of ['first-host', 'second-host']) {
            fireEvent.click(await screen.findByRole('combobox'))
            fireEvent.click(await screen.findByRole('option', { name, hidden: true }))
            expect(screen.getByTestId('selected').textContent).toBe(name)
            expect((screen.getByRole('combobox') as HTMLInputElement).value).toBe(name)
        }
    })
})
