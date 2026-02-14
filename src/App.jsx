import { useState } from "react";
import './App.css';

const CHAMP_URL = "/ddragon/champion/";
const ITEM_URL = "/ddragon/item/";
const RUNE_PATH = "/ddragon/runes/";
const SPELL_PATH = "/ddragon/spell/";

const MAPA_RUNAS = {
  8100: "7200_Domination.png",
  8000: "7201_Precision.png",
  8200: "7202_Sorcery.png",
  8300: "7203_Whimsy.png",
  8400: "7204_Resolve.png",
  8005: "PressTheAttack.png",
  8008: "LethalTempoTemp.png",
  8021: "FleetFootwork.png",
  8010: "Conqueror.png",
  8112: "Electrocute.png",
  8124: "Predator.png",
  8128: "DarkHarvest.png",
  9923: "HailOfBlades.png",
  8214: "SummonAery.png",
  8229: "ArcaneComet.png",
  8230: "PhaseRush.png",
  8437: "GraspOfTheUndying.png",
  8439: "Aftershock.png",
  8465: "Guardian.png",
  8351: "GlacialAugment.png",
  8360: "UnsealedSpellbook.png",
  8369: "FirstStrike.png"
};

const MAPA_FEITICOS = {
  4: "SummonerFlash.png",
  14: "SummonerDot.png",
  12: "SummonerTeleport.png",
  11: "SummonerSmite.png",
  21: "SummonerBarrier.png",
  7: "SummonerHeal.png",
  6: "SummonerHaste.png",
  3: "SummonerExhaust.png",
  32: "SummonerSnowball.png",
  13: "SummonerMana.png"
};

const REGION_ROUTING = {
  "br1": "americas", "na1": "americas", "la1": "americas", "la2": "americas",
  "euw1": "europe", "eun1": "europe", "tr1": "europe", "ru": "europe",
  "kr": "asia", "jp1": "asia",
};

const corrigirNomeCampeao = (nomeApi) => {
  if (nomeApi === "FiddleSticks") return "Fiddlesticks";
  return nomeApi;
};

function SearchBar({ onSearch }) {
  const [inputText, setInputText] = useState("");
  const [server, setServer] = useState("br1");

  const handleBuscar = () => {
    onSearch(inputText, server);
  };

  return (
    <div className="search-bar-container">
      <div className="search-bar">
        <select 
          value={server} 
          onChange={(e) => setServer(e.target.value)}
          className="search-select"
        >
          <optgroup label="Américas">
            <option value="br1">BR</option>
            <option value="na1">NA</option>
            <option value="la1">LA1</option>
            <option value="la2">LA2</option>
          </optgroup>
          <optgroup label="Europa">
            <option value="euw1">EUW</option>
            <option value="eun1">EUNE</option>
            <option value="tr1">TR</option>
            <option value="ru">RU</option>
          </optgroup>
          <optgroup label="Ásia">
            <option value="kr">KR</option>
            <option value="jp1">JP</option>
          </optgroup>
          <optgroup label="SEA & Oceania">
            <option value="oc1">OC</option>
            <option value="ph2">PH</option>
            <option value="sg2">SG</option>
            <option value="th2">TH</option>
            <option value="tw2">TW</option>
            <option value="vn2">VN</option>
          </optgroup>
        </select>

        <input 
          type="text" 
          placeholder="Nome#TAG" 
          className="search-input"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        <button className="search-button" onClick={handleBuscar}>BUSCAR</button>
      </div>
    </div>
  );
}

function ProfileCard({ gameName, tagLine, region, level, icone }) {
  return (
    <div className="profile-card">
      <div className="profile-icon-wrapper">
        <img 
          src={`/ddragon/profileicon/${icone}.png`} 
          alt="Icone"
          className="profile-icon"
          onError={(e) => { e.target.src = "/ddragon/profileicon/29.png" }}
        />
        <div className="level-badge">{level}</div>
      </div>
      <div className="profile-info">
        <h3 className="profile-name">{gameName} <span className="tag-line">#{tagLine}</span></h3>
        <small className="profile-region">{region.toUpperCase()}</small>
      </div>
    </div>
  );
}

