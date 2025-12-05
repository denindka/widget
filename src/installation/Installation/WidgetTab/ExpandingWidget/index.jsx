import React from 'react'
import { Toggle } from '../../../UI'

import './styles.scss'

const ExpandingWidget = ({ translate, modalInfo, setFormValues, label, dispatch }) => {
  return (
    <div className="expanding-widget-container">
      <h4>{label}</h4>
      <div className="col-item">
        <div className="bordered">
          <span className="label">
            {translate('bot_export_modal.timing_for_widget_auto_opening')}
          </span>
          <div className="container-input">
            <input
              pattern="[0-9]*"
              onChange={e => {
                if (e.target.validity.valid && e.target.value <= 100) {
                  setFormValues(e.target.value, 'widgetAutoOpening')
                }
              }}
              // onBlur={e => {
              //   if (!Number(e.target.value)) {
              //     setFormValues(1, 'sideIndent')
              //   }
              // }}
              value={modalInfo.widgetAutoOpening}
              type="text"
            />
            <span style={{ right: 10 }} className="placeholder">
              s
            </span>
          </div>
        </div>
      </div>

      <div className="col-item">
        <div className="bordered toogler">
          <span className="label">
            {translate('bot_export_modal.auto_opening_mobile')}
            <span className="mobile">mobile</span>
          </span>
          <Toggle
            active={modalInfo.isAutoOpening}
            onChange={value => setFormValues(value, 'isAutoOpening')}
          />

        </div>
      </div>

      <div className="col-item">
        <div className="bordered">
          <span className="label">
            {translate('bot_export_modal.auto_opening_size')}
            <span className="mobile">mobile</span>
          </span>
          <div className="container-input">
            <input
              pattern="[0-9]*"
              onChange={e => {
                if (e.target.validity.valid && e.target.value <= 1000) {
                  setFormValues(e.target.value, 'autoSizeMobile')
                }
              }}
              onBlur={e => {
                if (e.target.value > 100 || e.target.value < 50) {
                  setFormValues(100, 'autoSizeMobile')
                }
              }}
              value={modalInfo.autoSizeMobile}
              type="text"
            />
            <span style={{ right: 10 }} className="placeholder">
              %
            </span>
          </div>
        </div>
      </div>

      <div className="col-item">
        <div className="bordered toogler">
          <span className="label">
            {translate('bot_export_modal.indents_at_chatbot_window_mobile')}
            <span className="mobile">mobile</span>
          </span>
          <Toggle
            active={modalInfo.isIndentMobile}
            onChange={value => setFormValues(value, 'isIndentMobile')}
          />
        </div>
      </div>
    </div>
  )
}

export default ExpandingWidget
