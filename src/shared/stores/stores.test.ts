import { autorun } from 'mobx'
import { describe, expect, it, vi } from 'vitest'
import { RecordingsStore } from './recordings.store'

vi.hoisted(() => {
    vi.stubEnv('REACT_APP_FRIGATE_PROXY', 'http://localhost:4000')
    vi.stubEnv('REACT_APP_OPENID_SERVER', 'http://localhost:8080')
    vi.stubEnv('REACT_APP_CLIENT_ID', 'c')
    vi.stubEnv('REACT_APP_REALM', 'r')
})

// Every getter/setter pair of a store must be observable, otherwise the UI
// does not re-render after a click or a select.
describe.each([
    ['RecordingsStore', () => new RecordingsStore()],
])('%s is reactive', (_name, create) => {
    const names = Object.entries(Object.getOwnPropertyDescriptors(Object.getPrototypeOf(create())))
        .filter(([, d]) => d.get && d.set)
        .map(([name]) => name)

    it.each(names)('%s re-runs observers when set', (name) => {
        const store = create() as any
        let seen: unknown
        const dispose = autorun(() => { seen = store[name] })
        store[name] = 'changed'
        expect(seen).toBe('changed')
        dispose()
    })
})
