import { Button, Col, Form, Input, message, Row, Typography } from "antd"
import React, { useState } from "react"
import { useNavigate } from "react-router-dom"

const { Title } = Typography

const initialState = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: ""
}

const Register = () => {
  const [state , setState] = useState(initialState)
  const [isProcessing , setIsProcessing] = useState(false)
  const navigate = useNavigate()


  const handleChange = (e) => {
    setState({
      ...state,
      [e.target.name] : e.target.value
    })
  }

  const handleRegister = (e) => {
        let { fullName , email , password , confirmPassword } = state
        fullName = fullName.trim()
        if(fullName.length < 3){
          return message.error("Full Name must be at least 3 characters")
        }
        if(!email){
          return message.error("Email is required")
        }
        if(!password){
          return message.error("Password is required")
        }
        if(password !== confirmPassword){
          return message.error("Password and Confirm Password must be same")
        }

        setIsProcessing(true)

        const id = Math.random().toString(36).slice(2) + Date.now().toString(36).slice(2)
        const user = {
          id,
          fullName,
          email,
          password,
          createdAt : new Date().getTime(),
          status : "Padding"
        }
        const users = JSON.parse(localStorage.getItem("users")) || []
         
        const isUserExist = users.some((user) => user.email === email)
        if(isUserExist){
          setIsProcessing(false)
          return message.error("User already exists")
        } 

        users.push(user)
        localStorage.setItem("users" , JSON.stringify(users))
        
        setTimeout(() => {
          setIsProcessing(false)
          message.success("Registration successful")
          navigate("/auth/login")          
        }, 1000)
        
  }
    return (
            <div className="min-h-screen flex items-center justify-center bg-indigo-500 px-4">
            <div className="p-3 rounded-lg bg-white w-full max-w-md py-5">
              
              <Title level={2} className="text-center">
                Register
              </Title>

              <Form layout="vertical">
              <Row>
                <Col span={24} className="mt-5">
                  <Form.Item label="Full Name" name="fullName" required>
                    <Input
                      name="fullName"                    
                      placeholder="Full Name"
                      size="large"
                      type="text"
                      onChange={handleChange}
                    />
                  </Form.Item>
                </Col>
                <Col span={24}>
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
                  <Form.Item label="Confirm Password" name="confirmPassword" required>
                    <Input.Password
                      name="confirmPassword"                      
                      placeholder="Confirm Password"
                      size="large"
                      type="password"
                      onChange={handleChange}
                    />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Button type="primary" loading={isProcessing} htmlType="submit" block size="large" onClick={handleRegister}>
                    Register
                  </Button>
                </Col>
              </Row>
            </Form>
            </div>
            </div>
    )

}

export default Register