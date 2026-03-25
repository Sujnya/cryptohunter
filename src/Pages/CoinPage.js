import { LinearProgress, makeStyles, Typography, Button, TextField } from "@material-ui/core";
import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import parse from "html-react-parser";
import CoinInfo from "../components/CoinInfo";
import { SingleCoin } from "../config/api";
import { numberWithCommas } from "../components/CoinsTable";
import { CryptoState } from "../CryptoContext";

const CoinPage = () => {
  const { id } = useParams();
  const [coin, setCoin] = useState();

  const { currency, symbol, user } = CryptoState();
  
  const [inWatchlist, setInWatchlist] = useState(false);
  const [showPortfolioForm, setShowPortfolioForm] = useState(false);
  const [amount, setAmount] = useState("");
  const [buyPrice, setBuyPrice] = useState("");

  const addToWatchlist = async () => {
    if (!user) return;
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.post("/api/portfolio/watchlist", { coinId: coin.id, symbol: coin.symbol }, config);
      alert("Added to watchlist!");
    } catch (error) {
      alert("Error or already in watchlist");
    }
  };

  const addToPortfolio = async () => {
    if (!user) return;
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.post("/api/portfolio", {
        coinId: coin.id,
        symbol: coin.symbol,
        amount: Number(amount),
        buyPrice: Number(buyPrice),
      }, config);
      alert("Added to portfolio!");
      setShowPortfolioForm(false);
    } catch (error) {
      alert("Error adding to portfolio");
    }
  };

  const fetchCoin = async () => {
    const { data } = await axios.get(SingleCoin(id));

    setCoin(data);
  };

  useEffect(() => {
    fetchCoin();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const useStyles = makeStyles((theme) => ({
    container: {
      display: "flex",
      [theme.breakpoints.down("md")]: {
        flexDirection: "column",
        alignItems: "center",
      },
    },
    sidebar: {
      width: "30%",
      [theme.breakpoints.down("md")]: {
        width: "100%",
      },
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      marginTop: 25,
      borderRight: "2px solid grey",
    },
    heading: {
      fontWeight: "bold",
      marginBottom: 20,
      fontFamily: "Montserrat",
    },
    description: {
      width: "100%",
      fontFamily: "Montserrat",
      padding: 25,
      paddingBottom: 15,
      paddingTop: 0,
      textAlign: "justify",
    },
    marketData: {
      alignSelf: "start",
      padding: 25,
      paddingTop: 10,
      width: "100%",
      [theme.breakpoints.down("md")]: {
        display: "flex",
        justifyContent: "space-around",
      },
      [theme.breakpoints.down("sm")]: {
        flexDirection: "column",
        alignItems: "center",
      },
      [theme.breakpoints.down("xs")]: {
        alignItems: "start",
      },
    },
  }));

  const classes = useStyles();

  if (!coin) return <LinearProgress style={{ backgroundColor: "gold" }} />;

  return (
    <div className={classes.container}>
      <div className={classes.sidebar}>
        <img
          src={coin?.image.large}
          alt={coin?.name}
          height="200"
          style={{ marginBottom: 20 }}
        />
        <Typography variant="h3" className={classes.heading}>
          {coin?.name}
        </Typography>
        <Typography variant="subtitle1" className={classes.description}>
          {parse(coin?.description.en.split(". ")[0] || "")}.
        </Typography>
        <div className={classes.marketData}>
          <span style={{ display: "flex" }}>
            <Typography variant="h5" className={classes.heading}>
              Rank:
            </Typography>
            &nbsp; &nbsp;
            <Typography
              variant="h5"
              style={{
                fontFamily: "Montserrat",
              }}
            >
              {numberWithCommas(coin?.market_cap_rank)}
            </Typography>
          </span>

          <span style={{ display: "flex" }}>
            <Typography variant="h5" className={classes.heading}>
              Current Price:
            </Typography>
            &nbsp; &nbsp;
            <Typography
              variant="h5"
              style={{
                fontFamily: "Montserrat",
              }}
            >
              {symbol}{" "}
              {numberWithCommas(
                coin?.market_data.current_price[currency.toLowerCase()]
              )}
            </Typography>
          </span>
          <span style={{ display: "flex" }}>
            <Typography variant="h5" className={classes.heading}>
              Market Cap:
            </Typography>
            &nbsp; &nbsp;
            <Typography
              variant="h5"
              style={{
                fontFamily: "Montserrat",
              }}
            >
              {symbol}{" "}
              {numberWithCommas(
                coin?.market_data.market_cap[currency.toLowerCase()]
                  .toString()
                  .slice(0, -6)
              )}
              M
            </Typography>
          </span>
        </div>
        {user && (
          <div style={{ width: "100%", padding: 25, display: "flex", flexDirection: "column", gap: 15 }}>
            <Button variant="outlined" style={{ borderColor: "#EEBC1D", color: "#EEBC1D", fontWeight: 700 }} onClick={addToWatchlist}>
              Add to Watchlist
            </Button>
            <Button variant="contained" style={{ backgroundColor: "#EEBC1D", color: "black", fontWeight: 700 }} onClick={() => setShowPortfolioForm(!showPortfolioForm)}>
              Add to Portfolio
            </Button>
            {showPortfolioForm && (
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 10 }}>
                <TextField 
                  variant="outlined" 
                  label="Amount" 
                  type="number" 
                  value={amount} 
                  onChange={(e) => setAmount(e.target.value)} 
                  InputProps={{ style: { color: "white" } }}
                  InputLabelProps={{ style: { color: "gray" } }}
                  style={{ borderColor: "gray" }}
                />
                <TextField 
                  variant="outlined" 
                  label="Buy Price" 
                  type="number" 
                  value={buyPrice} 
                  onChange={(e) => setBuyPrice(e.target.value)} 
                  InputProps={{ style: { color: "white" } }}
                  InputLabelProps={{ style: { color: "gray" } }}
                  style={{ borderColor: "gray" }}
                />
                <Button variant="contained" color="primary" onClick={addToPortfolio}>Save Holding</Button>
              </div>
            )}
          </div>
        )}
      </div>
      <CoinInfo coin={coin} />
    </div>
  );
};

export default CoinPage;
