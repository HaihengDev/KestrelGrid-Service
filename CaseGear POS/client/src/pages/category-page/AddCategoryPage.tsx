import { useState, type ReactElement } from 'react';
import AddPage from '../../pages/sub-menu/AddPage';
import PageHeader from '../../components/commons/page-header/PageHeader';
import ActionButton from '../../components/commons/input/ActionButton';
import { Plus } from 'lucide-react';
import CategoryCardList from '../../components/features/category-card/menu-view/CategoryCardList';
import InputForm, {
    type FormValues,
} from '../../components/commons/input/InputForm';
import { categoryInputs } from '../../config/input-forms/category.input';
import { useCreate } from '../../hooks/useCreate';
import type { ICategory } from '../../types/category.interface';

interface CreateCategoryPayload {
    categoryId: string;
    categoryName: string;
    categoryImage: string;
}

function Page(): ReactElement {
    const [isMenu, setIsMenu] = useState<boolean>(true);
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [refreshKey, setRefreshKey] = useState<number>(0);
    const { mutate, isPending, error, reset } = useCreate<
        ICategory,
        CreateCategoryPayload
    >('/categories');

    const handleCloseModal = (): void => {
        reset();
        setIsOpen(false);
    };

    const handleCreateCategory = async (values: FormValues): Promise<void> => {
        const created = await mutate({
            categoryId: String(values.categoryId ?? '').trim(),
            categoryName: String(values.categoryName ?? '').trim(),
            categoryImage: String(values.categoryImage ?? '').trim(),
        });

        if (created) {
            handleCloseModal();
            setRefreshKey((prev) => prev + 1);
        }
    };

    return (
        <AddPage
            header={
                <PageHeader
                    title="Categories"
                    isMenu={isMenu}
                    onToggleView={(): void =>
                        setIsMenu((prev: boolean): boolean => !prev)
                    }
                    button={
                        <ActionButton
                            icon={<Plus />}
                            label="Add Category"
                            action={() =>
                                setIsOpen((prev: boolean): boolean => !prev)
                            }
                        />
                    }
                />
            }
            body={
                <>
                    <CategoryCardList key={refreshKey} />
                    {isOpen && (
                        <InputForm
                            inputs={categoryInputs}
                            isPending={isPending}
                            error={error}
                            onClose={handleCloseModal}
                            onSubmit={handleCreateCategory}
                        />
                    )}
                </>
            }
        />
    );
}

export default Page;
