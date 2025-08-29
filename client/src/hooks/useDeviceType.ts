import { useState, useEffect } from 'react';

type DeviceType = {
    isMobile: boolean;
    isTablet: boolean;
    isDesktop: boolean;
};

const breakpoints = {
    sm: 640, // Mobile (up to 640px)
    md: 768, // Tablet (641px - 1024px)
    lg: 1024, // Desktop (1025px and above)
};

export const useDeviceType = (): DeviceType => {
    const [deviceType, setDeviceType] = useState<DeviceType>({
        isMobile: false,
        isTablet: false,
        isDesktop: false,
    });

    useEffect(() => {
        const updateDeviceType = () => {
            const width = window.innerWidth;

            setDeviceType({
                isMobile: width < breakpoints.md, // Below md (up to 768px)
                isTablet: width >= breakpoints.md && width < breakpoints.lg, // Between md and lg
                isDesktop: width >= breakpoints.lg, // lg and above
            });
        };

        updateDeviceType();
        window.addEventListener('resize', updateDeviceType);
        return () => window.removeEventListener('resize', updateDeviceType);
    }, []);

    return deviceType;
};