import React from 'react'

import { Select } from '../../../UI'

import './styles.scss'

const options = translate => [
  { value: 'mobile', label: translate('bot_export_modal.display_widget_mobile') },
  { value: 'desktop', label: translate('bot_export_modal.display_widget_desktop') },
  { value: 'all', label: translate('bot_export_modal.display_widget_any') },
]

const getDefaultLabel = (value, translate) => {
  if (value === 'mobile') {
    return translate('bot_export_modal.display_widget_mobile')
  }

  if (value === 'desktop') {
    return translate('bot_export_modal.display_widget_desktop')
  }

  if (value === 'all') {
    return translate('bot_export_modal.display_widget_any')
  }
}

const DisplayWidget = ({ translate, setFormValues, modalInfo }) => {
  return (
    <div className="col-item display-widget-container">
      <label htmlFor="">{translate('bot_export_modal.display_widget_label')}</label>
      <div className="select-container">
        <Select
          options={options(translate)}
          defaultValue={modalInfo.device}
          defaultLabel={getDefaultLabel(modalInfo.device, translate)}
          onChange={e => {
            setFormValues(e.value, 'device')
          }}
        />
      </div>
    </div>
  )
}

export default DisplayWidget
