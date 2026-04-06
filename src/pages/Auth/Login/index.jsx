import { useAuthContext } from "@/context/Auth"
import { Button, Col, Form, Input, message, Row, Typography } from "antd"
import React, { useState } from "react"
import { useNavigate } from "react-router-dom"

const { Title } = Typography

const initialState = {  
  email: "",
  password: ""  
}

const Login = () => {
  const {setIsAuth, setUser} = useAuthContext()
  const [state , setState] = useState(initialState)
  const [isProcessing , setIsProcessing] = useState(false)
  const navigate = useNavigate()


  const handleChange = (e) => {
    setState({
      ...state,
      [e.target.name] : e.target.value
    })
  }

  const handleLogin = (e) => {
        let { email , password } = state
        if(!email){
          return message.error("Email is required")
        }
        if(!password){
          return message.error("Password is required")
        }

        setIsProcessing(true)

        const users = JSON.parse(localStorage.getItem("users")) || []
        const user = users.find((user) => user.email === email && user.password === password)
        if(!user){
          setIsProcessing(false)
          return message.error("Invalid email or password")
        }

        localStorage.setItem("user", JSON.stringify(user))

        setIsAuth(true)
        setUser(user)

        setTimeout(() => {
          setIsProcessing(false)
          message.success("Login successful")
          navigate("/")
        }, 1000)
  }
        
  
    return (
            <div className="min-h-screen flex items-center justify-center bg-indigo-500 px-4">
            <div className="p-3 rounded-lg bg-white w-full max-w-md py-5">
              
              <Title level={2} className="text-center">
                Login
              </Title>

              <Form layout="vertical">
              <Row>
                <Col span={24} className="mt-5">
                  <Form.Item label="Email" name="email" required>
                    <Input
                      name="email"                      
                      placeholder="Email"
                      size="large"
                      type="email"
                      onChange={handleChange}
                    />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item label="Password" name="password" required>
                    <Input.Password
                      name="password"                      
                      placeholder="Password"
                      size="large"
                      type="password"
                      onChange={handleChange}
                    />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Button type="primary" loading={isProcessing} htmlType="submit" block size="large" onClick={handleLogin}>
                    Login
                  </Button>
                </Col>
              </Row>
            </Form>
            </div>
            </div>
    )

}

export default Login