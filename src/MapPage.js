import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Box, Typography, Paper, IconButton, AppBar, Toolbar, Button, Badge, TextField } from "@mui/material";
import NegociosProximos from "./NegociosProximos";
import "./MapPage.css";

// Hook para centralizar e aplicar zoom automaticamente
function FollowUser({ coords, follow, zoomLevel }) {
  const map = useMap();
  useEffect(() => {
    if (coords && follow) map.setView(coords, zoomLevel || 15);
  }, [coords, follow, zoomLevel, map]);
  return null;
}

export default function MapPage({ onLogout }) {
  const [userPosition, setUserPosition] = useState(null);
  const [userAddress, setUserAddress] = useState("Obtendo endereço...");
  const [searchCoords, setSearchCoords] = useState(null);
  const [searchValue, setSearchValue] = useState("");
  const [followUser, setFollowUser] = useState(true);
  const notificationCount = 3;

  const negociosProximos = [
    { emoji: "🍞", nome: "Padarias" },
    { emoji: "💅", nome: "Beleza" },
    { emoji: "☕", nome: "Café" },
    { emoji: "🏪", nome: "Loja" },
  ];

  // Ícone do usuário vibrante e pulsante
  const userIcon = L.divIcon({
    className: "emoji-jump-user",
    html: `<div>🧍</div>`,
    iconSize: [70, 70],
    iconAnchor: [35, 70],
  });

  const emojiIcon = L.divIcon({
    className: "emoji-jump",
    html: "📍",
    iconSize: [30, 30],
    iconAnchor: [15, 30],
  });

  // Solicitar GPS ao carregar a página
  useEffect(() => {
    if (!navigator.geolocation) {
      alert("Geolocalização não suportada neste navegador!");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const coords = [pos.coords.latitude, pos.coords.longitude];
        setUserPosition(coords);

        // Reverse geocoding
        try {
          const url = `https://nominatim.openstreetmap.org/reverse?lat=${coords[0]}&lon=${coords[1]}&format=json`;
          const response = await fetch(url, { headers: { "User-Agent": "TappyApp/1.0" } });
          const data = await response.json();
          setUserAddress(data.display_name || "Endereço não encontrado");
        } catch (err) {
          setUserAddress("Endereço não encontrado");
        }
      },
      (err) => {
        console.error("Erro ao obter localização:", err);
        alert("Não foi possível obter sua localização. Usando fallback.");
        setUserPosition([-23.55052, -46.633308]); // fallback SP
        setUserAddress("Endereço não encontrado");
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, []);

  // Buscar coordenadas pelo texto
  async function getCoordinates(query) {
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&countrycodes=BR&limit=1`;
      const response = await fetch(url, { headers: { "User-Agent": "TappyApp/1.0" } });
      const data = await response.json();
      if (data && data.length > 0) return [parseFloat(data[0].lat), parseFloat(data[0].lon)];
      return null;
    } catch (err) {
      console.error("Erro ao buscar coordenadas:", err);
      return null;
    }
  }

  const handleSearch = async () => {
    if (!searchValue) return;
    const coords = await getCoordinates(searchValue);
    if (coords) {
      setSearchCoords(coords);
      setFollowUser(false); // parar de seguir usuário ao pesquisar
    } else {
      alert("Endereço não localizado!");
    }
  };

  return (
    <Box sx={{ backgroundColor: "#2196F3", minHeight: "100vh", pb: 12 }}>
      {/* Barra superior */}
      <AppBar position="static" sx={{ backgroundColor: "#fff", color: "#2196F3", boxShadow: 3 }}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Box sx={{ display: "flex", flexDirection: "column" }}>
            <Typography variant="h6" sx={{ fontWeight: "bold", color: "#2196F3" }}>TAPPY</Typography>
            <Typography variant="caption" sx={{ color: "#2196F3" }}>Explore lojas próximas de você!</Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <IconButton>
              <Badge badgeContent={notificationCount} color="error"><span style={{ fontSize: "1.5rem" }}>🔔</span></Badge>
            </IconButton>
            <Button variant="outlined" onClick={onLogout} sx={{ ml: 1, borderColor: "#2196F3", color: "#2196F3", "&:hover": { bgcolor: "rgba(33,150,243,0.1)" } }}>Logout</Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Mapa */}
      <Box sx={{ display: "flex", justifyContent: "center", mt: 2, position: "relative" }}>
        <Paper elevation={5} sx={{ width: "90%", height: "60vh", borderRadius: 3, overflow: "hidden", border: "2px solid #fff", position: "relative" }}>
          {userPosition ? (
            <MapContainer center={userPosition} zoom={17} style={{ height: "100%", width: "100%" }}>
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

              {/* Marker do usuário */}
              <Marker position={userPosition} icon={userIcon} eventHandlers={{ click: () => setFollowUser(true) }}>
                <Popup>{userAddress}</Popup>
              </Marker>

              {/* Marker do endereço pesquisado */}
              {searchCoords && <Marker position={searchCoords} icon={emojiIcon}><Popup>{searchValue}</Popup></Marker>}

              {/* Segue usuário com zoom */}
              <FollowUser coords={userPosition} follow={followUser} zoomLevel={17} />
            </MapContainer>
          ) : (
            <Typography sx={{ mt: 4, color: "#fff", textAlign: "center" }}>Obtendo localização...</Typography>
          )}

          {/* Barra de pesquisa */}
          <Box sx={{ position: "absolute", top: 10, left: "50%", transform: "translateX(-50%)", zIndex: 1000, width: "80%", display: "flex", gap: 1, backgroundColor: "rgba(255,255,255,0.9)", borderRadius: 2, p: 1 }}>
            <TextField fullWidth size="small" placeholder="Digite CEP, rua ou endereço" value={searchValue} onChange={(e) => setSearchValue(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleSearch()} />
            <Button variant="contained" onClick={handleSearch}>Buscar</Button>
          </Box>
        </Paper>
      </Box>

      {/* Negócios próximos */}
      <NegociosProximos negocios={negociosProximos} />
    </Box>
  );
}
