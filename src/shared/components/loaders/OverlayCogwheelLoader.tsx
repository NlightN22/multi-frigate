import { LoadingOverlay } from '@mantine/core';
import React from 'react';
import СogwheelSVG from '../svg/CogwheelSVG';

const OverlayCogwheelLoader = () => {
    return <LoadingOverlay loaderProps={{ children: СogwheelSVG }} visible />;
};

export default OverlayCogwheelLoader;