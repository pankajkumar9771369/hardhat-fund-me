const networkConfig = {

    11155111: {
        name:"Sepolia",
    ethUsdPriceFeed: "0x1b44F3514812d835EB1BDB0acB33d3fA3351Ee43",
      


    },
    137:{
        name:"Polygon",
        ethUsdPriceFeed: "0xF9680d99D6C9589e2a93a78A04A279e509205945 ",
    }

}
const developmentChains = ["hardhat", "localhost"];
const DECIMALS = "8";
const INITIAL_ANSWER = "200000000000"; // 2000
module.exports = {
 networkConfig,
  developmentChains,
    DECIMALS,
    INITIAL_ANSWER
    

}