import { ActionIcon, MantineColorScheme, MantineColorSchemeManager, MantineProvider, createTheme } from '@mantine/core';
import { ModalsProvider } from '@mantine/modals';
import { Notifications } from '@mantine/notifications';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { getCookie, setCookie } from 'cookies-next';
import AppBody from './AppBody';
import { SideBarProvider } from './widgets/sidebars/SideBarContext';
import { modals } from './shared/components/modal.windows/modals';
import actionIconClasses from './shared/components/buttons/ActionIcon.module.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false
    }
  }
})

const COLOR_SCHEME_COOKIE = 'mantine-color-scheme'

// Keeps the previous behaviour: color scheme is stored in a cookie for 30 days
const cookieColorSchemeManager: MantineColorSchemeManager = {
  get: (defaultValue) => (getCookie(COLOR_SCHEME_COOKIE) as MantineColorScheme | undefined) || defaultValue,
  set: (value) => { setCookie(COLOR_SCHEME_COOKIE, value, { maxAge: 60 * 60 * 24 * 30 }) },
  subscribe: () => { },
  unsubscribe: () => { },
  clear: () => { setCookie(COLOR_SCHEME_COOKIE, '', { maxAge: 0 }) },
}

const theme = createTheme({
  components: {
    Button: {
      defaultProps: {
        radius: "xl",
      }
    },
    ActionIcon: ActionIcon.extend({
      classNames: actionIconClasses,
    }),
  }
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="App">
        <MantineProvider
          theme={theme}
          defaultColorScheme="auto"
          colorSchemeManager={cookieColorSchemeManager}
        >
          <ModalsProvider modals={modals}>
            <SideBarProvider>
              <Notifications />
              <AppBody />
            </SideBarProvider>
          </ModalsProvider>
        </MantineProvider>
      </div>
    </QueryClientProvider>
  );
}
export default App;
