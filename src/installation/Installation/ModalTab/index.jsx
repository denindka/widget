import React, { useEffect, useRef } from 'react'
import {
  Text,
  Stack,
  NumberInput,
  Select,
  Textarea,
  Button,
  Group,
  Divider,
} from '@mantine/core'
import { useTranslation } from 'react-i18next'
import Icon from '@/components/icon'

const WidgetModal = ({ copyCodeToClipboard, shortLink, onSubmit, iframe, setIsNeedToSave }) => {
  const { t } = useTranslation()
  const scriptRef = useRef(null)
  const CodeJSEventRef = useRef(null)

  const radiusModal = [
    { value: 'rounded', label: t('bot_export_modal.modal_radius_rounded') },
    { value: 'square', label: t('bot_export_modal.modal_radius_square') },
  ]

  const embedCode = `<script src="https://popup.twintwoo.ai/v1/popup.js" defer>
  const ${iframe.widgetFuncName} = new Twin({shard: '${shortLink}?type=popup',
  width: '${iframe.modalBotWidth}%',
  height: '${iframe.modalBotHeight}%',
  radius: '${iframe.modalBotBorderRaius === 'square' ? '5' : '20'}px',
  callFn: '${iframe.widgetFuncName}'
})
</script>
`

  const embedCodeJs = `<button onclick="${iframe.widgetFuncName}.toggle()">Open modal</button>`

  const setFormValues = (value, name) => {
    if (name !== 'widgetFuncName') {
      setIsNeedToSave(true)
    }
    onSubmit({ ...iframe, [name]: value })
  }

  useEffect(() => {
    if (!iframe.widgetFuncName) {
      const randomId = `twin_${Math.random().toString(36).slice(2, 6)}`
      setFormValues(randomId, 'widgetFuncName')
    }
  }, [])

  const parseObjToUrl = () => {
    let json_params = {
      shard: `${shortLink}?type=popup`,
      width: `${iframe.modalBotWidth}%`,
      height: `${iframe.modalBotHeight}%`,
      radius: iframe.modalBotBorderRaius === 'square' ? '5px' : '20px',
    }

    let url = Object.entries(json_params)
      .map(e => e.join('='))
      .join('&')

    return encodeURIComponent(url)
  }

  return (
    <Stack gap={32}>
      {/* Modal Size Settings */}
      <Stack gap={16}>
        <Text fw={700} style={{ fontSize: '20px', lineHeight: '24px' }}>
          {t('bot_export_modal.modal_max_size')}
        </Text>
        <Stack gap={16}>
          <Group gap={4} align="center" wrap="nowrap" style={{ minHeight: 40 }}>
            <Text size="sm" fw={600} style={{ flex: 1, fontSize: '16px', lineHeight: '18px' }}>
              {t('bot_export_modal.width')}
            </Text>
            <NumberInput
              value={Number(iframe.modalBotWidth)}
              onChange={value => {
                const numValue = Number(value) || 50
                if (numValue >= 50 && numValue <= 80) {
                  setFormValues(numValue, 'modalBotWidth')
                } else if (numValue > 80) {
                  setFormValues(80, 'modalBotWidth')
                } else if (numValue < 50) {
                  setFormValues(50, 'modalBotWidth')
                }
              }}
              min={50}
              max={80}
              rightSection="%"
              rightSectionWidth={40}
              size="sm"
              style={{ width: 140 }}
              styles={{
                input: {
                  height: 40,
                  fontSize: '16px',
                  paddingLeft: '16px',
                  paddingRight: '40px',
                }
              }}
            />
          </Group>

          <Divider my={0} />

          <Group gap={4} align="center" wrap="nowrap" style={{ minHeight: 40 }}>
            <Text size="sm" fw={600} style={{ flex: 1, fontSize: '16px', lineHeight: '18px' }}>
              {t('bot_export_modal.height')}
            </Text>
            <NumberInput
              value={Number(iframe.modalBotHeight)}
              onChange={value => {
                const numValue = Number(value) || 70
                if (numValue >= 70 && numValue <= 95) {
                  setFormValues(numValue, 'modalBotHeight')
                } else if (numValue > 95) {
                  setFormValues(95, 'modalBotHeight')
                } else if (numValue < 70) {
                  setFormValues(70, 'modalBotHeight')
                }
              }}
              min={70}
              max={95}
              rightSection="%"
              rightSectionWidth={40}
              size="sm"
              style={{ width: 140 }}
              styles={{
                input: {
                  height: 40,
                  fontSize: '16px',
                  paddingLeft: '16px',
                  paddingRight: '40px',
                }
              }}
            />
          </Group>
        </Stack>
      </Stack>

      {/* Border Radius */}
      <Stack gap={16}>
        <Text fw={700} style={{ fontSize: '20px', lineHeight: '24px' }}>
          {t('bot_export_modal.modal_type_rounded')}
        </Text>
        <Group gap={4} align="center" wrap="nowrap" style={{ minHeight: 40 }}>
          <Text size="sm" fw={600} style={{ flex: 1, fontSize: '16px', lineHeight: '18px' }}>
            {t('bot_export_modal.modal_type_rounded')}
          </Text>
          <Select
            data={radiusModal}
            value={iframe.modalBotBorderRaius.toLowerCase()}
            onChange={value => setFormValues(value, 'modalBotBorderRaius')}
            size="sm"
            styles={{
              root: {
                flex: 1,
              },
              input: {
                height: 40,
                fontSize: '16px',
                paddingLeft: '16px',
                paddingRight: '12px',
              }
            }}
          />
        </Group>
      </Stack>

      {/* Embed Code */}
      <Stack gap={16}>
        <Group justify="space-between" align="center">
          <Text fw={700} style={{ fontSize: '24px', lineHeight: '32px' }}>
            {t('bot_export_modal.embed_code')}
          </Text>
          <Button
            leftSection={<Icon name="icon-play" vendor="twintwoo" />}
            onClick={() => {
              window.open(`https://twintwoo.ai/sandbox/popup/?${parseObjToUrl()}`, '_blank')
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
            {t('bot_export_modal.preview_button')}
          </Button>
        </Group>
      </Stack>

      {/* Before </head> */}
      <Stack gap={16}>
        <Group justify="space-between" align="center">
          <Text fw={700} style={{ fontSize: '24px', lineHeight: '32px' }}>
            {t('bot_export_modal.before_head')} &lt;/head&gt;
          </Text>
          <Button
            variant="outline"
            leftSection={<Icon name="copy" />}
            onClick={() => copyCodeToClipboard(scriptRef)}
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
            {t('bot_export_modal.copy_button')}
          </Button>
        </Group>
        <Textarea 
          ref={scriptRef} 
          readOnly 
          value={embedCode} 
          rows={5}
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

      {/* JS Event Code */}
      <Stack gap={16}>
        <Group justify="space-between" align="center">
          <Text fw={700} style={{ fontSize: '24px', lineHeight: '32px' }}>
            {t('bot_export_modal.code_js_event')}
          </Text>
          <Button
            variant="outline"
            leftSection={<Icon name="copy" />}
            onClick={() => copyCodeToClipboard(CodeJSEventRef)}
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
            {t('bot_export_modal.copy_button')}
          </Button>
        </Group>
        <Textarea 
          ref={CodeJSEventRef} 
          readOnly 
          value={embedCodeJs} 
          rows={1}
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
  )
}

export default WidgetModal
