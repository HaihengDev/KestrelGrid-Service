import type { ReactElement } from 'react';

import DashboardPage from '../pages/DashboardPage';
import CategoryPage from '../pages/features/category-page/CategoryPage';
import OrderPage from '../pages/OrderPage';
import SettingPage from '../pages/SettingPage';
import NotFoundPage from '../pages/not-found-page/NotFoundPage.tsx';

import ProductPage from '../pages/features/product-page/ProductPage';

import AddProductPage from '../pages/features/product-page/AddProductPage';
import UpdateProductPage from '../pages/sub-menu/UpdatePage.tsx';
import DeleteProductPage from '../pages/sub-menu/DeletePage.tsx';

import AddCategoryPage from '../pages/features/category-page/AddCategoryPage';
import CategoryDetailPage from '../pages/features/category-page/CategoryDetailPage.tsx';

export interface IRoute {
    path: string;
    element: ReactElement;
}

export const routes: IRoute[] = [
    {
        path: '/',
        element: <DashboardPage />,
    },
    {
        path: '/dashboard',
        element: <DashboardPage />,
    },
    {
        path: '/products',
        element: <ProductPage />,
    },
    {
        path: '/add-product',
        element: <AddProductPage />,
    },
    {
        path: '/categories',
        element: <CategoryPage />,
    },
    {
        path: '/categories/:categoryId',
        element: <CategoryDetailPage />,
    },
    {
        path: '/add-category',
        element: <AddCategoryPage />,
    },
    {
        path: '/orders',
        element: <OrderPage />,
    },
    {
        path: '/settings',
        element: <SettingPage />,
    },
    {
        path: '/update-product',
        element: <UpdateProductPage />,
    },
    {
        path: '/delete-product',
        element: <DeleteProductPage />,
    },
    {
        path: '*',
        element: <NotFoundPage />,
    },
];
