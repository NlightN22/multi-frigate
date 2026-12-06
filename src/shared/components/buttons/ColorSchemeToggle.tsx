import { Switch, SwitchProps, useComputedColorScheme, useMantineColorScheme, useMantineTheme } from '@mantine/core';
import { IconSun, IconMoonStars } from '@tabler/icons-react';

type ColorSchemeToggleProps = Omit<SwitchProps, 'checked' | 'onChange' | 'size' | 'onLabel' | 'offLabel'>

const ColorSchemeToggle = (props: ColorSchemeToggleProps) => {
    const { setColorScheme } = useMantineColorScheme();
    const computedColorScheme = useComputedColorScheme('light');
    const theme = useMantineTheme();
    return (
        <Switch
          {...props}
          checked={computedColorScheme === 'dark'}
          onChange={() => setColorScheme(computedColorScheme === 'dark' ? 'light' : 'dark')}
          size="lg"
          onLabel={<IconSun color={theme.white} size="1.25rem" stroke={1.5} />}
          offLabel={<IconMoonStars color={theme.colors.gray[6]} size="1.25rem" stroke={1.5} />}
        />
    );
};

export default ColorSchemeToggle;
