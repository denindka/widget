import React, { useEffect, useState, useRef } from 'react'

import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd'

import Icon from '@/components/icon'
import ItemButton from './ItemButton'

import './styles.scss'

const FieldList = ({
  fields,
  transformedOptions,
  setFormValues,
  setErrorsForm,
  translate,
  buttonsData,
  errorsForm,
}) => {
  return fields.map((field, index) => (
    <Draggable key={index} draggableId={field.name} index={index}>
      {(provided, snapshot) => (
        <div
          onMouseDown={e => e.currentTarget.focus()}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className="draggable-input-container"
        >
          <ItemButton
            setFormValues={setFormValues}
            multiButtons={fields}
            setErrorsForm={setErrorsForm}
            button={field}
            key={field.name}
            options={transformedOptions}
            translate={translate}
            index={index}
            buttonsData={buttonsData}
            errorsForm={errorsForm}
          />
        </div>
      )}
    </Draggable>
  ))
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
  const reorder = (list, startIndex, endIndex) => {
    const result = Array.from(list)
    const [removed] = result.splice(startIndex, 1)
    result.splice(endIndex, 0, removed)

    return result
  }

  const onDragEnd = result => {
    if (!result.destination) {
      return
    }

    if (result.destination.index === result.source.index) {
      return
    }

    const newMultiButtons = reorder(multiButtons, result.source.index, result.destination.index)

    setFormValues(newMultiButtons, 'multiButtons')
  }

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Droppable droppableId="list">
        {provided => (
          <div ref={provided.innerRef} {...provided.droppableProps}>
            {/* {multiButtons.map((field, index) => (
              <Draggable key={index} draggableId={field.name} index={index}>
                {(provided, snapshot) => (
                  <div
                    onMouseDown={e => e.currentTarget.focus()}
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    className="draggable-input-container"
                  >
                    <input
                      type="text"
                      value={multiButtons[0] && multiButtons[0].tooltip}
                      onChange={e => {
                        setFormValues(
                          [{ name: 'chatbot', tooltip: e.target.value }],
                          'multiButtons'
                        )
                      }}
                    />
                  </div>
                )}
              </Draggable>
            ))} */}
            <FieldList
              fields={multiButtons}
              transformedOptions={transformedOptions}
              setFormValues={setFormValues}
              setErrorsForm={setErrorsForm}
              translate={translate}
              buttonsData={buttonsData}
              errorsForm={errorsForm}
            />
          </div>
        )}
      </Droppable>
    </DragDropContext>
  )
}

const MultiButton = ({
  translate,
  setFormValues,
  modalInfo,
  setErrorsForm,
  errorsForm,
  buttonsData,
  multiButtonRef,
}) => {
  const [options, setOptions] = useState({})
  const [isShowMultiButtonSelect, setIsShowMultiButtonSelect] = useState(false)

  useEffect(() => {
    let buttons = { ...buttonsData }
    const { multiButtons } = modalInfo

    multiButtons.map(button => {
      if (buttons[button.name]) {
        delete buttons[button.name]
      }
    })

    setOptions(buttons)
  }, [modalInfo.multiButtons])

  const selectRef = useRef(false)

  const handleOutsideClick = e => {
    if (selectRef.current && !selectRef.current.contains(e.target)) {
      setIsShowMultiButtonSelect(false)
    }
  }

  useEffect(() => {
    document.addEventListener('click', handleOutsideClick)

    return () => {
      document.removeEventListener('click', handleOutsideClick)
    }
  }, [])

  const { multiButtons } = modalInfo

  const transformedOptions = Object.values(options)

  return (
    <div className="multi-button-container" ref={multiButtonRef}>
      <header>
        <h2>
          {translate('bot_export_modal.multibutton.multibutton')}{' '}
          <span className="item-max">4 max</span>
        </h2>
        {/* { name: 'chatbot', tooltip: t('bot_export_modal.multibutton.bot_placeholder') } */}
        {multiButtons.length < 4 && (
          <div className="row-widget">
            <div className="container-input">
              {multiButtons.length === 0 ? (
                <div
                  className="select add-button"
                  onClick={() => {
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
                  }}
                >
                  <div className="select-container">
                    <Icon name="plus" />
                    <span className="size">
                      {translate('bot_export_modal.multibutton.add_button')}
                    </span>

                    <span></span>
                  </div>
                </div>
              ) : (
                <div className="select add-button" ref={selectRef}>
                  <div
                    className="select-container"
                    onClick={() => {
                      setIsShowMultiButtonSelect(true)
                    }}
                  >
                    <Icon name="plus" />
                    <span className="size">
                      {translate('bot_export_modal.multibutton.add_button')}
                    </span>
                    <Icon name="chevron-down" className="chevron-down" />
                  </div>
                  {isShowMultiButtonSelect && (
                    <div className="options">
                      {transformedOptions.length &&
                        transformedOptions.map(option => {
                          return (
                            <div
                              className="option"
                              key={option.title}
                              onClick={() => {
                                let linkObj = {}

                                if (option.isLink) {
                                  linkObj = { href: '' }
                                }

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
                                setIsShowMultiButtonSelect(false)
                              }}
                            >
                              <Icon name={option.icon} vendor="twintwoo" />
                              <span>{option.title}</span>
                            </div>
                          )
                        })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="multi-buttons-container">
        <DraggableFieldList
          multiButtons={multiButtons}
          setFormValues={setFormValues}
          setErrorsForm={setErrorsForm}
          translate={translate}
          buttonsData={buttonsData}
          errorsForm={errorsForm}
          transformedOptions={transformedOptions}
        />
      </main>
    </div>
  )
}

export default MultiButton
