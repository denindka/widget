import React, { useState, useRef } from 'react'
import { Tabs, Container } from '@mantine/core'
import { useTranslation } from 'react-i18next'

import ShareTab from './ShareTab'
import ModalTab from './ModalTab'
import WidgetTab from './WidgetTab'
import { getButtonsData } from './WidgetTab/MultiButton/utils'

import './styles.scss'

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
    <div className="settings modal-content">
      <Container className="rui-page content-wrap">
        <div className="rui-page-content">
          <div className="settings-col-padding settings-col">
            <h2>Installation</h2>
            
            <Tabs value={activeTab} onChange={setActiveTab}>
              <Tabs.List>
                <Tabs.Tab value="widget">Widget</Tabs.Tab>
                <Tabs.Tab value="modal">Modal</Tabs.Tab>
                <Tabs.Tab value="iframe">Iframe</Tabs.Tab>
              </Tabs.List>

              <div className="code-modal-container">
                <Tabs.Panel value="widget" className="tab-content-modal">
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
                </Tabs.Panel>

                <Tabs.Panel value="modal">
                  <ModalTab
                    shortLinkRef={shortLinkRef}
                    shortLink={shortLink}
                    copyCodeToClipboard={copyCodeToClipboard}
                    setFormValues={() => {}}
                    onSubmit={onChangeIframe}
                    embedRef={embedRef}
                    t={translate}
                    iframe={iframe}
                    setIsNeedToSave={setIsNeedToSave}
                  />
                </Tabs.Panel>

                <Tabs.Panel value="iframe">
                  <ShareTab
                    shortLinkRef={shortLinkRef}
                    shortLink={shortLink}
                    copyCodeToClipboard={copyCodeToClipboard}
                    embedRef={embedRef}
                    t={translate}
                    setIsNeedToSave={setIsNeedToSave}
                    iframe={iframe}
                    onSubmit={onChangeIframe}
                  />
                </Tabs.Panel>
              </div>
            </Tabs>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Installation
