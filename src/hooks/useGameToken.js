import { useState, useEffect } from 'react';
import { useAccount, useWalletClient } from 'wagmi';
import { ethers } from 'ethers';

// Simple BEP20 Token ABI (minimal for demo)
const TOKEN_ABI = [
  'function balanceOf(address owner) view returns (uint256)',
  'function mint(address to, uint256 amount) returns (bool)',
  'function burn(uint256 amount) returns (bool)',
  'function decimals() view returns (uint8)',
];

// Demo contract address (you'll need to deploy your own)
const TOKEN_ADDRESS = '0x0000000000000000000000000000000000000000';

export function useGameToken() {
  const { address, isConnected } = useAccount();
  const { data: walletClient } = useWalletClient();
  const [balance, setBalance] = useState(null);

  const getProvider = () => {
    if (!walletClient) return null;
    return new ethers.BrowserProvider(walletClient);
  };

  const getContract = async () => {
    const provider = getProvider();
    if (!provider) return null;
    const signer = await provider.getSigner();
    return new ethers.Contract(TOKEN_ADDRESS, TOKEN_ABI, signer);
  };

  const fetchBalance = async () => {
    if (!isConnected || !address) {
      setBalance(null);
      return;
    }

    try {
      // For demo purposes, simulate balance
      // In production, fetch from actual contract
      const demoBalance = Math.random() * 1000;
      setBalance(demoBalance.toString());
    } catch (error) {
      console.error('Error fetching balance:', error);
      setBalance('0');
    }
  };

  const mintTokens = async (amount) => {
    try {
      // Simulate minting for demo
      await new Promise(resolve => setTimeout(resolve, 2000));
      const currentBalance = parseFloat(balance || 0);
      setBalance((currentBalance + parseFloat(amount)).toString());
      return true;
    } catch (error) {
      console.error('Error minting tokens:', error);
      throw error;
    }
  };

  const burnTokens = async (amount) => {
    try {
      // Simulate burning for demo
      await new Promise(resolve => setTimeout(resolve, 2000));
      const currentBalance = parseFloat(balance || 0);
      setBalance((currentBalance - parseFloat(amount)).toString());
      return true;
    } catch (error) {
      console.error('Error burning tokens:', error);
      throw error;
    }
  };

  useEffect(() => {
    fetchBalance();
  }, [isConnected, address]);

  return {
    balance,
    mintTokens,
    burnTokens,
    refreshBalance: fetchBalance,
  };
}