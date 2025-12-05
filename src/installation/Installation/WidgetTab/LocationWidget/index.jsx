import React from 'react'
import { Text, Stack, NumberInput, SegmentedControl, Group } from '@mantine/core'
import { useTranslation } from 'react-i18next'
import Icon from '@/components/icon'

const LocationWidget = ({ modalInfo, setFormValues, label }) => {
  const { t } = useTranslation()

  return (
    <div className="location-widget-container">
      <Text fw={600} size="sm" mb="md">
        {label}
      </Text>

      <Stack gap="md">
        {/* Position Selector */}
        <div className="col-item">
          <div className="bordered">
            <Text size="sm" mb="xs">
              {t('bot_export_modal.location')}
            </Text>
            <SegmentedControl
              value={modalInfo.position}
              onChange={value => setFormValues(value, 'position')}
              data={[
                {
                  value: 'left',
                  label: (
                    <Group gap={4}>
                      <Icon name="arrow-left" style={{ width: 16, height: 16 }} />
                    </Group>
                  ),
                },
                {
                  value: 'right',
                  label: (
                    <Group gap={4}>
                      <Icon name="arrow-right" style={{ width: 16, height: 16 }} />
                    </Group>
                  ),
                },
              ]}
              fullWidth
            />
          </div>
        </div>

        {/* Side Indent */}
        <div className="col-item">
          <div className="bordered">
            <NumberInput
              label={t('bot_export_modal.side_indent')}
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
            />
          </div>
        </div>

        {/* Bottom Indent */}
        <div className="col-item">
          <div className="bordered">
            <NumberInput
              label={t('bot_export_modal.bottom_indent')}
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
            />
          </div>
        </div>
      </Stack>
    </div>
  )
}

export default LocationWidget
