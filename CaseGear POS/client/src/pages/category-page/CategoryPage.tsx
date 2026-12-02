import { useState, type ReactElement } from 'react';
import ViewPage from '../sub-menu/ViewPage';
import PageHeader from '../../components/commons/page-header/PageHeader';
import CategoryCardList from '../../components/category-card/menu-view/CategoryCardList';

function Page(): ReactElement {
    const [isMenu, setIsMenu] = useState<boolean>(true);

    return (
        <ViewPage
            header={
                <PageHeader
                    title="Categories"
                    isMenu={isMenu}
                    onToggleView={() => setIsMenu((prev) => !prev)}
                />
            }
            body={<CategoryCardList />}
        />
    );
}

export default Page;
