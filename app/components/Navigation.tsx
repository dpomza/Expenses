"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, List, PlusCircle, Tag, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "/",           label: "Dashboard", icon: LayoutDashboard },
  { href: "/expenses",   label: "Expenses",  icon: List            },
  { href: "/add",        label: "Add",       icon: PlusCircle      },
  { href: "/categories", label: "Categories",icon: Tag             },
];

export default function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav
      style={{
        background: "rgba(1,11,20,0.95)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(0,255,255,0.2)",
        boxShadow: "0 1px 0 rgba(0,255,255,0.08), 0 4px 20px rgba(0,0,0,0.5)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      {/* Top neon line */}
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0,
        height: "1px",
        background: "linear-gradient(90deg, transparent 0%, rgba(0,255,255,0.8) 30%, rgba(0,255,255,1) 50%, rgba(0,255,255,0.8) 70%, transparent 100%)",
        boxShadow: "0 0 8px rgba(0,255,255,0.8)",
      }} />

      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between" style={{ height: "56px" }}>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div style={{
              width: 32, height: 32,
              background: "linear-gradient(135deg, #0ff 0%, #06b6d4 100%)",
              borderRadius: 3,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--font-orbitron)",
              fontWeight: 900,
              fontSize: 14,
              color: "#010b14",
              boxShadow: "0 0 16px rgba(0,255,255,0.6), 0 0 4px rgba(0,255,255,0.9)",
            }}>$</div>
            <span
              className="tron-flicker"
              style={{
                fontFamily: "var(--font-orbitron)",
                fontWeight: 800,
                fontSize: 13,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#0ff",
                textShadow: "0 0 8px #0ff, 0 0 20px rgba(0,255,255,0.5), 0 0 40px rgba(0,255,255,0.2)",
              }}
            >
              ControlGastos
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {links.map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "6px 14px",
                    borderRadius: 3,
                    fontFamily: "var(--font-orbitron)",
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    transition: "all 0.15s",
                    textDecoration: "none",
                    ...(active ? {
                      background: "rgba(0,255,255,0.12)",
                      color: "#0ff",
                      border: "1px solid rgba(0,255,255,0.55)",
                      boxShadow: "0 0 12px rgba(0,255,255,0.25), inset 0 0 12px rgba(0,255,255,0.05)",
                    } : {
                      background: "transparent",
                      color: "rgba(0,255,255,0.55)",
                      border: "1px solid transparent",
                    }),
                  }}
                  onMouseEnter={(e) => {
                    if (!active) {
                      e.currentTarget.style.color = "#0ff";
                      e.currentTarget.style.background = "rgba(0,255,255,0.06)";
                      e.currentTarget.style.border = "1px solid rgba(0,255,255,0.3)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!active) {
                      e.currentTarget.style.color = "rgba(0,255,255,0.55)";
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.border = "1px solid transparent";
                    }
                  }}
                >
                  <Icon size={12} />
                  {label}
                </Link>
              );
            })}
          </div>

          {/* Mobile button */}
          <button
            className="md:hidden p-2"
            style={{ color: "#0ff" }}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div style={{ borderTop: "1px solid rgba(0,255,255,0.15)", paddingBottom: 8 }}>
            {links.map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "12px 16px",
                    fontFamily: "var(--font-orbitron)",
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: active ? "#0ff" : "rgba(0,255,255,0.55)",
                    background: active ? "rgba(0,255,255,0.06)" : "transparent",
                    textDecoration: "none",
                  }}
                >
                  <Icon size={13} />
                  {label}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
}
