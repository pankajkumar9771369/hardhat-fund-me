const {network}= require("hardhat");
const{developmentChains, networkConfig,DECIMALS,INITIAL_ANSWER} = require("../helper-hardhat-config");
 // 2000

module.exports = async ({ getNamedAccounts, deployments }) => {
  const { deploy } = deployments;
  const { deployer } = await getNamedAccounts();
  console.log("Deploying contracts with the account:", deployer);
  
  const chainId = network.config.chainId;
  console.log("Network chain ID:", chainId);
  if(developmentChains.includes(network.name)){
    
    console.log("Local network detected! Deploying mocks...");
    await deploy("MockV3Aggregator", {
      from: deployer,
      args: [DECIMALS, INITIAL_ANSWER], // 8 decimals, 2000 initial answer
      log: true,
    });
    
      
    }
    console.log("Mocks deployed!");
 console.log("-------------------------------");

  }


module.exports.tags = ["all", "mocks"];