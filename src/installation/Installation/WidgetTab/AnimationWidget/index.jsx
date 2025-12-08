import React, { useState } from 'react'
import { Text, Stack, Menu, Group, Switch, Divider } from '@mantine/core'
import { useTranslation } from 'react-i18next'
import Icon from '@/components/icon'

import './animations.scss'

const getAnimationName = (value, t) => {
  if (value === 'coin') {
    return t('bot_export_modal.coin_animation_name')
  }

  return t('bot_export_modal.circle_animation_name')
}

const AnimationWidget = ({ modalInfo, setFormValues, label, avatar }) => {
  const { t } = useTranslation()
  const [opened, setOpened] = useState(false)

  return (
    <Stack gap={16}>
      <Text fw={700} style={{ fontSize: '20px', lineHeight: '24px' }}>
        {label}
      </Text>

      <Stack gap={16}>
        <Group gap={4} align="center" wrap="nowrap" style={{ minHeight: 40 }}>
          <Text size="sm" fw={600} style={{ flex: 1, fontSize: '16px', lineHeight: '18px' }}>
            {t('bot_export_modal.icon_avatar_animation')}
          </Text>
          <Switch
            checked={modalInfo.isIconAnimation}
            onChange={(e) => setFormValues(e.target.checked, 'isIconAnimation')}
          />
        </Group>

        <Divider my={0} />

        <Group gap={4} align="center" wrap="nowrap" style={{ minHeight: 40 }}>
          <Text size="sm" fw={600} style={{ flex: 1, fontSize: '16px', lineHeight: '18px' }}>
            {t('bot_export_modal.animation_type')}
          </Text>
          <Menu
            shadow="md"
            width={200}
            opened={opened}
            onChange={setOpened}
            disabled={!modalInfo.isIconAnimation}
          >
            <Menu.Target>
              <Group
                gap="xs"
                style={{
                  cursor: modalInfo.isIconAnimation ? 'pointer' : 'not-allowed',
                  height: 40,
                  padding: '0 16px',
                  borderRadius: '4px',
                  border: '1px solid var(--mantine-color-gray-4)',
                  backgroundColor: 'var(--mantine-color-white)',
                  minWidth: 200,
                  opacity: modalInfo.isIconAnimation ? 1 : 0.5,
                }}
              >
                <Text size="sm" fw={400} style={{ fontSize: '16px' }}>
                  {getAnimationName(modalInfo.animationType, t)}
                </Text>
                <Icon name="chevron-down" className="chevron-down" style={{ width: 20, height: 20 }} />
              </Group>
            </Menu.Target>

            {modalInfo.isIconAnimation && (
              <Menu.Dropdown>
                <Menu.Item
                  onClick={() => {
                    setOpened(false)
                    setFormValues('coin', 'animationType')
                  }}
                >
                  <Group gap="md">
                    <div className="type-icon type-icon-animation">
                      <div className="circle animation-coin">
                        <Icon className="icon" name="icon_animation_chat" vendor="twintwoo" />
                        <div className="img-container">
                          <Icon className="img" name="icon_animation" vendor="twintwoo" />
                        </div>
                        <div className="circle-animation"></div>
                      </div>
                    </div>
                    <Text size="sm">{t('bot_export_modal.coin_animation_name')}</Text>
                  </Group>
                </Menu.Item>

                <Menu.Item
                  onClick={() => {
                    setOpened(false)
                    setFormValues('full_circle', 'animationType')
                  }}
                >
                  <Group gap="md">
                    <div className="type-icon type-icon-animation">
                      <div className="circle animation-circle">
                        <Icon className="icon" name="icon_animation_chat" vendor="twintwoo" />
                        <div className="img-container">
                          <Icon className="img" name="icon_animation" vendor="twintwoo" />
                        </div>
                        <div className="circle-animation"></div>
                      </div>
                    </div>
                    <Text size="sm">{t('bot_export_modal.circle_animation_name')}</Text>
                  </Group>
                </Menu.Item>
              </Menu.Dropdown>
            )}
          </Menu>
        </Group>

        <Divider my={0} />

        <Group gap={4} align="center" wrap="nowrap" style={{ minHeight: 40 }}>
          <Text size="sm" fw={600} style={{ flex: 1, fontSize: '16px', lineHeight: '18px' }}>
            {t('bot_export_modal.ripple')}
          </Text>
          <Switch
            checked={modalInfo.isRipple}
            onChange={(e) => setFormValues(e.target.checked, 'isRipple')}
          />
        </Group>
      </Stack>
    </Stack>
  )
}

export default AnimationWidget
