import { Smartphone, Tablet, type LucideIcon } from "lucide-react";
import { SITE } from "@/lib/site";

export type Device = {
    id: string;
    icon: LucideIcon;
    name: string;
    os: string;
};

export type Store = {
    id: string;
    name: string;
    badge: string;
    width: number;
    height: number;
    url: string;
    devices: Device[];
};

export const STORES: Store[] = [
    {
        id: "app-store",
        name: "App Store",
        badge: "/badge-app-store.svg",
        width: 150,
        height: 50,
        url: SITE.appStoreUrl,
        devices: [
            { id: "iphone", icon: Smartphone, name: "iPhone", os: "iOS 16.4" },
            { id: "ipad", icon: Tablet, name: "iPad", os: "iPadOS 16.4" },
        ],
    },
    {
        id: "google-play",
        name: "Google Play",
        badge: "/badge-google-play.svg",
        width: 169,
        height: 50,
        url: SITE.googlePlayUrl,
        devices: [
            {
                id: "android-phone",
                icon: Smartphone,
                name: "compat.androidPhone",
                os: "Android 7.0",
            },
            {
                id: "android-tablet",
                icon: Tablet,
                name: "compat.androidTablet",
                os: "Android 7.0",
            },
        ],
    },
];
