import React, { useEffect, useState } from "react";
import { Container, Typography, makeStyles, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@material-ui/core";
import { CryptoState } from "../CryptoContext";
import { useHistory } from "react-router-dom";
import axios from "axios";

const useStyles = makeStyles((theme) => ({
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "20px",
  },
  header: {
    fontFamily: "Montserrat",
    fontWeight: "bold",
    marginBottom: "20px",
  },
  row: {
    backgroundColor: "#16171a",
    "&:hover": {
      backgroundColor: "#131111",
    },
  },
}));

const WatchlistPage = () => {
  const classes = useStyles();
  const { user } = CryptoState();
  const history = useHistory();

  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    if (!user) {
      history.push("/login");
    } else {
      fetchWatchlist();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, history]);

  const fetchWatchlist = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.get("/api/portfolio/watchlist", config);
      setWatchlist(data);
    } catch (error) {
      console.log(error);
    }
  };

  const removeFromWatchlist = async (id) => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.delete(`/api/portfolio/watchlist/${id}`, config);
      fetchWatchlist();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Container className={classes.container}>
      <Typography variant="h3" className={classes.header} style={{ marginTop: 20 }}>My Watchlist</Typography>
      <TableContainer component={Paper} style={{ backgroundColor: "#1e1e1e", width: "70%", marginTop: 20 }}>
        <Table>
          <TableHead style={{ backgroundColor: "#EEBC1D" }}>
            <TableRow>
              {["Coin", "Action"].map((head) => (
                <TableCell style={{ color: "black", fontWeight: "700", fontFamily: "Montserrat" }} key={head}>
                  {head}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {watchlist.map((row) => (
              <TableRow className={classes.row} key={row._id}>
                <TableCell style={{ color: "white", cursor: "pointer", fontSize: 22 }} onClick={() => history.push(`/coins/${row.coinId}`)}>
                  {row.symbol.toUpperCase()}
                </TableCell>
                <TableCell>
                  <Button variant="contained" color="secondary" onClick={() => removeFromWatchlist(row.coinId)}>Remove</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default WatchlistPage;
