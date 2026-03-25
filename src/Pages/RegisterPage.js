import React, { useState } from "react";
import { Button, TextField, Typography, Container, makeStyles } from "@material-ui/core";
import { CryptoState } from "../CryptoContext";
import { useHistory } from "react-router-dom";
import axios from "axios";

const useStyles = makeStyles({
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "80vh",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    maxWidth: "400px",
    gap: "20px",
    marginTop: "20px",
  },
  input: {
    "& label.Mui-focused": {
      color: "#EEBC1D",
    },
    "& .MuiOutlinedInput-root": {
      "& fieldset": {
        borderColor: "gray",
      },
      "&:hover fieldset": {
        borderColor: "white",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#EEBC1D",
      },
      color: "white",
    },
    "& .MuiInputLabel-root": {
      color: "gray",
    },
  },
  btn: {
    backgroundColor: "#EEBC1D",
    color: "black",
    fontWeight: 700,
    "&:hover": {
      backgroundColor: "gold",
    },
  },
  error: {
    color: "red",
    marginTop: "10px",
  },
});

const RegisterPage = () => {
  const classes = useStyles();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { setUser } = CryptoState();
  const history = useHistory();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const config = {
        headers: {
          "Content-type": "application/json",
        },
      };
      const { data } = await axios.post(
        "/api/users/register",
        { name, email, password },
        config
      );
      
      setUser(data);
      localStorage.setItem("userInfo", JSON.stringify(data));
      history.push("/");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <Container className={classes.container}>
      <Typography variant="h3" style={{ fontFamily: "Montserrat", fontWeight: "bold" }}>
        Register
      </Typography>
      {error && <Typography className={classes.error}>{error}</Typography>}
      <form className={classes.form} onSubmit={handleSubmit}>
        <TextField
          variant="outlined"
          type="text"
          label="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={classes.input}
          fullWidth
        />
        <TextField
          variant="outlined"
          type="email"
          label="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={classes.input}
          fullWidth
        />
        <TextField
          variant="outlined"
          type="password"
          label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={classes.input}
          fullWidth
        />
        <Button
          variant="contained"
          size="large"
          type="submit"
          className={classes.btn}
        >
          Register
        </Button>
      </form>
    </Container>
  );
};

export default RegisterPage;
