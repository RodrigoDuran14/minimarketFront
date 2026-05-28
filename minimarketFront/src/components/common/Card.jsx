import clsx from 'clsx'

export const Card = ({ children, title, value, className, onClick }) => {
  if (title && value) {
    // Tarjeta tipo métrica
    return (
      <div
        onClick={onClick}
        className={clsx(
          'card cursor-pointer transition-transform hover:scale-105',
          className
        )}
      >
        <h3 className="text-sm font-medium text-muted">{title}</h3>
        <p className="mt-2 text-2xl font-semibold text-primary">{value}</p>
      </div>
    )
  }
  // Tarjeta genérica
  return (
    <div className={clsx('card', className)}>
      {children}
    </div>
  )
}