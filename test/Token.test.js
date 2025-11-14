const { ethers } = require('hardhat')
const { expect } = require('chai')

const tokens = (number) => {
    return ethers.parseUnits(number.toString(), 'ether')
}

describe('Token', async() => {

    let token
    let deployer

    beforeEach(async() => {
        // Fetch token from blockchain
        const Token = await ethers.getContractFactory('Token')
        token = await Token.deploy('My Token', 'MTK', '1000000')

        let accounts = await ethers.getSigners();
        deployer = accounts[0]
        receiver = accounts[1]
    });

    describe('Deployment', async() => {

        const name = 'My Token'
        const symbol = 'MTK'
        const decimal = '18'
        const totalSupply = tokens('1000000')

        it('has a name', async() => {
            expect(await  token.name()).to.equal(name)
        });

        it('has a symbol', async() => {
            expect(await token.symbol()).to.equal(symbol)
        });

        it('has correct decimal', async() => {
            expect(await token.decimals()).to.equal(decimal)
        });

        it('has correct total supply', async() => {
            // https://eth-converter.com/
            const value = tokens('1000000')
            // const value = ethers.parseUnits('1000000', 'ether')
            expect(await token.totalSupply()).to.equal(totalSupply)
        })

        it('assigns total supply to deployer', async() => {
            expect(await token.balanceOf(deployer.address)).to.equal(totalSupply)
        })
    })

    describe('Sending tokens', async() => {

        let amount
        let transaction
        let result

        beforeEach(async() => {
            amount = tokens(100)
            transaction = await token.connect(deployer).transfer(receiver.address, amount)
            result = await transaction.wait()
        });

        it('transfers token balances', async() => {
            // We fetch the signers
            let accounts = await ethers.getSigners()
            // Take the first account
            let deployer = accounts[0]
            let receiver = accounts[1]

            expect(await token.balanceOf(deployer.address)).to.equal(tokens(999900))
            expect(await token.balanceOf(receiver.address)).to.equal(amount)
        })

        it ('emits Transfer event', async() => {
            //let event = result.events[0]
            // expect(event.event).to.equal('Transfer')
            // expect(event.args.from).to.equal(deployer.address)
            // expect(event.args.to).to.equal(receiver.address)
            // expect(event.args.value).to.equal(amount)
        })

    })
})