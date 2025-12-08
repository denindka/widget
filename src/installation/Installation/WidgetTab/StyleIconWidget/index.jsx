import React from 'react'
import { Menu, Text, Group, Stack, ColorInput, Divider } from '@mantine/core'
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
    <Stack gap={16}>
      <Text fw={700} style={{ fontSize: '20px', lineHeight: '24px' }}>
        {label}
      </Text>

      <Stack gap={16}>
        <Group gap={4} align="center" wrap="nowrap" style={{ minHeight: 40 }}>
          <Text size="sm" fw={600} style={{ flex: 1, fontSize: '16px', lineHeight: '18px' }}>
            {t('bot_export_modal.color_icon_widget')}
          </Text>
          <ColorInput
            value={modalInfo.colorIcon}
            onChange={value => {
              setFormValues(value, 'colorIcon')
            }}
            format="hex"
            withPicker
            size="sm"
            style={{ width: 141 }}
            styles={{
              input: {
                height: 40,
                fontSize: '12px',
                paddingLeft: '12px',
                paddingRight: '12px',
              }
            }}
          />
        </Group>

        <Divider my={0} />

        <Group gap={4} align="center" wrap="nowrap" style={{ minHeight: 40 }}>
          <Text size="sm" fw={600} style={{ flex: 1, fontSize: '16px', lineHeight: '18px' }}>
            {t('bot_export_modal.icon_type')}
          </Text>
          <Menu shadow="md" width={200}>
            <Menu.Target>
              <Group
                gap="xs"
                style={{ 
                  cursor: 'pointer', 
                  height: 40,
                  padding: '0 16px', 
                  borderRadius: '4px',
                  border: '1px solid var(--mantine-color-gray-4)',
                  backgroundColor: 'var(--mantine-color-white)',
                  minWidth: 200,
                }}
              >
                <Icon vendor="twintwoo" name={currentTypeIcon.icon} style={{ width: 20, height: 20 }} />
                <Icon name="chevron-down" style={{ width: 20, height: 20 }} />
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
        </Group>

        <Divider my={0} />

        <Group gap={4} align="center" wrap="nowrap" style={{ minHeight: 40 }}>
          <Text size="sm" fw={600} style={{ flex: 1, fontSize: '16px', lineHeight: '18px' }}>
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
                  height: 40,
                  padding: '0 16px',
                  borderRadius: '4px',
                  border: '1px solid var(--mantine-color-gray-4)',
                  backgroundColor: 'var(--mantine-color-white)',
                  minWidth: 200,
                  opacity: isSizeDisabled ? 0.5 : 1,
                }}
              >
                <Text size="sm" fw={400} style={{ fontSize: '16px' }}>
                  {isSizeDisabled ? 'M' : modalInfo.sizeIcon[0].toUpperCase()}
                </Text>
                <Icon name="chevron-down" style={{ width: 20, height: 20 }} />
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
        </Group>
      </Stack>
    </Stack>
  )
}

export default StyleIconWidget
