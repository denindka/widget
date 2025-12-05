import React from 'react'
import Icon from '@/components/icon'

import { Select, Toggle } from '../../UI'
import './styles.scss'
import '../styles.scss'

const Share = ({
  shortLinkRef,
  copyCodeToClipboard,
  embedRef,
  shortLink,
  t,
  setIsNeedToSave,
  onSubmit,
  dispatch,
  iframe,
}) => {
  const setFormValues = (value, name) => {
    setIsNeedToSave(true)

    if (typeof value === 'object') {
      onSubmit({ ...iframe, ...value })
    } else {
      onSubmit({ ...iframe, [name]: value })
    }
  }

  const optionsAligment = () => [
    { value: 'px', label: 'px' },
    { value: '%', label: '%' },
  ]

  const getUnits = () => {
    if (iframe.iframeWidth <= 100) {
      return '%'
    }

    return 'px'
  }

  const iframeCode = `<iframe width="${iframe.fullIframe ? 100 : iframe.iframeWidth}${
    iframe.fullIframe ? '%' : iframe.unitIframeW
  }" height="${iframe.fullIframe ? 100 : iframe.iframeHeight}${
    iframe.fullIframe ? '%' : iframe.unitIframeH
  }"
    src="${shortLink}?type=nativeiframe" 
    frameborder="0" allow="clipboard-write; encrypted-media;
    gyroscope; picture-in-picture" allowfullscreen>
  </iframe>`

  return (
    <div className="iframe-container-outside">
      <div className="d-flex justify-content-between align-items-center">
        <label>{t('bot_export_modal.set_to_fullscreen')}</label>
        <Toggle
          active={!iframe.fullIframe}
          onChange={() => {
            setFormValues(!iframe.fullIframe, 'fullIframe')
          }}
        />
      </div>

      {!iframe.fullIframe && (
        <div className="settings-widget">
          <div className="d-flex justify-content-between align-items-center row-iframe-settings">
            <label className="label">{t('bot_export_modal.width')}</label>
            <div className="d-flex inputs-container">
              <div className="container-input">
                <Icon className="icon-width" name="icon-width" vendor="twintwoo" />
                <input
                  pattern="[0-9]*"
                  onChange={e => {
                    if (e.target.validity.valid) {
                      setFormValues(e.target.value, 'iframeWidth')
                    }
                  }}
                  onBlur={e => {
                    if (e.target.value > 100 && iframe.unitIframeW === '%') {
                      setFormValues(100, 'iframeWidth')
                    }

                    if (e.target.value < 20 && iframe.unitIframeW === '%') {
                      setFormValues(20, 'iframeWidth')
                    }

                    if (e.target.value < 320 && iframe.unitIframeW === 'px') {
                      setFormValues(320, 'iframeWidth')
                    }
                  }}
                  value={iframe.iframeWidth}
                  type="text"
                />
                {/* <span className="placeholder">px</span> */}
              </div>

              <div className="select-container">
                <Select
                  options={optionsAligment()}
                  defaultValue={getUnits()}
                  defaultLabel={getUnits()}
                  onChange={e => {
                    if (e.value === 'px') {
                      setFormValues({ unitIframeW: e.value, iframeWidth: 560 })
                    } else {
                      setFormValues({ unitIframeW: e.value, iframeWidth: 100 })
                    }
                  }}
                />
              </div>
            </div>
          </div>

          <div className="d-flex justify-content-between row-iframe-settings">
            <label className="label">{t('bot_export_modal.height')}</label>
            <div className="d-flex inputs-container">
              <div className="container-input">
                <Icon className="icon-width" name="icon-width" vendor="twintwoo" />
                <input
                  pattern="[0-9]*"
                  onChange={e => {
                    if (e.target.validity.valid) {
                      setFormValues(e.target.value, 'iframeHeight')
                    }
                  }}
                  onBlur={e => {
                    if (e.target.value > 100 && iframe.unitIframeH === '%') {
                      setFormValues(100, 'iframeHeight')
                    }
                    if (e.target.value < 20 && iframe.unitIframeH === '%') {
                      setFormValues(20, 'iframeHeight')
                    }

                    if (e.target.value < 320 && iframe.unitIframeH === 'px') {
                      setFormValues(320, 'iframeHeight')
                    }
                  }}
                  value={iframe.iframeHeight}
                  type="text"
                />
                {/* <span className="placeholder">px</span> */}
              </div>
              <div className="select-container">
                <Select
                  options={optionsAligment()}
                  defaultValue={iframe.unitIframeH || 'px'}
                  defaultLabel={iframe.unitIframeH || 'px'}
                  onChange={e => {
                    if (e.value === 'px') {
                      setFormValues({ unitIframeH: e.value, iframeHeight: 600 })
                    } else {
                      setFormValues({ unitIframeH: e.value, iframeHeight: 100 })
                    }
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="bordered"></div>

      <div className="input-container">
        <div className="embed-code-header">
          <h4 className="with-tooltip">
            <span>{t('bot_export_modal.embed_code')}</span>
          </h4>
          <div className="buttons-container">
            <button
              onMouseUp={e => {
                e.preventDefault()
                copyCodeToClipboard(embedRef)
              }}
              className="white-btn"
            >
              <Icon className="icon" name="copy" />
              <span>{t('bot_export_modal.copy_button')}</span>
            </button>
          </div>
        </div>
        <textarea ref={embedRef} readOnly value={iframeCode} rows={5} />
      </div>
    </div>
  )
}

export default Share
