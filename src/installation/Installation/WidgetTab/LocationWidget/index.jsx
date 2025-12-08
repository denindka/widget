import React from 'react'
import { Text, Stack, NumberInput, Group, Divider } from '@mantine/core'
import { useTranslation } from 'react-i18next'
import Icon from '@/components/icon'

const LocationWidget = ({ modalInfo, setFormValues, label }) => {
  const { t } = useTranslation()

  return (
    <Stack gap={16}>
      <Text fw={700} style={{ fontSize: '20px', lineHeight: '24px' }}>
        {label}
      </Text>

      <Stack gap={16}>
        <Group gap={4} align="center" wrap="nowrap" style={{ minHeight: 40 }}>
          <Text size="sm" fw={600} style={{ flex: 1, fontSize: '16px', lineHeight: '18px' }}>
            {t('bot_export_modal.location')}
          </Text>
          <Group gap={0} style={{ border: '1px solid var(--mantine-color-gray-4)', borderRadius: '4px', overflow: 'hidden', height: 40 }}>
            <Group
              gap={0}
              onClick={() => setFormValues('left', 'position')}
              style={{
                cursor: 'pointer',
                padding: '8px',
                height: '100%',
                backgroundColor: modalInfo.position === 'left' ? '#000000' : 'transparent',
                borderRight: '0.5px solid var(--mantine-color-gray-4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon 
                name="arrow-left" 
                style={{ 
                  width: 16, 
                  height: 16, 
                  color: modalInfo.position === 'left' ? 'white' : '#495057' 
                }} 
              />
            </Group>
            <Group
              gap={0}
              onClick={() => setFormValues('right', 'position')}
              style={{
                cursor: 'pointer',
                padding: '8px',
                height: '100%',
                backgroundColor: modalInfo.position === 'right' ? '#000000' : 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon 
                name="arrow-right" 
                style={{ 
                  width: 16, 
                  height: 16, 
                  color: modalInfo.position === 'right' ? 'white' : '#495057' 
                }} 
              />
            </Group>
          </Group>
        </Group>

        <Divider my={0} />

        <Group gap={4} align="center" wrap="nowrap" style={{ minHeight: 40 }}>
          <Text size="sm" fw={600} style={{ flex: 1, fontSize: '16px', lineHeight: '18px' }}>
            {t('bot_export_modal.side_indent')}
          </Text>
          <NumberInput
            value={Number(modalInfo.sideIndent)}
            onChange={value => {
              const numValue = Number(value) || 1
              if (numValue >= 0 && numValue <= 100) {
                setFormValues(numValue, 'sideIndent')
              }
            }}
            min={0}
            max={100}
            rightSection="px"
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
            {t('bot_export_modal.bottom_indent')}
          </Text>
          <NumberInput
            value={Number(modalInfo.bottomIndent)}
            onChange={value => {
              const numValue = Number(value) || 1
              if (numValue >= 0 && numValue <= 100) {
                setFormValues(numValue, 'bottomIndent')
              }
            }}
            min={0}
            max={100}
            rightSection="px"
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
  )
}

export default LocationWidget
