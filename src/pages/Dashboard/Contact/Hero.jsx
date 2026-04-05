import { Col, Row, Typography } from "antd"

const { Title, Paragraph } = Typography
const Hero = () => {
  return (
    <main>
        <div className="container px-6 md:px-16 lg:px-24 xl:px-32 mx-auto">
          <Row>
            <Col span={24}>
              <Title className="text-5xl font-bold ">
                Welcome to My Contact Page
              </Title>
              <Paragraph className="text-lg  mt-4">
                I'm a passionate developer specializing in frontend development. Explore my projects and skills below.
              </Paragraph>
            </Col>
          </Row>
        </div>
    </main>
  )
}

export default Hero