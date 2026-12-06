import { AppShell } from "@mantine/core";
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from "react-router-dom";
import AppRouter from './router/AppRouter';
import { routesPath } from './router/routes.path';
import RightSideBar from "./shared/components/RightSideBar";
import { isProduction } from './shared/env.const';
import { HEADER_HEIGHT, HeaderAction } from './widgets/header/HeaderAction';

const AppBody = () => {
    const { t } = useTranslation()

    const headerLinks = [
        { link: routesPath.MAIN_PATH, label: t('header.home') },
        { link: routesPath.SETTINGS_PATH, label: t('header.settings'), admin: true },
        { link: routesPath.RECORDINGS_PATH, label: t('header.recordings') },
        { link: routesPath.EVENTS_PATH, label: t('header.events') },
        { link: routesPath.HOSTS_PATH, label: t('header.hostsConfig'), admin: true },
        { link: routesPath.ACCESS_PATH, label: t('header.acessSettings'), admin: true },
    ]

    const location = useLocation()

    const pathsWithRightSidebar: string[] = [routesPath.MAIN_PATH, routesPath.RECORDINGS_PATH, routesPath.EVENTS_PATH]

    const isRightSideBarAvailable = pathsWithRightSidebar.includes(location.pathname)
    const [isRightSideBarOpened, setOpenedRightSidebar] = useState(true)

    // sidebar is opened every time user comes to a page with it
    useEffect(() => {
        setOpenedRightSidebar(true)
    }, [location.pathname])

    const isRightSideBarShown = isRightSideBarAvailable && isRightSideBarOpened

    if (!isProduction) console.log("render AppBody")
    return (
        <AppShell
            padding={0}
            header={{ height: HEADER_HEIGHT }}
            aside={{
                width: { sm: 200, lg: 300 },
                breakpoint: 'sm',
                collapsed: { desktop: !isRightSideBarShown, mobile: !isRightSideBarShown },
            }}
        >
            <AppShell.Header withBorder={false}>
                <HeaderAction links={headerLinks} />
            </AppShell.Header>

            {isRightSideBarAvailable &&
                <RightSideBar opened={isRightSideBarOpened} onChangeHidden={setOpenedRightSidebar} />
            }

            <AppShell.Main
                pl="1rem"
                pr={isRightSideBarShown ? undefined : '1rem'}
                bg="light-dark(var(--mantine-color-body), var(--mantine-color-dark-8))"
            >
                <AppRouter />
            </AppShell.Main>
        </AppShell>
    )
};

export default AppBody;
