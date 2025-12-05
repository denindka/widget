let getElemDistance = elem => {
  var location = 0
  if (elem.offsetParent) {
    do {
      location += elem.offsetTop
      elem = elem.offsetParent
    } while (elem)
  }
  return location >= 0 ? location : 0
}

export const scrollToTop = elem => {
  const top = getElemDistance(elem)

  document.querySelector('.modal-content').scroll({
    top: top,
    behavior: 'smooth',
  })
}

export const copyToClipboard = value => {
  const dummy = document.createElement('textarea')
  document.body.appendChild(dummy)
  dummy.value = value
  dummy.select()
  document.execCommand('copy')
  document.body.removeChild(dummy)
}

export const isValidAliasLength = value => {
  const pattern = /^[a-z0-9-]+$/i
  const pattern2 = /[-*]/
  const pattern3 = /([--])\1/

  return (
    value &&
    value.length >= 4 &&
    pattern.test(value) &&
    !pattern2.test(value[0]) &&
    !pattern3.test(value)
  )
}

export const downloadQrCode = (qrFileName, imageFormat, qrRef) => {
  let url
  if (imageFormat === 'svg') {
    // @ts-ignore
    const svg = qrRef?.current?.querySelector('svg')
    let data = new XMLSerializer().serializeToString(svg)
    let svgBlob = new Blob([data], { type: 'image/svg+xml;charset=utf-8' })
    url = URL.createObjectURL(svgBlob)
  } else {
    // @ts-ignore
    let canvas = qrRef?.current?.querySelector('canvas')
    url = canvas.toDataURL('image/png')
  }
  let link = document.createElement('a')
  link.href = url
  link.download = qrFileName
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
