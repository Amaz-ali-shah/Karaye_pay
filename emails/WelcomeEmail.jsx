import {
  Html, Body, Container, Text, Heading, Hr, Button, Section 
} from "@react-email/components";
import * as React from "react";

export const WelcomeEmail = ({ name, bike }) => (
  <Html>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>Welcome to the Team, {name}! 🏍️</Heading>
        <Text style={text}>
          Congratulations! Your <strong>{bike}</strong> is now registered on our platform. 
          You are now visible to passengers in Sukkur.
        </Text>
        <Section style={btnContainer}>
          <Button pX={12} pY={12} style={button} href="http://localhost:5173/rent-bike">
            View My Dashboard
          </Button>
        </Section>
        <Hr style={hr} />
        <Text style={footer}>Happy riding! - Your FYP App Team</Text>
      </Container>
    </Body>
  </Html>
);

// Styles
const main = { backgroundColor: "#f6f9fc", fontFamily: 'sans-serif' };
const container = { margin: "0 auto", padding: "20px 0 48px", width: "580px" };
const h1 = { color: "#333", fontSize: "24px", fontWeight: "bold" };
const text = { color: "#525f7f", fontSize: "16px", lineHeight: "24px" };
const button = { backgroundColor: "#000", borderRadius: "5px", color: "#fff", padding: "12px" };
const btnContainer = { textAlign: "center", margin: "20px 0" };
const hr = { borderColor: "#e6ebf1", margin: "20px 0" };
const footer = { color: "#8898aa", fontSize: "12px" };