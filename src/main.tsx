import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import { AppThemeProvider as ThemeProvider } from './shared/context/AppThemeProvider';
// import theme from './styles/theme'; // No longer needed directly here
import { Toaster } from 'react-hot-toast';
import { store } from './app/store';
import App from './App';
import './styles/global.css';
import 'leaflet/dist/leaflet.css';
import './lib/i18n';

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <Provider store={store}>
            <QueryClientProvider client={queryClient}>
                <ThemeProvider>
                    <BrowserRouter>
                        <App />
                        <Toaster position="top-right" />
                    </BrowserRouter>
                </ThemeProvider>
            </QueryClientProvider>
        </Provider>
    </React.StrictMode>
);
