import React, { useRef } from 'react'
import { Text, Stack, NumberInput, Select, Switch, Group, Button, Textarea, Divider } from '@mantine/core'
import { useTranslation } from 'react-i18next'
import Icon from '@/components/icon'

const Share = ({
  copyCodeToClipboard,
  shortLink,
  setIsNeedToSave,
  onSubmit,
  iframe,
}) => {
  const { t } = useTranslation()
  const embedRef = useRef(null)

  const setFormValues = (value, name) => {
    setIsNeedToSave(true)

    if (typeof value === 'object') {
      onSubmit({ ...iframe, ...value })
    } else {
      onSubmit({ ...iframe, [name]: value })
    }
  }

  const unitOptions = [
    { value: 'px', label: 'px' },
    { value: '%', label: '%' },
  ]

  const getWidthUnit = () => {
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

  const handleWidthChange = (value) => {
    const numValue = Number(value) || 0
    const unit = iframe.unitIframeW || getWidthUnit()
    
    if (unit === '%') {
      if (numValue > 100) {
        setFormValues(100, 'iframeWidth')
      } else if (numValue < 20) {
        setFormValues(20, 'iframeWidth')
      } else {
        setFormValues(numValue, 'iframeWidth')
      }
    } else {
      if (numValue < 320) {
        setFormValues(320, 'iframeWidth')
      } else {
        setFormValues(numValue, 'iframeWidth')
      }
    }
  }

  const handleHeightChange = (value) => {
    const numValue = Number(value) || 0
    const unit = iframe.unitIframeH || 'px'
    
    if (unit === '%') {
      if (numValue > 100) {
        setFormValues(100, 'iframeHeight')
      } else if (numValue < 20) {
        setFormValues(20, 'iframeHeight')
      } else {
        setFormValues(numValue, 'iframeHeight')
      }
    } else {
      if (numValue < 320) {
        setFormValues(320, 'iframeHeight')
      } else {
        setFormValues(numValue, 'iframeHeight')
      }
    }
  }

  const handleWidthUnitChange = (value) => {
    if (value === 'px') {
      setFormValues({ unitIframeW: value, iframeWidth: 560 })
    } else {
      setFormValues({ unitIframeW: value, iframeWidth: 100 })
    }
  }

  const handleHeightUnitChange = (value) => {
    if (value === 'px') {
      setFormValues({ unitIframeH: value, iframeHeight: 600 })
    } else {
      setFormValues({ unitIframeH: value, iframeHeight: 100 })
    }
  }

  return (
    <Stack gap={32}>
      {/* Fullscreen Toggle */}
      <Group gap={4} align="center" wrap="nowrap" style={{ minHeight: 40 }}>
        <Text size="sm" fw={600} style={{ flex: 1, fontSize: '16px', lineHeight: '18px' }}>
          {t('bot_export_modal.set_to_fullscreen')}
        </Text>
        <Switch
          checked={!iframe.fullIframe}
          onChange={e => setFormValues(!e.currentTarget.checked, 'fullIframe')}
        />
      </Group>

      {/* Width and Height Settings */}
      {!iframe.fullIframe && (
        <Stack gap={16}>
          <Text fw={700} style={{ fontSize: '20px', lineHeight: '24px' }}>
            Size
          </Text>
          <Stack gap={16}>
            <Group gap={4} align="center" wrap="nowrap" style={{ minHeight: 40 }}>
              <Text size="sm" fw={600} style={{ flex: 1, fontSize: '16px', lineHeight: '18px' }}>
                {t('bot_export_modal.width')}
              </Text>
              <Group gap={4} align="center">
                <NumberInput
                  value={Number(iframe.iframeWidth)}
                  onChange={handleWidthChange}
                  min={iframe.unitIframeW === '%' ? 20 : 320}
                  max={iframe.unitIframeW === '%' ? 100 : undefined}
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
                <Select
                  data={unitOptions}
                  value={iframe.unitIframeW || getWidthUnit()}
                  onChange={handleWidthUnitChange}
                  size="sm"
                  styles={{
                    root: {
                      width: 80,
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
            </Group>

            <Divider my={0} />

            <Group gap={4} align="center" wrap="nowrap" style={{ minHeight: 40 }}>
              <Text size="sm" fw={600} style={{ flex: 1, fontSize: '16px', lineHeight: '18px' }}>
                {t('bot_export_modal.height')}
              </Text>
              <Group gap={4} align="center">
                <NumberInput
                  value={Number(iframe.iframeHeight)}
                  onChange={handleHeightChange}
                  min={iframe.unitIframeH === '%' ? 20 : 320}
                  max={iframe.unitIframeH === '%' ? 100 : undefined}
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
                <Select
                  data={unitOptions}
                  value={iframe.unitIframeH || 'px'}
                  onChange={handleHeightUnitChange}
                  size="sm"
                  styles={{
                    root: {
                      width: 80,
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
            </Group>
          </Stack>
        </Stack>
      )}

      {/* Embed Code */}
      <Stack gap={16}>
        <Group justify="space-between" align="center">
          <Text fw={700} style={{ fontSize: '24px', lineHeight: '32px' }}>
            {t('bot_export_modal.embed_code')}
          </Text>
          <Button
            variant="outline"
            leftSection={<Icon name="copy" />}
            onClick={() => copyCodeToClipboard(embedRef)}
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
          ref={embedRef} 
          readOnly 
          value={iframeCode} 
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
    </Stack>
  )
}

export default Share
