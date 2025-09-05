import React from "react";
import { BottomNavigation, BottomNavigationAction, Paper } from "@mui/material";

export default function Navbar({ value, onChange }) {
  return (
    <Paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0 }} elevation={3}>
      <BottomNavigation value={value} onChange={onChange}>
        <BottomNavigationAction 
          label="Home" 
          icon={<span style={{ fontSize: "1.5rem", display: "inline-block", transform: "rotate(0deg)", transition: "transform 0.3s" }}
                      onMouseEnter={e => e.currentTarget.style.transform = "rotate(20deg)"}
                      onMouseLeave={e => e.currentTarget.style.transform = "rotate(0deg)"}
                    >🏠</span>} 
        />
        <BottomNavigationAction 
          label="Adicionar" 
          icon={<span style={{ fontSize: "1.5rem", display: "inline-block", transform: "scale(1)", transition: "transform 0.3s" }}
                      onMouseEnter={e => e.currentTarget.style.transform = "scale(1.3)"}
                      onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
                    >➕</span>} 
        />
        <BottomNavigationAction 
          label="Notificações" 
          icon={<span style={{ fontSize: "1.5rem" }}>🔔</span>} 
        />
        <BottomNavigationAction 
          label="Perfil" 
          icon={<span style={{ fontSize: "1.5rem" }}>👤</span>} 
        />
      </BottomNavigation>
    </Paper>
  );
}
