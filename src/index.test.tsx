import { act } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// Smoke test of the real index.tsx tree. Keycloak itself is mocked, everything else
// (MantineProvider, App, AppBody, loading screen) is the real code. It guards against
// white screens like "MantineProvider was not found in component tree".
const state = vi.hoisted(() => ({ initialized: false }))

vi.mock('@react-keycloak/web', () => ({
    ReactKeycloakProvider: ({ children, LoadingComponent }: any) => (state.initialized ? children : LoadingComponent),
    useKeycloak: () => ({
        initialized: state.initialized,
        keycloak: { token: 't', tokenParsed: { preferred_username: 'tester', realm_access: { roles: [] } }, logout: vi.fn() },
    }),
}))
vi.mock('./services/keycloak-config', () => ({ default: {} }))
vi.mock('./reportWebVitals', () => ({ default: vi.fn() }))
vi.mock('./router/AppRouter', () => ({ default: () => <div>router content</div> }))
vi.mock('./hooks/useAdminRole', () => ({ useAdminRole: () => ({ isAdmin: false, isLoading: false, isError: false }) }))
vi.mock('./shared/env.const', () => ({
    isProduction: true,
    appMode: 'production',
    proxyURL: new URL('http://localhost:4000'),
    oidpSettings: { server: 'http://localhost:8080', clientId: 'c', realm: 'r' },
}))

describe('index.tsx', { timeout: 60000 }, () => {
    let errorSpy: ReturnType<typeof vi.spyOn>

    beforeEach(() => {
        vi.resetModules()
        document.body.innerHTML = '<div id="root"></div>'
        errorSpy = vi.spyOn(console, 'error').mockImplementation(() => { })
    })
    afterEach(() => errorSpy.mockRestore())

    const mount = async () => {
        await act(async () => { await import('./index') })
        await act(async () => { await new Promise(r => setTimeout(r, 50)) })
    }

    it('renders the Keycloak loading screen without errors', async () => {
        state.initialized = false
        await mount()
        expect(document.getElementById('root')!.innerHTML).not.toBe('')
        expect(errorSpy).not.toHaveBeenCalled()
    })

    it('renders the app after Keycloak is initialized without errors', async () => {
        state.initialized = true
        await mount()
        expect(document.getElementById('root')!.textContent).toContain('router content')
        expect(errorSpy).not.toHaveBeenCalled()
    })
})
