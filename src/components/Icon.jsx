
import * as FeatherIcons from 'react-feather'
import { pascalCase } from 'change-case'

const twIcons = import.meta.glob('../assets/twintwoo-icons/**/*.svg', { as: 'raw', eager: true })

const Icon = ({ vendor = 'feather', name, className = '', ...rest }) => {
  const classes = `rui-icon ${className}`.trim()

  if (vendor === 'twintwoo') {
    const key = Object.keys(twIcons).find(path => path.endsWith(`/${name}.svg`))
    const svg = key ? twIcons[key] : null
    if (!svg) return null
    return <span className={classes} {...rest} dangerouslySetInnerHTML={{ __html: svg }} />
  }

  const pascalName = pascalCase(name)
  const Feather = FeatherIcons[pascalName] || FeatherIcons.AlertCircle
  return <Feather className={classes} strokeWidth="1.5" {...rest} />
}

export default Icon
