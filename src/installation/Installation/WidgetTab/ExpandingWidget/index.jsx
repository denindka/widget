import React from 'react'
import { Text, Stack, NumberInput, Switch, Group, Divider } from '@mantine/core'
import { useTranslation } from 'react-i18next'

const ExpandingWidget = ({ modalInfo, setFormValues, label }) => {
  const { t } = useTranslation()

  return (
    <Stack gap={16}>
      <Text fw={700} style={{ fontSize: '20px', lineHeight: '24px' }}>
        {label}
      </Text>

      <Stack gap={16}>
        <Group gap={4} align="center" wrap="nowrap" style={{ minHeight: 40 }}>
          <Text size="sm" fw={600} style={{ flex: 1, fontSize: '16px', lineHeight: '18px' }}>
            {t('bot_export_modal.timing_for_widget_auto_opening')}
          </Text>
          <NumberInput
            value={Number(modalInfo.widgetAutoOpening)}
            onChange={value => {
              const numValue = Number(value) || 0
              if (numValue >= 0 && numValue <= 100) {
                setFormValues(numValue, 'widgetAutoOpening')
              }
            }}
            min={0}
            max={100}
            rightSection="s"
            rightSectionWidth={30}
            size="sm"
            style={{ width: 140 }}
            styles={{
              input: {
                height: 40,
                fontSize: '16px',
                paddingLeft: '16px',
                paddingRight: '30px',
              }
            }}
          />
        </Group>

        <Divider my={0} />

        <Group gap={4} align="center" wrap="nowrap" style={{ minHeight: 40 }}>
          <Text size="sm" fw={600} style={{ flex: 1, fontSize: '16px', lineHeight: '18px' }}>
            {t('bot_export_modal.auto_opening_mobile')}
          </Text>
          <Switch
            checked={modalInfo.isAutoOpening}
            onChange={(e) => setFormValues(e.target.checked, 'isAutoOpening')}
          />
        </Group>

        <Divider my={0} />

        <Group gap={4} align="center" wrap="nowrap" style={{ minHeight: 40 }}>
          <Text size="sm" fw={600} style={{ flex: 1, fontSize: '16px', lineHeight: '18px' }}>
            {t('bot_export_modal.auto_opening_size')}
          </Text>
          <NumberInput
            value={Number(modalInfo.autoSizeMobile)}
            onChange={value => {
              const numValue = Number(value) || 100
              if (numValue >= 50 && numValue <= 100) {
                setFormValues(numValue, 'autoSizeMobile')
              } else if (numValue > 100) {
                setFormValues(100, 'autoSizeMobile')
              } else if (numValue < 50) {
                setFormValues(50, 'autoSizeMobile')
              }
            }}
            min={50}
            max={100}
            rightSection="%"
            rightSectionWidth={30}
            size="sm"
            style={{ width: 140 }}
            styles={{
              input: {
                height: 40,
                fontSize: '16px',
                paddingLeft: '16px',
                paddingRight: '30px',
              }
            }}
          />
        </Group>

        <Divider my={0} />

        <Group gap={4} align="center" wrap="nowrap" style={{ minHeight: 40 }}>
          <Text size="sm" fw={600} style={{ flex: 1, fontSize: '16px', lineHeight: '18px' }}>
            {t('bot_export_modal.indents_at_chatbot_window_mobile')}
          </Text>
          <Switch
            checked={modalInfo.isIndentMobile}
            onChange={(e) => setFormValues(e.target.checked, 'isIndentMobile')}
          />
        </Group>
      </Stack>
    </Stack>
  )
}

export default ExpandingWidget
