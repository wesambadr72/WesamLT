function LinkButton({ href, label, icon, iconClassName = 'mr-2' }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn`}
    >
      {icon && <span className={iconClassName}>{icon}</span>}
      {label}
    </a>
  )
}

export default LinkButton