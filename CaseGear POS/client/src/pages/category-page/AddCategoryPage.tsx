import { useState, type ReactElement } from 'react';
import AddPage from '../../pages/sub-menu/AddPage';
import PageHeader from '../../components/commons/page-header/PageHeader';
import ActionButton from '../../components/commons/input/ActionButton';
import { Plus } from 'lucide-react';
import CategoryCardList from '../../components/category-card/menu-view/CategoryCardList';
import InputForm from '../../components/commons/input/InputForm';
import { categoryInputs } from '../../config/input';

function Page(): ReactElement {
    const [isMenu, setIsMenu] = useState<boolean>(true);
    const [isOpen, setIsOpen] = useState<boolean>(false);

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
                    {<CategoryCardList />}{' '}
                    {isOpen && (
                        <InputForm
                            inputs={categoryInputs}
                            onClose={() => setIsOpen(false)}
                        />
                    )}
                </>
            }
        />
    );
}

export default Page;
