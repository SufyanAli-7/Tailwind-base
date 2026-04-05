import "./App.css"
import Routes from '@/pages/Routes'
import { ConfigProvider } from "antd"

const App = () => {
  return (

    <ConfigProvider theme={{ components: { Button: { controlOutlineWidth : 0}}}}>       
    <Routes />
    </ConfigProvider>
  )
}

export default App