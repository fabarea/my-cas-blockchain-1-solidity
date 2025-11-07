const hre = require("hardhat");

async function main() {
  const myContract = await hre.ethers.deployContract('MyContract')
  await myContract.waitForDeployment()
  console.log(`MyContract deployed to ${myContract.target}`)
}

// We recommend this pattern to be able to use async/await everywhere
// and properly handle errors.
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});