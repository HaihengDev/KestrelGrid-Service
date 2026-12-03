import type { IForm } from '../../types/form.interface.ts';

export const categoryInputs: IForm[] = [
    {
        id: 'category-id',
        label: 'Category Id: ',
        type: 'text',
        name: 'categoryId',
    },
    {
        id: 'category-name',
        label: 'Category Name: ',
        type: 'text',
        name: 'categoryName',
    },
    {
        id: 'category-image',
        label: 'Category Image: ',
        type: 'text',
        name: 'categoryImage',
    },
];
