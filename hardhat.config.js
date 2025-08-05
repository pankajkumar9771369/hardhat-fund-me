require("@nomicfoundation/hardhat-toolbox");
require("hardhat-deploy");
require("hardhat-deploy-ethers");


require("dotenv").config();
const ETHERSCAN_API_KEY = process.env.ETHERSCAN_API_KEY ;
const SEPOLIA_PRIVATE_KEY = process.env.SEPOLIA_PRIVATE_KEY || "2712f03f6644956fd3ca59025bc9e3c22f72c6fbee23bb21c5edd631fbb7172c";
const SEPOLIA_SPC_URL = process.env.SEPOLIA_SPC_URL || "https://eth-sepolia.g.alchemy.com/v2/W-5j7aCsWV-4eWdShlQq_";
const COINMARKETCAP_API_KEY = process.env.COINMARKETCAP_API_KEY || "3990c73e-69ca-44ed-a3b4-1d88c1df78f7";
/** @type import('hardhat/config').HardhatUserConfig */ 
module.exports = {
  solidity: {
    compilers:[
      {
        version: "0.8.8",
      },{
        version: "0.6.6",
      }
    ]
  },
  defaultNetwork: "hardhat",
  networks: {

   sepolia: {
      url: "https://eth-sepolia.g.alchemy.com/v2/W-5j7aCsWV-4eWdShlQq_",
      accounts: [`0x${SEPOLIA_PRIVATE_KEY}`],
      chainId: 11155111,
      blockConfirmations: 6,
    },
  },
  gasReporter: {
    enabled: true,
    outputFile: "gas-report.txt",
    noColors: true, 
    coinmarketcap: COINMARKETCAP_API_KEY, // Replace with your CoinMarketCap API key
    currency: "USD",
    offline: true, // Disable online mode for gas reporting


  token:"MATIC", // Replace with the token you want to report in


    
  },
    // coinmarketcap: "YOUR_COINMARKETCAP_API_KEY", // Replace with your CoinMarket
  etherscan: {
    apiKey: process.env.ETHERSCAN_API_KEY, // Replace with your Etherscan API key
      },
  namedAccounts: {
    deployer: {
      default: 0,
      users: {
        default: 1,
      },
    },
  },
};
