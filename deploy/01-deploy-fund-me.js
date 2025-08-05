
// function deployFunc() {
//   console.log("Deploying...");
// }
// module.exports = deployFunc;
 const {verify}= require("../utils/verify");  
const{networkConfig,developmentChains}= require("../helper-hardhat-config");
const {network} = require("hardhat");
module.exports = async ({ getNamedAccounts, deployments }) => {
  const { deploy ,log} = deployments;
  const { deployer } = await getNamedAccounts();
  console.log("Deploying contracts with the account:", deployer);
const chainId = network.config.chainId ;
  console.log("Network chain ID:", chainId);
  console.log("Chain ID:", chainId);

  let ethUsdPriceFeedAddress;
  if(developmentChains.includes(network.name)){
    const ethUsdAggregator = await deployments.get("MockV3Aggregator");
    ethUsdPriceFeedAddress = ethUsdAggregator.address;
  }
  else {
    ethUsdPriceFeedAddress = networkConfig[chainId].ethUsdPriceFeed;
  }
  console.log("ETH/USD Price Feed Address:", ethUsdPriceFeedAddress);

  const fundMe = await deploy("FundMe", {
    from: deployer,
    args: [ethUsdPriceFeedAddress], // constructor arguments put price feed address here

    log: true,
    waitConfirmations: network.config.blockConfirmations || 1,
  });

  if(!developmentChains.includes(network.name) && process.env.ETHERSCAN_API_KEY){
    await verify(fundMe.address, [ethUsdPriceFeedAddress]);
    console.log("Contract verified on Etherscan!");
  }
  console.log("FundMe deployed at:", fundMe.address);
}
module.exports.tags = ["all", "fundme"];