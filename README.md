# Crazy 3D Strike PRO V9 — Open World Prototype

This is a browser-based Three.js game prototype with one connected open world. It is not a native Android APK.

## Run
```bash
npm install
npm start
```
Open `http://localhost:3000`. Internet access is required because Three.js is loaded from jsDelivr.

## Included systems
- Connected city, village, forest/mountain, beach, airport, mall, resort and amusement-park districts.
- Existing procedural player character, camera, touch joystick, car/bike movement and entry/exit interactions.
- Day/night and clear/misty weather controls.
- Lightweight road traffic and an overhead aircraft flyby.
- Airport terminal/check-in interaction and basic GPS destination display.
- NPC proximity interactions for cafe, pool, resort and arcade.
- Clothing purchase menu, barber selection menu, fictional game-equipment shop, apartment purchase record, mission board and local community-friend record.
- Local save data for coins, XP, level, inventory, apartment ownership and friend list.
- Socket.IO room presence and player movement prototype.

## Controls
- Mobile: left joystick to move, drag the right side to rotate camera, use on-screen action buttons.
- Desktop: WASD / arrow keys, Shift to sprint, Space to jump, E to interact with vehicles, mouse drag to rotate camera.
- Use the INTERACT button near marked people/locations. Use GPS to toggle the current destination readout.

## Prototype limitations
- Aircraft flyby is visual only; player-controlled airplane/helicopter flight is not implemented.
- Police chase AI is not implemented.
- Clothing purchases currently recolor the existing suit rather than swapping full clothing meshes. Barber choices are saved but do not yet change actual hair geometry.
- Apartment ownership is saved, but a fully walkable apartment interior is not implemented.
- Mission board and friend list are local prototype features; no online friend requests or chat.
- Multiplayer still needs full vehicle, mission, NPC, economy and world-state synchronization and real multi-device testing.
- Amusement park rides and full arcade minigames are not implemented.
- No production-grade world streaming/LOD system yet. Performance varies by device.

See `UPDATE_NOTES_V9_INCREMENT_1.md` and `UPDATE_NOTES_V9_INCREMENT_2.md` for incremental change details.
