export interface IForm {
    id: string;
    label: string;
    type: string;
    name: string;
    placeholder?: string;
    min?: number;
    max?: number;
    step?: number;
    value?: string;
    onChange?: () => void;
}

export const productInputs: IForm[] = [
    {
        id: "product-id",
        label: "Product Id: ",
        type: "text",
        name: "productId",
        placeholder: "PRD0012",
    },
    {
        id: "product-name",
        label: "Product Name: ",
        type: "text",
        name: "productName",
        placeholder: "Espresso",
    },
    {
        id: "img-url",
        label: "Image Url: ",
        type: "text",
        name: "imgUrl",
        placeholder: "http://image-test.png",
    },
    {
        id: "stock",
        label: "Stock: ",
        type: "number",
        name: "stock",
        min: 0,
        step: 1,
        placeholder: "12",
    },
    {
        id: "price",
        label: "Price: ",
        type: "number",
        name: "price",
        min: 0,
        step: 0.01,
        placeholder: "99.99",
    },
    {
        id: "discount",
        label: "Discount: ",
        type: "number",
        name: "discount",
        min: 0,
        max: 100,
        step: 1,
        placeholder: "10",
    },
    {
        id: "category",
        label: "Category: ",
        type: "text",
        name: "category",
        placeholder: "coffee",
    },
];

export const categoryInputs: IForm[] = [
    {
        id: 'category-id',
        label: 'Category Id: ',
        type: 'text',
        name: 'categoryName',
    },
    {
        id: 'category-name',
        label: 'Category Name: ',
        type: 'text',
        name: 'categoryName'
    },
    {
        id: 'category-image',
        label: 'Category Image: ',
        type: 'text',
        name: 'categoryImage',
    }
]