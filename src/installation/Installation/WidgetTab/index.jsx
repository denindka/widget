import React, { useEffect, useState, useRef } from 'react'
import { Stack, Grid, Textarea, Button, Group, Text, Loader, Divider } from '@mantine/core'
import { useClickOutside } from '@mantine/hooks'
import { useTranslation } from 'react-i18next'

import StyleIconWidget from './StyleIconWidget'
import LocationWidget from './LocationWidget'
import AnimationWidget from './AnimationWidget'
import ExpandingWidget from './ExpandingWidget'
import MultiButton from './MultiButton'
import DisplayWidget from './DisplayWidget'
import { rgba2hex } from '../../utils'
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
  const widgetContainerRef = useRef(null)

  useClickOutside({
    ref: widgetContainerRef,
    handler: () => {
      const isError = validateMultiButton()
      if (!isError) {
        onSubmit({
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
        })
      }
    },
  })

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

    setWidgetInfo(prev => ({ ...prev, [name]: value }))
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
        <Stack align="center" justify="center" h={400}>
          <Loader size="lg" />
        </Stack>
      ) : (
        <div ref={widgetContainerRef}>
          <Stack gap={32}>
            <DisplayWidget
              setFormValues={setFormValues}
              modalInfo={widgetInfo}
            />

            <Divider />

            <Grid gutter={32}>
              <Grid.Col span={{ base: 12, md: 6 }}>
                <StyleIconWidget
                  theme={theme}
                  modalInfo={widgetInfo}
                  setFormValues={setFormValues}
                  label={translate('bot_export_modal.icon_style_caption')}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, md: 6 }}>
                <LocationWidget
                  setFormValues={setFormValues}
                  modalInfo={widgetInfo}
                  label={translate('bot_export_modal.location_caption')}
                />
              </Grid.Col>
            </Grid>

            <MultiButton
              setErrorsForm={setErrorsForm}
              errorsForm={errorsForm}
              setFormValues={setFormValues}
              modalInfo={widgetInfo}
              buttonsData={buttonsData}
              multiButtonRef={multiButtonRef}
            />

            <Grid gutter={32}>
              <Grid.Col span={{ base: 12, md: 6 }}>
                <ExpandingWidget
                  setFormValues={setFormValues}
                  modalInfo={widgetInfo}
                  dispatch={dispatch}
                  label={translate('bot_export_modal.opening_widget_caption')}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, md: 6 }}>
                <AnimationWidget
                  setFormValues={setFormValues}
                  modalInfo={widgetInfo}
                  avatar={config}
                  label={translate('bot_export_modal.opening_widget_animation')}
                />
              </Grid.Col>
            </Grid>

            <Stack gap={16}>
              <Group justify="space-between" align="center">
                <Text fw={700} style={{ fontSize: '24px', lineHeight: '32px' }}>
                  {translate('bot_export_modal.embed_code')}
                </Text>
                <Group gap={8}>
                  <Button
                    leftSection={<Icon vendor="twintwoo" name="icon-play" />}
                    onClick={() => {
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
                    size="sm"
                    color="dark"
                    styles={{
                      root: {
                        backgroundColor: '#000000',
                        height: '36px',
                        fontSize: '14px',
                        lineHeight: '16px',
                        letterSpacing: '0.14px',
                        borderRadius: '8px',
                      }
                    }}
                  >
                    {translate('bot_export_modal.preview_button')}
                  </Button>
                  <Button
                    variant="outline"
                    leftSection={<Icon name="copy" />}
                    onClick={() => {
                      const isErrors = validateMultiButton()
                      if (isErrors) {
                        scrollToTop(multiButtonRef.current)
                        return
                      }
                      copyCodeToClipboard(embedRefWidgetTab)
                    }}
                    size="sm"
                    styles={{
                      root: {
                        borderColor: '#000000',
                        height: '36px',
                        fontSize: '14px',
                        lineHeight: '16px',
                        letterSpacing: '0.14px',
                        borderRadius: '8px',
                      }
                    }}
                  >
                    {translate('bot_export_modal.copy_button')}
                  </Button>
                </Group>
              </Group>
              <Textarea 
                ref={embedRefWidgetTab} 
                readOnly 
                value={embedCode} 
                rows={9}
                styles={{
                  input: {
                    backgroundColor: '#e9ecef',
                    fontFamily: "'Space Mono', monospace",
                    fontSize: '12px',
                    lineHeight: 'normal',
                    letterSpacing: '-0.24px',
                    padding: '12px',
                    borderRadius: '4px',
                  }
                }}
              />
            </Stack>
          </Stack>
        </div>
      )}
    </>
  )
}

export default Widget
