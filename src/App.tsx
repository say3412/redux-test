import { Provider } from 'react-redux'
import './App.css'
import { store } from './store'
import User from './User'
import Counter from './Counter'

function App() {
  return (
    <Provider store={store}>
      <User />
      <Counter />
    </Provider>
  )
}

export default App
