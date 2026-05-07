import { Provider } from 'react-redux'
import './App.css'
import Display from './Display'
import { store } from './store'

function App() {
  return (
    <Provider store={store}>
      <Display />
    </Provider>
  )
}

export default App
