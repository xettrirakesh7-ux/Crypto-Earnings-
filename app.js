let walletAddress = "";

// Connect Trust Wallet
async function connectWallet(){
  if(window.ethereum){
    const provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    const signer = await provider.getSigner();
    walletAddress = await signer.getAddress();
    document.getElementById("wallet").innerText = walletAddress;
  } else { 
    alert("Open in Trust Wallet Browser"); 
  }
}

// Live Price + USD Conversion
async function getPrice(){
  const coin = document.getElementById("coin").value;
  const amount = parseFloat(document.getElementById("amount").value);

  const res = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${coin}&vs_currencies=usd`);
  const data = await res.json();

  const total = data[coin].usd * amount;
  document.getElementById("price").innerText = "USD Value: $" + total;
}

// Referral from URL
const urlParams = new URLSearchParams(window.location.search);
const ref = urlParams.get("ref") || null;

// Rank logic
function getRank(count){
  if(count >= 50) return "Diamond";
  if(count >= 20) return "Gold";
  if(count >= 10) return "Silver";
  if(count >= 5) return "Bronze";
  return "Starter";
}