import React, { useState } from 'react'
import { Group, Stack, TextInput, Menu, ActionIcon, Text } from '@mantine/core'
import { useTranslation } from 'react-i18next'
import { useClickOutside } from '@mantine/hooks'
import Icon from '@/components/icon'

const ItemButton = ({
  button,
  options,
  multiButtons,
  setFormValues,
  index,
  errorsForm,
  buttonsData,
  setErrorsForm,
  dragHandleProps,
}) => {
  const { t: translate } = useTranslation()
  const buttonData = buttonsData[button.name]
  const [opened, setOpened] = useState(false)
  const menuRef = useClickOutside(() => setOpened(false))

  const deleteMuliButton = index => {
    let newMultiButtons = multiButtons.filter((button, i) => index !== i)

    setFormValues(newMultiButtons, 'multiButtons')
  }

  const onChange = (value, key, tooltip, isLink) => {
    let newMultiButtons = [...multiButtons]
    let currentButton = { ...multiButtons[index] }

    if (tooltip) {
      currentButton.tooltip = tooltip
    }

    if (isLink) {
      currentButton.href = ''
    }

    currentButton[key] = value
    newMultiButtons[index] = currentButton

    setFormValues(newMultiButtons, 'multiButtons')
  }

  const validateField = (value, buttonName, name) => {
    let newObjErrors = { ...errorsForm }

    if (value && newObjErrors[buttonName]) {
      delete newObjErrors[buttonName][name]
    }

    setErrorsForm(newObjErrors)
  }

  return (
    <Group align="flex-start" gap="md" wrap="nowrap">
      {/* Drag Handle */}
      <ActionIcon
        variant="subtle"
        size="lg"
        style={{ cursor: 'grab' }}
        {...dragHandleProps}
      >
        <Icon name="icon-drag" vendor="twintwoo" />
      </ActionIcon>

      {/* Inputs */}
      <Stack gap="xs" style={{ flex: 1 }}>
        {/* Button Type Selector */}
        <div ref={menuRef}>
          {button.name === 'chatbot' ? (
            <Group gap="xs" p="xs" style={{ border: '1px solid #e6ecf0', borderRadius: '4px' }}>
              <Icon name={buttonData.icon} vendor="twintwoo" />
              <Text size="sm">{buttonData.title}</Text>
            </Group>
          ) : (
            <Menu opened={opened} onChange={setOpened} shadow="md">
              <Menu.Target>
                <Group
                  gap="xs"
                  p="xs"
                  style={{
                    cursor: 'pointer',
                    border: '1px solid #e6ecf0',
                    borderRadius: '4px',
                  }}
                >
                  <Icon name={buttonData.icon} vendor="twintwoo" />
                  <Text size="sm">{buttonData.title}</Text>
                  <Icon name="chevron-down" />
                </Group>
              </Menu.Target>

              <Menu.Dropdown>
                {options.map(option => (
                  <Menu.Item
                    key={option.title}
                    onClick={() => {
                      if (buttonsData[option.name].isLink) {
                        onChange(option.name, 'name', option.tooltip, true)
                      } else {
                        onChange(option.name, 'name', option.tooltip)
                      }
                      setOpened(false)
                    }}
                    leftSection={<Icon name={option.icon} vendor="twintwoo" />}
                  >
                    {option.title}
                  </Menu.Item>
                ))}
              </Menu.Dropdown>
            </Menu>
          )}
        </div>

        {/* Tooltip Input */}
        <TextInput
          label={translate('editor_module.node_details.form.placeholder')}
          value={button.tooltip || ''}
          error={errorsForm[button.name]?.tooltip}
          onChange={e => {
            onChange(e.target.value, 'tooltip')
            validateField(e.target.value, button.name, 'tooltip')
          }}
        />

        {/* Link Input */}
        {buttonData.isLink && (
          <TextInput
            label={translate('editor_module.node_details.action.link')}
            value={button.href || ''}
            error={errorsForm[button.name]?.href}
            onChange={e => {
              onChange(e.target.value, 'href')
              validateField(e.target.value, button.name, 'href')
            }}
          />
        )}
      </Stack>

      {/* Delete Button */}
      {(button.name !== 'chatbot' || (button.name === 'chatbot' && multiButtons.length === 1)) && (
        <ActionIcon
          variant="subtle"
          color="red"
          onClick={() => deleteMuliButton(index)}
        >
          <Icon name="x" />
        </ActionIcon>
      )}
    </Group>
  )
}

export default ItemButton
