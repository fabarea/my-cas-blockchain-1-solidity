const { ethers } = require("ethers");

const provider = new ethers.JsonRpcProvider('http://127.0.0.1:7545');
const address = '0xFbFE6cBA7A16FC2E71Cbdbd1Ee61C8Aa8f1EaA7D'

const myContractABI = require("../artifacts/contracts/MyContract.sol/MyContract.json").abi; // Load only the ABI field from the JSON

const main = async () => {

    const signer = await provider.getSigner(0); // 0 refers to the first account in Ganache
    const myContract = new ethers.Contract(address, myContractABI, signer)

    // Get the current default value
    const currentValue = await myContract.get();
    console.log("Current value:", currentValue);

    // Set a new value (requires a transaction)
    const tx = await myContract.set("bar");
    await tx.wait(); // Wait for the transaction to be mined
    console.log("New value set to 'bar'");

    // Verify the new value
    const newValue = await myContract.get();
    console.log("Verified new value:", newValue);

    // Exercise #2: Find how many ethers the account is holding
    const accountAddress = "0xaBC326F172408E09a0d314f620918361B7E8E69F";

    // Get balance in wei
    const balanceWei = await provider.getBalance(accountAddress);
    console.log("Balance in wei:", balanceWei.toString());

    // Convert balance to ether
    const balanceEther = ethers.formatEther(balanceWei);
    console.log(`Balance of account ${accountAddress}: ${balanceEther}


}

main()