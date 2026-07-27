import React, { useRef, useState } from "react";
// @ts-ignore
import "../assets/styles/Contact.scss";
import emailjs from "@emailjs/browser";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import SendIcon from "@mui/icons-material/Send";
import TextField from "@mui/material/TextField";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [nameError, setNameError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [messageError, setMessageError] = useState(false);

  const [loading, setLoading] = useState(false);

  const form = useRef<HTMLFormElement>(null);

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const isNameEmpty = name.trim() === "";
    const isEmailEmpty = email.trim() === "";
    const isMessageEmpty = message.trim() === "";

    setNameError(isNameEmpty);
    setEmailError(isEmailEmpty);
    setMessageError(isMessageEmpty);

    if (isNameEmpty || isEmailEmpty || isMessageEmpty) {
      return;
    }

    setLoading(true);

    const templateParams = {
      name,
      email,
      message,
    };

    emailjs
      .send(
        "service_44t676q",
        "template_mu6s3pn",
        templateParams,
        "6OFV9elRXPe-jrZLN"
      )
      .then(() => {
        alert("Message sent successfully!");

        setName("");
        setEmail("");
        setMessage("");

        setNameError(false);
        setEmailError(false);
        setMessageError(false);
      })
      .catch((error) => {
        console.error(error);
        alert("Failed to send message. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div id="contact">
      <div className="items-container">
        <div className="contact_wrapper">
          <h1>Contact Me</h1>

          <p>
            Have a project in mind or an exciting opportunity? I'd love to hear
            from you. Feel free to send me a message.
          </p>

          <Box
            ref={form}
            component="form"
            noValidate
            autoComplete="off"
            className="contact-form"
            onSubmit={sendEmail}
          >
            <div className="form-flex">
              <TextField
                required
                fullWidth
                label="Your Name"
                placeholder="What's your name?"
                value={name}
                onChange={(e) => setName(e.target.value)}
                error={nameError}
                InputLabelProps={{
                  shrink: undefined,
                }}
                helperText={nameError ? "Please enter your name." : ""}
              />

              <TextField
                required
                fullWidth
                label="Email / Phone"
                placeholder="How can I reach you?"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={emailError}
                InputLabelProps={{
                  shrink: undefined,
                }}
                helperText={
                  emailError
                    ? "Please enter your email or phone number."
                    : ""
                }
              />
            </div>

            <TextField
              required
              fullWidth
              multiline
              rows={8}
              label="Message"
              placeholder="Write your message here..."
              className="body-form"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              error={messageError}
              InputLabelProps={{
                shrink: undefined,
              }}
              helperText={messageError ? "Please enter your message." : ""}
            />

            <Button
              type="submit"
              variant="contained"
              endIcon={<SendIcon />}
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Message"}
            </Button>
          </Box>
        </div>
      </div>
    </div>
  );
}

export default Contact;