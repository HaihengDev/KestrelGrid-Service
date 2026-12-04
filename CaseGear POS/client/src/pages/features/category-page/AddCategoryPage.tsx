import { useState, type ReactElement } from 'react';
import AddPage from '../../sub-menu/AddPage.tsx';
import PageHeader from '../../../components/commons/page-header/PageHeader.tsx';
import ActionButton from '../../../components/commons/input/ActionButton.tsx';
import { Plus } from 'lucide-react';
import CategoryCardList from '../../../components/features/category-card/menu-view/CategoryCardList.tsx';
import InputForm, {
    type FormValues,
} from '../../../components/commons/input/InputForm.tsx';
import { categoryInputs } from '../../../config/input-forms/category.input.ts';
import { useCreate } from '../../../hooks/useCreate.ts';
import type { ICategory } from '../../../types/category.interface.ts';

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
