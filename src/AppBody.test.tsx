import { MantineProvider } from '@mantine/core';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it, vi } from 'vitest';

vi.mock('@react-keycloak/web', () => ({
    useKeycloak: () => ({
        initialized: true,
        keycloak: { tokenParsed: { preferred_username: 'tester', realm_access: { roles: [] } }, logout: vi.fn() },
    }),
}))
vi.mock('./router/AppRouter', () => ({ default: () => <div>router content</div> }))
vi.mock('./hooks/useAdminRole', () => ({ useAdminRole: () => ({ isAdmin: false }) }))
vi.mock('./shared/env.const', () => ({ isProduction: true }))

import AppBody from './AppBody';
import { SideBarProvider } from './widgets/sidebars/SideBarContext';

describe('AppBody', () => {
    it('renders header, user name and routed content inside AppShell', () => {
        render(
            <MantineProvider>
                <MemoryRouter initialEntries={['/']}>
                    <SideBarProvider>
                        <AppBody />
                    </SideBarProvider>
                </MemoryRouter>
            </MantineProvider>
        )
        expect(screen.getByText('router content')).toBeInTheDocument()
        expect(screen.getByText(/tester/)).toBeInTheDocument()
    })
})
