import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./App.css";
import {
  useAccount,
  useBalance,
  useConnect,
  useDisconnect,
  useSendTransaction,
  WagmiProvider,
} from "wagmi";
import { config } from "./config";
import { parseEther } from "viem";   // ✅ required

const queryClient = new QueryClient();

function App() {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <WalletConnector />
        <EthSend />
        <Account />
        <Test/>
      </QueryClientProvider>
    </WagmiProvider>
  );
}

export default App;

function WalletConnector() {
  const { connectors, connect } = useConnect();
  return connectors.map((connector) => (
    <button key={connector.uid} onClick={() => connect({ connector })}>
      {connector.name}
    </button>
  ));
}

function EthSend() {
  const { sendTransaction } = useSendTransaction();

  function sendEth() {
    const to = document.getElementById("to").value;
    const value = document.getElementById("value").value;
    if (!to || !value) return alert("Enter details");

    sendTransaction({
      to,
      value: parseEther(value),   
    });
  }

  return (
    <div>
      <input id="to" type="text" placeholder="Address ..." />
      <input id="value" placeholder="0.05" required />
      <button onClick={sendEth}>Send Eth</button>
    </div>
  );
}

function Account() {
  const { address } = useAccount();
  const { disconnect } = useDisconnect();
  const balance = useBalance({ address });

  return (
    <div>
      {address && (
        <div>
          your Address - {address}
          <br />
          your balance - {balance.data?.formatted}
        </div>
      )}
      <button onClick={() => disconnect()}>Disconnect</button>
    </div>
  );
}

function Test(){
  return<div>
    Hello
  </div>
}