import { useState, type ReactElement } from 'react';
import AddPage from '../sub-menu/AddPage';
import PageHeader from '../../components/commons/page-header/PageHeader';
import ProductCardMenuView from '../../components/product-card/menu-view/ProductCardList';
import ProductCardListView from '../../components/product-card/list-view/ProductCardList';
import ActionButton from '../../components/commons/input/ActionButton';
import { Plus } from 'lucide-react';
import InputForm from '../../components/commons/input/InputForm';
import { productInputs } from '../../config/input.ts';

function Page(): ReactElement {
    const [isMenu, setIsMenu] = useState<boolean>(true);
    const [isOpen, setIsOpen] = useState<boolean>(false);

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
                            action={() => setIsOpen((prev) => !prev)}
                        />
                    }
                />
            }
            body={
                <>
                    {isMenu ? <ProductCardMenuView /> : <ProductCardListView />}
                    {isOpen && (
                        <InputForm
                            inputs={productInputs}
                            onClose={() => setIsOpen(false)}
                        />
                    )}
                </>
            }
        />
    );
}

export default Page;
