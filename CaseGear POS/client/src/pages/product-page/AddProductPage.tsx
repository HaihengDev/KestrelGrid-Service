import { useState, type ReactElement } from 'react';
import { Plus } from 'lucide-react';
import AddPage from '../sub-menu/AddPage';
import PageHeader from '../../components/commons/page-header/PageHeader';
import ProductCardMenuView from '../../components/features/product-card/menu-view/ProductCardList';
import ProductCardListView from '../../components/features/product-card/list-view/ProductCardList';
import ActionButton from '../../components/commons/input/ActionButton';
import InputForm, {
    type FormValues,
} from '../../components/commons/input/InputForm';
import { getProductInputs } from '../../config/input-forms/product.input';
import { useCreate } from '../../hooks/useCreate';
import { useFetch } from '../../hooks/useFetch';
import type { ICategory } from '../../types/category.interface';

interface Product {
    id: string;
    name: string;
    price: number;
}

interface CreateProductPayload {
    productId: string;
    productName: string;
    image: string;
    stock: number;
    price: number;
    discount: number;
    category: string;
}

function mapFormToProduct(values: FormValues): CreateProductPayload {
    return {
        productId: String(values.productId ?? '').trim(),
        productName: String(values.productName ?? '').trim(),
        image: String(values.imgUrl ?? '').trim(),
        stock: Number(values.stock ?? 0),
        price: Number(values.price ?? 0),
        discount: Number(values.discount ?? 0),
        category: String(values.category ?? '').trim(),
    };
}

function Page(): ReactElement {
    const [isMenu, setIsMenu] = useState<boolean>(true);
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [refreshKey, setRefreshKey] = useState<number>(0);
    const { data: categories } = useFetch<ICategory>('categories');
    const productInputs = getProductInputs(categories.map((category) => category.categoryName));

    const { mutate, isPending, error, reset } = useCreate<
        Product,
        CreateProductPayload
    >('/products');

    const handleOpenModal = (): void => {
        reset();
        setIsOpen(true);
    };

    const handleCloseModal = (): void => {
        reset();
        setIsOpen(false);
    };

    const handleCreateProduct = async (values: FormValues): Promise<void> => {
        const payload = mapFormToProduct(values);
        const created = await mutate(payload);

        if (created) {
            setIsOpen(false);
            reset();
            setRefreshKey((prev: number): number => prev + 1);
        }
    };

    return (
        <AddPage
            header={
                <PageHeader
                    title="Products List"
                    isMenu={isMenu}
                    onToggleView={(): void =>
                        setIsMenu((prev: boolean): boolean => !prev)
                    }
                    button={
                        <ActionButton
                            icon={<Plus />}
                            label="Add Product"
                            action={handleOpenModal}
                        />
                    }
                />
            }
            body={
                <>
                    {isMenu ? (
                        <ProductCardMenuView key={`menu-${refreshKey}`} />
                    ) : (
                        <ProductCardListView key={`list-${refreshKey}`} />
                    )}

                    {isOpen && (
                        <InputForm
                            inputs={productInputs}
                            isPending={isPending}
                            error={error}
                            onClose={handleCloseModal}
                            onSubmit={handleCreateProduct}
                        />
                    )}
                </>
            }
        />
    );
}

export default Page;