function MiniPlayerCard({ nome, tag, campeao, kda, role, itens, feiticos, runas }) {
  return (
    <div className="mini-player-card">
      <div className="mini-col-champ">
        <img 
          src={`${CHAMP_URL}${corrigirNomeCampeao(campeao)}.png`}
          alt={campeao}
          className="mini-champ-img"
        />
        <span className="mini-role-text">{role}</span>
      </div>
      <div className="mini-col-spells">
          <div className="mini-spells-row">
            {feiticos && feiticos.map((s, i) => (
                <img key={i} src={`${SPELL_PATH}${MAPA_FEITICOS[s] || 'spell-placeholder.png'}`} className="mini-spell-img" alt="" />
            ))}
          </div>
          {runas && (
             <div className="mini-runes-row">
                <img src={`${RUNE_PATH}${MAPA_RUNAS[runas.keystone]}`} className="mini-rune-main" alt="" />
                <img src={`${RUNE_PATH}${MAPA_RUNAS[runas.secondaryStyle]}`} className="mini-rune-sub" alt="" />
             </div>
          )}
      </div>
      <div className="mini-col-info">
        <div className="mini-name">
            {nome} <span className="mini-tag">#{tag}</span>
        </div>
        <div className="mini-kda">{kda}</div>
      </div>
      <div className="mini-col-items">
        {itens.map((itemId, index) => (
          <img key={index} src={`${ITEM_URL}${itemId}.png`} className="mini-item-box" alt="Item" />
        ))}
      </div>
    </div>
  );
}

