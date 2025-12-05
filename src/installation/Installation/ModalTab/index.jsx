import React, { useEffect, useRef, useState } from 'react'
import Icon from '@/components/icon'

const TipsComponent = ({ translate }) => (
  <span>
    {translate('bot_export_modal.width')} - max: 80%; min 50% <br />{' '}
    {translate('bot_export_modal.height')} - max: 95%; min 70%
  </span>
)

const getRadiusModalValue = (value, t) => {
  if (value === 'rounded') {
    return t('bot_export_modal.modal_radius_rounded')
  }

  return t('bot_export_modal.modal_radius_square')
}

const WidgetModal = ({ copyCodeToClipboard, shortLink, t, onSubmit, iframe, setIsNeedToSave }) => {
  const [showBorderRadiusType, setShowBorderRadiusType] = useState(false)

  const radiusModal = [
    { value: 'rounded', label: t('bot_export_modal.modal_radius_rounded') },
    { value: 'square', label: t('bot_export_modal.modal_radius_square') },
  ]

  const embedCode = `<script src="https://popup.twintwoo.ai/v1/popup.js" defer>
  const ${iframe.widgetFuncName} = new Twin({shard: '${shortLink}?type=popup',
  width: '${iframe.modalBotWidth}%',
  height: '${iframe.modalBotHeight}%',
  radius: '${iframe.modalBotBorderRaius === 'Square'.toLowerCase() ? '5' : '20'}px',
  callFn: '${iframe.widgetFuncName}'
})
</script>
`

  const embedCodeJs = `<button onclick="${iframe.widgetFuncName}.toggle()">Open modal</button>`

  const radiusTypeRef = useRef(null)
  const scriptRef = useRef(null)
  const CodeJSEventRef = useRef(null)

  const handleOutsideClick = e => {
    if (radiusTypeRef.current && !radiusTypeRef.current.contains(e.target)) {
      setShowBorderRadiusType(false)
    }
  }

  const setFormValues = (value, name) => {
    if (name !== 'widgetFuncName') {
      setIsNeedToSave(true)
    }
    onSubmit({ ...iframe, [name]: value })
  }

  useEffect(() => {
    document.addEventListener('click', handleOutsideClick)

    if (!iframe.widgetFuncName) {
      const randomId = `twin_${Math.random().toString(36).slice(2, 6)}`
      setFormValues(randomId, 'widgetFuncName')
    }

    return () => {
      document.removeEventListener('click', handleOutsideClick)
    }
  }, [])

  const parseObjToUrl = () => {
    let json_params = {
      shard: `${shortLink}?type=popup`,
      width: `${iframe.modalBotWidth}%`,
      height: `${iframe.modalBotHeight}%`,
      radius: iframe.modalBotBorderRaius === 'Square'.toLowerCase() ? '5px' : '20px',
    }

    let url = Object.entries(json_params)
      .map(e => e.join('='))
      .join('&')

    return encodeURIComponent(url)
  }

  return (
    <div className="modal-widget-conainer">
      <div className="settings-widget" style={{ paddingRight: '30px' }}>
      <h4 className="with-tooltip">
        <span>{t('bot_export_modal.modal_max_size')}</span>
      </h4>
        <div className="row-modal-settings">
          <label className="label">{t('bot_export_modal.width')}</label>
          <div className="row-widget">
            <div className="container-input left-input">
              <Icon className="icon-width" name="icon-width" vendor="twintwoo" />
              <input
                pattern="[0-9]*"
                onChange={e => {
                  if (e.target.validity.valid) {
                    setFormValues(e.target.value, 'modalBotWidth')
                  }
                }}
                onBlur={e => {
                  if (e.target.value > 80) {
                    setFormValues(80, 'modalBotWidth')
                  }
                  if (e.target.value < 50) {
                    setFormValues(50, 'modalBotWidth')
                  }
                }}
                value={iframe.modalBotWidth}
                type="number"
              />
              <span className="placeholder">%</span>
            </div>
          </div>
        </div>
        <div className="row-modal-settings bordered pt-0">
          <label className="label">{t('bot_export_modal.height')}</label>
          <div className="row-widget">
            <div className="container-input right-input">
              <Icon className="icon-width" name="icon-width" vendor="twintwoo" />
              <input
                pattern="[0-9]*"
                onChange={e => {
                  if (e.target.validity.valid) {
                    setFormValues(e.target.value, 'modalBotHeight')
                  }
                }}
                onBlur={e => {
                  if (e.target.value > 95) {
                    setFormValues(95, 'modalBotHeight')
                  }
                  if (e.target.value < 70) {
                    setFormValues(70, 'modalBotHeight')
                  }
                }}
                value={iframe.modalBotHeight}
                type="number"
              />
              <span className="placeholder">%</span>
            </div>
          </div>
        </div>
        <div className="row-modal-settings row-type-radius bordered">
          <h4 className="with-tooltip">
            <span>{t('bot_export_modal.modal_type_rounded')}</span>
          </h4>
          <div className="row-widget">
            <div className="size-icon" ref={radiusTypeRef}>
              <div
                onClick={() => {
                  setShowBorderRadiusType(true)
                }}
              >
                <div className={`select select-size-bd`}>
                  <span className="size">
                    {getRadiusModalValue(iframe.modalBotBorderRaius.toLowerCase(), t)}
                  </span>
                  <Icon name="chevron-down" className="chevron-down" />
                </div>
              </div>

              {showBorderRadiusType && (
                <div className="select-size-options">
                  {radiusModal.map(size => (
                    <div
                      className="option"
                      key={size.value}
                      onClick={() => {
                        setFormValues(size.value, 'modalBotBorderRaius')

                        setShowBorderRadiusType(false)
                      }}
                    >
                      <span className="size-name">{size.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="input-container">
        <div className="embed-code-header">
          <h4 className="with-tooltip">
            <span>{t('bot_export_modal.embed_code')}</span>
          </h4>
          <div className="buttons-container">
            <button
              className="mr-0"
              onMouseUp={e => {
                window.open(`https://twintwoo.ai/sandbox/popup/?${parseObjToUrl()}`, '_blank')
              }}
            >
              <Icon className="icon" vendor="twintwoo" name="icon-play" />
              <span>{t('bot_export_modal.preview_button')}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="input-container">
        <div className="embed-code-header">
          <h4 className="with-tooltip">
            <span>{t('bot_export_modal.before_head')} &lt;/head&gt;</span>
          </h4>
          <div className="buttons-container">
            <button
              onMouseUp={e => {
                e.preventDefault()
                copyCodeToClipboard(scriptRef)
              }}
              className="white-btn"
            >
              <Icon className="icon" name="copy" />
              <span>{t('bot_export_modal.copy_button')}</span>
            </button>
          </div>
        </div>
        <textarea ref={scriptRef} readOnly value={embedCode} rows={5} />
      </div>

      <div className="input-container">
        <div className="embed-code-header">
          <h4 className="with-tooltip">
            <span>{t('bot_export_modal.code_js_event')}</span>
          </h4>
          <div className="buttons-container">
            <button
              onMouseUp={e => {
                e.preventDefault()
                copyCodeToClipboard(CodeJSEventRef)
              }}
              className="white-btn"
            >
              <Icon className="icon" name="copy" />
              <span>{t('bot_export_modal.copy_button')}</span>
            </button>
          </div>
        </div>
        <textarea ref={CodeJSEventRef} readOnly value={embedCodeJs} rows={1} />
      </div>
    </div>
  )
}

export default WidgetModal
