import React, { useEffect, useState } from "react";
import { Container, Typography, makeStyles, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@material-ui/core";
import { CryptoState } from "../CryptoContext";
import { useHistory } from "react-router-dom";
import axios from "axios";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import jsPDF from "jspdf";

ChartJS.register(ArcElement, Tooltip, Legend);
import autoTable from "jspdf-autotable";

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
  summaryCards: {
    display: "flex",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: "30px",
  },
  card: {
    backgroundColor: "#1e1e1e",
    color: "white",
    padding: "20px",
    borderRadius: "10px",
    width: "30%",
    textAlign: "center",
  },
  chartContainer: {
    width: "50%",
    marginTop: "30px",
  },
  exportBtn: {
    backgroundColor: "gold",
    color: "black",
    fontWeight: 700,
    marginTop: "20px",
    "&:hover": {
      backgroundColor: "#EEBC1D",
    },
  },
  row: {
    backgroundColor: "#16171a",
    "&:hover": {
      backgroundColor: "#131111",
    },
  },
}));

const PortfolioPage = () => {
  const classes = useStyles();
  const { user, currency, symbol } = CryptoState();
  const history = useHistory();

  const [portfolio, setPortfolio] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [currentPrices, setCurrentPrices] = useState({});

  useEffect(() => {
    if (!user) {
      history.push("/login");
    } else {
      fetchPortfolio();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, history]);

  const fetchPortfolio = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.get("/api/portfolio", config);
      setPortfolio(data);
      
      const coinIds = data.map(i => i.coinId).join(",");
      if (coinIds) {
        const priceData = await axios.get(`https://api.coingecko.com/api/v3/simple/price?ids=${coinIds}&vs_currencies=${currency}`);
        setCurrentPrices(priceData.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const removeFromPortfolio = async (id) => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.delete(`/api/portfolio/${id}`, config);
      fetchPortfolio();
    } catch (error) {
      console.log(error);
    }
  };

  const totalInvestment = portfolio.reduce((acc, item) => acc + (item.amount * item.buyPrice), 0);
  const currentValue = portfolio.reduce((acc, item) => {
    const currentPrice = currentPrices[item.coinId]?.[currency.toLowerCase()] || 0;
    return acc + (item.amount * currentPrice);
  }, 0);
  const profitLoss = currentValue - totalInvestment;

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Portfolio Summary", 20, 10);
    autoTable(doc, {
      head: [["Coin", "Amount", "Buy Price", "Current Price", "Value"]],
      body: portfolio.map(item => [
        item.symbol.toUpperCase(),
        item.amount,
        `${symbol}${item.buyPrice}`,
        `${symbol}${currentPrices[item.coinId]?.[currency.toLowerCase()] || 0}`,
        `${symbol}${(item.amount * (currentPrices[item.coinId]?.[currency.toLowerCase()] || 0)).toFixed(2)}`
      ]),
    });
    doc.save("portfolio.pdf");
  };

  const exportExcel = () => {
    let csvContent = "data:text/csv;charset=utf-8,Coin,Amount,Buy Price,Current Price,Total Value\n";
    portfolio.forEach((row) => {
      const currentPrice = currentPrices[row.coinId]?.[currency.toLowerCase()] || 0;
      const totalValue = (row.amount * currentPrice).toFixed(2);
      const rowData = [row.symbol.toUpperCase(), row.amount, row.buyPrice, currentPrice, totalValue];
      csvContent += rowData.join(",") + "\n";
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "portfolio.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const chartData = {
    labels: portfolio.map(item => item.symbol.toUpperCase()),
    datasets: [{
      data: portfolio.map(item => item.amount * (currentPrices[item.coinId]?.[currency.toLowerCase()] || item.buyPrice)),
      backgroundColor: [
        "#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0", "#9966FF", "#FF9F40",
        "#C9CBCF", "#52BE80", "#E67E22", "#5D6D7E", "#F4D03F", "#A569BD"
      ],
    }]
  };

  return (
    <Container className={classes.container}>
      <Typography variant="h3" className={classes.header}>My Portfolio</Typography>
      
      <div className={classes.summaryCards}>
        <Paper className={classes.card}>
          <Typography variant="h6">Total Investment</Typography>
          <Typography variant="h4">{symbol}{totalInvestment.toFixed(2)}</Typography>
        </Paper>
        <Paper className={classes.card}>
          <Typography variant="h6">Current Value</Typography>
          <Typography variant="h4">{symbol}{currentValue.toFixed(2)}</Typography>
        </Paper>
        <Paper className={classes.card}>
          <Typography variant="h6">Profit / Loss</Typography>
          <Typography variant="h4" style={{ color: profitLoss >= 0 ? "lightgreen" : "red" }}>
            {symbol}{profitLoss.toFixed(2)}
          </Typography>
        </Paper>
      </div>

      <Typography variant="h4" className={classes.header}>Holdings</Typography>
      <TableContainer component={Paper} style={{ backgroundColor: "#1e1e1e" }}>
        <Table>
          <TableHead style={{ backgroundColor: "#EEBC1D" }}>
            <TableRow>
              {["Coin", "Amount", "Buy Price", "Current Price", "Total Value", "Action"].map((head) => (
                <TableCell style={{ color: "black", fontWeight: "700", fontFamily: "Montserrat" }} key={head}>
                  {head}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {portfolio.map((row) => {
              const currentPrice = currentPrices[row.coinId]?.[currency.toLowerCase()] || 0;
              return (
                <TableRow className={classes.row} key={row._id}>
                  <TableCell style={{ color: "white" }}>{row.symbol.toUpperCase()}</TableCell>
                  <TableCell style={{ color: "white" }}>{row.amount}</TableCell>
                  <TableCell style={{ color: "white" }}>{symbol}{row.buyPrice}</TableCell>
                  <TableCell style={{ color: "white" }}>{symbol}{currentPrice}</TableCell>
                  <TableCell style={{ color: "white" }}>{symbol}{(row.amount * currentPrice).toFixed(2)}</TableCell>
                  <TableCell>
                    <Button variant="contained" color="secondary" onClick={() => removeFromPortfolio(row._id)}>Remove</Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      {portfolio.length > 0 && (
        <div className={classes.chartContainer}>
          <Pie data={chartData} />
        </div>
      )}

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <Button variant="contained" className={classes.exportBtn} onClick={exportPDF}>
          Export PDF
        </Button>
        <Button variant="contained" style={{ backgroundColor: "#217346", color: "white", fontWeight: 700 }} onClick={exportExcel}>
          Export Excel/CSV
        </Button>
      </div>

    </Container>
  );
};

export default PortfolioPage;
