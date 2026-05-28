import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AppRouter } from './routes/AppRouter'
import { checkAuth } from './store/slices/authSlice'

function App() {
  const dispatch = useDispatch()
  const { isLoading } = useSelector((state) => state.auth)

  useEffect(() => {
    dispatch(checkAuth())
  }, [dispatch])

  if (isLoading) {
    return (
      <div className="loader-global">
        <div className="loader-spinner"></div>
      </div>
    )
  }

  return <AppRouter />
}

export default App