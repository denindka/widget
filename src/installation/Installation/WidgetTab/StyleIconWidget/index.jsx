import React from 'react'
import { Menu, Text, Group, Stack, ColorInput } from '@mantine/core'
import { useTranslation } from 'react-i18next'
import Icon from '@/components/icon'


const typesIcons = {
  circle: { icon: 'icon_bot_1', name: 'circle' },
  'chat-icon': { icon: 'icon_bot_2', name: 'chat-icon' },
  dots: { icon: 'icon_bot_3', name: 'dots' },
  send: { icon: 'icon_bot_4', name: 'send' },
}

const sizeIcons = [
  { name: 'Small', size: 40 },
  { name: 'Medium', size: 60 },
  { name: 'Large', size: 80 },
]

const StyleIconWidget = ({ label, modalInfo, setFormValues }) => {
  const { t } = useTranslation()
  const currentTypeIcon = typesIcons[modalInfo.typeIcon] || typesIcons.circle
  
  const isSizeDisabled = modalInfo.multiButtons.length > 0

  return (
    <div className="style-icon-widget">
      <Text fw={600} size="sm" mb="md">
        {label}
      </Text>

      <Stack gap="md">
        {/* Color Picker */}
        <div className="col-item">
          <div className="bordered">
            <ColorInput
              label={t('bot_export_modal.color_icon_widget')}
              value={modalInfo.colorIcon}
              onChange={value => {
                setFormValues(value, 'colorIcon')
              }}
              format="hex"
              withPicker
            />
          </div>
        </div>

        {/* Icon Type Selector */}
        <div className="col-item">
          <div className="bordered">
            <Text size="sm" mb="xs">
              {t('bot_export_modal.icon_type')}
            </Text>
            <Menu shadow="md" width={200}>
              <Menu.Target>
                <Group
                  gap="xs"
                  style={{ cursor: 'pointer', padding: '8px', borderRadius: '4px' }}
                  className="select-icon"
                >
                  <Icon vendor="twintwoo" name={currentTypeIcon.icon} />
                  <Icon name="chevron-down" className="chevron-down" />
                </Group>
              </Menu.Target>

              <Menu.Dropdown>
                {Object.values(typesIcons).map(iconType => (
                  <Menu.Item
                    key={iconType.name}
                    onClick={() => setFormValues(iconType.name, 'typeIcon')}
                    leftSection={<Icon vendor="twintwoo" name={iconType.icon} />}
                  >
                    {iconType.name}
                  </Menu.Item>
                ))}
              </Menu.Dropdown>
            </Menu>
          </div>
        </div>

        {/* Icon Size Selector */}
        <div className="col-item">
          <div className="bordered">
            <Text size="sm" mb="xs">
              {t('bot_export_modal.icon_size')}
            </Text>
            <Menu
              shadow="md"
              width={200}
              disabled={isSizeDisabled}
            >
              <Menu.Target>
                <Group
                  gap="xs"
                  style={{
                    cursor: isSizeDisabled ? 'not-allowed' : 'pointer',
                    padding: '8px',
                    borderRadius: '4px',
                    opacity: isSizeDisabled ? 0.5 : 1,
                  }}
                  className="size-icon"
                >
                  <Text size="sm" fw={500}>
                    {isSizeDisabled ? 'M' : modalInfo.sizeIcon[0].toUpperCase()}
                  </Text>
                  <Icon name="chevron-down" className="chevron-down" />
                </Group>
              </Menu.Target>

              {!isSizeDisabled && (
                <Menu.Dropdown>
                  {sizeIcons.map(size => (
                    <Menu.Item
                      key={size.name}
                      onClick={() => setFormValues(size.name, 'sizeIcon')}
                      leftSection={
                        <div className={`type-icon type-icon-size ${size.name}`}>
                          <Icon vendor="twintwoo" name="icon_size" />
                        </div>
                      }
                    >
                      {size.name}
                    </Menu.Item>
                  ))}
                </Menu.Dropdown>
              )}
            </Menu>
          </div>
        </div>
      </Stack>
    </div>
  )
}

export default StyleIconWidget
