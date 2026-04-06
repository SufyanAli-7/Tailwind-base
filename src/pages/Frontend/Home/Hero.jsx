import { Button, Col, Row, Typography } from "antd"
import React from "react"

const { Title, Paragraph } = Typography


const Hero = () => {
   
  const [user, setUser] = React.useState({})

  React.useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"))
    if(user){
      setUser(user)
    }
    console.log(user)
  }, [])

  return (
    <main>
      <div className="container px-6 md:px-16 lg:px-24 xl:px-32 mx-auto">
        <Row>
          <Col span={24}>
            <Title className="text-5xl font-bold ">
              Welcome to <span className="text-red-600">{user?.fullName || "My Portfolio"}</span>
            </Title>
            <Paragraph className="text-lg  mt-4">
              I'm a passionate developer specializing in frontend development. Explore my projects and skills below.
            </Paragraph>
            <Button type="primary" size="large" className="mt-6">
              View My Work
            </Button>            
          </Col>
        </Row>
      </div>
    </main>
  )
}

export default Hero