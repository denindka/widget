import React from 'react'

const ColorPicker = ({ activeColor = '#2A65FF', onChange, id }) => {
  return (
    <input
      id={id}
      type="color"
      value={activeColor}
      onChange={e => onChange && onChange({ hex: e.target.value })}
      className="color-picker"
    />
  )
}

export default ColorPicker
