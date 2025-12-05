import React, { useEffect } from 'react'

const ClickOutside = ({ children, onSubmit, className, validate, data }) => {
  useEffect(() => {
    document.querySelector('body').addEventListener('click', onClickOutside, true)

    return () => {
      document.querySelector('body').removeEventListener('click', onClickOutside, true)
    }
  })

  const onClickOutside = e => {
    if (!e.target.closest(className)) {
      const isError = validate() || false

      if (isError) {
        e.stopPropagation()
        return
      }

      onSubmit(data)
    }
  }

  return <div>{children}</div>
}

export default ClickOutside

// ClickOutside.propTypes = {
//   text: PropTypes.string,

//   active: PropTypes.bool,

//   onClick: PropTypes.func,
// }

ClickOutside.defaultProps = {
  onSubmit: () => {},
  validate: () => false,
  className: '.some-class',
  data: {},
}
