import React from 'react'

export const Select = ({ options = [], defaultValue, defaultLabel, onChange }) => {
  const value = defaultValue || defaultLabel || (options[0] && options[0].value)

  return (
    <select
      className="simple-select"
      value={value}
      onChange={e => onChange && onChange({ value: e.target.value, label: e.target.value })}
    >
      {options.map(opt => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  )
}

export const Toggle = ({ active = true, onChange }) => {
  return (
    <label className="simple-toggle">
      <input type="checkbox" checked={active} onChange={() => onChange && onChange(!active)} />
      <span className="slider" />
    </label>
  )
}
