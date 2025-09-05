import React from "react";
import { Button, Box, Typography, Avatar } from "@mui/material";

export default function Login({ onLogin, onCreateAccount }) {
  return (
    <Box
      sx={{
        backgroundColor: "#2196F3", // azul do novo layout
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
      }}
    >
      {/* Avatar circular */}
      <Avatar
        sx={{
          bgcolor: "#fff",
          color: "#2196F3",
          width: 80,
          height: 80,
          fontSize: 32,
          mb: 2,
        }}
      >
        T
      </Avatar>

      {/* Título */}
      <Typography variant="h4" sx={{ fontWeight: "bold", color: "#fff" }}>
        Tappy
      </Typography>

      {/* Subtítulos */}
      <Typography variant="body1" sx={{ color: "#fff", textAlign: "center" }}>
        Conecte-se aos negócios locais
      </Typography>
      <Typography variant="body2" sx={{ color: "#fff", textAlign: "center", mb: 4 }}>
        Descubra, compartilhe, conecte-se
      </Typography>

      {/* Botões */}
      <Box sx={{ display: "flex", flexDirection: "column", width: "80%", gap: 2 }}>
        <Button
          variant="contained"
          onClick={onCreateAccount}
          sx={{
            bgcolor: "#FFC107",
            color: "#000",
            borderRadius: 2,
            fontWeight: "bold",
            fontSize: "1rem",
            "&:hover": { bgcolor: "#FFB300" },
          }}
        >
          Criar Conta
        </Button>

        <Button
          variant="outlined"
          onClick={onLogin}
          sx={{
            borderColor: "#fff",
            color: "#fff",
            borderRadius: 2,
            fontWeight: "bold",
            fontSize: "1rem",
            "&:hover": { borderColor: "#fff", bgcolor: "rgba(255,255,255,0.1)" },
          }}
        >
          Entrar
        </Button>
      </Box>
    </Box>
  );
}
