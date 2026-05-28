import clsx from 'clsx'

export const Loader = ({ fullScreen = false }) => {
  if (fullScreen) {
    return (
      <div className="loader-global">
        <div className="loader-spinner"></div>
      </div>
    )
  }
  return <div className="loader-spinner h-6 w-6 border-2"></div>
}