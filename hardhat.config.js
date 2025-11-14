require("@nomicfoundation/hardhat-toolbox");

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.28",
  networks: {
    localhost: {},
    ganache: {
      url: "http://127.0.0.1:7545",
      // chainId: 1337,
      accounts: [
        // Owner
        `0xa9d29d6f729a352881d01c1aa8bbb4b753fc2f53f9ee26cefb2395c57285e0f2`,
        // Spender / 2e compte
        `0xa0cece4d0378a9c155ff4e2cf9169127e910ee8510bb220201e722ef57a9eba3`
      ],
    },
  },
};