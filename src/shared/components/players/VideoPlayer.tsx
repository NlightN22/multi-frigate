import '@videojs/react/video/skin.css';
import { useKeycloak } from '@react-keycloak/web';
import { HlsJsVideo } from '@videojs/react/media/hlsjs-video';
import { VideoPlayer as VjsPlayer, VideoSkin } from '@videojs/react/video';
import { useCallback, useMemo, useRef } from 'react';

interface VideoPlayerProps {
  videoUrl: string
}

const isFirefox = typeof navigator !== 'undefined' && /firefox/i.test(navigator.userAgent)

// the same rates as before; 16x is not offered on Firefox
const playbackRates = isFirefox ? [0.5, 1, 2, 4, 8] : [0.5, 1, 2, 4, 8, 16]

const VideoPlayer = ({ videoUrl }: VideoPlayerProps) => {
  const { keycloak } = useKeycloak()
  // the token is read at request time, so refreshes are picked up without recreating the player
  const keycloakRef = useRef(keycloak)
  keycloakRef.current = keycloak

  const xhrSetup = useCallback((xhr: XMLHttpRequest) => {
    xhr.setRequestHeader('Authorization', `Bearer ${keycloakRef.current.token}`)
  }, [])

  const source = useMemo(() => ({
    src: videoUrl,
    type: 'application/vnd.apple.mpegurl',
    preferPlayback: 'mse',
    engine: { hlsJs: { xhrSetup } },
  }), [videoUrl, xhrSetup])

  return (
    <VjsPlayer defaultPlaybackRates={playbackRates}>
      <VideoSkin style={{ width: '100%', aspectRatio: '16 / 9' }}>
        <HlsJsVideo source={source} preload="auto" autoPlay playsInline />
      </VideoSkin>
    </VjsPlayer>
  );
};

export default VideoPlayer;
