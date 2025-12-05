import React, { useState, useRef, useEffect } from 'react'

import Icon from '@/components/icon'

import './styles.scss'

const ItemButton = ({
  translate,
  button,
  options,
  multiButtons,
  setFormValues,
  index,
  errorsForm,
  buttonsData,
  setErrorsForm,
}) => {
  const buttonData = buttonsData[button.name]

  const [isShowMultiButtonSelect, setIsShowMultiButtonSelect] = useState(false)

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
    <div className="row-widget">
      <div className="draggable-icon-container">
        <Icon className="draggable-icon" name="icon-drag" vendor="twintwoo" />
      </div>

      <div className="inputs">
        <div className="container-input">
          <div
            className={`select ${button.name === 'chatbot' && 'select-disabled'}`}
            ref={selectRef}
            onClick={() => {
              if (button.name !== 'chatbot') {
                setIsShowMultiButtonSelect(true)
              }
            }}
          >
            <div className="select-container">
              <Icon name={buttonData.icon} vendor="twintwoo" />
              <span className="size">{buttonData.title}</span>
            </div>
            {button.name !== 'chatbot' && <Icon name="chevron-down" className="chevron-down" />}
            {isShowMultiButtonSelect && (
              <div className="options">
                {options.length &&
                  options.map(option => {
                    return (
                      <div
                        className="option"
                        key={option.title}
                        onClick={() => {
                          if (buttonsData[option.name].isLink) {
                            onChange(option.name, 'name', option.tooltip, true)
                          } else {
                            onChange(option.name, 'name', option.tooltip)
                          }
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
        </div>

        <div className="right-part-inputs">
          <div className="container-input">
            <div>
              <label htmlFor="">{translate('editor_module.node_details.form.placeholder')}</label>
            </div>
            <div className="input-details">
              <div>
                <input
                  type="text"
                  defaultValue={button.tooltip}
                  className={`${errorsForm[button.name]?.tooltip ? 'error-input' : ''}`}
                  onChange={e => {
                    onChange(e.target.value, 'tooltip')
                    validateField(e.target.value, button.name, 'tooltip')
                  }}
                />

                {errorsForm[button.name]?.tooltip && (
                  <div className="error">{errorsForm[button.name].tooltip}</div>
                )}
              </div>
            </div>
          </div>
          {buttonData.isLink && (
            <div className="container-input">
              <div>
                <label htmlFor="">{translate('editor_module.node_details.action.link')}</label>
              </div>
              <div className="input-details">
                <div>
                  <input
                    type="text"
                    defaultValue={button.href}
                    className={`${errorsForm[button.name]?.href ? 'error-input' : ''}`}
                    onChange={e => {
                      onChange(e.target.value, 'href')

                      validateField(e.target.value, button.name, 'href')
                    }}
                  />
                  {errorsForm[button.name]?.href && (
                    <div className="error">{errorsForm[button.name].href}</div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      {(button.name !== 'chatbot' || (button.name === 'chatbot' && multiButtons.length === 1)) && (
        <Icon className="delete-button" onClick={() => deleteMuliButton(index)} name="x" />
      )}
    </div>
  )
}

export default ItemButton
