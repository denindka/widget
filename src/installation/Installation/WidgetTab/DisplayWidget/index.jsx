import React from 'react'
import { Select, Group, Stack, Text } from '@mantine/core'
import { useTranslation } from 'react-i18next'

const DisplayWidget = ({ setFormValues, modalInfo }) => {
  const { t } = useTranslation()

  const options = [
    { value: 'mobile', label: t('bot_export_modal.display_widget_mobile') },
    { value: 'desktop', label: t('bot_export_modal.display_widget_desktop') },
    { value: 'all', label: t('bot_export_modal.display_widget_any') },
  ]

  return (
    <Group gap={4} align="center" wrap="nowrap" style={{ minHeight: 40 }}>
      <Text size="sm" fw={600} style={{ flex: 1, fontSize: '16px', lineHeight: '18px' }}>
        {t('bot_export_modal.display_widget_label')}
      </Text>
      <Select
        data={options}
        value={modalInfo.device}
        onChange={value => setFormValues(value, 'device')}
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
  )
}

export default DisplayWidget
