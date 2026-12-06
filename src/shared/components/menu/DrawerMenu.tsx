import { Burger, Drawer, Flex, UnstyledButton } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import React from 'react';
import { LinkItem } from '../../../widgets/header/HeaderAction';
import { useNavigate } from 'react-router-dom';
import { useAdminRole } from '../../../hooks/useAdminRole';
import classes from './DrawerMenu.module.css';

interface DrawerMenuProps {
    links: LinkItem[],
}

const DrawerMenu = ({
    links
}: DrawerMenuProps) => {
    const navigate = useNavigate()
    const isAdmin = useAdminRole()


    const [drawerOpened, { toggle: toggleDrawer, close: closeDrawer }] = useDisclosure(false)

    const handleNavigate = (link: string) => {
        navigate(link)
        closeDrawer()
    }

    const items = links.filter(link => !(link.admin && !isAdmin)).map(item => (
        <UnstyledButton
            className={classes.drawerButton}
            key={item.link}
            onClick={() => handleNavigate(item.link)}
            >
            {item.label}
        </UnstyledButton>
    ))


    return (
        <>
            <Burger opened={drawerOpened} onClick={toggleDrawer} className={classes.burger} size='md' ml='1rem' />
            <Drawer
                opened={drawerOpened}
                onClose={closeDrawer}
                size="100%"
                padding="md"
                title="Menu"
                zIndex={1000000}
            >
                <Flex direction='column' w='100%'>
                    {items}
                </Flex>
            </Drawer>
        </>
    );
};



export default DrawerMenu;