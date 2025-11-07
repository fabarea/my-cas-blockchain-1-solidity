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
        `a9d29d6f729a352881d01c1aa8bbb4b753fc2f53f9ee26cefb2395c57285e0f2`,
      ],
    },
  },
};