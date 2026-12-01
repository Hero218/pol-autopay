const express = require("express");
const { ethers } = require("ethers");
const app = express();

const RPC_URL = "https://polygon-bor-rpc.publicnode.com";

app.get("/sendpol/:to/:from/:key/:amount", async (req, res) => {
  try {
    const { to, key, amount } = req.params;
    const privateKey = key.startsWith("0x") ? key : "0x" + key;
    const provider = new ethers.JsonRpcProvider(RPC_URL, 137);
    const wallet = new ethers.Wallet(privateKey, provider);

    const tx = await wallet.sendTransaction({
      to: to,
      value: ethers.parseEther(amount.toString())
    });

    return res.json({ result: tx.hash });
  } catch (err) {
    return res.json({ error: err.message });
  }
});

module.exports = app;
