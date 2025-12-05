import React, { useState, useEffect, useRef } from 'react'
import Icon from '@/components/icon'
import { Toggle } from '../../../UI'

import './styles.scss'

const getAnimationName = (value, translate) => {
  if (value === 'coin') {
    return translate('bot_export_modal.coin_animation_name')
  }

  return translate('bot_export_modal.circle_animation_name')
}

const AnimationWidget = ({ translate, modalInfo, setFormValues, label, avatar }) => {
  const [showTypeIcons, setShowTypeIcons] = useState(false)
  const [showSizeIcons, setShowSizeIcons] = useState(false)

  const typeIconRef = useRef(null)
  const sizeIconRef = useRef(null)

  const handleOutsideClick = e => {
    if (typeIconRef.current && !typeIconRef.current.contains(e.target)) {
      setShowTypeIcons(false)
    }

    if (sizeIconRef.current && !sizeIconRef.current.contains(e.target)) {
      setShowSizeIcons(false)
    }
  }

  useEffect(() => {
    document.addEventListener('click', handleOutsideClick)

    return () => {
      document.removeEventListener('click', handleOutsideClick)
    }
  }, [])

  return (
    <div className="animation-widget-container">
      <h4>{label}</h4>

      <div className="col-item">
        <div className="bordered toogler">
          <span className="label">{translate('bot_export_modal.icon_avatar_animation')}</span>
          <Toggle
            active={modalInfo.isIconAnimation}
            onChange={value => setFormValues(value, 'isIconAnimation')}
          />
          <div className="help-popup-container">
          </div>
        </div>
      </div>

      <div className="col-item">
        <div className="bordered">
          <span className="label">{translate('bot_export_modal.animation_type')}</span>
          <div className="size-icon" ref={sizeIconRef}>
            <div
              onClick={() => {
                if (!modalInfo.isIconAnimation) return
                setShowSizeIcons(true)
              }}
            >
              <div className={`select ${!modalInfo.isIconAnimation && 'select-disabled'}`}>
                <span className="size">{getAnimationName(modalInfo.animationType, translate)}</span>
                <Icon name="chevron-down" className="chevron-down" />
              </div>
            </div>

            {showSizeIcons && (
              <div className="popup-icons-container">
                <div
                  onClick={() => {
                    setShowSizeIcons(false)
                    setFormValues('coin', 'animationType')
                  }}
                >
                  <div className="type-icon type-icon-animation">
                    <div className="circle animation-coin">
                      <Icon className="icon" name="icon_animation_chat" vendor="twintwoo" />

                      <div className="img-container">
                        <Icon className="img" name="icon_animation" vendor="twintwoo" />
                        {/* <img
                          className="img"
                          src="https://images.unsplash.com/photo-1612151855475-877969f4a6cc?ixid=MnwxMjA3fDB8MHxzZWFyY2h8MXx8aGQlMjBpbWFnZXxlbnwwfHwwfHw%3D&ixlib=rb-1.2.1&w=1000&q=80"
                          alt=""
                        /> */}
                      </div>
                      <div className="circle-animation"></div>
                    </div>
                  </div>
                  <span className="animation-name">
                    {translate('bot_export_modal.coin_animation_name')}
                  </span>
                </div>

                <div
                  onClick={() => {
                    setShowSizeIcons(false)
                    setFormValues('full_circle', 'animationType')
                  }}
                >
                  <div className="type-icon type-icon-animation">
                    <div className="circle animation-circle">
                      <Icon className="icon" name="icon_animation_chat" vendor="twintwoo" />

                      <div className="img-container">
                        <Icon className="img" name="icon_animation" vendor="twintwoo" />
                        {/* <img className="img" src={avatar} alt="" /> */}
                      </div>
                      <div className="circle-animation"></div>
                    </div>
                  </div>
                  <span className="animation-name">
                    {translate('bot_export_modal.circle_animation_name')}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="col-item">
        <div className="bordered toogler">
          <span className="label">{translate('bot_export_modal.ripple')}</span>
          <Toggle active={modalInfo.isRipple} onChange={value => setFormValues(value, 'isRipple')} />
          <div className="help-popup-container">
          </div>
        </div>
      </div>

      {/* <div className="col-item">
        <div className="bordered">
          <span className="label">{translate('bot_export_modal.delay')}</span>
          <div className="container-input">
            <input
              // disabled={!modalInfo.isRipple && !modalInfo.isIconAnimation}
              disabled
              pattern="[0-9]*"
              onChange={e => {
                if (e.target.validity.valid && e.target.value <= 100) {
                  setFormValues(e.target.value, 'delayAnimation')
                }
              }}
              onBlur={e => {
                if (!Number(e.target.value)) {
                  setFormValues(5, 'delayAnimation')
                }
              }}
              value={modalInfo.delayAnimation}
              type="text"
            />
            <span style={{ right: 10 }} className="placeholder">
              s
            </span>
          </div>
        </div>
      </div> */}
    </div>
  )
}

export default AnimationWidget
