import { useState, useEffect, useRef } from "react";

const STYLE = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Barlow+Condensed:wght@300;400;700;900&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --black: #080808;
    --white: #f0ece4;
    --red: #c9001a;
    --dim: #1a1a1a;
    --muted: #444;
    --accent: #e8ff00;
    --border: 1px solid #2a2a2a;
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--black);
    color: var(--white);
    font-family: 'Space Mono', monospace;
    cursor: crosshair;
    overflow-x: hidden;
  }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--black); }
  ::-webkit-scrollbar-thumb { background: var(--red); }

  /* NOISE OVERLAY */
  body::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
    pointer-events: none;
    z-index: 9999;
    opacity: 0.4;
  }

  /* HEADER */
  .header {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 40px;
    height: 70px;
    border-bottom: 1px solid #1f1f1f;
    background: rgba(8,8,8,0.92);
    backdrop-filter: blur(10px);
  }

  .logo {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 28px;
    letter-spacing: 4px;
    color: var(--white);
    text-decoration: none;
    position: relative;
  }

  .logo span {
    color: var(--red);
  }

  .logo::after {
    content: '⦿';
    font-size: 10px;
    position: absolute;
    top: -4px;
    right: -16px;
    color: var(--red);
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.3; transform: scale(0.8); }
  }

  .nav-links {
    display: flex;
    gap: 32px;
    list-style: none;
  }

  .nav-links a {
    color: var(--muted);
    text-decoration: none;
    font-family: 'Space Mono', monospace;
    font-size: 11px;
    letter-spacing: 3px;
    text-transform: uppercase;
    transition: color 0.2s;
  }

  .nav-links a:hover { color: var(--white); }

  .cart-btn {
    background: none;
    border: 1px solid var(--muted);
    color: var(--white);
    padding: 8px 18px;
    font-family: 'Space Mono', monospace;
    font-size: 11px;
    letter-spacing: 2px;
    cursor: crosshair;
    transition: all 0.2s;
    position: relative;
  }

  .cart-btn:hover {
    border-color: var(--red);
    color: var(--red);
  }

  .cart-count {
    position: absolute;
    top: -8px;
    right: -8px;
    background: var(--red);
    color: var(--white);
    width: 18px;
    height: 18px;
    border-radius: 50%;
    font-size: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  /* HERO */
  .hero {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding: 0 40px 80px;
    position: relative;
    overflow: hidden;
    border-bottom: 1px solid #1f1f1f;
  }

  .hero-bg {
    position: absolute;
    inset: 0;
    background: 
      radial-gradient(ellipse 60% 80% at 80% 50%, rgba(201,0,26,0.08) 0%, transparent 70%),
      radial-gradient(ellipse 40% 60% at 20% 80%, rgba(232,255,0,0.03) 0%, transparent 60%);
  }

  .hero-ticker {
    position: absolute;
    top: 50%;
    left: 0;
    right: 0;
    transform: translateY(-50%);
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(100px, 20vw, 280px);
    color: transparent;
    -webkit-text-stroke: 1px rgba(255,255,255,0.04);
    letter-spacing: -4px;
    white-space: nowrap;
    user-select: none;
    pointer-events: none;
    animation: drift 30s linear infinite;
  }

  @keyframes drift {
    from { transform: translateY(-50%) translateX(0); }
    to { transform: translateY(-50%) translateX(-33.33%); }
  }

  .hero-eyebrow {
    font-family: 'Space Mono', monospace;
    font-size: 11px;
    letter-spacing: 6px;
    color: var(--red);
    text-transform: uppercase;
    margin-bottom: 20px;
    position: relative;
  }

  .hero-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(60px, 12vw, 160px);
    line-height: 0.9;
    letter-spacing: -2px;
    position: relative;
    z-index: 1;
  }

  .hero-title em {
    font-style: italic;
    color: var(--red);
    -webkit-text-stroke: 0;
  }

  .hero-sub {
    margin-top: 32px;
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 14px;
    letter-spacing: 2px;
    color: var(--muted);
    max-width: 400px;
    line-height: 1.8;
    position: relative;
    z-index: 1;
  }

  .hero-cta {
    margin-top: 40px;
    display: flex;
    gap: 16px;
    position: relative;
    z-index: 1;
  }

  .btn-primary {
    background: var(--red);
    color: var(--white);
    border: none;
    padding: 14px 40px;
    font-family: 'Space Mono', monospace;
    font-size: 12px;
    letter-spacing: 3px;
    text-transform: uppercase;
    cursor: crosshair;
    transition: all 0.2s;
  }

  .btn-primary:hover {
    background: var(--white);
    color: var(--black);
    transform: translate(-2px, -2px);
    box-shadow: 4px 4px 0 var(--red);
  }

  .btn-ghost {
    background: none;
    color: var(--muted);
    border: 1px solid var(--muted);
    padding: 14px 40px;
    font-family: 'Space Mono', monospace;
    font-size: 12px;
    letter-spacing: 3px;
    text-transform: uppercase;
    cursor: crosshair;
    transition: all 0.2s;
    text-decoration: none;
    display: inline-block;
  }

  .btn-ghost:hover {
    color: var(--white);
    border-color: var(--white);
  }

  /* MARQUEE */
  .marquee-wrap {
    overflow: hidden;
    background: var(--red);
    padding: 12px 0;
    border-top: 1px solid #ff0022;
    border-bottom: 1px solid #ff0022;
  }

  .marquee-track {
    display: flex;
    white-space: nowrap;
    animation: marquee 18s linear infinite;
  }

  .marquee-track span {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 16px;
    letter-spacing: 6px;
    color: var(--black);
    padding: 0 40px;
  }

  .marquee-track span.dot {
    padding: 0;
    color: rgba(0,0,0,0.4);
  }

  @keyframes marquee {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }

  /* SECTION */
  .section {
    padding: 100px 40px;
  }

  .section-header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    margin-bottom: 60px;
    border-bottom: 1px solid #1f1f1f;
    padding-bottom: 20px;
  }

  .section-label {
    font-family: 'Space Mono', monospace;
    font-size: 10px;
    letter-spacing: 5px;
    color: var(--red);
    text-transform: uppercase;
    margin-bottom: 8px;
  }

  .section-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(40px, 6vw, 80px);
    letter-spacing: -1px;
    line-height: 1;
  }

  /* PRODUCT GRID */
  .product-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 2px;
  }

  .product-card {
    background: var(--dim);
    position: relative;
    overflow: hidden;
    cursor: crosshair;
    group: true;
    border: 1px solid transparent;
    transition: border-color 0.3s;
  }

  .product-card:hover {
    border-color: var(--red);
    z-index: 2;
  }

  .product-card:hover .product-overlay {
    opacity: 1;
  }

  .product-card:hover .product-img {
    transform: scale(1.05);
  }

  .product-img-wrap {
    aspect-ratio: 3/4;
    overflow: hidden;
    background: #111;
    position: relative;
  }

  .product-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94);
    display: block;
  }

  .product-img-placeholder {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color: var(--muted);
    font-size: 48px;
    gap: 12px;
    background: linear-gradient(135deg, #111 0%, #1a1a1a 100%);
  }

  .product-img-placeholder span {
    font-family: 'Space Mono', monospace;
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: #333;
  }

  .product-overlay {
    position: absolute;
    inset: 0;
    background: rgba(8,8,8,0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.3s;
  }

  .product-badge {
    position: absolute;
    top: 16px;
    left: 16px;
    background: var(--red);
    color: var(--white);
    font-family: 'Space Mono', monospace;
    font-size: 9px;
    letter-spacing: 2px;
    text-transform: uppercase;
    padding: 4px 10px;
    z-index: 2;
  }

  .product-info {
    padding: 20px;
    border-top: 1px solid #1f1f1f;
  }

  .product-name {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 18px;
    font-weight: 700;
    letter-spacing: 1px;
    text-transform: uppercase;
    margin-bottom: 4px;
  }

  .product-desc {
    font-size: 10px;
    color: var(--muted);
    letter-spacing: 1px;
    margin-bottom: 16px;
    line-height: 1.6;
  }

  .product-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .product-price {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 28px;
    color: var(--accent);
    letter-spacing: 1px;
  }

  .add-to-cart {
    background: var(--black);
    border: 1px solid var(--muted);
    color: var(--white);
    padding: 8px 16px;
    font-family: 'Space Mono', monospace;
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
    cursor: crosshair;
    transition: all 0.2s;
  }

  .add-to-cart:hover {
    background: var(--red);
    border-color: var(--red);
    color: var(--white);
    transform: translate(-1px, -1px);
    box-shadow: 2px 2px 0 #7a0010;
  }

  .add-to-cart.added {
    background: var(--accent);
    border-color: var(--accent);
    color: var(--black);
  }

  /* SIZE SELECT */
  .size-select-wrap {
    display: flex;
    gap: 6px;
    margin-bottom: 16px;
    flex-wrap: wrap;
  }

  .size-btn {
    width: 36px;
    height: 36px;
    background: none;
    border: 1px solid var(--muted);
    color: var(--muted);
    font-family: 'Space Mono', monospace;
    font-size: 9px;
    letter-spacing: 1px;
    cursor: crosshair;
    transition: all 0.15s;
  }

  .size-btn:hover, .size-btn.active {
    border-color: var(--white);
    color: var(--white);
    background: #1f1f1f;
  }

  /* CART DRAWER */
  .cart-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.7);
    z-index: 200;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.3s;
  }

  .cart-overlay.open {
    opacity: 1;
    pointer-events: all;
  }

  .cart-drawer {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: 420px;
    max-width: 100vw;
    background: var(--black);
    border-left: 1px solid #1f1f1f;
    z-index: 201;
    transform: translateX(100%);
    transition: transform 0.4s cubic-bezier(0.25,0.46,0.45,0.94);
    display: flex;
    flex-direction: column;
  }

  .cart-drawer.open {
    transform: translateX(0);
  }

  .cart-header {
    padding: 24px 28px;
    border-bottom: 1px solid #1f1f1f;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .cart-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 28px;
    letter-spacing: 3px;
  }

  .close-btn {
    background: none;
    border: 1px solid var(--muted);
    color: var(--white);
    width: 36px;
    height: 36px;
    font-size: 16px;
    cursor: crosshair;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;
  }

  .close-btn:hover {
    border-color: var(--red);
    color: var(--red);
  }

  .cart-items {
    flex: 1;
    overflow-y: auto;
    padding: 20px 28px;
  }

  .cart-item {
    display: flex;
    gap: 16px;
    padding: 16px 0;
    border-bottom: 1px solid #1a1a1a;
  }

  .cart-item-img {
    width: 70px;
    height: 90px;
    object-fit: cover;
    background: #111;
    flex-shrink: 0;
  }

  .cart-item-info {
    flex: 1;
  }

  .cart-item-name {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 15px;
    font-weight: 700;
    letter-spacing: 1px;
    text-transform: uppercase;
    margin-bottom: 4px;
  }

  .cart-item-size {
    font-size: 10px;
    color: var(--muted);
    letter-spacing: 2px;
    margin-bottom: 12px;
  }

  .cart-item-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .qty-control {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .qty-btn {
    background: none;
    border: 1px solid var(--muted);
    color: var(--white);
    width: 26px;
    height: 26px;
    cursor: crosshair;
    font-size: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.15s;
  }

  .qty-btn:hover {
    border-color: var(--white);
  }

  .qty-num {
    font-family: 'Space Mono', monospace;
    font-size: 13px;
    min-width: 20px;
    text-align: center;
  }

  .item-price {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 22px;
    color: var(--accent);
  }

  .remove-btn {
    background: none;
    border: none;
    color: var(--muted);
    cursor: crosshair;
    font-size: 11px;
    letter-spacing: 1px;
    margin-top: 8px;
    padding: 0;
    transition: color 0.2s;
  }

  .remove-btn:hover { color: var(--red); }

  .cart-footer {
    padding: 24px 28px;
    border-top: 1px solid #1f1f1f;
  }

  .cart-subtotal {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
  }

  .subtotal-label {
    font-size: 11px;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: var(--muted);
  }

  .subtotal-amt {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 32px;
    color: var(--white);
  }

  .checkout-btn {
    width: 100%;
    background: var(--red);
    border: none;
    color: var(--white);
    padding: 18px;
    font-family: 'Space Mono', monospace;
    font-size: 12px;
    letter-spacing: 4px;
    text-transform: uppercase;
    cursor: crosshair;
    transition: all 0.2s;
    margin-bottom: 10px;
  }

  .checkout-btn:hover {
    background: var(--white);
    color: var(--black);
  }

  .cart-note {
    text-align: center;
    font-size: 9px;
    color: #333;
    letter-spacing: 2px;
    text-transform: uppercase;
  }

  .empty-cart {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    color: var(--muted);
    gap: 12px;
  }

  .empty-cart-icon {
    font-size: 48px;
    opacity: 0.3;
  }

  .empty-cart p {
    font-size: 11px;
    letter-spacing: 3px;
    text-transform: uppercase;
  }

  /* UPLOAD MODAL */
  .modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.85);
    z-index: 300;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
  }

  .modal {
    background: var(--black);
    border: 1px solid #2a2a2a;
    width: 100%;
    max-width: 560px;
    padding: 40px;
    position: relative;
  }

  .modal h2 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 40px;
    letter-spacing: 3px;
    margin-bottom: 8px;
  }

  .modal-sub {
    font-size: 10px;
    color: var(--muted);
    letter-spacing: 2px;
    margin-bottom: 32px;
    text-transform: uppercase;
  }

  .form-group {
    margin-bottom: 20px;
  }

  .form-label {
    display: block;
    font-size: 9px;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 8px;
  }

  .form-input {
    width: 100%;
    background: var(--dim);
    border: 1px solid #2a2a2a;
    color: var(--white);
    padding: 12px 16px;
    font-family: 'Space Mono', monospace;
    font-size: 13px;
    outline: none;
    transition: border-color 0.2s;
  }

  .form-input:focus {
    border-color: var(--red);
  }

  .form-input::placeholder {
    color: #333;
  }

  .upload-zone {
    border: 2px dashed #2a2a2a;
    padding: 40px;
    text-align: center;
    cursor: crosshair;
    transition: all 0.2s;
    position: relative;
    background: #0c0c0c;
  }

  .upload-zone:hover, .upload-zone.drag {
    border-color: var(--red);
    background: rgba(201,0,26,0.03);
  }

  .upload-zone input {
    position: absolute;
    inset: 0;
    opacity: 0;
    cursor: crosshair;
  }

  .upload-icon {
    font-size: 32px;
    margin-bottom: 12px;
    display: block;
    color: var(--muted);
  }

  .upload-text {
    font-size: 10px;
    letter-spacing: 2px;
    color: var(--muted);
    text-transform: uppercase;
  }

  .upload-preview {
    width: 100%;
    max-height: 160px;
    object-fit: cover;
    margin-top: 16px;
    border: 1px solid #2a2a2a;
  }

  .modal-actions {
    display: flex;
    gap: 12px;
    margin-top: 28px;
  }

  /* CHECKOUT MODAL */
  .checkout-form .form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  .order-summary {
    background: var(--dim);
    padding: 20px;
    margin-bottom: 24px;
    border: 1px solid #1f1f1f;
  }

  .order-summary h4 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 18px;
    letter-spacing: 2px;
    margin-bottom: 12px;
    color: var(--muted);
  }

  .order-row {
    display: flex;
    justify-content: space-between;
    font-size: 11px;
    color: var(--muted);
    margin-bottom: 6px;
    letter-spacing: 1px;
  }

  .order-total {
    border-top: 1px solid #2a2a2a;
    margin-top: 10px;
    padding-top: 10px;
    font-family: 'Bebas Neue', sans-serif;
    font-size: 22px;
    color: var(--white);
  }

  /* MANIFESTO */
  .manifesto {
    padding: 120px 40px;
    background: var(--dim);
    border-top: 1px solid #1f1f1f;
    border-bottom: 1px solid #1f1f1f;
    position: relative;
    overflow: hidden;
  }

  .manifesto-text {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(28px, 5vw, 60px);
    letter-spacing: 1px;
    line-height: 1.2;
    max-width: 900px;
    position: relative;
    z-index: 1;
  }

  .manifesto-text em {
    color: var(--red);
    font-style: normal;
  }

  .manifesto::before {
    content: '✕';
    position: absolute;
    right: 40px;
    top: 50%;
    transform: translateY(-50%);
    font-size: clamp(100px, 20vw, 260px);
    color: rgba(255,255,255,0.02);
    font-family: 'Bebas Neue', sans-serif;
    user-select: none;
  }

  /* ADMIN BANNER */
  .admin-bar {
    background: var(--accent);
    color: var(--black);
    text-align: center;
    padding: 10px;
    font-family: 'Space Mono', monospace;
    font-size: 10px;
    letter-spacing: 3px;
    text-transform: uppercase;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 20px;
  }

  .admin-bar button {
    background: var(--black);
    color: var(--accent);
    border: none;
    padding: 6px 16px;
    font-family: 'Space Mono', monospace;
    font-size: 10px;
    letter-spacing: 2px;
    cursor: crosshair;
    text-transform: uppercase;
  }

  /* TOAST */
  .toast {
    position: fixed;
    bottom: 32px;
    left: 50%;
    transform: translateX(-50%) translateY(100px);
    background: var(--dim);
    border: 1px solid var(--red);
    border-left: 4px solid var(--red);
    color: var(--white);
    padding: 14px 24px;
    font-family: 'Space Mono', monospace;
    font-size: 11px;
    letter-spacing: 2px;
    z-index: 9998;
    transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    white-space: nowrap;
  }

  .toast.show {
    transform: translateX(-50%) translateY(0);
  }

  /* FOOTER */
  .footer {
    padding: 60px 40px;
    border-top: 1px solid #1f1f1f;
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 40px;
  }

  .footer-brand {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 36px;
    letter-spacing: 4px;
    margin-bottom: 12px;
  }

  .footer-brand span { color: var(--red); }

  .footer-copy {
    font-size: 10px;
    color: #333;
    letter-spacing: 2px;
    line-height: 1.8;
  }

  .footer-heading {
    font-family: 'Space Mono', monospace;
    font-size: 10px;
    letter-spacing: 4px;
    text-transform: uppercase;
    color: var(--red);
    margin-bottom: 20px;
  }

  .footer-links {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .footer-links li {
    font-size: 11px;
    color: var(--muted);
    letter-spacing: 1px;
    cursor: crosshair;
    transition: color 0.2s;
  }

  .footer-links li:hover { color: var(--white); }

  .footer-bottom {
    border-top: 1px solid #1a1a1a;
    padding: 20px 40px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .footer-bottom p {
    font-size: 9px;
    color: #2a2a2a;
    letter-spacing: 3px;
    text-transform: uppercase;
  }

  /* SCROLLBAR INDICATOR */
  .scroll-line {
    position: fixed;
    top: 0;
    left: 0;
    height: 2px;
    background: var(--red);
    z-index: 9997;
    transition: width 0.1s;
  }

  /* SUCCESS SCREEN */
  .success-screen {
    text-align: center;
    padding: 20px 0;
  }

  .success-icon {
    font-size: 48px;
    margin-bottom: 16px;
    display: block;
  }

  .success-screen h2 {
    font-size: 32px;
    margin-bottom: 8px;
  }

  .success-screen p {
    color: var(--muted);
    font-size: 11px;
    letter-spacing: 2px;
  }

  @media (max-width: 768px) {
    .header { padding: 0 20px; }
    .nav-links { display: none; }
    .hero { padding: 0 20px 60px; }
    .section { padding: 60px 20px; }
    .footer { grid-template-columns: 1fr; padding: 40px 20px; }
    .footer-bottom { padding: 20px; flex-direction: column; gap: 10px; }
    .checkout-form .form-row { grid-template-columns: 1fr; }
    .cart-drawer { width: 100vw; }
    .manifesto { padding: 80px 20px; }
    .section-header { flex-direction: column; align-items: flex-start; gap: 16px; }
  }
`;

const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: "Eye Of The Cult",
    desc: "Screen printed heavy cotton — 380gsm",
    price: 65,
    badge: "LIMITED",
    img: null,
    sizes: ["XS","S","M","L","XL","XXL"],
    color: "#c9001a"
  },
  {
    id: 2,
    name: "They Don't See",
    desc: "Oversized drop shoulder — screen print front & back",
    price: 70,
    badge: "NEW",
    img: null,
    sizes: ["S","M","L","XL","XXL"],
    color: "#222"
  },
  {
    id: 3,
    name: "666 Members",
    desc: "Black on black tonal print — washed vintage",
    price: 60,
    badge: null,
    img: null,
    sizes: ["XS","S","M","L","XL"],
    color: "#111"
  },
  {
    id: 4,
    name: "Join Or Don't",
    desc: "Cold dye technique — hand distressed print",
    price: 75,
    badge: "EXCLUSIVE",
    img: null,
    sizes: ["S","M","L","XL","XXL"],
    color: "#0a0a0a"
  },
];

function Toast({ msg, show }) {
  return (
    <div className={`toast ${show ? "show" : ""}`}>
      {msg}
    </div>
  );
}

function ProductCard({ product, onAddToCart, onQuickView }) {
  const [selectedSize, setSelectedSize] = useState(null);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    if (!selectedSize) {
      alert("Please select a size");
      return;
    }
    onAddToCart({ ...product, selectedSize });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="product-card">
      {product.badge && <div className="product-badge">{product.badge}</div>}
      <div className="product-img-wrap">
        {product.img ? (
          <img src={product.img} alt={product.name} className="product-img" />
        ) : (
          <div className="product-img-placeholder">
            <span style={{fontSize:32, opacity:0.2}}>✕</span>
            <span>NO IMAGE</span>
          </div>
        )}
        <div className="product-overlay">
          <button className="btn-ghost" onClick={() => onQuickView(product)} style={{cursor:'crosshair'}}>
            QUICK VIEW
          </button>
        </div>
      </div>
      <div className="product-info">
        <div className="product-name">{product.name}</div>
        <div className="product-desc">{product.desc}</div>
        <div className="size-select-wrap">
          {product.sizes.map(s => (
            <button
              key={s}
              className={`size-btn ${selectedSize === s ? "active" : ""}`}
              onClick={() => setSelectedSize(s)}
            >{s}</button>
          ))}
        </div>
        <div className="product-footer">
          <div className="product-price">${product.price}</div>
          <button
            className={`add-to-cart ${added ? "added" : ""}`}
            onClick={handleAdd}
          >
            {added ? "ADDED ✓" : "+ CART"}
          </button>
        </div>
      </div>
    </div>
  );
}

function CartDrawer({ open, onClose, cart, onUpdate, onCheckout }) {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const update = (id, size, delta) => {
    onUpdate(cart.map(i => {
      if (i.id === id && i.selectedSize === size) {
        const qty = i.qty + delta;
        return qty <= 0 ? null : { ...i, qty };
      }
      return i;
    }).filter(Boolean));
  };

  return (
    <>
      <div className={`cart-overlay ${open ? "open" : ""}`} onClick={onClose} />
      <div className={`cart-drawer ${open ? "open" : ""}`}>
        <div className="cart-header">
          <div className="cart-title">YOUR BAG ({cart.length})</div>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">⊗</div>
              <p>Your bag is empty</p>
            </div>
          ) : cart.map((item, i) => (
            <div className="cart-item" key={i}>
              {item.img
                ? <img src={item.img} alt={item.name} className="cart-item-img" />
                : <div className="cart-item-img" style={{background:'#111',display:'flex',alignItems:'center',justifyContent:'center',color:'#333',fontSize:24}}>✕</div>
              }
              <div className="cart-item-info">
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-size">SIZE: {item.selectedSize}</div>
                <div className="cart-item-footer">
                  <div className="qty-control">
                    <button className="qty-btn" onClick={() => update(item.id, item.selectedSize, -1)}>−</button>
                    <span className="qty-num">{item.qty}</span>
                    <button className="qty-btn" onClick={() => update(item.id, item.selectedSize, +1)}>+</button>
                  </div>
                  <div className="item-price">${item.price * item.qty}</div>
                </div>
                <button className="remove-btn" onClick={() => onUpdate(cart.filter((_, j) => j !== i))}>
                  REMOVE
                </button>
              </div>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-subtotal">
              <span className="subtotal-label">SUBTOTAL</span>
              <span className="subtotal-amt">${subtotal}</span>
            </div>
            <button className="checkout-btn" onClick={onCheckout}>
              PROCEED TO CHECKOUT →
            </button>
            <p className="cart-note">FREE SHIPPING ON ORDERS OVER $100</p>
          </div>
        )}
      </div>
    </>
  );
}

function UploadModal({ onClose, onSave }) {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");
  const [img, setImg] = useState(null);
  const [badge, setBadge] = useState("");
  const [drag, setDrag] = useState(false);
  const fileRef = useRef();

  const handleImg = (file) => {
    if (!file) return;
    const r = new FileReader();
    r.onload = e => setImg(e.target.result);
    r.readAsDataURL(file);
  };

  const handleSave = () => {
    if (!name || !price) return;
    onSave({
      id: Date.now(),
      name,
      desc,
      price: parseFloat(price),
      badge: badge || null,
      img,
      sizes: ["XS","S","M","L","XL","XXL"],
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <button className="close-btn" onClick={onClose} style={{position:'absolute',top:20,right:20}}>✕</button>
        <h2>ADD PRODUCT</h2>
        <p className="modal-sub">Upload a new tee to the collection</p>

        <div
          className={`upload-zone ${drag ? "drag" : ""}`}
          onDragOver={e => { e.preventDefault(); setDrag(true); }}
          onDragLeave={() => setDrag(false)}
          onDrop={e => { e.preventDefault(); setDrag(false); handleImg(e.dataTransfer.files[0]); }}
        >
          <input type="file" accept="image/*" onChange={e => handleImg(e.target.files[0])} ref={fileRef} />
          {img ? (
            <img src={img} alt="preview" className="upload-preview" />
          ) : (
            <>
              <span className="upload-icon">⊕</span>
              <p className="upload-text">DRAG & DROP OR CLICK TO UPLOAD</p>
            </>
          )}
        </div>

        <div className="form-group" style={{marginTop:20}}>
          <label className="form-label">Product Name *</label>
          <input className="form-input" placeholder="E.g. SHADOW RITUAL TEE" value={name} onChange={e => setName(e.target.value)} />
        </div>
        <div className="form-group">
          <label className="form-label">Description</label>
          <input className="form-input" placeholder="Material, print details..." value={desc} onChange={e => setDesc(e.target.value)} />
        </div>
        <div className="checkout-form">
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Price ($) *</label>
              <input className="form-input" type="number" placeholder="65" value={price} onChange={e => setPrice(e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Badge (optional)</label>
              <input className="form-input" placeholder="LIMITED, NEW, etc." value={badge} onChange={e => setBadge(e.target.value)} />
            </div>
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn-primary" onClick={handleSave}>ADD TO STORE</button>
          <button className="btn-ghost" onClick={onClose}>CANCEL</button>
        </div>
      </div>
    </div>
  );
}

function CheckoutModal({ cart, onClose, onSuccess }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ first:'', last:'', email:'', address:'', city:'', zip:'', card:'', exp:'', cvv:'' });
  const subtotal = cart.reduce((s,i) => s + i.price * i.qty, 0);
  const shipping = subtotal >= 100 ? 0 : 8.99;
  const total = subtotal + shipping;

  const set = (k, v) => setForm(f => ({...f, [k]:v}));
  const inp = (k, ph, type="text") => (
    <input className="form-input" placeholder={ph} type={type} value={form[k]} onChange={e => set(k, e.target.value)} />
  );

  if (step === 3) return (
    <div className="modal-overlay">
      <div className="modal" style={{textAlign:'center'}}>
        <div className="success-screen">
          <span className="success-icon">⊛</span>
          <h2 style={{fontFamily:"'Bebas Neue', sans-serif", fontSize:48, letterSpacing:4, marginBottom:16}}>ORDER CONFIRMED</h2>
          <p style={{marginBottom:8}}>YOU'RE NOW PART OF THE CULT.</p>
          <p>Check your email for order details.</p>
          <button className="btn-primary" style={{marginTop:32}} onClick={onSuccess}>CONTINUE SHOPPING</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{maxWidth:600, maxHeight:'90vh', overflowY:'auto'}}>
        <button className="close-btn" onClick={onClose} style={{position:'absolute',top:20,right:20}}>✕</button>

        <div style={{display:'flex', gap:8, marginBottom:28}}>
          {["SHIPPING","PAYMENT","CONFIRM"].map((s,i) => (
            <div key={s} style={{
              flex:1, textAlign:'center', padding:'8px 0', borderBottom:`2px solid ${step===i+1?'var(--red)':'#222'}`,
              fontFamily:"'Space Mono', monospace", fontSize:9, letterSpacing:3, color: step===i+1?'var(--white)':'var(--muted)',
              textTransform:'uppercase'
            }}>{s}</div>
          ))}
        </div>

        <div className="order-summary">
          <h4>ORDER SUMMARY</h4>
          {cart.map((item, i) => (
            <div className="order-row" key={i}>
              <span>{item.name} ({item.selectedSize}) × {item.qty}</span>
              <span>${item.price * item.qty}</span>
            </div>
          ))}
          <div className="order-row"><span>SHIPPING</span><span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span></div>
          <div className="order-row order-total"><span>TOTAL</span><span style={{color:'var(--accent)'}}>$ {total.toFixed(2)}</span></div>
        </div>

        {step === 1 && (
          <div className="checkout-form">
            <h2 style={{fontFamily:"'Bebas Neue',sans-serif", fontSize:32, letterSpacing:3, marginBottom:4}}>SHIPPING</h2>
            <p className="modal-sub">WHERE DO WE SEND THE GOODS</p>
            <div className="form-row">
              <div className="form-group"><label className="form-label">First Name</label>{inp('first','KAMEL')}</div>
              <div className="form-group"><label className="form-label">Last Name</label>{inp('last','SMITH')}</div>
            </div>
            <div className="form-group"><label className="form-label">Email</label>{inp('email','your@email.com','email')}</div>
            <div className="form-group"><label className="form-label">Address</label>{inp('address','123 Street Ave')}</div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">City</label>{inp('city','Houston')}</div>
              <div className="form-group"><label className="form-label">ZIP</label>{inp('zip','77001')}</div>
            </div>
            <button className="btn-primary" style={{width:'100%',marginTop:8}} onClick={() => setStep(2)}>CONTINUE →</button>
          </div>
        )}

        {step === 2 && (
          <div className="checkout-form">
            <h2 style={{fontFamily:"'Bebas Neue',sans-serif", fontSize:32, letterSpacing:3, marginBottom:4}}>PAYMENT</h2>
            <p className="modal-sub">CARD DETAILS — 256-BIT ENCRYPTED</p>
            <div className="form-group"><label className="form-label">Card Number</label>{inp('card','•••• •••• •••• ••••')}</div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">Expiry</label>{inp('exp','MM / YY')}</div>
              <div className="form-group"><label className="form-label">CVV</label>{inp('cvv','•••')}</div>
            </div>
            <div className="modal-actions">
              <button className="btn-primary" style={{flex:1}} onClick={() => setStep(3)}>PLACE ORDER →</button>
              <button className="btn-ghost" onClick={() => setStep(1)}>BACK</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function NotACult() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [toast, setToast] = useState({ msg: "", show: false });
  const [scroll, setScroll] = useState(0);
  const [quickView, setQuickView] = useState(null); // eslint-disable-line no-unused-vars

  useEffect(() => {
    const onScroll = () => {
      const s = window.scrollY;
      const h = document.body.scrollHeight - window.innerHeight;
      setScroll(h > 0 ? (s / h) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const showToast = (msg) => {
    setToast({ msg, show: true });
    setTimeout(() => setToast(t => ({ ...t, show: false })), 2500);
  };

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id && i.selectedSize === product.selectedSize);
      if (existing) return prev.map(i => i.id === product.id && i.selectedSize === product.selectedSize ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`${product.name} — SIZE ${product.selectedSize} ADDED`);
  };

  const addProduct = (p) => {
    setProducts(prev => [...prev, p]);
    showToast("PRODUCT ADDED TO STORE");
  };

  const totalItems = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <>
      <style>{STYLE}</style>

      <div className="scroll-line" style={{ width: `${scroll}%` }} />

      {/* ADMIN BAR */}
      <div className="admin-bar">
        ⊛ ADMIN MODE — MANAGE YOUR STORE
        <button onClick={() => setUploadOpen(true)}>+ ADD PRODUCT</button>
      </div>

      {/* HEADER */}
      <header className="header">
        <button className="logo" onClick={() => window.scrollTo({top:0,behavior:'smooth'})} style={{background:'none',border:'none',cursor:'crosshair'}}>NOT A <span>CULT</span></button>
        <ul className="nav-links">
          <li><a href="#shop">Shop</a></li>
          <li><a href="#about">Manifesto</a></li>
          <li><button style={{background:'none',border:'none',color:'var(--muted)',fontFamily:"'Space Mono',monospace",fontSize:11,letterSpacing:3,textTransform:'uppercase',cursor:'crosshair'}}>Size Guide</button></li>
          <li><button style={{background:'none',border:'none',color:'var(--muted)',fontFamily:"'Space Mono',monospace",fontSize:11,letterSpacing:3,textTransform:'uppercase',cursor:'crosshair'}}>Contact</button></li>
        </ul>
        <button className="cart-btn" onClick={() => setCartOpen(true)}>
          BAG
          {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
        </button>
      </header>

      {/* HERO */}
      <section className="hero" style={{paddingTop:70}}>
        <div className="hero-bg" />
        <div className="hero-ticker">NOT A CULT · NOT A CULT · NOT A CULT · NOT A CULT ·</div>
        <div>
          <div className="hero-eyebrow">SCREEN PRINTED STREETWEAR — SS25</div>
          <h1 className="hero-title">
            WE DON'T<br />
            FOLLOW<br />
            <em>RULES.</em>
          </h1>
          <p className="hero-sub">
            Heavy cotton tees. Hand screen printed. Limited runs. You either wear it or you don't understand it.
          </p>
          <div className="hero-cta">
            <button className="btn-primary" onClick={() => document.getElementById('shop')?.scrollIntoView({behavior:'smooth'})}>
              SHOP NOW
            </button>
            <a className="btn-ghost" href="#about">OUR MANIFESTO</a>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-wrap">
        <div className="marquee-track">
          {Array.from({length:2}).map((_,k) => (
            <span key={k}>
              {["NOT A CULT","SCREEN PRINTED","LIMITED RUNS","WEAR THE TRUTH","NOT A CULT","JOIN OR DON'T","HEAVY COTTON","HAND CRAFTED"].map((t, i) => (
                <span key={i}>{t} <span className="dot">✕</span> </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* SHOP */}
      <section className="section" id="shop">
        <div className="section-header">
          <div>
            <div className="section-label">The Collection</div>
            <h2 className="section-title">CURRENT DROP</h2>
          </div>
          <button className="cart-btn" onClick={() => setUploadOpen(true)} style={{border:'1px solid var(--red)', color:'var(--red)'}}>
            + UPLOAD TEE
          </button>
        </div>
        <div className="product-grid">
          {products.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              onAddToCart={addToCart}
              onQuickView={setQuickView}
            />
          ))}
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="manifesto" id="about">
        <div className="section-label" style={{marginBottom:24}}>{"//"} MANIFESTO</div>
        <p className="manifesto-text">
          We didn't start a brand. We started a <em>signal</em>. For those who see through the noise.
          Every tee is printed by hand. Every run is limited. You don't find us — <em>you recognize us.</em>{" "}
          Not a cult. Just a frequency most people can't tune into.
        </p>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div>
          <div className="footer-brand">NOT A <span>CULT</span></div>
          <p className="footer-copy">Screen printed tees.<br />Limited drops.<br />Houston, TX.</p>
        </div>
        <div>
          <div className="footer-heading">Navigate</div>
          <ul className="footer-links">
            {["Shop","Size Guide","About","Lookbook","Contact"].map(l => <li key={l}>{l}</li>)}
          </ul>
        </div>
        <div>
          <div className="footer-heading">Info</div>
          <ul className="footer-links">
            {["Shipping Policy","Returns","Care Instructions","Wholesale"].map(l => <li key={l}>{l}</li>)}
          </ul>
        </div>
      </footer>
      <div className="footer-bottom">
        <p>© 2025 NOT A CULT. ALL RIGHTS RESERVED.</p>
        <p>HOUSTON, TX · NOT A CULT ⦿</p>
      </div>

      {/* CART */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdate={setCart}
        onCheckout={() => { setCartOpen(false); setCheckoutOpen(true); }}
      />

      {/* UPLOAD MODAL */}
      {uploadOpen && (
        <UploadModal onClose={() => setUploadOpen(false)} onSave={addProduct} />
      )}

      {/* CHECKOUT */}
      {checkoutOpen && (
        <CheckoutModal
          cart={cart}
          onClose={() => setCheckoutOpen(false)}
          onSuccess={() => { setCheckoutOpen(false); setCart([]); showToast("ORDER PLACED. WELCOME TO THE CULT."); }}
        />
      )}

      {/* TOAST */}
      <Toast msg={toast.msg} show={toast.show} />
    </>
  );
}

