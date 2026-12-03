import type { ReactElement } from 'react';
import {
    ArrowLeftRight,
    ChartBarBig,
    ChartNoAxesCombined,
    PackageCheck,
    Settings,
} from 'lucide-react';

export interface ISubMenu {
    path: string;
    label: string;
    icon?: ReactElement;
}

export interface IMenu {
    path: string;
    label: string;
    icon: ReactElement;
    children?: ISubMenu[];
}

export const menus: IMenu[] = [
    {
        path: '/',
        label: 'Dashboard',
        icon: <ChartNoAxesCombined />,
    },
    {
        path: '/products',
        label: 'Products',
        icon: <PackageCheck />,
        children: [
            {
                path: '/products',
                label: 'View All Products',
            },
            {
                path: '/add-product',
                label: 'Add Product',
            },
            {
                path: '/update-product',
                label: 'Update Product',
            },
            {
                path: '/delete-product',
                label: 'Delete Product',
            },
        ],
    },
    {
        path: '/categories',
        label: 'Categories',
        icon: <ChartBarBig />,
        children: [
            {
                path: '/categories',
                label: 'View All Categories',
            },
            {
                path: '/add-category',
                label: 'Add Category',
            },
        ],
    },
    {
        path: '/orders',
        label: 'Orders',
        icon: <ArrowLeftRight />,
    },
    {
        path: '/settings',
        label: 'Settings',
        icon: <Settings />,
    },
];
