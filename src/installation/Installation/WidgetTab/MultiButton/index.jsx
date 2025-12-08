import React, { useEffect, useState } from 'react'
import { Text, Stack, Button, Menu, Group, ActionIcon } from '@mantine/core'
import { useTranslation } from 'react-i18next'
import { useClickOutside } from '@mantine/hooks'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import Icon from '@/components/icon'
import ItemButton from './ItemButton'

const SortableItem = ({
  id,
  field,
  index,
  fields,
  transformedOptions,
  setFormValues,
  setErrorsForm,
  translate,
  buttonsData,
  errorsForm,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div ref={setNodeRef} style={style}>
      <ItemButton
        setFormValues={setFormValues}
        multiButtons={fields}
        setErrorsForm={setErrorsForm}
        button={field}
        options={transformedOptions}
        translate={translate}
        index={index}
        buttonsData={buttonsData}
        errorsForm={errorsForm}
        dragHandleProps={{ ...attributes, ...listeners }}
      />
    </div>
  )
}

const DraggableFieldList = ({
  multiButtons,
  setFormValues,
  setErrorsForm,
  translate,
  buttonsData,
  errorsForm,
  transformedOptions,
}) => {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragEnd = event => {
    const { active, over } = event

    if (over && active.id !== over.id) {
      const oldIndex = multiButtons.findIndex(item => item.name === active.id)
      const newIndex = multiButtons.findIndex(item => item.name === over.id)

      const newMultiButtons = arrayMove(multiButtons, oldIndex, newIndex)
      setFormValues(newMultiButtons, 'multiButtons')
    }
  }

  const items = multiButtons.map(button => button.name)

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={items} strategy={verticalListSortingStrategy}>
        <Stack gap="md">
          {multiButtons.map((field, index) => (
            <SortableItem
              key={field.name}
              id={field.name}
              field={field}
              index={index}
              fields={multiButtons}
              transformedOptions={transformedOptions}
              setFormValues={setFormValues}
              setErrorsForm={setErrorsForm}
              translate={translate}
              buttonsData={buttonsData}
              errorsForm={errorsForm}
            />
          ))}
        </Stack>
      </SortableContext>
    </DndContext>
  )
}

const MultiButton = ({
  setFormValues,
  modalInfo,
  setErrorsForm,
  errorsForm,
  buttonsData,
  multiButtonRef,
}) => {
  const { t: translate } = useTranslation()
  const [options, setOptions] = useState({})
  const [opened, setOpened] = useState(false)
  const menuRef = useClickOutside(() => setOpened(false))

  useEffect(() => {
    let buttons = { ...buttonsData }
    const { multiButtons } = modalInfo

    multiButtons.forEach(button => {
      if (buttons[button.name]) {
        delete buttons[button.name]
      }
    })

    setOptions(buttons)
  }, [modalInfo.multiButtons, buttonsData])

  const { multiButtons } = modalInfo
  const transformedOptions = Object.values(options)

  const handleAddButton = (option = null) => {
    if (!option) {
      // Add chatbot by default
      setFormValues(
        [
          ...multiButtons,
          {
            name: 'chatbot',
            tooltip: translate('bot_export_modal.multibutton.bot_placeholder'),
          },
        ],
        'multiButtons'
      )
    } else {
      const linkObj = option.isLink ? { href: '' } : {}
      setFormValues(
        [
          ...multiButtons,
          {
            name: option.name,
            tooltip: option.tooltip,
            ...linkObj,
          },
        ],
        'multiButtons'
      )
      setOpened(false)
    }
  }

  return (
    <Stack gap="md" ref={multiButtonRef}>
      <Group justify="space-between" align="center">
        <Group gap="xs">
          <Text fw={700} size="xl" style={{ fontSize: '24px', lineHeight: '32px' }}>
            {translate('bot_export_modal.multibutton.multibutton')}
          </Text>
          <Text size="sm" c="dimmed" style={{ fontSize: '24px', lineHeight: '32px', color: '#868e96' }}>
            4 max
          </Text>
        </Group>

        {multiButtons.length < 4 && (
          <div>
            {multiButtons.length === 0 ? (
              <Button
                leftSection={<Icon name="plus" />}
                onClick={() => handleAddButton()}
                variant="outline"
                size="sm"
                styles={{
                  root: {
                    borderColor: '#000000',
                    height: '36px',
                    fontSize: '14px',
                    lineHeight: '16px',
                    letterSpacing: '0.14px',
                  }
                }}
              >
                {translate('bot_export_modal.multibutton.add_button')}
              </Button>
            ) : (
              <Menu opened={opened} onChange={setOpened} shadow="md">
                <Menu.Target>
                  <Button
                    leftSection={<Icon name="plus" />}
                    rightSection={<Icon name="chevron-down" />}
                    variant="outline"
                    size="sm"
                    styles={{
                      root: {
                        borderColor: '#000000',
                        height: '36px',
                        fontSize: '14px',
                        lineHeight: '16px',
                        letterSpacing: '0.14px',
                      }
                    }}
                  >
                    {translate('bot_export_modal.multibutton.add_button')}
                  </Button>
                </Menu.Target>

                <Menu.Dropdown>
                  {transformedOptions.map(option => (
                    <Menu.Item
                      key={option.title}
                      onClick={() => handleAddButton(option)}
                      leftSection={<Icon name={option.icon} vendor="twintwoo" />}
                    >
                      {option.title}
                    </Menu.Item>
                  ))}
                </Menu.Dropdown>
              </Menu>
            )}
          </div>
        )}
      </Group>

      <DraggableFieldList
        multiButtons={multiButtons}
        setFormValues={setFormValues}
        setErrorsForm={setErrorsForm}
        translate={translate}
        buttonsData={buttonsData}
        errorsForm={errorsForm}
        transformedOptions={transformedOptions}
      />
    </Stack>
  )
}

export default MultiButton
