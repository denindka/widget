import React from 'react'
import ReactDOM from 'react-dom/client'
import { MantineProvider } from '@mantine/core'
import { I18nextProvider } from 'react-i18next'
import '@mantine/core/styles.css'
import i18n from './i18n'
import App from './App'
import './styles/index.scss'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <I18nextProvider i18n={i18n}>
      <MantineProvider>
        <App />
      </MantineProvider>
    </I18nextProvider>
  </React.StrictMode>
)
