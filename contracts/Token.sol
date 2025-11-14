// SPDX-License-Identifier: GPL-3.0
pragma solidity ^0.8.9;

import 'hardhat/console.sol';

contract Token {

    string public name; // Defined in constructor
    string public symbol; // Defined in constructor
    uint public decimals = 18;
    uint public totalSupply; // Defined in constructor
    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;

    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);

    constructor(string memory _name, string memory _symbol, uint _totalSupply) {
        name = _name;
        symbol = _symbol;
        totalSupply = _totalSupply * (10 ** decimals);

        // Assign the entire supply to the contract creator
        balanceOf[msg.sender] = totalSupply;
    }

    // Transfer function allows direct transfer of tokens
    function transfer(address _to, uint256 _value) public returns (bool success) {
        require(balanceOf[msg.sender] >= _value, "Not enough tokens");
        balanceOf[msg.sender] -= _value;
        balanceOf[_to] += _value;

        console.log("Emitted a Transfer event");
        emit Transfer(msg.sender, _to, _value);

        return true;
    }

    // Approve function allows the owner to approve a spender to use a certain amount of tokens
    function approve(address _spender, uint256 _value) public returns (bool success) {

        allowance[msg.sender][_spender] = _value;

        emit Approval(msg.sender, _spender, _value);
        return true;
    }

    // TransferFrom function allows the approved spender to transfer tokens on behalf of the owner
    function transferFrom(address _from, address _to, uint256 _value) public returns (bool success) {
        require(balanceOf[_from] >= _value, "Not enough tokens in balance");
        require(allowance[_from][msg.sender] >= _value, "Allowance exceeded");

        balanceOf[_from] -= _value;
        balanceOf[_to] += _value;

        allowance[_from][msg.sender] -= _value;

        emit Transfer(_from, _to, _value);

        return true;
    }
}