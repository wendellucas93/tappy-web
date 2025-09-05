import React from "react";
import { Box, Typography } from "@mui/material";

export default function NegociosProximos({ negocios }) {
  return (
    <Box sx={{
      width: "100%",
      bgcolor: "#fff",
      p: 2,
      display: "flex",
      justifyContent: "center",
      flexWrap: "wrap",
      gap: 2,
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16
    }}>
      {negocios.map((n, index) => (
        <Box key={index} sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <Typography sx={{ fontSize: "1.5rem" }}>{n.emoji}</Typography>
          <Typography sx={{ fontWeight: "bold" }}>{n.nome}</Typography>
        </Box>
      ))}
    </Box>
  );
}
