import React, { useEffect, useState, useRef } from 'react'

import StyleIconWidget from './StyleIconWidget'
import LocationWidget from './LocationWidget'
import AnimationWidget from './AnimationWidget'
import ExpandingWidget from './ExpandingWidget'
import MultiButton from './MultiButton'
import DisplayWidget from './DisplayWidget'
import { rgba2hex } from '../../utils'
import ClickOutside from '../ClickOutside'
import Icon from '@/components/icon'

import { scrollToTop } from '../utils'

const parseObjToUrl = (shortLink, widgetInfo) => {
  let multiButton = {}

  if (widgetInfo.multiButtons.length) {
    multiButton = { multiButton: JSON.stringify(widgetInfo.multiButtons) }
  }

  let json_params = {
    shard: `${shortLink}?type=iframe`,
    start: widgetInfo.widgetAutoOpening * 1000,
    color: rgba2hex(widgetInfo.colorIcon).slice(1),
    size: widgetInfo.multiButtons.length ? 'medium' : widgetInfo.sizeIcon.toLowerCase(),
    icon: widgetInfo.typeIcon,
    startOnMobile: widgetInfo.isAutoOpening,
    mobileWindowHeight: widgetInfo.autoSizeMobile,
    mobilePadding: widgetInfo.isIndentMobile,
    animation: widgetInfo.isIconAnimation ? widgetInfo.animationType : 'none',
    pulsation: widgetInfo.isRipple,
    location: JSON.stringify([
      Number(-widgetInfo.bottomIndent),
      widgetInfo.position === 'right'
        ? Number(-widgetInfo.sideIndent)
        : Number(widgetInfo.sideIndent),
    ]),
    device: widgetInfo.device,
    ...multiButton,
  }

  let url = Object.entries(json_params)
    .map(e => e.join('='))
    .join('&')

  return encodeURIComponent(url)
}

