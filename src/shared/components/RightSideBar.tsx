import { AppShell, Button } from '@mantine/core';
import { t } from 'i18next';
import { useContext } from 'react';
import { SideBarContext } from '../../widgets/sidebars/SideBarContext';
import { dimensions } from '../dimensions/dimensions';
import { SideButton } from './SideButton';


interface RightSideBarProps {
    /** is sidebar opened. Controlled by AppBody, it is also used in AppShell aside collapsing */
    opened: boolean,
    onChangeHidden?: (isOpened: boolean) => void,
}

const RightSideBar = ({ opened, onChangeHidden }: RightSideBarProps) => {

    const side = 'right'

    const { childrenComponent } = useContext(SideBarContext);

    const handleClickVisible = (state: boolean) => {
        if (onChangeHidden) onChangeHidden(state)
    }

    return (<>
        <AppShell.Aside p={dimensions.hideSidebarsSize}>
            <Button onClick={() => handleClickVisible(false)}>{t('hide')}</Button>
            {childrenComponent}
        </AppShell.Aside>
        <SideButton side={side} hide={opened} onClick={() => handleClickVisible(true)} />
    </>
    );
};

export default RightSideBar;
