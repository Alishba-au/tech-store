[1mdiff --git a/index.html.html b/index.html.html[m
[1mdeleted file mode 100644[m
[1mindex 534ead7..0000000[m
[1m--- a/index.html.html[m
[1m+++ /dev/null[m
[36m@@ -1,64 +0,0 @@[m
[31m-<!-- Name: Alishba Aftab | Reg No: 2603410 | Date: 13th December, 2026 | Description: E-commerce Shop with Dynamic Cart -->[m
[31m-<!DOCTYPE html>[m
[31m-<html lang="en">[m
[31m-<head>[m
[31m-  <meta charset="UTF-8">[m
[31m-  <title>Tech Store - Home (Alishba Aftab)</title>[m
[31m-  <link rel="stylesheet" href="css/lab13.css">[m
[31m-  <link rel="stylesheet" href="css/shop.css">[m
[31m-  <style>[m
[31m-    /* Fallback layout styles in case shop.css needs extra spacing */[m
[31m-    .shop-layout { display: flex; flex-wrap: wrap; gap: 25px; max-width: 1100px; margin: 25px auto; padding: 0 15px; }[m
[31m-    #products { flex: 2; display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 15px; }[m
[31m-    .product-card { border: 1px solid #ddd; border-radius: 8px; padding: 15px; text-align: center; background: #fff; color: #222; }[m
[31m-    .product-card img { width: 100px; height: 100px; object-fit: contain; }[m
[31m-    .cart-panel { flex: 1; min-width: 300px; border: 1px solid #ddd; border-radius: 8px; padding: 20px; background: #fff; color: #222; height: fit-content; }[m
[31m-    table { width: 100%; border-collapse: collapse; margin-bottom: 15px; font-size: 14px; }[m
[31m-    th, td { padding: 8px 4px; border-bottom: 1px solid #eee; text-align: left; }[m
[31m-    .qty-btn { padding: 2px 7px; font-weight: bold; }[m
[31m-    .del-btn { background: #c0392b; color: white; border: none; border-radius: 4px; padding: 3px 7px; }[m
[31m-    .badge { background: #f4b400; color: #000; padding: 2px 8px; border-radius: 12px; font-weight: bold; }[m
[31m-  </style>[m
[31m-</head>[m
[31m-<body>[m
[31m-[m
[31m-  <header style="display: flex; justify-content: space-between; align-items: center; padding: 15px 30px; background: #1f4e79; color: white;">[m
[31m-    <h2>Tech Store – Alishba Aftab</h2>[m
[31m-    <div>Cart <span id="cartBadge" class="badge">0</span></div>[m
[31m-  </header>[m
[31m-[m
[31m-  <main class="shop-layout">[m
[31m-    <!-- Step 2: Empty section filled dynamically by showProducts() -->[m
[31m-    <section id="products"></section>[m
[31m-[m
[31m-    <!-- Cart Panel -->[m
[31m-    <aside class="cart-panel">[m
[31m-      <h3>Your Cart</h3>[m
[31m-      <p id="emptyMsg">Your cart is empty.</p>[m
[31m-      [m
[31m-      <table id="cartTable">[m
[31m-        <thead>[m
[31m-          <tr>[m
[31m-            <th>Item</th>[m
[31m-            <th>Qty</th>[m
[31m-            <th>Amount</th>[m
[31m-            <th></th>[m
[31m-          </tr>[m
[31m-        </thead>[m
[31m-        <tbody id="cartBody"></tbody>[m
[31m-      </table>[m
[31m-[m
[31m-      <h4 id="cartTotal">Total: Rs. 0</h4>[m
[31m-      <div style="display: flex; gap: 10px; margin-top: 12px;">[m
[31m-        <button id="checkoutBtn">Checkout</button>[m
[31m-        <button id="emptyBtn" style="background: #7f8c8d;">Empty cart</button>[m
[31m-      </div>[m
[31m-    </aside>[m
[31m-  </main>[m
[31m-[m
[31m-  <!-- Step 1: Link products.js first, then cart.js at the end of body -->[m
[31m-  <script src="js/products.js"></script>[m
[31m-  <script src="js/cart.js"></script>[m
[31m-[m
[31m-</body>[m
[31m-</html>[m
\ No newline at end of file[m
