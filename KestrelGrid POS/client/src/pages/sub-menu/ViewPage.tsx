import type {ReactElement} from 'react';

interface Props {
    header: ReactElement;
    body: ReactElement;
}

function SubPage({header, body}: Props): ReactElement {
    return <>
        {header}
        {body}
    </>
}

export default SubPage;