function MatchCard({ resultado, campeao, kda, itens, timeAzul, timeVermelho, feiticos, runas }) {
  const [detalhesAbertos, setDetalhesAbertos] = useState(false);
  const classeResultado = resultado === "Vitória" ? "card-win" : "card-loss";
  
  const ORDEM_ROLES = { "TOP": 1, "JUNGLE": 2, "MIDDLE": 3, "BOTTOM": 4, "UTILITY": 5 };
  const ordenarPorRota = (a, b) => (ORDEM_ROLES[a.role] || 99) - (ORDEM_ROLES[b.role] || 99);

  return (
    <div className={`match-card ${classeResultado}`}>
      <div className="match-summary">
        <div className="match-info-main">
            <strong className="match-result-text">{resultado}</strong>
            <div className="match-champ-data">
                <img src={`${CHAMP_URL}${corrigirNomeCampeao(campeao)}.png`} className="match-champ-img" alt={campeao} />           
                <div className="match-spells-runes">
                    <div className="spells-group">
                        {feiticos && feiticos.map((spellId, index) => (
                            <img 
                                key={index}
                                src={`${SPELL_PATH}${MAPA_FEITICOS[spellId] || 'spell-placeholder.png'}`} 
                                className="spell-img"
                                onError={(e) => e.target.style.display = 'none'}
                                alt="Spell"
                            />
                        ))}
                    </div>
                    {runas && (
                        <div className="runes-group">
                            <img 
                                src={`${RUNE_PATH}${MAPA_RUNAS[runas.keystone] || 'rune-placeholder.png'}`} 
                                className="rune-main"
                                onError={(e) => e.target.style.display = 'none'}
                                alt="Key" 
                            />
                            <img 
                                src={`${RUNE_PATH}${MAPA_RUNAS[runas.secondaryStyle] || 'rune-placeholder.png'}`} 
                                className="rune-sub"
                                onError={(e) => e.target.style.display = 'none'}
                                alt="Sub" 
                            />
                        </div>
                    )}
                </div>
                <div className="match-kda-stack">
                  <span className="champ-name">{campeao}</span>
                  <p className="kda-text">{kda}</p>
                </div>
                <div className="match-items-grid">
                  {itens.map((itemId, index) => (
                    <img key={index} src={`${ITEM_URL}${itemId}.png`} className="item-box" alt="Item" />
                  ))}
                </div>
            </div>
        </div>

        <button onClick={() => setDetalhesAbertos(!detalhesAbertos)} className="details-btn">
          {detalhesAbertos ? "▲" : "▼"}
        </button>
      </div>

      {detalhesAbertos && (
        <div className="details-area">
          <div className="team-column">
            <h5 className="team-title blue-team">Equipe Azul</h5>
            {timeAzul.sort(ordenarPorRota).map((p, i) => <MiniPlayerCard key={i} {...p} /> )}
          </div>
          <div className="team-column">
            <h5 className="team-title red-team">Equipe Vermelha</h5>
            {timeVermelho.sort(ordenarPorRota).map((p, i) => <MiniPlayerCard key={i} {...p} /> )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function MyApp() {
  const [profileData, setProfileData] = useState(null);
  const [matches, setMatches] = useState([]); 
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [erro, setErro] = useState(null);

  const API_KEY = import.meta.env.VITE_RIOT_API_KEY; 

  const formatarJogador = (p) => {
    const items = [p.item0, p.item1, p.item2, p.item3, p.item4, p.item5].filter(id => id && id !== 0);
    let runas = null;
    if (p.perks && p.perks.styles && p.perks.styles.length >= 2) {
        runas = {
            keystone: p.perks.styles[0].selections[0].perk,
            secondaryStyle: p.perks.styles[1].style
        };
    }
    return {
      nome: p.riotIdGameName || p.summonerName, 
      tag: p.riotIdTagLine || "",
      campeao: p.championName,
      role: p.individualPosition,
      kda: `${p.kills}/${p.deaths}/${p.assists}`,
      itens: items,
      teamId: p.teamId,
      feiticos: [p.summoner1Id, p.summoner2Id],
      runas: runas
    };
  };

  function filtrarDadosPartida(matchData, puuidDoDono) {
    if (!matchData || !matchData.info || !matchData.info.participants) return null;
    const dono = matchData.info.participants.find(p => p.puuid === puuidDoDono);
    if (!dono) return null;

    const todosJogadores = matchData.info.participants.map(formatarJogador);
    const timeAzul = todosJogadores.filter(p => p.teamId === 100);
    const timeVermelho = todosJogadores.filter(p => p.teamId === 200);
    const itemsDono = [dono.item0, dono.item1, dono.item2, dono.item3, dono.item4, dono.item5].filter(id => id && id !== 0);

    const feiticosDono = [dono.summoner1Id, dono.summoner2Id];
    let runasDono = null;
    
    if (dono.perks && dono.perks.styles && dono.perks.styles.length >= 2) {
        const pStyle = dono.perks.styles[0];
        const sStyle = dono.perks.styles[1];
        if (pStyle.selections && pStyle.selections[0]) {
            runasDono = {
                keystone: pStyle.selections[0].perk,
                secondaryStyle: sStyle.style
            };
        }
    }

    return {
      matchId: matchData.metadata.matchId,
      resultado: dono.win ? "Vitória" : "Derrota",
      campeao: dono.championName,
      kda: `${dono.kills}/${dono.deaths}/${dono.assists}`,
      itens: itemsDono,
      feiticos: feiticosDono,
      runas: runasDono,
      timeAzul: timeAzul,      
      timeVermelho: timeVermelho 
    };
  }

  async function buscarListaDePartidas(puuid, regionKey, indiceInicial) {
    const superRegion = REGION_ROUTING[regionKey] || "americas";
    const idsUrl = `/api-${superRegion}/lol/match/v5/matches/by-puuid/${puuid}/ids?start=${indiceInicial}&count=5`;
    const resIds = await fetch(idsUrl, { headers: { "X-Riot-Token": API_KEY } });
    if (!resIds.ok) throw new Error(`Erro ao buscar IDs: ${resIds.status}`);
    const listaIds = await resIds.json();

    const promisesDetalhadas = listaIds.map(async (matchId) => {
      try {
        const detalheUrl = `/api-${superRegion}/lol/match/v5/matches/${matchId}`;
        const res = await fetch(detalheUrl, { headers: { "X-Riot-Token": API_KEY } });
        if (!res.ok) return null; 
        const data = await res.json();
        return filtrarDadosPartida(data, puuid);
      } catch (e) {
        console.error("Erro ao carregar partida única:", matchId, e);
        return null; 
      }
    });

    const resultados = await Promise.all(promisesDetalhadas);
    return resultados.filter(partida => partida !== null);
  }

  async function handleSearch(textoBusca, servidorEscolhido) {
    if (!textoBusca.includes("#")) {
      setErro("Formato inválido. Use: Nome#TAG");
      return;
    }
    const [gameName, tagLine] = textoBusca.split("#");
    setLoading(true);
    setErro(null);
    setProfileData(null);
    setMatches([]); 

    try {
      if (!API_KEY) throw new Error("API KEY não encontrada no .env!");
      const superRegion = REGION_ROUTING[servidorEscolhido] || "americas";
      const accountUrl = `/api-${superRegion}/riot/account/v1/accounts/by-riot-id/${gameName}/${tagLine}`;
      const resAccount = await fetch(accountUrl, { headers: { "X-Riot-Token": API_KEY } });
      
      if (!resAccount.ok) {
        if (resAccount.status === 403) throw new Error("API Key Expirada (403).");
        if (resAccount.status === 404) throw new Error("Jogador não encontrado.");
        if (resAccount.status === 500) throw new Error("Erro interno (500).");
        throw new Error(`Erro na conta: ${resAccount.status}`);
      }
      const accountData = await resAccount.json();
      const puuid = accountData.puuid;

      const summonerUrl = `/lol-${servidorEscolhido}/lol/summoner/v4/summoners/by-puuid/${puuid}`;
      const resSummoner = await fetch(summonerUrl, { headers: { "X-Riot-Token": API_KEY } });
      if (!resSummoner.ok) throw new Error("Erro ao buscar Summoner.");
      const summonerData = await resSummoner.json();

      setProfileData({
        gameName: accountData.gameName,
        tagLine: accountData.tagLine,
        puuid: puuid,
        region: servidorEscolhido,
        level: summonerData.summonerLevel,
        icone: summonerData.profileIconId
      });

      const primeirasPartidas = await buscarListaDePartidas(puuid, servidorEscolhido, 0);
      setMatches(primeirasPartidas);

    } catch (error) {
      console.error(error);
      setErro(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleLoadMore() {
    if (!profileData) return;
    setLoadingMore(true);
    try {
      const proximoIndice = matches.length;
      const novasPartidas = await buscarListaDePartidas(profileData.puuid, profileData.region, proximoIndice);
      setMatches(prevMatches => [...prevMatches, ...novasPartidas]);
    } catch (error) {
      console.error("Erro ao carregar mais:", error);
    } finally {
      setLoadingMore(false);
    }
  }

  return (
    <div className="app-container">
      <div className="header-title">
        <h1>Painel De Partidas</h1>
      </div>
      
      <SearchBar onSearch={handleSearch} />
      
      {erro && <div className="error-box"><strong>Ocorreu um erro:</strong><br/>{erro}</div>}
      
      {loading && <div className="loading-spinner">Buscando dados no servidor...</div>}
      
      {profileData && <ProfileCard {...profileData} />}

      {matches.length > 0 && <div className="divider"></div>}
      
      {matches.length > 0 && <h2>HISTÓRICO RECENTE</h2>}
      
      <div className="matches-list">
        {matches.map((partida) => (
            <MatchCard key={partida.matchId} {...partida} />
        ))}
      </div>

      {matches.length > 0 && (
          <div className="load-more-container">
            <button onClick={handleLoadMore} disabled={loadingMore} className="load-more-btn">
              {loadingMore ? "CARREGANDO..." : "CARREGAR MAIS"}
            </button>
          </div>
      )}

      {!loading && !profileData && matches.length === 0 && (
          <div className="empty-state">Digite Nome#TAG para começar.</div>
      )}
    </div>
  );
}