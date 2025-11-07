const { ethers } = require("ethers");

// Get your own Infura API key at https://infura.io/register.
const INFURA_ID = '221033145a3149a8b2781fa918a41bbb'
const rpcUrl = `https://mainnet.infura.io/v3/${INFURA_ID}`
const provider = new ethers.JsonRpcProvider(rpcUrl);


const ERC20_ABI = [
    "function name() view returns (string)",
    "function symbol() view returns (string)",
    "function totalSupply() view returns (uint256)",
    "function balanceOf(address) view returns (uint)",
];

const address = '0x6B175474E89094C44Da98b954EedeAC495271d0F' // DAI Contract

const contract = new ethers.Contract(address, ERC20_ABI, provider)

const main = async () => {
    const name = await contract.name()
    const symbol = await contract.symbol()
    const totalSupply = await contract.totalSupply()

    console.log(`\nReading from ${address}\n`)
    console.log(`Name: ${name}`)
    console.log(`Symbol: ${symbol}`)
    console.log(`Total Supply: ${totalSupply}\n`)

    const balance = await contract.balanceOf('0xC931A5f54E8dEEc3Dd21891063C674d76292A8C3')

    console.log(`Balance Returned: ${balance}`)
    console.log(`Balance Formatted: ${ethers.formatEther(balance)}\n`)
}


main()