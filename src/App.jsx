
import { useEffect, useState } from "react";

export default function MyApp() {
  const [dadosRiot, setDadosRiot] = useState(null);
  const API_KEY = import.meta.env.VITE_RIOT_API_KEY; 
  const accountUrl = `https://americas.api.riotgames.com/riot/account/v1/accounts/by-riot-id/Ravenous/Gabs?api_key=${API_KEY}`

  useEffect(() => {
    async function buscarDados() {
      const response = await fetch(accountUrl)
      const data = await response.json();

      setDadosRiot(data);
    }

    buscarDados();
  }, [accountUrl]);

  console.log(dadosRiot);

  return (
    <div>
      <h1>aloooo mundo</h1>
      <p>
        porteira<br />
        boia<br />
        pneuuu<br />
      </p>
    </div>
  );
}
