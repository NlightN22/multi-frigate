import { Button, Container, Flex, Group, Menu } from "@mantine/core";
import { useNavigate } from 'react-router-dom';
import { useAdminRole } from "../../hooks/useAdminRole";
import { routesPath } from "../../router/routes.path";
import UserMenu from '../../shared/components/UserMenu';
import ColorSchemeToggle from "../../shared/components/buttons/ColorSchemeToggle";
import Logo from "../../shared/components/images/LogoImage";
import DrawerMenu from "../../shared/components/menu/DrawerMenu";
import { useKeycloak } from "@react-keycloak/web";
import classes from "./HeaderAction.module.css";

export const HEADER_HEIGHT = 60

export interface LinkItem {
    label: string
    link: string,
    admin?: boolean
}

export interface HeaderActionProps {
    links: LinkItem[],
    logo?: React.JSX.Element
}

export const HeaderAction = ({ links }: HeaderActionProps) => {
    const navigate = useNavigate()
    const { isAdmin } = useAdminRole()
    const { keycloak, initialized } = useKeycloak()

    const handleNavigate = (link: string) => {
        navigate(link)
    }

    const items = links.filter(link => !(link.admin && !isAdmin)).map(link =>
        <Menu key={link.label} trigger="hover" transitionProps={{ exitDuration: 0 }} withinPortal>
            <Menu.Target>
                <Button variant="subtle" tt="uppercase" onClick={() => handleNavigate(link.link)}>
                    {link.label}
                </Button>
            </Menu.Target>
        </Menu>
    )

    const userName = keycloak.tokenParsed?.preferred_username + (isAdmin ? ' (admin)' : '')

    return (
        <>
            <Container className={classes.inner} fluid>
                <Flex wrap='nowrap' >
                    <Logo onClick={() => handleNavigate(routesPath.MAIN_PATH)} />
                    <DrawerMenu links={links} />
                    <Flex className={classes.leftLinksMenu}>
                        {items}
                    </Flex>
                </Flex>
                <Container className={classes.centerLinksMenu}>
                    {items}
                </Container>
                <Group justify="flex-end">
                    <ColorSchemeToggle className={classes.colorToggle} />
                    <UserMenu user={{ name: userName, image: "" }} />
                </Group>
            </Container>
        </>
    )
}