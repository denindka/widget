import React, { useState, useRef } from 'react'
import { Container, Stack, Title } from '@mantine/core'
import { useTranslation } from 'react-i18next'

import ShareTab from './ShareTab'
import ModalTab from './ModalTab'
import WidgetTab from './WidgetTab'
import { getButtonsData } from './WidgetTab/MultiButton/utils'

export const defaultProfileSettings = {
  username: 'demo-user',
  domain_url: 'twintwoo.ai',
  email: 'demo@twintwoo.ai',
}

export const defaultConfig = {
  name: 'Demo bot',
  alias: 'demo-bot',
  botAvatar: '',
  theme: {},
}

export const defaultIframe = {
  position: 'right',
  side: 20,
  bottom: 20,
  color: '#2A65FF',
  size: 'medium',
  icon: 'circle',
  start: 15,
  startOnMobile: true,
  mobileWindowHeight: 100,
  mobilePadding: false,
  animation: 'coin',
  isIconAnimation: true,
  pulsation: false,
  multiButtons: [],
  device: 'all',
  fullIframe: false,
  iframeWidth: 100,
  iframeHeight: 600,
  unitIframeW: '%',
  unitIframeH: 'px',
  modalBotWidth: '71',
  modalBotHeight: '80',
  modalBotBorderRaius: 'square',
  widgetFuncName: 'twin_demo',
}

const Installation = ({
  id = 'demo',
  setIsNeedToSave = () => {},
  initialConfig = defaultConfig,
  initialProfileSettings = defaultProfileSettings,
  initialIframe = defaultIframe,
}) => {
  const { t: translate } = useTranslation()
  const [activeTab, setActiveTab] = useState('widget')
  const [profileSettings] = useState(initialProfileSettings)
  const [config] = useState(initialConfig)
  const [iframe, setIframe] = useState(initialIframe)
  const [theme] = useState(config.theme || {})
  const [errorsForm, setErrorsForm] = useState({})
  const [loadingConfigByVersion] = useState(false)

  let buttonsData = getButtonsData(translate)

  const isStage = import.meta.env?.VITE_ENVIRONMENT === 'stage' || import.meta.env?.MODE === 'stage'
  const shortLink = `https://${profileSettings.username}.${isStage ? 'stage.' : ''}${
    profileSettings.domain_url
  }/${config.alias}`

  const shortLinkRef = useRef(null)
  const embedRef = useRef(null)
  const embedRefWidgetTab = useRef(null)

  const copyCodeToClipboard = ref => {
    if (!ref?.current) return
    ref.current.select()
    document.execCommand('copy')
  }

  const onChangeIframe = data => {
    setIsNeedToSave(true)
    setIframe(prev => ({
      ...prev,
      ...data,
    }))
  }

  return (
    <Container size="lg" py="xl">
      <Stack gap={32}>
        <Title order={1} fw={700} style={{ fontSize: '40px', lineHeight: '48px' }}>
          Installation
        </Title>
        
        <div
          style={{
            backgroundColor: '#e9ecef',
            padding: '2px',
            borderRadius: '4px',
            display: 'inline-flex',
            gap: 0,
            width: 'auto',
          }}
        >
          {[
            { value: 'widget', label: 'Widget' },
            { value: 'modal', label: 'Modal' },
            { value: 'iframe', label: 'Iframe' },
          ].map((tab, index) => (
            <div
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              style={{
                cursor: 'pointer',
                height: '56px',
                padding: '0 32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '4px',
                backgroundColor: activeTab === tab.value ? '#ffffff' : 'transparent',
                boxShadow: activeTab === tab.value
                  ? '0px 1px 2px 0px rgba(0,0,0,0.1), 0px 1px 3px 0px rgba(0,0,0,0.05)'
                  : 'none',
                borderLeft: index > 0 ? '0.5px solid #dee2e6' : 'none',
                transition: 'all 0.2s',
              }}
            >
              <span
                style={{
                  fontSize: '20px',
                  lineHeight: '24px',
                  fontWeight: 400,
                  color: activeTab === tab.value ? '#000000' : '#495057',
                }}
              >
                {tab.label}
              </span>
            </div>
          ))}
        </div>

        {activeTab === 'widget' && (
          <WidgetTab
            loadingConfigByVersion={loadingConfigByVersion}
            theme={theme}
            translate={translate}
            setErrorsForm={setErrorsForm}
            errorsForm={errorsForm}
            buttonsData={buttonsData}
            embedRefWidgetTab={embedRefWidgetTab}
            config={config}
            copyCodeToClipboard={copyCodeToClipboard}
            id={id}
            shortLink={shortLink}
            iframe={iframe}
            setIsNeedToSave={setIsNeedToSave}
            onSubmit={onChangeIframe}
          />
        )}

        {activeTab === 'modal' && (
          <ModalTab
            shortLink={shortLink}
            copyCodeToClipboard={copyCodeToClipboard}
            onSubmit={onChangeIframe}
            iframe={iframe}
            setIsNeedToSave={setIsNeedToSave}
          />
        )}

        {activeTab === 'iframe' && (
          <ShareTab
            shortLink={shortLink}
            copyCodeToClipboard={copyCodeToClipboard}
            setIsNeedToSave={setIsNeedToSave}
            iframe={iframe}
            onSubmit={onChangeIframe}
          />
        )}
      </Stack>
    </Container>
  )
}

export default Installation
