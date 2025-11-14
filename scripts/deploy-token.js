const hre = require("hardhat");

async function main() {
     // Arguments du constructeur
  const name = "My Token";
  const symbol = "MTK";
  const initialSupply = "1000000";

  const myContract = await hre.ethers.deployContract('Token', [name, symbol, initialSupply]);
  await myContract.waitForDeployment()
  console.log(`MyContract deployed to ${myContract.target}`)
}

// We recommend this pattern to be able to use async/await everywhere
// and properly handle errors.
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});