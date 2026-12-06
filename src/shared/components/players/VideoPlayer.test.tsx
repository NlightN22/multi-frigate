import { MantineProvider } from '@mantine/core';
import { act, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@react-keycloak/web', () => ({
    useKeycloak: () => ({ keycloak: { token: 'test-token' } }),
}))

import VideoPlayer from './VideoPlayer';

describe('VideoPlayer (Video.js 10)', { timeout: 60000 }, () => {
    let errorSpy: ReturnType<typeof vi.spyOn>
    beforeEach(() => { errorSpy = vi.spyOn(console, 'error').mockImplementation(() => { }) })
    afterEach(() => errorSpy.mockRestore())

    it('renders a video element without errors', async () => {
        const { container } = render(
            <MantineProvider>
                <VideoPlayer videoUrl="http://127.0.0.1:1/vod/test/index.m3u8" />
            </MantineProvider>
        )
        await act(async () => { await new Promise(r => setTimeout(r, 300)) })
        expect(container.querySelector('video')).not.toBeNull()
        expect(errorSpy).not.toHaveBeenCalled()
    })
})