const Widget = ({
  loadingConfigByVersion,
  theme,
  translate,
  setErrorsForm,
  errorsForm,
  dispatch,
  buttonsData,
  embedRefWidgetTab,
  config,
  copyCodeToClipboard,
  id,
  shortLink,
  iframe,
  setIsNeedToSave,
  onSubmit,
}) => {
  const [showDemo, setShowDemo] = useState(false)
  const [widgetInfo, setWidgetInfo] = useState({
    position: 'right',
    sideIndent: 20,
    bottomIndent: 20,
    colorIcon: '#2A65FF',
    sizeIcon: 'Medium',
    typeIcon: 'circle',
    widgetAutoOpening: 15,
    isAutoOpening: true,
    autoSizeMobile: 100,
    isIndentMobile: false,
    isIconAnimation: true,
    animationType: 'coin',
    isRipple: false,
    multiButtons: [],
    device: iframe.device || 'all',
  })

  const multiButtonRef = useRef(null)

  const validateMultiButton = () => {
    let checkErrorsInForm = {}

    widgetInfo.multiButtons.forEach(button => {
      let errorsButton = {}

      if (!button.tooltip) {
        errorsButton.tooltip = translate('editor_module.node_details.errors.required_2')
      }

      if (button.href === '') {
        errorsButton.href = translate('editor_module.node_details.errors.required_2')
      }

      if (Object.keys(errorsButton).length) {
        checkErrorsInForm = { ...checkErrorsInForm, [button.name]: errorsButton }
      }
    })

    const checkErrorsInFormLength = Object.values(checkErrorsInForm).length

    if (checkErrorsInFormLength) {
      setErrorsForm(checkErrorsInForm)
    }

    if (checkErrorsInFormLength) {
      scrollToTop(multiButtonRef.current)
    }

    return checkErrorsInFormLength
  }

  useEffect(() => {
    if (!iframe) return

    setWidgetInfo({
      ...widgetInfo,
      position: iframe.position || widgetInfo.position,
      sideIndent: iframe.side || widgetInfo.sideIndent,
      bottomIndent: iframe.bottom || widgetInfo.bottomIndent,
      colorIcon: iframe.color || widgetInfo.colorIcon,
      sizeIcon: iframe.size || widgetInfo.sizeIcon,
      typeIcon: iframe.icon || widgetInfo.typeIcon,
      widgetAutoOpening: iframe.start || widgetInfo.widgetAutoOpening,
      isAutoOpening:
        iframe.startOnMobile === undefined ? widgetInfo.isAutoOpening : iframe.startOnMobile,
      autoSizeMobile: iframe.mobileWindowHeight || widgetInfo.autoSizeMobile,
      isIndentMobile: iframe.mobilePadding || widgetInfo.isIndentMobile,
      isIconAnimation:
        iframe.isIconAnimation === undefined ? widgetInfo.isIconAnimation : iframe.isIconAnimation,
      isRipple: iframe.pulsation || widgetInfo.isRipple,
      animationType: iframe.animation || widgetInfo.animationType,
      multiButtons: iframe.multiButtons.length ? iframe.multiButtons : widgetInfo.multiButtons,
    })
  }, [])

  const setFormValues = (value, name) => {
    setIsNeedToSave(true)

    setWidgetInfo({ ...widgetInfo, [name]: value })
  }

  const isStage = import.meta.env?.VITE_ENVIRONMENT === 'stage' || import.meta.env?.MODE === 'stage'
  const newCreate = widgetInfo.multiButtons.length
    ? `const crate = new Crate({
    shard: '${shortLink}?type=iframe',
    glyph: ['${config.botAvatar}',
    '80%'],
    location: [-${widgetInfo.bottomIndent}, ${
        widgetInfo.position === 'right' ? -widgetInfo.sideIndent : widgetInfo.sideIndent
      }],
    start: ${widgetInfo.widgetAutoOpening * 1000},
    color:  "${widgetInfo.colorIcon}",
    size: "${widgetInfo.multiButtons.length ? 'medium' : widgetInfo.sizeIcon.toLowerCase()}",
    icon: "${widgetInfo.typeIcon}",
    startOnMobile: ${widgetInfo.isAutoOpening},
    mobileWindowHeight: ${widgetInfo.autoSizeMobile},
    multiButton: ${JSON.stringify(widgetInfo.multiButtons)},
    mobilePadding: ${widgetInfo.isIndentMobile},
    animation: '${widgetInfo.isIconAnimation ? widgetInfo.animationType : 'none'}',
    pulsation: ${widgetInfo.isRipple},
    device: '${widgetInfo.device}',
    appId: '${id}'
  })`
    : `const crate = new Crate({
    shard: '${shortLink}?type=iframe',
    glyph: ['${config.botAvatar}',
    '80%'],
    location: [-${widgetInfo.bottomIndent}, ${
        widgetInfo.position === 'right' ? -widgetInfo.sideIndent : widgetInfo.sideIndent
      }],
    start: ${widgetInfo.widgetAutoOpening * 1000},
    color:  "${widgetInfo.colorIcon}",
    size: "${widgetInfo.multiButtons.length ? 'medium' : widgetInfo.sizeIcon.toLowerCase()}",
    icon: "${widgetInfo.typeIcon}",
    startOnMobile: ${widgetInfo.isAutoOpening},
    mobileWindowHeight: ${widgetInfo.autoSizeMobile},
    mobilePadding: ${widgetInfo.isIndentMobile},
    animation: '${widgetInfo.isIconAnimation ? widgetInfo.animationType : 'none'}',
    pulsation: ${widgetInfo.isRipple},
    appId: '${id}',
    device: '${widgetInfo.device}'
  })`

  const linkWidgetScript = `https://widget.${isStage ? 'stage.' : ''}twintwoo.ai/v2/widget.js`

  const embedCode = `<script src="${linkWidgetScript}" defer>
 ${newCreate}
</script>`

  useEffect(() => {
    let timeout = null

    if (showDemo) {
      timeout = setTimeout(() => {
        const demoModalContent = document.querySelector('.demo-modal-content')
        if (demoModalContent) {
          const script = document.createElement('script')

          script.src = linkWidgetScript
          script.innerHTML = newCreate
          script.defer = true

          demoModalContent.appendChild(script)
        }
      }, 0)
    }

    return () => {
      if (timeout) clearTimeout(timeout)
    }
  }, [showDemo])

  const removeWidgetFromDom = () => {
    const elem = document.querySelector('wdgt-twin')

    setShowDemo(false)
    if (!elem) return
    elem.parentNode.removeChild(elem)
  }

  const handleBlockedNavigation = (props, method) => {
    console.log('method', method)
    if (method === 'POP') {
      removeWidgetFromDom()

      return false
    }
  }

  return (
    <>
      {loadingConfigByVersion ? (
        <div className="loading">Loading...</div>
      ) : (
        <ClickOutside
          onSubmit={onSubmit}
          validate={validateMultiButton}
          className=".widget-container-outside"
          dispatch={dispatch}
          translate={translate}
          data={{
            position: widgetInfo.position,
            side: Number(widgetInfo.sideIndent),
            bottom: Number(widgetInfo.bottomIndent),
            color: widgetInfo.colorIcon,
            size: widgetInfo.sizeIcon.toLowerCase(),
            icon: widgetInfo.typeIcon,
            start: widgetInfo.widgetAutoOpening,
            startOnMobile: widgetInfo.isAutoOpening,
            mobileWindowHeight: widgetInfo.autoSizeMobile,
            mobilePadding: widgetInfo.isIndentMobile,
            pulsation: widgetInfo.isRipple,
            animation: widgetInfo.animationType,
            isIconAnimation: widgetInfo.isIconAnimation,
            multiButtons: widgetInfo.multiButtons,
            device: widgetInfo.device,
          }}
        >
          {/* <Prompt when={true} message={handleBlockedNavigation} /> */}
          <div className="widget-container-outside">
            <div className="row-widget">
              <DisplayWidget
                setFormValues={setFormValues}
                modalInfo={widgetInfo}
                translate={translate}
              />
            </div>
            <div className="settings-widget">
              <div className="row-widget">
                <StyleIconWidget
                  theme={theme}
                  translate={translate}
                  modalInfo={widgetInfo}
                  setFormValues={setFormValues}
                  label={translate('bot_export_modal.icon_style_caption')}
                  key="StyleIconWidget"
                />
                <LocationWidget
                  translate={translate}
                  setFormValues={setFormValues}
                  modalInfo={widgetInfo}
                  label={translate('bot_export_modal.location_caption')}
                  key="LocationWidget"
                />
              </div>

              <MultiButton
                translate={translate}
                setErrorsForm={setErrorsForm}
                errorsForm={errorsForm}
                setFormValues={setFormValues}
                modalInfo={widgetInfo}
                buttonsData={buttonsData}
                multiButtonRef={multiButtonRef}
                key="MultiButton"
              />
              <div className="row-widget">
                <ExpandingWidget
                  translate={translate}
                  setFormValues={setFormValues}
                  modalInfo={widgetInfo}
                  dispatch={dispatch}
                  label={translate('bot_export_modal.opening_widget_caption')}
                  key="ExpandingWidget"
                />

                <AnimationWidget
                  translate={translate}
                  setFormValues={setFormValues}
                  modalInfo={widgetInfo}
                  avatar={config}
                  label={translate('bot_export_modal.opening_widget_animation')}
                  key="AnimationWidget"
                />
              </div>
            </div>
            <div className="input-container">
              <div className="embed-code-header">
                <label htmlFor="">{translate('bot_export_modal.embed_code')}</label>
                <div className="buttons-container">
                  <button
                    onMouseUp={e => {
                      const isErrors = validateMultiButton()

                      if (isErrors) {
                        scrollToTop(multiButtonRef.current)
                        return
                      }

                      window.open(
                        `https://twintwoo.ai/sandbox/${isStage ? 'stage' : ''}?${parseObjToUrl(
                          shortLink,
                          widgetInfo
                        )}`,
                        '_blank'
                      )
                    }}
                  >
                    <Icon className="icon" vendor="twintwoo" name="icon-play" />
                    <span>{translate('bot_export_modal.preview_button')}</span>
                  </button>
                  <button
                    onMouseUp={e => {
                      e.preventDefault()
                      const isErrors = validateMultiButton()
                      if (isErrors) {
                        scrollToTop(multiButtonRef.current)

                        return
                      }

                      copyCodeToClipboard(embedRefWidgetTab)
                    }}
                  >
                    <Icon className="icon" name="copy" />
                    <span>{translate('bot_export_modal.copy_button')}</span>
                  </button>
                </div>
              </div>
              <textarea ref={embedRefWidgetTab} readOnly value={embedCode} rows={9} />
            </div>
          </div>
        </ClickOutside>
      )}
    </>
  )
}

export default Widget
