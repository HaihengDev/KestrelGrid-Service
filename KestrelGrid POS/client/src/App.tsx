import type {ReactElement} from 'react';
import AppRouter from './components/AppRouter';
import Sidebar from "./components/side-bar/Sidebar.tsx";

const App: () => ReactElement = (): ReactElement => {
    return <>
        <Sidebar />

        <main>
            <AppRouter />
        </main>
    </>
}

export default App;