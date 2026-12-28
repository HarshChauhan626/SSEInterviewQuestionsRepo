{
const GUIDE = {"key":"guide-hld-wallet-upi"};
/* Line icons from Lucide (ISC licence, lucide.dev). 24x24 viewBox, stroke only. */
const ICONS = {"user":"<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/>",
"users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><path d=\"M16 3.128a4 4 0 0 1 0 7.744\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/>",
"smartphone":"<rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"2\" ry=\"2\"/><path d=\"M12 18h.01\"/>",
"monitor":"<rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\"/><line x1=\"8\" x2=\"16\" y1=\"21\" y2=\"21\"/><line x1=\"12\" x2=\"12\" y1=\"17\" y2=\"21\"/>",
"globe":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\"/><path d=\"M2 12h20\"/>",
"server":"<rect width=\"20\" height=\"8\" x=\"2\" y=\"2\" rx=\"2\" ry=\"2\"/><rect width=\"20\" height=\"8\" x=\"2\" y=\"14\" rx=\"2\" ry=\"2\"/><line x1=\"6\" x2=\"6.01\" y1=\"6\" y2=\"6\"/><line x1=\"6\" x2=\"6.01\" y1=\"18\" y2=\"18\"/>",
"database":"<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\"/><path d=\"M3 5v14a9 3 0 0 0 18 0V5\"/><path d=\"M3 12a9 3 0 0 0 18 0\"/>",
"zap":"<path d=\"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z\"/>",
"layers":"<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\"/><path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\"/><path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\"/>",
"network":"<rect x=\"16\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"2\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"9\" y=\"2\" width=\"6\" height=\"6\" rx=\"1\"/><path d=\"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3\"/><path d=\"M12 12V8\"/>",
"cloud":"<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9\"/>",
"lock":"<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/>",
"key-round":"<path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\"/><circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>",
"shield-check":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/><path d=\"m9 12 2 2 4-4\"/>",
"cpu":"<path d=\"M12 20v2\"/><path d=\"M12 2v2\"/><path d=\"M17 20v2\"/><path d=\"M17 2v2\"/><path d=\"M2 12h2\"/><path d=\"M2 17h2\"/><path d=\"M2 7h2\"/><path d=\"M20 12h2\"/><path d=\"M20 17h2\"/><path d=\"M20 7h2\"/><path d=\"M7 20v2\"/><path d=\"M7 2v2\"/><rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\"/><rect x=\"8\" y=\"8\" width=\"8\" height=\"8\" rx=\"1\"/>",
"memory-stick":"<path d=\"M12 12v-2\"/><path d=\"M12 18v-2\"/><path d=\"M16 12v-2\"/><path d=\"M16 18v-2\"/><path d=\"M2 11h1.5\"/><path d=\"M20 18v-2\"/><path d=\"M20.5 11H22\"/><path d=\"M4 18v-2\"/><path d=\"M8 12v-2\"/><path d=\"M8 18v-2\"/><rect x=\"2\" y=\"6\" width=\"20\" height=\"10\" rx=\"2\"/>",
"hard-drive":"<path d=\"M10 16h.01\"/><path d=\"M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z\"/><path d=\"M21.946 12.013H2.054\"/><path d=\"M6 16h.01\"/>",
"brain":"<path d=\"M12 18V5\"/><path d=\"M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4\"/><path d=\"M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294\"/><path d=\"M17.996 5.125a4 4 0 0 1 2.526 5.77\"/><path d=\"M18 18a4 4 0 0 0 2-7.465\"/><path d=\"M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517\"/><path d=\"M6 18a4 4 0 0 1-2-7.465\"/><path d=\"M6.004 5.125a4 4 0 0 0-2.526 5.77\"/>",
"bot":"<path d=\"M12 8V4H8\"/><rect width=\"16\" height=\"12\" x=\"4\" y=\"8\" rx=\"2\"/><path d=\"M2 14h2\"/><path d=\"M20 14h2\"/><path d=\"M15 13v2\"/><path d=\"M9 13v2\"/>",
"sparkles":"<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\"/><path d=\"M20 2v4\"/><path d=\"M22 4h-4\"/><circle cx=\"4\" cy=\"20\" r=\"2\"/>",
"message-square":"<path d=\"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z\"/>",
"file-text":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/>",
"files":"<path d=\"M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8\"/><path d=\"M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z\"/><path d=\"M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1\"/>",
"search":"<path d=\"m21 21-4.34-4.34\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/>",
"book-open":"<path d=\"M12 5v16\"/><path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\"/>",
"box":"<path d=\"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z\"/><path d=\"m3.3 7 8.7 5 8.7-5\"/><path d=\"M12 22V12\"/>",
"boxes":"<path d=\"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z\"/><path d=\"m7 16.5-4.74-2.85\"/><path d=\"m7 16.5 5-3\"/><path d=\"M7 16.5v5.17\"/><path d=\"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z\"/><path d=\"m17 16.5-5-3\"/><path d=\"m17 16.5 4.74-2.85\"/><path d=\"M17 16.5v5.17\"/><path d=\"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z\"/><path d=\"M12 8 7.26 5.15\"/><path d=\"m12 8 4.74-2.85\"/><path d=\"M12 13.5V8\"/>",
"container":"<path d=\"M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z\"/><path d=\"M10 21.9V14L2.1 9.1\"/><path d=\"m10 14 11.9-6.9\"/><path d=\"M14 19.8v-8.1\"/><path d=\"M18 17.5V9.4\"/>",
"settings":"<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
"timer":"<line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\"/><line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\"/><circle cx=\"12\" cy=\"14\" r=\"8\"/>",
"clock":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>",
"gauge":"<path d=\"m12 14 4-4\"/><path d=\"M3.34 19a10 10 0 1 1 17.32 0\"/>",
"chart-line":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"m19 9-5 5-4-4-3 3\"/>",
"bell":"<path d=\"M10.268 21a2 2 0 0 0 3.464 0\"/><path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\"/>",
"mail":"<path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\"/><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/>",
"shopping-cart":"<path d=\"m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18\"/><path d=\"M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25\"/><circle cx=\"18\" cy=\"20\" r=\"2\"/><circle cx=\"8\" cy=\"20\" r=\"2\"/>",
"credit-card":"<rect width=\"20\" height=\"14\" x=\"2\" y=\"5\" rx=\"2\"/><line x1=\"2\" x2=\"22\" y1=\"10\" y2=\"10\"/><path d=\"M6 14h2\"/>",
"route":"<path d=\"M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15\"/><circle cx=\"18\" cy=\"19\" r=\"3\"/><circle cx=\"6\" cy=\"5\" r=\"3\"/>",
"split":"<path d=\"M16 3h5v5\"/><path d=\"M8 3H3v5\"/><path d=\"M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3\"/><path d=\"m15 9 6-6\"/>",
"git-branch":"<path d=\"M15 6a9 9 0 0 0-9 9V3\"/><circle cx=\"18\" cy=\"6\" r=\"3\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/>",
"git-merge":"<circle cx=\"18\" cy=\"18\" r=\"3\"/><circle cx=\"6\" cy=\"6\" r=\"3\"/><path d=\"M6 21V9a9 9 0 0 0 9 9\"/>",
"filter":"<path d=\"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z\"/>",
"funnel":"<path d=\"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z\"/>",
"inbox":"<polyline points=\"22 12 16 12 14 15 10 15 8 12 2 12\"/><path d=\"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11\"/>",
"list-ordered":"<path d=\"M11 5h10\"/><path d=\"M11 12h10\"/><path d=\"M11 19h10\"/><path d=\"M4 4h1v5\"/><path d=\"M4 9h2\"/><path d=\"M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02\"/>",
"terminal":"<path d=\"M12 19h8\"/><path d=\"m4 17 6-6-6-6\"/>",
"code":"<path d=\"m16 18 6-6-6-6\"/><path d=\"m8 6-6 6 6 6\"/>",
"wrench":"<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z\"/>",
"refresh-cw":"<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\"/><path d=\"M21 3v5h-5\"/><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\"/><path d=\"M8 16H3v5\"/>",
"triangle-alert":"<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"/><path d=\"M12 9v4\"/><path d=\"M12 17h.01\"/>",
"circle-check":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m16 9-5.5 5.5L8 12\"/>",
"circle-x":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m15 9-6 6\"/><path d=\"m9 9 6 6\"/>",
"eye":"<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
"image":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/><path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\"/>",
"mic":"<path d=\"M12 19v3\"/><path d=\"M19 10v2a7 7 0 0 1-14 0v-2\"/><rect x=\"9\" y=\"2\" width=\"6\" height=\"13\" rx=\"3\"/>",
"music":"<path d=\"M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/><circle cx=\"6\" cy=\"19\" r=\"3\"/>",
"video":"<path d=\"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5\"/><rect x=\"2\" y=\"6\" width=\"14\" height=\"12\" rx=\"2\"/>",
"map-pin":"<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>",
"scale":"<path d=\"M12 3v18\"/><path d=\"m19 8 3 8a5 5 0 0 1-6 0zV7\"/><path d=\"M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1\"/><path d=\"m5 8 3 8a5 5 0 0 1-6 0zV7\"/><path d=\"M7 21h10\"/>",
"repeat":"<path d=\"m17 2 4 4-4 4\"/><path d=\"M3 11v-1a4 4 0 0 1 4-4h14\"/><path d=\"m7 22-4-4 4-4\"/><path d=\"M21 13v1a4 4 0 0 1-4 4H3\"/>",
"shuffle":"<path d=\"m18 14 4 4-4 4\"/><path d=\"m18 2 4 4-4 4\"/><path d=\"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22\"/><path d=\"M2 6h1.972a4 4 0 0 1 3.6 2.2\"/><path d=\"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45\"/>",
"hash":"<line x1=\"4\" x2=\"20\" y1=\"9\" y2=\"9\"/><line x1=\"4\" x2=\"20\" y1=\"15\" y2=\"15\"/><line x1=\"10\" x2=\"8\" y1=\"3\" y2=\"21\"/><line x1=\"16\" x2=\"14\" y1=\"3\" y2=\"21\"/>",
"table-2":"<path d=\"M3 9h18\"/><path d=\"M9 3v18\"/><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/>",
"workflow":"<rect width=\"8\" height=\"8\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M7 11v4a2 2 0 0 0 2 2h4\"/><rect width=\"8\" height=\"8\" x=\"13\" y=\"13\" rx=\"2\"/>",
"binary":"<rect x=\"14\" y=\"14\" width=\"4\" height=\"6\" rx=\"2\"/><rect x=\"6\" y=\"4\" width=\"4\" height=\"6\" rx=\"2\"/><path d=\"M6 20h4\"/><path d=\"M14 10h4\"/><path d=\"M6 14h2v6\"/><path d=\"M14 4h2v6\"/>",
"sigma":"<path d=\"M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2\"/>",
"target":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"12\" r=\"6\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/>",
"thermometer":"<path d=\"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0\"/>",
"flask-conical":"<path d=\"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2\"/><path d=\"M6.453 15h11.094\"/><path d=\"M8.5 2h7\"/>",
"graduation-cap":"<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\"/><path d=\"M22 10v6\"/><path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\"/>",
"building":"<path d=\"M12 10h.01\"/><path d=\"M12 14h.01\"/><path d=\"M12 6h.01\"/><path d=\"M16 10h.01\"/><path d=\"M16 14h.01\"/><path d=\"M16 6h.01\"/><path d=\"M8 10h.01\"/><path d=\"M8 14h.01\"/><path d=\"M8 6h.01\"/><path d=\"M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3\"/><rect x=\"4\" y=\"2\" width=\"16\" height=\"20\" rx=\"2\"/>",
"landmark":"<path d=\"M10 18v-7\"/><path d=\"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z\"/><path d=\"M14 18v-7\"/><path d=\"M18 18v-7\"/><path d=\"M3 22h18\"/><path d=\"M6 18v-7\"/>",
"coins":"<path d=\"M13.744 17.736a6 6 0 1 1-7.48-7.48\"/><path d=\"M15 6h1v4\"/><path d=\"m6.134 14.768.866-.5 2 3.464\"/><circle cx=\"16\" cy=\"8\" r=\"6\"/>",
"leaf":"<path d=\"M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20\"/><path d=\"M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13\"/>",
"atom":"<circle cx=\"12\" cy=\"12\" r=\"1\"/><path d=\"M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5\"/><path d=\"M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5\"/>"};

/* ---------- animation engine ----------
   Every scene is a timeline of keyframes. Any moment can be drawn from the clock alone,
   so play, pause, next, back and scrubbing always show the right state. */
const NS = 'http://www.w3.org/2000/svg';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mk = (tag, at, par, txt) => {
  const e = document.createElementNS(NS, tag);
  for (const k in at) e.setAttribute(k, at[k]);
  if (txt != null) e.textContent = txt;
  if (par) par.append(e);
  return e;
};
const smooth = p => p < .5 ? 4 * p * p * p : 1 - ((-2 * p + 2) ** 3) / 2;
const linear = p => p;
const fmt = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/`([^`]+)`/g, '<code>$1</code>');

/* One thing on the stage. Animated properties: x, y, o (opacity), s (scale), w (bar width), h (column height), d (0..1 of a line drawn) */
class Obj {
  constructor(s, par, x, y, base = '') {
    this.g = mk('g', {}, par); this.base = base; this.v = { x, y, o: 1, s: 1 };
    this.tr = {}; this.ct = [{ a: 0, c: '' }]; this.tt = []; this.last = '';
    s.objs.push(this);
  }
  at(p, t) {
    let v = this.v[p];
    for (const k of this.tr[p] || []) {
      if (k.a > t) break;
      v = t >= k.b ? k.v1 : k.v0 + (k.v1 - k.v0) * k.e((t - k.a) / (k.b - k.a));
    }
    return v;
  }
  key(p, v1, d, a, e = smooth) {
    const l = this.tr[p] ||= [];
    if (l.length && l[l.length - 1].a > a + 1e-6) (window.__late ||= []).push([this.base, p, a]);
    l.push({ a, b: a + Math.max(d, 1e-4), v0: this.at(p, a), v1, e });
  }
  draw(t) {
    const o = this.at('o', t), k = `translate(${this.at('x', t).toFixed(2)} ${this.at('y', t).toFixed(2)}) scale(${this.at('s', t).toFixed(3)})|${o.toFixed(3)}`;
    if (k !== this.last) {
      this.last = k; const [tf, op] = k.split('|');
      this.g.setAttribute('transform', tf); this.g.setAttribute('opacity', op);
      this.g.setAttribute('visibility', o < .004 ? 'hidden' : 'inherit');
    }
    if (this.v.w != null) { const w = Math.max(0, this.at('w', t)).toFixed(2); if (w !== this.lw) this.bar.setAttribute('width', this.lw = w); }
    if (this.v.h != null) { const h = Math.max(0, this.at('h', t)).toFixed(2); if (h !== this.lh) { this.lh = h; this.bar.setAttribute('height', h); this.bar.setAttribute('y', -h); } }
    if (this.v.d != null) { const d = this.at('d', t).toFixed(4); if (d !== this.ld) { this.ld = d; this.path.setAttribute('stroke-dashoffset', 1 - d); this.path.setAttribute('stroke-opacity', d < .002 ? 0 : 1); } }
    let c = ''; for (const k of this.ct) { if (k.a > t + 1e-6) break; c = k.c; }
    if (c !== this.lc) { this.lc = c; this.g.setAttribute('class', this.base + ' ' + c); }
    if (this.txt) { let s = this.v.t; for (const k of this.tt) { if (k.a > t + 1e-6) break; s = k.s; } if (s !== this.ls) this.txt.textContent = this.ls = s; }
  }
}

class Scene {
  constructor(def, params) {
    this.p = params || {}; this.objs = []; this.marks = []; this.T = 0;
    this.svg = mk('svg', { viewBox: `0 0 400 ${def.h}`, role: 'img', 'aria-label': def.alt });
    this.root = new Obj(this, this.svg, 0, 0, ''); this.H = def.h;
    [this.lines, this.back, this.mid, this.top] = [0, 0, 0, 0].map(() => mk('g', {}, this.root.g));
    def.build(this); this.dur = this.T;
  }
  /* --- drawing --- */
  t(x, y, s, cls = 'lb', anchor = 'middle', par) {
    const o = new Obj(this, par || this.mid, x, y, 'tx ' + cls); o.v.t = s;
    o.txt = mk('text', { 'text-anchor': anchor }, o.g, s); return o;
  }
  /* box: x,y is the top-left corner; o.c = 1 centres the title. Moves later use the centre */
  box(x, y, w, h, title, sub, cls = '', o = {}) {
    const b = new Obj(this, o.par || this.back, x + w / 2, y + h / 2, 'bx'); b.ct[0].c = cls;
    b.w = w; b.h = h; b.cx = x + w / 2; b.cy = y + h / 2;
    mk('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: o.r ?? 12 }, b.g);
    if (title != null) b.t = o.c ? this.t(0, sub ? -3 : 5, title, 'nm', 'middle', b.g) : this.t(-w / 2 + 11, -h / 2 + 20, title, 'nm', 'start', b.g);
    if (sub != null) b.s = o.c ? this.t(0, 14, sub, 'lb', 'middle', b.g) : this.t(-w / 2 + 11, -h / 2 + 36, sub, 'lb', 'start', b.g);
    return b;
  }
  tok(label, x, y, cls = 'ready', r = 14) {
    const o = new Obj(this, this.top, x, y, 'tok');
    mk('circle', { r }, o.g); o.v.t = label;
    o.txt = mk('text', { 'text-anchor': 'middle', y: 4.3, style: `font-size:${Math.min(12, (2 * r - 2) / (.6 * Math.max(1, String(label).length))).toFixed(1)}px` }, o.g, label);
    o.ct[0].c = cls; return o;
  }
  item(label, x, y, cls = '', w = 26) {
    const o = new Obj(this, this.top, x, y, 'it');
    mk('rect', { x: -w / 2, y: -12, width: w, height: 24, rx: 7 }, o.g); o.v.t = label;
    o.txt = mk('text', { 'text-anchor': 'middle', y: 4.5 }, o.g, label);
    o.ct[0].c = cls; return o;
  }
  bar(x, y, w, h, cls = '', full = 0) {
    const o = new Obj(this, this.mid, x, y, 'br'); o.ct[0].c = cls;
    if (full) mk('rect', { width: full, height: h, rx: h / 2, class: 'trk' }, o.g);
    o.bar = mk('rect', { width: w, height: h, rx: Math.min(h / 2, 6) }, o.g); o.v.w = w; return o;
  }
  wire(d, cls = '') { const o = new Obj(this, this.lines, 0, 0, 'wr'); o.ct[0].c = cls; mk('path', { d }, o.g); return o; }
  /* lines lie under boxes by default. over() lifts one above them, for lines on a map, desk or panel */
  over(w) { this.mid.append(w.g); return w; }
  arrow(d, cls = 'ar') { return this.over(this.wire(d, cls)); }
  slots(x, y, n, dx, w = 30, h = 30, cls = '') {
    return Array.from({ length: n }, (_, i) => { const o = new Obj(this, this.back, x + i * dx, y, 'sl ' + cls); mk('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 8 }, o.g); return o; });
  }
  /* service box with an icon above its name */
  node(x, y, icon, title, sub, cls = '', w = 84, h = 74) {
    const b = this.box(x - w / 2, y - h / 2, w, h, null, null, cls), g = mk('g', { transform: `translate(-11 ${sub ? -h / 2 + 8 : -h / 2 + 12}) scale(.92)`, class: 'ico' }, b.g);
    if (!ICONS[icon]) (window.__noicon ||= []).push(icon); g.innerHTML = ICONS[icon] || '';
    b.t = this.t(0, sub ? 13 : 20, title, 'nm sm', 'middle', b.g); if (sub != null) b.s = this.t(0, 28, sub, 'lb', 'middle', b.g); return b;
  }
  icon(x, y, name, size = 24, cls = '') { const o = new Obj(this, this.mid, x, y, 'ico ' + cls); if (!ICONS[name]) (window.__noicon ||= []).push(name); mk('g', { transform: `scale(${size / 24}) translate(-12 -12)` }, o.g).innerHTML = ICONS[name] || ''; return o; }
  /* words as chips, centred on x and wrapped inside maxW. Returns items; each has .w */
  words(list, x, y, { maxW = 384, gap = 6, cls = 'ready', lh = 32 } = {}) {
    const ws = list.map(t => Math.max(26, String(t).length * 7.9 + 14)), rows = [[]]; let n = 0;
    ws.forEach((w, i) => { if (n + w > maxW && rows.at(-1).length) { rows.push([]); n = 0; } rows.at(-1).push(i); n += w + gap; });
    const out = [];
    rows.forEach((r, k) => { let px = x - (r.reduce((a, i) => a + ws[i] + gap, -gap)) / 2; r.forEach(i => { const o = this.item(list[i], px + ws[i] / 2, y + k * lh, cls, ws[i]); o.w = ws[i]; o.cx = px + ws[i] / 2; o.cy = y + k * lh; out[i] = o; px += ws[i] + gap; }); });
    return out;
  }
  /* matrix of cells. g.set(r, c, value 0..1, d, at) shades a cell, g.fill(matrix, d, at, stagger) shades all */
  grid(x, y, R, C, size = 30, { gap = 3, cls = 'run', num = false } = {}) {
    const bg = [], st = size + gap, at = (r, c) => [x + c * st + size / 2, y + r * st + size / 2], cells = [], lab = [];
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
      const [px, py] = at(r, c), b = new Obj(this, this.back, px, py, 'sl solid'); mk('rect', { x: -size / 2, y: -size / 2, width: size, height: size, rx: 5 }, b.g); bg.push(b);
      const f = new Obj(this, this.mid, px, py, 'hc'); f.ct[0].c = cls; mk('rect', { x: -size / 2, y: -size / 2, width: size, height: size, rx: 5 }, f.g); f.v.o = 0; cells.push(f);
      if (num) lab.push(this.t(px, py + 4.5, '', 'cellnum'));
    }
    const g = { at, cells, bg, w: C * st - gap, h: R * st - gap, cell: (r, c) => cells[r * C + c],
      set: (r, c, v, d = .3, a = 0, txt) => { this.fade(g.cell(r, c), Math.max(.06, v), d, a); if (num) { this.txt(lab[r * C + c], txt ?? v.toFixed(1), a); this.cls(lab[r * C + c], v > .5 ? 'dk' : '', a); } },
      fill: (m, d = .3, a = 0, stag = .03) => m.forEach((row, r) => row.forEach((v, c) => g.set(r, c, v, d, a + (r * C + c) * stag))) };
    return g;
  }
  /* vertical bar standing on y; animate with ht() */
  col(x, y, w, h = 0, cls = 'run') { const o = new Obj(this, this.mid, x, y, 'br'); o.ct[0].c = cls; o.bar = mk('rect', { x: -w / 2, width: w, height: h, rx: Math.min(w / 2, 5) }, o.g); o.v.h = h; return o; }
  ht(o, h, d = .5, at = 0) { o.key('h', h, d, this.T + at); }
  /* function plot with axes. p.at(v) gives the point on the curve, p.line can be drawn with draw1() */
  plot(x, y, w, h, fn, { x0 = 0, x1 = 1, y0 = 0, y1 = 1, cls = 'on', n = 80, axes = true, hidden = false } = {}) {
    const px = v => x + (v - x0) / (x1 - x0) * w, py = v => y + h - (v - y0) / (y1 - y0) * h;
    if (axes) this.wire(`M${x} ${y}V${y + h}H${x + w}`);
    const line = this.wire('M' + Array.from({ length: n + 1 }, (_, i) => { const v = x0 + (x1 - x0) * i / n; return `${px(v).toFixed(1)} ${py(fn(v)).toFixed(1)}`; }).join('L'), cls);
    this.drawable(line, hidden ? 0 : 1); return { line, px, py, at: v => [px(v), py(fn(v))] };
  }
  /* lines that draw themselves: s.draw1(s.drawable(wire, 0), 1, .8) */
  drawable(w, from = 0) { w.path = w.g.firstChild; w.path.setAttribute('pathLength', 1); w.path.setAttribute('stroke-dasharray', '1 1'); w.v.d = from; return w; }
  draw1(w, to = 1, d = .7, at = 0) { w.key('d', to, d, this.T + at); }
  /* --- keyframes; `at` is seconds from the current cursor --- */
  each(o, f) { (Array.isArray(o) ? o : [o]).forEach(f); }
  mv(o, x, y, d = .6, at = 0, e) { const a = this.T + at; if (x != null) o.key('x', x, d, a, e); if (y != null) o.key('y', y, d, a, e); }
  via(o, pts, d = .5, at = 0) { pts.forEach(([x, y], i) => this.mv(o, x, y, d, at + i * d, pts.length > 1 ? linear : smooth)); }
  fade(o, v, d = .3, at = 0) { this.each(o, k => k.key('o', v, d, this.T + at)); }
  hide(o) { this.each(o, k => k.v.o = 0); return o; }
  show(o, at = 0, d = .3) { this.fade(o, 1, d, at); }
  cls(o, c, at = 0) { this.each(o, k => k.ct.push({ a: this.T + at, c })); }
  txt(o, s, at = 0) { o.tt.push({ a: this.T + at, s: String(s) }); }
  wd(o, w, d = .5, at = 0, e = linear) { o.key('w', w, d, this.T + at, e); }
  pop(o, at = 0, k = 1.22) { this.each(o, q => { q.key('s', k, .14, this.T + at); q.key('s', 1, .22, this.T + at + .14); }); }
  shake(o, at = 0) { const x = o.at('x', this.T + at); [-6, 6, -4, 4, 0].forEach((d, i) => o.key('x', x + d, .07, this.T + at + i * .07, linear)); }
  pkt(a, b, label, cls = 'val', d = .6, at = 0) {
    const o = this.item(label, a[0], a[1], cls, Math.max(26, String(label).length * 8 + 10)); this.hide(o);
    this.fade(o, 1, .1, at); this.mv(o, b[0], b[1], d, at); this.fade(o, 0, .15, at + d); return o;
  }
  /* a message travelling through several points, for request flows */
  flow(pts, label, cls = 'val', d = .5, at = 0) {
    const o = this.item(label, pts[0][0], pts[0][1], cls, Math.max(26, String(label).length * 8 + 10)); this.hide(o); this.fade(o, 1, .1, at);
    pts.slice(1).forEach(([x, y], i) => this.mv(o, x, y, d, at + i * d)); this.fade(o, 0, .15, at + (pts.length - 1) * d); return o;
  }
  /* number that counts up or down in a text object */
  count(o, from, to, d = 1, at = 0, f = v => Math.round(v)) { for (let i = 0; i <= 24; i++) this.txt(o, f(from + (to - from) * smooth(i / 24)), at + d * i / 24); }
  /* camera: cam(x, y, 1.8) centres that point and zooms in, cam() goes back */
  cam(x = 200, y = this.H / 2, k = 1, d = .8, at = 0) { const a = this.T + at, r = this.root; r.key('s', k, d, a); r.key('x', 200 - x * k, d, a); r.key('y', this.H / 2 - y * k, d, a); }
  w(d) { this.T += d; }
  step(cap, code, fn) {
    const m = { t0: this.T, cap, code: code == null ? [] : [].concat(code) };
    fn(); m.ta = this.T;
    this.T += Math.max(.9, cap.split(' ').length * .26 - (m.ta - m.t0) * .55);
    m.t1 = this.T; this.marks.push(m);
  }
  draw(t) { for (const o of this.objs) o.draw(t); }
}

/* ---------- player ---------- */
const ICON = {
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 5h4v14h-4zM13.5 5h4v14h-4z"/></svg>',
  next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5v14l10-7zM16.5 5h3v14h-3z"/></svg>',
  back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 5v14L9 12zM4.5 5h3v14h-3z"/></svg>',
  again: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5a7 7 0 1 1-6.7 5h2.7a4.6 4.6 0 1 0 4-2.4v3L7 6.3 12 2z"/></svg>'
};
let current = null, seen = new Set();
try { seen = new Set(JSON.parse(localStorage.getItem(GUIDE.key) || '[]')); } catch {}

class Player {
  constructor(el, def) {
    this.el = el; this.def = def; this.id = el.dataset.scene; this.rate = 1; this.time = 0; this.playing = false; this.started = false;
    this.params = {}; for (const p of def.params || []) this.params[p.k] = p.def;
    el.innerHTML = `<div class="stage"></div>
      ${(def.params || []).map(p => `<div class="par" role="group" aria-label="${p.label}"><span>${p.label}</span>${p.opts.map(v => `<button type="button" data-k="${p.k}" data-v="${v}" aria-pressed="${v === p.def}">${v}</button>`).join('')}</div>`).join('')}
      <div class="segs"></div>
      <div class="ctl">
        <button type="button" class="pl" data-a="play"></button>
        <button type="button" data-a="back" aria-label="Previous step">${ICON.back}</button>
        <button type="button" data-a="next" class="nx">Next ${ICON.next}</button>
        <button type="button" data-a="again" aria-label="Start over">${ICON.again}</button>
        <button type="button" data-a="speed" class="rt" aria-label="Playback speed">1x</button>
      </div>
      <div class="caps" aria-live="polite"></div>`;
    this.q = s => el.querySelector(s);
    el.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) { if (e.target.closest('.stage')) this.toggle(); return; }
      if (b.dataset.k) { this.params[b.dataset.k] = this.def.params.find(q => q.k === b.dataset.k).opts.find(v => String(v) === b.dataset.v); b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); this.build(); this.play(); return; }
      if (b.dataset.seg) { this.goto(+b.dataset.seg); return; }
      this[b.dataset.a]?.();
    });
    el.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); this.next(); } if (e.key === 'ArrowLeft') { e.preventDefault(); this.back(); } });
    this.code = [...(el.closest('section')?.querySelectorAll('pre .ln') || [])];
    this.build();
  }
  build() {
    this.s = new Scene(this.def, this.params); this.q('.stage').replaceChildren(this.s.svg);
    const m = this.s.marks;
    this.q('.segs').innerHTML = m.map((_, i) => `<button type="button" data-seg="${i}" aria-label="Step ${i + 1} of ${m.length}"><i></i></button>`).join('');
    this.fill = [...this.q('.segs').querySelectorAll('i')];
    this.q('.caps').innerHTML = m.map((k, i) => `<p><b>${i + 1}/${m.length}</b><span>${fmt(k.cap)}</span></p>`).join('');
    this.capEls = [...this.q('.caps').children];
    this.hl = m.map(k => k.code.flatMap(c => { const hit = this.code.filter(l => l.textContent.includes(c)); if (!hit.length && this.code.length) (window.__nocode ||= []).push([this.id, c]); return hit; }));
    this.time = 0; this.started = false; this.idx = -2; this.pause(); this.render();
  }
  render() {
    const t = this.time, m = this.s.marks; this.s.draw(t);
    let i = 0; while (i < m.length - 1 && t >= m[i + 1].t0 - 1e-6) i++;
    m.forEach((k, j) => { this.fill[j].style.width = (j < i ? 100 : j > i ? 0 : Math.min(100, (t - k.t0) / (k.ta - k.t0 || 1) * 100)) + '%'; });
    if (i !== this.idx) {
      this.idx = i; this.capEls.forEach((c, j) => c.classList.toggle('on', j === i));
      this.code.forEach(l => l.classList.remove('on'));
    }
    if (this.started) this.hl[i].forEach(l => l.classList.add('on'));
  }
  label() {
    const b = this.q('.pl'), done = this.time >= this.s.dur - .01;
    b.innerHTML = this.playing ? ICON.pause + 'Pause' : ICON.play + (done && this.started ? 'Replay' : 'Play');
    b.setAttribute('aria-label', this.playing ? 'Pause' : 'Play the animation');
    this.q('.rt').textContent = this.rate + 'x';
  }
  run(stop) {
    if (current && current !== this) current.pause();
    current = this; this.stop = stop; this.started = true;
    if (reduce) { this.time = this.s.marks[this.idx].ta; }
    this.playing = true; this.label(); this.render(); kick();
  }
  play() { if (this.time >= this.s.dur - .01) this.time = 0; this.run(this.s.dur); }
  pause() { this.playing = false; this.label(); }
  toggle() { this.playing ? this.pause() : this.play(); }
  next() {
    const m = this.s.marks, n = this.started ? this.idx + 1 : 0;
    if (n >= m.length) { this.time = this.s.dur; this.finish(); return; }
    this.time = m[n].t0; this.idx = -2; this.started = true; this.render(); this.run(m[n].ta);
  }
  back() { const m = this.s.marks, n = this.idx - 1; this.pause(); this.time = n < 0 ? 0 : m[n].ta - 1e-4; if (n < 0) this.started = false; this.idx = -2; this.render(); this.label(); }
  goto(n) { this.time = this.s.marks[n].t0; this.started = true; this.idx = -2; this.render(); this.run(this.s.marks[n].ta); }
  again() { this.time = 0; this.idx = -2; this.play(); }
  speed() { this.rate = { 1: 2, 2: .5, .5: 1 }[this.rate]; this.label(); }
  finish() { this.pause(); this.render(); if (this.time >= this.s.marks.at(-1).ta - .02) markSeen(this.id); }
  tick(dt) {
    if (reduce) { this.wait = (this.wait || 0) + dt; if (this.wait > 3.2 && this.stop === this.s.dur) { this.wait = 0; const n = this.idx + 1; if (n >= this.s.marks.length) { this.time = this.s.dur; this.finish(); } else { this.time = this.s.marks[n].ta - 1e-4; this.render(); } } else if (this.stop !== this.s.dur) { this.time = this.stop - 1e-4; this.finish(); } return; }
    this.time = Math.min(this.stop, this.time + dt * this.rate); this.render();
    if (this.time >= this.stop) { if (this.stop < this.s.dur) this.time -= 1e-4; this.finish(); }
  }
}
let raf = 0, prev = 0;
function kick() { if (!raf) { prev = 0; raf = requestAnimationFrame(loop); } }
function loop(now) {
  const dt = prev ? Math.min(.05, (now - prev) / 1000) : 0; prev = now; raf = 0;
  if (current?.playing) { current.tick(dt); raf = requestAnimationFrame(loop); }
}
function markSeen(id) {
  seen.add(id); document.querySelectorAll(`nav a[href="#${id}"]`).forEach(a => a.classList.add('seen'));
  document.querySelectorAll('.prog').forEach(p => p.textContent = `${document.querySelectorAll('#side a.seen').length} of ${document.querySelectorAll('#side a[data-t]').length} watched`);
  try { localStorage.setItem(GUIDE.key, JSON.stringify([...seen])); } catch {}
}

const SC = {}, DG = {};
/* shared by all system design pages */
const PLAN = rows => ({ h: 420, alt: 'The 45 minutes of the interview: ask, draw, go deep, harder questions, close', draw(s) {
  s.wire('M40 34V392', 'pipe'); rows.forEach(([m, a, b, i], k) => { const y = 44 + k * 82; s.tok(m, 40, y, k === 2 ? 'run' : 'ready', 20); s.box(80, y - 30, 312, 60, null, null, 'pbox' + (k === 2 ? ' on' : '')); s.icon(108, y, i, 24); s.t(136, y - 4, a, 'nm', 'start'); s.t(136, y + 15, b, 'lb', 'start'); }); } });
/* points where the straight line between two boxes leaves the first and meets the second */
const EDGE = (a, b, gap = 4) => { const f = (p, q) => { const dx = q.cx - p.cx, dy = q.cy - p.cy, k = Math.min(dx ? (p.w / 2 + gap) / Math.abs(dx) : 9, dy ? (p.h / 2 + gap) / Math.abs(dy) : 9); return [p.cx + dx * k, p.cy + dy * k]; }; return [f(a, b), f(b, a)]; };
const LINK = (s, a, b, cls = 'ar') => { const [p, q] = EDGE(a, b, 5); return s.wire(`M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}`, cls); };
const GO = (s, a, b, label, cls = 'val', d = .5, at = 0) => { const [p, q] = EDGE(a, b, 0); return s.pkt(p, q, label, cls, d, at); };
/* architecture: nodes {id: [x, y, icon, title, sub, cls, w]}, links [['a','b', number, cls]] */
const ARCH = (h, alt, N, L, foot) => ({ h, alt, draw(s) { const B = {};
  for (const k in N) { const [x, y, i, t, sub, c = 'pbox', w = 88] = N[k]; B[k] = s.node(x, y, i, t, sub ?? null, c, w, sub ? 76 : 64); }
  for (const [a, b, n, c] of L) { LINK(s, B[a], B[b], c || 'ar'); if (n) { const [p, q] = EDGE(B[a], B[b], 5); s.tok(n, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, 'ready', 9); } }
  if (foot) s.t(200, h - 14, foot, 'nm sm'); } });
/* the big drawing, box by box. N as in ARCH. stages: {cap, add: [ids], cut: [[a, b]], drop: [ids], link: [[a, b, cls]], go: [[a, b, label, cls]], foot} */
const GROW = (alt, N, stages, h = 446) => ({ h, alt, build(s) { const B = {}, W = {}, base = {}, foot = s.t(200, h - 14, '', 'nm sm');
  for (const k in N) { const [x, y, i, t, sub, c = 'pbox', w = 88] = N[k]; base[k] = c; B[k] = s.hide(s.node(x, y, i, t, sub ?? null, c, w, sub ? 76 : 64)); }
  stages.forEach(g => (g.link || []).forEach(([a, b, c]) => { W[a + b] ||= s.hide(LINK(s, B[a], B[b], c || 'ar')); }));
  let last = []; stages.forEach(g => s.step(g.cap, null, () => { last.forEach(k => s.cls(B[k], base[k], .02)); last = g.add || [];
    s.txt(foot, g.foot || '', .1); (g.cut || []).forEach(([a, b]) => s.fade(W[a + b], 0, .3, .1)); (g.drop || []).forEach(k => s.fade(B[k], 0, .3, .1)); last.forEach((k, i) => { s.show(B[k], .2 + i * .25); s.pop(B[k], .25 + i * .25, 1.08); s.cls(B[k], (base[k].startsWith('chan') ? 'chan' : base[k].startsWith('mbox') ? 'mbox' : 'pbox') + ' on', .2); });
    const n = .3 + last.length * .25; (g.link || []).forEach(([a, b], i) => s.show(W[a + b], n + i * .12)); const m = n + (g.link || []).length * .12 + .1; (g.go || []).forEach(([a, b, l, c], i) => GO(s, B[a], B[b], l, c || 'val', .5, m + i * .55)); s.w(m + (g.go || []).length * .55 + .3); }));
  s.step('This is the whole drawing. Every box is there because of a problem that you can name.', null, () => { last.forEach(k => s.cls(B[k], base[k], .02)); s.txt(foot, 'no box without a reason', .1); s.pop(foot, .2, 1.08); s.w(.8); }); } });
/* one box fails. rows: what people do. cases: {label: [{cap, dead: [ids], back: [ids], hot: [ids], go: [[a, b, label, cls]], rows: ['works' | 'slower' | 'waits' | 'old' | 'stops'], foot}]} */
const FAILS = (alt, N, L, rows, cases, ok = 'All is well. Remember these three lines and watch what happens to them.', h = 442) => ({ h, alt, params: [{ k: 'x', label: 'What fails?', opts: Object.keys(cases), def: Object.keys(cases)[0] }], build(s) { const B = {}, base = {}, CL = { works: 'pbox ok', stops: 'pbox err', slower: 'pbox warn', waits: 'pbox warn', old: 'pbox warn', hidden: 'pbox warn', empty: 'pbox warn', 'only small': 'pbox warn' };
  for (const k in N) { const [x, y, i, t, sub, c = 'pbox', w = 88] = N[k]; base[k] = c; B[k] = s.node(x, y, i, t, sub ?? null, c, w, sub ? 76 : 64); } L.forEach(([a, b, c]) => LINK(s, B[a], B[b], c || 'ar'));
  const y0 = h - 192, R = rows.map((t, i) => { const y = y0 + i * 48, b = s.box(12, y, 376, 40, null, null, 'pbox ok'); s.t(28, y + 25, t, 'nm sm', 'start'); return [b, s.t(372, y + 25, 'works', 'mono', 'end')]; }), foot = s.t(200, h - 18, '', 'nm'); let now = rows.map(() => 'works');
  s.step(ok, null, () => { R.forEach(([b], i) => s.pop(b, .1 + i * .15, 1.04)); s.w(.8); });
  cases[s.p.x].forEach(g => s.step(g.cap, null, () => { s.txt(foot, g.foot || '', .1); (g.dead || []).forEach(k => { s.cls(B[k], base[k].split(' ')[0] + ' err', .1); s.shake(B[k], .15); }); (g.back || []).forEach(k => { s.cls(B[k], base[k].split(' ')[0] + ' ok', .2); s.pop(B[k], .2, 1.08); }); (g.hot || []).forEach(k => { s.cls(B[k], base[k].split(' ')[0] + ' on', .1); });
    const m = g.dead || g.back ? .7 : .3; (g.go || []).forEach(([a, b, l, c], i) => GO(s, B[a], B[b], l, c || 'val', .5, m + i * .5)); const e = m + (g.go || []).length * .5; if (g.rows) g.rows.forEach((r, i) => { if (r !== now[i]) { s.cls(R[i][0], CL[r], e + i * .15); s.txt(R[i][1], r, e + i * .15); s.pop(R[i][1], e + i * .15); } }), now = g.rows; s.w(e + .8); })); } });

SC.play = {
  h: 396, alt: 'A payment from the wallet of Asha to a shop, with two entries that add up to zero',
  params: [{ k: 'x', label: 'What happens?', opts: ['all goes well', 'too little money', 'pressed twice', 'the bank is silent'], def: 'all goes well' }],
  build(s) {
    const x = s.p.x, A = s.node(58, 58, 'user', 'Asha', '400', 'pbox', 92, 84), W = s.node(200, 58, 'server', 'wallet', null, 'mbox', 92, 68), S = s.node(342, 58, 'building', 'shop', '0', 'pbox', 92, 84), L = s.box(20, 132, 360, 146, 'ledger', null, 'chan'), rows = [0, 1].map(i => [s.t(40, 184 + i * 34, '', 'nm sm', 'start'), s.t(360, 184 + i * 34, '', 'mono', 'end')]), sum = [s.t(40, 262, '', 'lb', 'start'), s.t(360, 262, '', 'val', 'end')], st = s.t(200, 312, '', 'nm'), foot = s.t(200, 374, '', 'big'), msg = s.t(200, 340, '', 'lb'); LINK(s, A, W); LINK(s, W, S);
    const book = at => { s.txt(rows[0][0], 'Asha', at); s.txt(rows[0][1], '−250', at); s.txt(rows[1][0], 'shop', at + .2); s.txt(rows[1][1], '+250', at + .2); s.txt(sum[0], 'together', at + .4); s.txt(sum[1], '0', at + .4); s.pop(sum[1], at + .4); };
    s.step('Asha has 400 rupees in her wallet. She pays 250 in a shop.', null, () => { s.pop(A, .1); GO(s, A, W, '250', 'val', .6, .4); s.w(1.3); });
    if (x === 'too little money') {
      s.step('Wait, let us say she already spent 200 this morning. There are only 200 left. The database looks at the balance in the same step in which it takes the money.', null, () => { s.txt(A.s, '200', .1); s.pop(A.s, .1); s.txt(rows[0][0], 'Asha', .6); s.txt(rows[0][1], '200 − 250 = −50 ?', .6); s.w(1); });
      s.step('Below zero is forbidden by a rule in the table. Everything is undone, also the parts that have already worked. No entry is left.', null, () => { s.cls(L, 'chan err', .2); s.shake(L, .2); s.txt(rows[0][0], '', .7); s.txt(rows[0][1], '', .7); s.cls(L, 'chan', .9); s.txt(st, 'not enough money', .7); s.txt(foot, 'all of it, or nothing', .8); s.w(1.2); }); return;
    }
    if (x === 'the bank is silent') {
      s.step('This time the shop has an account at another bank, and the money goes through UPI. We take 250 from Asha and ask the bank.', null, () => { s.txt(rows[0][0], 'Asha', .1); s.txt(rows[0][1], '−250', .1); s.txt(rows[1][0], 'on the way', .3); s.txt(rows[1][1], '+250', .3); s.txt(sum[0], 'together', .5); s.txt(sum[1], '0', .5); s.txt(A.s, '150', .3); GO(s, W, S, '250', 'val', .6, .6); s.w(1.4); });
      s.step('No answer. Has the shop got the money, or not? We do not know. So we do not say “failed” and we do not say “success”.', null, () => { s.cls(S, 'pbox warn', .2); s.txt(S.s, '?', .2); s.txt(st, 'pending', .3); s.pop(st, .3); s.w(.9); });
      s.step('We ask again, with the same number, until there is an answer. The 250 wait on an account of their own, where everybody can see them.', null, () => { s.pkt([246, 50], [296, 50], '?', 'ready', .4, .1); s.pkt([296, 66], [246, 66], 'yes', 'done', .4, .7); s.cls(S, 'pbox ok', 1.1); s.txt(S.s, '250', 1.1); s.txt(rows[1][0], 'shop', 1.1); s.txt(st, 'success', 1.2); s.txt(foot, 'not knowing is a state too', 1.3); s.w(1.7); }); return;
    }
    s.step('One step in the database writes two lines: minus 250 for Asha, plus 250 for the shop. Together they are zero.', null, () => { book(.1); s.w(.9); });
    s.step('Both balances change in the same step. There is no moment in which the money is gone here and not yet there.', null, () => { s.txt(A.s, '150', .1); s.txt(S.s, '250', .1); s.pop([A, S], .1); s.cls([A, S], 'pbox ok', .1); s.txt(st, 'success', .4); s.w(.8); });
    if (x === 'pressed twice') {
      s.step('The network was slow, and Asha did not see the answer. She presses “pay” again. The app sends the same number as before: 7f3a.', null, () => { s.cls([A, S], 'pbox', .1); s.txt(st, '', .1); GO(s, A, W, '7f3a', 'hot', .6, .2); s.w(1.1); });
      s.step('The number is already in the table. So nothing is booked, and she gets the old answer: paid. One press or five, the same result.', null, () => { s.cls(W, 'mbox on', .1); GO(s, W, A, 'paid', 'done', .6, .3); s.cls(A, 'pbox ok', .9); s.txt(st, 'success, once', .9); s.txt(foot, 'the number makes it safe to try again', 1); s.w(1.4); });
    } else s.step('Nothing is ever changed or deleted here. If the shop gives money back tomorrow, that will be two new lines.', null, () => { s.txt(foot, 'money moves, it never appears', .2); s.w(.7); });
  }
};

SC.ledger = {
  h: 392, alt: 'A balance that is overwritten loses its history. Two entries for each payment always add up to zero',
  build(s) {
    const N = ['Asha', 'shop', 'bank'], X = [70, 200, 330], C = N.map((n, i) => s.box(X[i] - 58, 30, 116, 58, n, null, 'pbox')), b = X.map((x, i) => s.t(x + 44, 74, ['400', '0', '−400'][i], 'val', 'end')), E = [[['+400', 0], ['−400', 2], 'top up'], [['−250', 0], ['+250', 1], 'pays'], [['+50', 0], ['−50', 1], 'refund'], [['−230', 1], ['+230', 2], 'shop cash out']], y = i => 136 + i * 38, rb = E.map((_, i) => s.box(8, y(i) - 18, 384, 32, null, null, 'lane')), rt = E.map((e, i) => [s.t(X[e[0][1]] + 44, y(i) + 3, e[0][0], 'mono', 'end'), s.t(X[e[1][1]] + 44, y(i) + 3, e[1][0], 'mono', 'end')]), rn = E.map((e, i) => s.t(16, y(i) + 3, e[2], 'lb', 'start')), msg = s.t(200, 304, '', 'nm sm'), foot = s.t(200, 374, '', 'big'), m2 = s.t(200, 332, '', 'mono'); E.forEach((_, i) => s.hide([rb[i], ...rt[i], rn[i]])); const row = (i, at) => { s.show([rb[i], ...rt[i], rn[i]], at); s.pop(rt[i], at + .2); };
    s.step('Three accounts. “Bank” is our money at the real bank. It is minus 400, because Asha has given us 400 and we owe them to her.', null, () => { row(0, .3); s.w(.9); });
    s.step('She pays 250. Two entries: minus for her, plus for the shop. Each row adds up to zero, always.', "-25000", () => { row(1, .1); s.txt(b[0], '150', .4); s.txt(b[1], '250', .4); s.txt(msg, '−250 + 250 = 0', .5); s.w(1); });
    s.step('One thing was broken, and the shop gives back 50. We do not touch the old row. We add a new one.', null, () => { row(2, .1); s.txt(b[0], '200', .4); s.txt(b[1], '200', .4); s.txt(msg, 'a refund is a new payment', .5); s.w(1); });
    s.step('Now the shop wants 230 on its real bank account. But there are only 200. The rule in the table stops it.', 'CHECK refuses', () => { s.show([rb[3], ...rt[3], rn[3]], .1); s.cls(rb[3], 'lane err', .3); s.shake(rb[3], .3); s.fade([rb[3], ...rt[3], rn[3]], .25, .3, .8); s.txt(msg, '200 − 230 < 0: refused', .4); s.w(1.2); });
    s.step('The sum of all balances is zero, at every moment. If it is not, we know within a minute that something is wrong, and not after a year.', null, () => { s.pop(b, .2); s.txt(m2, '200 + 200 − 400 = 0', .3); s.txt(msg, '', .1); s.txt(foot, 'mistakes cannot hide', .6); s.w(1); });
    s.step('With only one number for each account, you would see 200 and could not say why. Here, every rupee has a row.', null, () => { rb.slice(0, 3).forEach((r, i) => s.cls(r, 'lane on', .1 + i * .15)); s.txt(foot, 'the entries are the truth, the balance is a copy', .5); s.w(.9); });
  }
};

SC.order = {
  h: 372, alt: 'Two payments from one wallet at the same moment must wait for each other. A big shop is split into several accounts',
  build(s) {
    const W = s.box(140, 30, 120, 70, 'wallet', null, 'chan'), b = s.t(200, 82, '400', 'huge'), P = [s.node(56, 66, 'smartphone', 'phone', '300', 'pbox', 84, 80), s.node(344, 66, 'monitor', 'laptop', '300', 'pbox', 84, 80)], r = [s.t(56, 126, '', 'mono'), s.t(344, 126, '', 'mono')], msg = s.t(200, 160, '', 'nm sm'), key = s.icon(200, 124, 'lock', 22), Q = Array.from({ length: 8 }, (_, i) => s.tok('', 36 + i * 24, 236, 'ready', 9)), shop = s.box(250, 206, 130, 60, 'big shop', null, 'pbox'), sub = [0, 1, 2, 3].map(i => s.box(250 + (i % 2) * 68, 206 + (i / 2 | 0) * 34, 62, 28, null, null, 'pbox')), st = sub.map((o, i) => s.t(o.cx, o.cy + 5, 'part ' + (i + 1), 'lb')), m2 = s.t(200, 300, '', 'nm sm'), foot = s.t(200, 354, '', 'big'); s.hide([key, ...Q, shop, ...sub, ...st]); LINK(s, P[0], W); LINK(s, P[1], W);
    s.step('Asha has 400. At the same moment, 300 are paid with her phone and 300 with her laptop.', null, () => { s.pop(P, .2); s.w(.7); });
    s.step('If both read the balance first, both see 400 and both say “that is enough”. In the end, the wallet has minus 200.', null, () => { s.txt(r[0], '400 is enough', .2); s.txt(r[1], '400 is enough', .3); s.txt(b, '−200', .8); s.cls(W, 'chan err', .8); s.shake(W, .8); s.w(1.3); });
    s.step('So the first one locks the row of the wallet. The other one has to wait, for a few milliseconds.', null, () => { s.txt(b, '400', .1); s.cls(W, 'chan on', .1); s.txt(r[0], 'has the lock', .2); s.txt(r[1], 'waits', .3); s.show(key, .2); s.cls(P[1], 'pbox warn', .3); s.w(.9); });
    s.step('Then it is the turn of the second one. It sees 100, and that is not enough.', 'CHECK (balance >= 0', () => { s.txt(b, '100', .1); s.cls(P[0], 'pbox ok', .1); s.txt(r[0], 'paid', .1); s.txt(r[1], 'too little', .7); s.cls(P[1], 'pbox err', .7); s.shake(P[1], .7); s.txt(msg, 'one wallet: one after the other', .8); s.w(1.3); });
    s.step('For one person, this is perfect. But a big shop gets 2,000 payments a second. All of them wait for the same row.', null, () => { s.fade(key, 0, .2, .1); s.show([...Q, shop], .1); Q.forEach((q, i) => s.pop(q, .3 + i * .05)); s.cls(shop, 'pbox err', .8); s.txt(m2, 'everybody wants the same lock', .8); s.w(1.2); });
    s.step('So the shop gets several accounts inside, and each payment takes one by chance. When it wants to know its balance, we add them up.', null, () => { s.fade(shop, 0, .2, .1); s.show([...sub, ...st], .3); Q.forEach((q, i) => { s.mv(q, sub[i % 4].cx, sub[i % 4].cy, .4, .5 + i * .06); s.fade(q, 0, .15, .9 + i * .06); }); s.cls(sub, 'pbox ok', 1.3); s.txt(m2, 'four rows, four locks', .6); s.txt(foot, 'taking money: strict. Getting money: spread', 1); s.w(1.6); });
  }
};

SC.twice = {
  h: 372, alt: 'The answer to a payment gets lost. With the same number, the second try does not pay again',
  build(s) {
    const A = s.node(58, 72, 'smartphone', 'app', null, 'pbox', 88, 68), S = s.node(200, 72, 'server', 'service', null, 'mbox', 88, 68), D = s.box(276, 24, 116, 140, 'payments', null, 'chan'), it = [s.item('250', 334, 84, 'val', 84), s.item('250', 334, 120, 'err', 84)], k = s.t(58, 134, '', 'mono'), msg = s.t(200, 206, '', 'nm sm'), foot = s.t(200, 354, '', 'big'), T = [['key', 'state', 'answer'], ['7f3a', 'success', 'p_9, paid']], tb = s.box(40, 226, 320, 76, null, null, 'chip'), tt = T.map((r, i) => r.map((c, j) => s.t([60, 146, 246][j], 250 + i * 32, c, i ? 'mono' : 'lb', 'start'))).flat(); s.hide([...it, tb, ...tt]); LINK(s, A, S, ''); LINK(s, S, D, '');
    s.step('Asha pays 250. The service writes the payment. Everything has worked.', null, () => { GO(s, A, S, '250', 'val', .4, .1); s.pkt([246, 72], [276, 72], '', 'val', .2, .6); s.show(it[0], .9); s.w(1.2); });
    s.step('But the answer gets lost, because the train goes into a tunnel. The app only sees: no answer.', null, () => { s.pkt([154, 72], [128, 72], 'ok', 'done', .3, .1); s.cls(A, 'pbox warn', .5); s.txt(k, 'paid or not?', .6); s.w(1); });
    s.step('What should the app do? If it tries again, she may pay twice. If it does not, she may have paid without knowing.', null, () => { GO(s, A, S, '250', 'hot', .4, .1); s.show(it[1], .7); s.shake(it[1], .8); s.txt(msg, '500 rupees gone', .8); s.w(1.3); });
    s.step('The solution begins in the app. Before the first try, it makes up a number for this payment: 7f3a. Every try sends the same one.', 'Idempotency-Key: 7f3a', () => { s.fade(it[1], 0, .2, .1); s.txt(msg, '', .1); s.cls(A, 'pbox on', .2); s.txt(k, 'key 7f3a', .2); s.pop(k, .2); s.w(.8); });
    s.step('The key must be unique in the table. The second try hits the first one. Nothing is booked, and the stored answer is sent again.', '"state": "success"}', () => { s.show([tb, ...tt], .1); GO(s, A, S, '7f3a', 'val', .4, .2); s.pop(tt.slice(3), .8); GO(s, S, A, 'paid', 'done', .4, 1); s.cls(A, 'pbox ok', 1.4); s.txt(msg, 'found: send the old answer', .8); s.w(1.6); });
    s.step('Same key, but another amount? That is a mistake in the app. Refuse it, and do not guess what was meant.', null, () => { GO(s, A, S, '300', 'err', .4, .1); s.cls(A, 'pbox err', .7); s.txt(k, '7f3a, but 300', .1); s.txt(msg, 'different content: refused', .7); s.txt(foot, 'one wish, one number', .8); s.w(1.2); });
  }
};

SC.pending = {
  h: 392, alt: 'A UPI payment through four parties. The answer of the last bank is missing, so the payment is pending',
  build(s) {
    const N = [['app', 'smartphone', 46], ['NPCI', 'network', 200], ['bank A', 'landmark', 200], ['bank B', 'landmark', 354]], A = s.node(52, 60, 'smartphone', 'our app', null, 'pbox', 88, 66), H = s.node(200, 60, 'network', 'NPCI', null, 'mbox', 92, 66), BA = s.node(200, 168, 'landmark', 'Asha’s bank', null, 'chan', 112, 66), BB = s.node(344, 60, 'landmark', 'shop’s bank', null, 'chan', 108, 66), st = s.box(20, 224, 120, 44, null, null, 'chip'), sx = s.t(80, 252, 'created', 'nm'), msg = s.t(200, 296, '', 'nm sm'), m2 = s.t(200, 322, '', 'lb'), foot = s.t(200, 374, '', 'big'), a = s.t(200, 214, '1,000', 'mono'), b = s.t(344, 108, '0', 'mono'); LINK(s, A, H, 'dash'); LINK(s, H, BA, 'dash'); LINK(s, H, BB, 'dash'); const set = (t, c, at) => { s.txt(sx, t, at); s.cls(st, 'chip ' + c, at); s.pop(sx, at); };
    s.step('With UPI, the money is not with us. It goes from one bank to another, and NPCI stands in the middle. Four parties, and each can be slow.', null, () => { s.pop([A, H, BA, BB], .1); s.w(.8); });
    s.step('Asha pays 250. NPCI asks her bank to take the money. That works.', null, () => { GO(s, A, H, '250', 'val', .4, .1); GO(s, H, BA, '−250', 'val', .4, .6); s.txt(a, '750', 1); s.pop(a, 1); set('pending', 'warn', .1); s.w(1.4); });
    s.step('Then the bank of the shop should add it. It does not answer in time. Has it added the money and only the answer is lost? Nobody knows.', null, () => { GO(s, H, BB, '+250', 'val', .5, .1); s.cls(BB, 'chan warn', .7); s.txt(b, '0 or 250 ?', .7); s.txt(msg, 'an unknown end is not a failure', .8); s.w(1.3); });
    s.step('If we said “failed”, she would pay again. If we said “success”, the shop might give away the goods for nothing. So we say: “We are checking.”', "'pending'", () => { s.cls(A, 'pbox warn', .2); s.txt(m2, '“Do not pay again. You will hear from us.”', .3); s.pop(sx, .4); s.w(.9); });
    s.step('We ask again after 5 seconds, 30 seconds, 5 minutes. Always for the same payment, never for a new one. At some point there is an answer.', null, () => { [0, 1, 2].forEach(i => GO(s, A, H, '?', 'ready', .3, .1 + i * .45)); GO(s, H, A, 'yes', 'done', .4, 1.6); s.txt(b, '250', 1.5); s.cls(BB, 'chan ok', 1.5); set('success', 'ok', 2); s.cls(A, 'pbox ok', 2); s.txt(msg, 'ask for the state, do not repeat', .3); s.txt(m2, '', 1.9); s.w(2.3); });
    s.step('If there is no answer even in the evening, the files of the banks decide. They are compared every day, and money without a goal goes back to her.', null, () => { s.txt(msg, 'the last word: the file of the bank', .1); s.txt(foot, 'say what you know, and nothing more', .5); s.w(.9); });
  }
};

SC.recon = {
  h: 384, alt: 'Our list and the list of the bank are laid next to each other. Pairs disappear, the rest is work',
  build(s) {
    const O = [['r1', '250'], ['r2', '99'], ['r3', '50'], ['r5', '80']], K = [['r1', '250'], ['r2', '99'], ['r4', '120'], ['r5', '8']], y = i => 72 + i * 36, h = [s.t(84, 36, 'our list', 'nm sm'), s.t(236, 36, 'file of the bank', 'nm sm')], a = O.map(([r, v], i) => s.item(`${r}  ${v}`, 84, y(i), i === 1 ? 'hot' : 'ready', 104)), b = K.map(([r, v], i) => s.item(`${r}  ${v}`, 236, y(i), 'ready', 104)), T = Array.from({ length: 5 }, (_, i) => s.t(300, y(i) + 5, '', 'lb', 'start')), R = s.box(8, 252, 384, 60, null, null, 'chip'), rt = [s.t(24, 278, '', 'nm sm', 'start'), s.t(24, 300, '', 'lb', 'start')], foot = s.t(200, 364, '', 'big'); s.hide([R, ...a, ...b]);
    s.step('Every night the bank sends a file with all payments of the day. We have our own list. Both should say the same.', null, () => { a.forEach((o, i) => s.show(o, .1 + i * .08)); b.forEach((o, i) => s.show(o, .4 + i * .08)); s.w(1); });
    s.step('First, everything that fits goes away: same number, same amount. In real life, that is nearly all of it.', 'FULL JOIN', () => { s.cls([a[0], b[0]], 'done', .1); s.txt(T[0], 'fits', .3); s.fade([a[0], b[0], T[0]], .25, .3, .8); s.w(1.3); });
    s.step('Our r2 is orange: we were still waiting for an answer. The bank has it. So now we know, and it becomes “success”.', "'bank has it, ours is '", () => { s.cls([a[1], b[1]], 'done', .3); s.pop([a[1], b[1]], .3); s.txt(T[1], 'now success', .4); s.w(.9); });
    s.step('r3 is only in our list. We say “paid”, and the bank says nothing. Perhaps it comes tomorrow. If not, money is missing.', "'we say paid, bank says nothing'", () => { s.cls(a[2], 'err', .1); s.mv(b[2], 236, y(4), .4, .1); s.txt(T[2], 'look tomorrow', .4); s.show(R, .4); s.txt(rt[0], 'r3: wait one day, then a person', .4); s.w(1); });
    s.step('r4 is only at the bank. The money is there, but we never booked it. Somebody has paid and got nothing. That is the most urgent one.', "'bank has it, we do not'", () => { s.cls(b[2], 'err', .1); s.shake(b[2], .1); s.txt(T[4], 'urgent', .3); s.txt(rt[1], 'r4: book it, or send it back', .4); s.w(.9); });
    s.step('r5 has different amounts: 80 and 8. Such a thing is never repaired by a program alone. A person looks, and then there is a new entry.', "'different amount'", () => { s.cls([a[3], b[3]], 'block', .1); s.txt(T[3], '80 or 8 ?', .2); s.txt(foot, 'two lists, and nothing can hide', .6); s.w(1); });
  }
};
const WN = { app: [56, 50, 'smartphone', 'app'], pay: [200, 50, 'server', 'payments', 'states', 'mbox'], upi: [344, 50, 'network', 'UPI, banks'], risk: [56, 164, 'shield-check', 'risk check', null, 'mbox'], led: [200, 164, 'database', 'ledger', 'the truth', 'chan'], ask: [344, 164, 'refresh-cw', 'ask again', null, 'mbox'], out: [200, 272, 'inbox', 'events', null, 'chan'], file: [344, 272, 'file-text', 'bank file'], msg: [56, 272, 'bell', 'messages'], rec: [344, 376, 'scale', 'compare', null, 'mbox'], ppl: [200, 376, 'users', 'finance team', null, 'pbox', 104] };
SC.grow = GROW('The wallet drawing grows from three boxes to eleven', WN, [
  { cap: 'Start with the wallet. The app sends a payment with a key, and one transaction writes minus and plus. Three boxes, and it is complete.', add: ['app', 'pay', 'led'], link: [['app', 'pay'], ['pay', 'led']], go: [['app', 'pay', '250'], ['pay', 'led', '−250 +250']], foot: 'both entries, or none' },
  { cap: 'Problem: stolen phones and fraud. A quick check comes before the booking. It answers yes, no, or “please confirm”.', add: ['risk'], link: [['pay', 'risk']], go: [['pay', 'risk', '?'], ['risk', 'pay', 'yes', 'done']], foot: 'a few milliseconds' },
  { cap: 'Now UPI. Here banks decide, and we wait for them. The payment is “pending” until there is an answer.', add: ['upi'], link: [['pay', 'upi']], go: [['pay', 'led', 'on the way'], ['pay', 'upi', '250']], foot: 'book first, then ask' },
  { cap: 'Problem: sometimes no answer comes. A job asks again, with the same reference, until it knows.', add: ['ask'], link: [['ask', 'upi']], go: [['ask', 'upi', 'p_10?'], ['upi', 'ask', 'paid', 'done']], foot: 'a timeout is not a “no”' },
  { cap: 'Problem: messages and history must not slow down a payment. They follow from events, a moment later.', add: ['out', 'msg'], link: [['led', 'out'], ['out', 'msg']], go: [['led', 'out', 'booked'], ['out', 'msg', 'booked', 'ready']], foot: 'the event is written with the booking' },
  { cap: 'Problem: how do you know that nothing was lost? The bank sends its own list. Compare it every day. People look at what does not fit.', add: ['file', 'rec', 'ppl'], link: [['file', 'rec'], ['rec', 'ppl']], go: [['file', 'rec', 'list', 'ready'], ['rec', 'ppl', '1 case', 'err']], foot: 'two independent lists' }]);
SC.fails = FAILS('A part of the payment system fails, and three things people do go on, wait or stop', { app: [56, 50, 'smartphone', 'app'], pay: [200, 50, 'server', 'payments', null, 'mbox'], upi: [344, 50, 'landmark', 'a bank'], risk: [56, 164, 'shield-check', 'risk check', null, 'mbox'], led: [200, 164, 'database', 'ledger', null, 'chan'], cp: [344, 164, 'database', 'its copy', null, 'chan'] },
  [['app', 'pay'], ['pay', 'upi'], ['pay', 'risk'], ['pay', 'led'], ['led', 'cp']], ['pay from the wallet', 'pay by UPI', 'look at the history'], {
  'the ledger': [
    { cap: 'The ledger dies. Nobody can pay, also not by UPI, because nothing could be booked. The history has its own store and still works.', dead: ['led'], rows: ['stops', 'stops', 'works'], foot: 'better closed than wrong' },
    { cap: 'The copy takes over. Every booking was already there before we said “paid”. So no paid rupee is missing.', back: ['cp'], rows: ['works', 'works', 'works'], foot: 'that is why each yes waits for the copy' },
    { cap: 'Some payments got no answer in that moment. The app sends them again with the same key. Either it was booked, or it is booked now.', go: [['app', 'pay', '7f3a'], ['pay', 'app', 'paid', 'done']], foot: 'once, in both cases' }],
  'one bank': [
    { cap: 'One bank does not answer. Payments that need it stay “pending”. All others go on, and the wallet does not notice at all.', dead: ['upi'], rows: ['works', 'waits', 'works'], foot: 'nobody writes “failed” here' },
    { cap: 'Stop sending new payments to this bank for some minutes, and say so before people pay. Waiting calls would block our servers as well.', hot: ['pay'], foot: 'warn before, not after' },
    { cap: 'The bank is back. Ask for each open payment with its reference. Some have worked, others go back. Only facts end a payment.', back: ['upi'], go: [['pay', 'upi', 'p_10?'], ['upi', 'pay', 'paid', 'done']], rows: ['works', 'works', 'works'], foot: 'the bank file finds the rest' }],
  'the risk check': [
    { cap: 'The risk check is down. Nobody should be able to use this moment. So only small amounts pass, with fixed limits for each day.', dead: ['risk'], go: [['pay', 'led', '₹ 200', 'done']], rows: ['only small', 'only small', 'works'], foot: 'decided before, not during the failure' },
    { cap: 'It is back. Larger amounts work again, and it also looks at everything that passed in between.', back: ['risk'], go: [['pay', 'risk', 'check'], ['risk', 'pay', 'yes', 'done']], rows: ['works', 'works', 'works'], foot: 'late checks are better than none' }] });
SC.across = { h: 416, alt: 'Asha and the shop live in two databases. The money first goes to an account on the way, then to the shop, exactly once',
  build(s) {
    const L = s.box(8, 20, 184, 172, 'database 1', null, 'chan'), R = s.box(208, 20, 184, 172, 'database 2', null, 'chan'), rowt = (x, y, t) => s.t(x, y, t, 'nm sm', 'start'), val = (x, y, v) => s.t(x, y, v, 'mono', 'end'); rowt(24, 86, 'Asha'); rowt(24, 126, 'on the way'); rowt(224, 86, 'shop'); rowt(224, 126, 'from db 1');
    const a = val(178, 86, '500'), w = val(178, 126, '0'), h = val(378, 86, '0'), f = val(378, 126, '0'), J = s.node(200, 248, 'refresh-cw', 'job', null, 'mbox', 84, 64), note = s.t(60, 252, '', 'mono'), key = s.t(340, 252, '', 'mono'), msg = s.t(200, 318, '', 'nm sm'), foot = s.t(200, 396, '', 'nm'); LINK(s, L, J, 'ar'); LINK(s, J, R, 'ar');
    s.step('Asha pays 250. Her wallet is in database 1, the shop is in database 2. One transaction cannot simply cover both.', null, () => { s.pop(a, .2); s.pop(h, .5); s.w(.9); });
    s.step('First step, only in database 1: Asha minus 250, “on the way” plus 250. In the same transaction, a note for the job.', "'on_the_way'", () => { s.cls(L, 'chan on', .1); s.txt(a, '250', .3); s.pop(a, .3); s.txt(w, '+250', .5); s.pop(w, .5); s.txt(note, 'send p_9', .8); s.pop(note, .8); s.txt(msg, 'Asha cannot spend it twice', .8); s.w(1.3); });
    s.step('What if everything stops right now? Nothing is lost. The money is on an account with a name, and the note is still there.', null, () => { s.cls(J, 'mbox err', .1); s.shake(J, .2); s.txt(msg, '250 are on the way, and we can see it', .3); s.pop(w, .5); s.w(1.1); });
    s.step('The job starts again, reads the note and calls database 2. There, the shop gets 250, and the key p_9 is written down.', "'p_9'", () => { s.cls(L, 'chan', .1); s.cls(J, 'mbox on', .1); s.pkt([166, 214], [178, 222], '9', 'val', .3, .1); s.pkt([236, 226], [290, 196], 'p_9', 'val', .5, .5); s.cls(R, 'chan on', .9); s.txt(h, '250', 1); s.pop(h, 1); s.txt(f, '−250', 1.1); s.txt(key, 'key p_9', 1.2); s.txt(msg, 'again two entries, together zero', 1.2); s.w(1.6); });
    s.step('The answer gets lost, so the job sends it a second time. But p_9 is already there. Nothing is booked, and the answer is “done”.', 'already there?', () => { s.cls(R, 'chan', .1); s.pkt([236, 226], [290, 196], 'p_9', 'err', .5, .2); s.cls(key, 'warn', .7); s.pop(key, .7); s.pkt([290, 196], [236, 226], 'done', 'done', .5, .9); s.txt(note, '', 1.5); s.txt(msg, 'twice sent, once booked', .8); s.w(1.8); });
    s.step('The nightly check looks at both: plus 250 on one side, minus 250 on the other. Together zero, so nothing is stuck between them.', null, () => { s.cls(J, 'mbox', .1); s.cls(key, '', .1); s.pop([w, f], .3); s.txt(msg, '+250 − 250 = 0', .4); s.txt(foot, 'not at once, but never lost', .7); s.w(1.2); });
  } };

DG.bigpicture = PLAN([['0', 'Ask and count', 'own money, or between banks?', 'message-square'], ['8', 'Draw', 'payments, ledger, bank', 'boxes'], ['18', 'Go deep', 'entries, locks, no answer', 'layers'], ['35', 'Harder questions', 'refunds, a big shop, fraud', 'triangle-alert'], ['42', 'Close', 'what can still go wrong', 'circle-check']]);
DG.picture = ARCH(446, 'App to payment service, ledger in the middle, UPI and banks on the right, checks below', {
  app: [56, 50, 'smartphone', 'app'], pay: [200, 50, 'server', 'payments', 'states', 'mbox'], upi: [344, 50, 'network', 'UPI, banks'],
  risk: [56, 164, 'shield-check', 'risk check', null, 'mbox'], led: [200, 164, 'database', 'ledger', 'the truth', 'pbox on'], ask: [344, 164, 'refresh-cw', 'ask again', null, 'mbox'],
  out: [200, 272, 'inbox', 'events', null, 'chan'], file: [344, 272, 'file-text', 'bank file'], msg: [56, 272, 'bell', 'messages'], rec: [344, 376, 'scale', 'compare', null, 'mbox'], ppl: [200, 376, 'users', 'finance team', null, 'pbox', 104] },
  [['app', 'pay', 1], ['pay', 'risk', 2], ['pay', 'led', 3], ['pay', 'upi', 4], ['ask', 'upi', 5], ['led', 'out', 6], ['out', 'msg'], ['file', 'rec', 7], ['rec', 'ppl', 8]], 'only the ledger knows who has how much');
DG.ledger = { h: 246, alt: 'Three examples: paying, topping up, a fee',
  draw(s) {
    [['Asha pays the shop', [['Asha', '−250'], ['shop', '+250']]], ['Asha tops up', [['bank', '−400'], ['Asha', '+400']]], ['shop pays a fee', [['shop', '−250'], ['bank', '+245'], ['our fees', '+5']]]].forEach(([t, r], i) => { const x = 70 + i * 130; s.box(x - 62, 14, 124, 158, null, null, i === 0 ? 'pbox on' : 'pbox'); s.t(x, 38, t.split(' ').slice(0, 2).join(' '), 'nm sm'); s.t(x, 56, t.split(' ').slice(2).join(' '), 'nm sm'); r.forEach(([a, b], k) => { s.t(x - 50, 90 + k * 26, a, 'lb', 'start'); s.t(x + 50, 90 + k * 26, b, 'mono', 'end'); }); }); s.t(200, 204, 'each box adds up to zero', 'nm sm'); s.t(200, 228, 'also our own profit is just an account', 'lb');
  } };
DG.order = { h: 224, alt: 'Which accounts are busy and what to do',
  draw(s) {
    [['a person', 'one payment a minute', 'lock the row', 'done'], ['a shop', 'some a second', 'lock the row', 'done'], ['a huge shop', '2,000 a second', 'split into 16 parts', 'block'], ['our fees', 'every payment', 'collect, book each minute', 'block']].forEach(([a, b, c, k], i) => { const y = 30 + i * 40; s.tok('', 16, y - 5, k, 6); s.t(32, y, a, 'nm sm', 'start'); s.t(124, y, b, 'lb', 'start'); s.t(388, y, c, 'nm sm', 'end'); }); s.t(200, 206, 'only split accounts that receive', 'nm sm');
  } };
DG.twice = { h: 226, alt: 'What the service does with a key',
  draw(s) {
    [['key is new', 'book it, store the answer', 'pbox ok'], ['key exists, same content', 'send the stored answer', 'pbox on'], ['key exists, still running', '“please wait”, do not start again', 'pbox warn'], ['key exists, other content', 'refuse', 'pbox err']].forEach(([a, b, c], i) => { const y = 8 + i * 48; s.box(8, y, 384, 42, null, null, c); s.t(22, y + 26, a, 'nm sm', 'start'); s.t(378, y + 26, b, 'lb', 'end'); }); s.t(200, 216, '', 'lb');
  } };
DG.pending = { h: 250, alt: 'States of a payment: created, pending, success, failed, reversed',
  draw(s) {
    const B = [['created', 62, 40, 'pbox'], ['pending', 62, 128, 'pbox warn'], ['success', 244, 84, 'pbox ok'], ['failed', 244, 172, 'pbox err']]; B.forEach(([n, x, y, c]) => s.box(x - 50, y - 21, 100, 42, n, null, c, { c: 1 })); s.arrow('M62 63V103'); s.arrow('M114 120L190 92'); s.arrow('M114 138L190 164'); s.t(306, 80, 'end, only', 'lb', 'start'); s.t(306, 97, 'refund after it', 'lb', 'start'); s.t(306, 168, 'end, money', 'lb', 'start'); s.t(306, 185, 'goes back', 'lb', 'start'); s.t(150, 88, 'yes', 'lb'); s.t(150, 170, 'no', 'lb'); s.t(200, 232, 'from “pending” only facts lead away, never time', 'nm sm');
  } };
DG.recon = { h: 238, alt: 'The four results of the comparison and what to do',
  draw(s) {
    [['both, same amount', '99.99 %', 'done', 'done'], ['both, we were pending', 'some', 'set to success', 'done'], ['only we have it', 'few', 'wait a day, then ask', 'block'], ['only the bank has it', 'few', 'book it or send back', 'err'], ['amounts differ', 'very few', 'a person looks', 'err']].forEach(([a, b, c, k], i) => { const y = 28 + i * 38; s.tok('', 16, y - 5, k, 6); s.t(32, y, a, 'nm sm', 'start'); s.t(226, y, b, 'mono', 'middle'); s.t(388, y, c, 'lb', 'end'); }); s.t(200, 226, 'the shares are examples', 'lb');
  } };

SC.card = {
  h: 392, alt: 'A card payment: the bank reserves the money, the shop sends the goods, then the money is taken and sent to the shop',
  build(s) {
    const A = s.node(52, 60, 'user', 'Asha', null, 'pbox', 84, 66), W = s.node(200, 60, 'server', 'we', null, 'mbox', 84, 66), B = s.node(344, 60, 'landmark', 'her bank', null, 'chip', 92, 66), full = s.bar(20, 160, 360, 24, 'done', 360), hold = s.bar(290, 160, 0, 24, 'hot'), l1 = s.t(20, 148, 'her account: ₹10,000', 'lb', 'start'), l2 = s.t(380, 148, '', 'mono', 'end'), D = s.wire('M20 262H380', 'ar'), T = [['Monday', 60], ['Tuesday', 190], ['Wednesday', 324]].map(([t, x]) => s.t(x, 284, t, 'lb')), P = [60, 190, 324].map(x => s.hide(s.tok('', x, 262, 'run', 10))), w = [60, 190, 324].map(x => s.t(x, 238, '', 'nm sm')), foot = s.t(200, 368, '', 'big'), msg = s.t(200, 322, '', 'nm sm');
    s.step('Asha buys shoes for ₹2,500 with her card. The shop never sees the number of the card. The card company has given us a token for it.', null, () => { GO(s, A, W, 'token', 'vio', .6, .1); s.w(.9); });
    s.step('First, the bank wants to know that it is really her. She confirms in the app of her bank or types a code. We never see this code.', null, () => { GO(s, B, W, '?', 'ready', .5, .1); GO(s, W, A, '?', 'ready', .5, .6); s.cls(A, 'pbox on', 1.1); s.cls(A, 'pbox ok', 1.6); s.w(1.8); });
    s.step('The bank reserves ₹2,500. The money is still in her account, but she cannot spend it twice.', null, () => { GO(s, W, B, 'reserve', 'val', .6, .1); s.wd(hold, 90, .5, .7); s.txt(l2, '₹2,500 reserved', .8); s.show(P[0], .8); s.txt(w[0], 'reserved', .8); s.w(1.3); });
    s.step('On Tuesday the shoes leave the shop. Only now do we take the money. If they were sold out, we would free it, and she would never see a payment.', null, () => { s.show(P[1], .1); s.txt(w[1], 'taken', .3); GO(s, W, B, 'take', 'val', .5, .2); s.fade(hold, 0, .3, .8); s.wd(full, 270, .3, .8); s.txt(l1, 'her account: ₹7,500', .9); s.txt(l2, '', .8); s.w(1.3); });
    s.step('The bank calls us back: “taken”. It may call twice, or late. We book each event once, and the state never goes backwards.', 'ON CONFLICT DO NOTHING', () => { GO(s, B, W, 'taken', 'done', .5, .1); GO(s, B, W, 'taken', 'err', .5, .7); s.shake(W, 1.2); s.txt(msg, 'the second call changes nothing', 1.2); s.w(1.6); });
    s.step('Days later the real money arrives in one sum for all shops, minus the fees. The nightly comparison checks that nothing is missing.', null, () => { s.show(P[2], .1); s.txt(w[2], 'settled', .2); s.txt(msg, '', .1); GO(s, B, W, '₹ sum', 'done', .6, .2); s.cls(W, 'mbox ok', .8); s.txt(foot, 'reserve, take, settle', .8); s.w(1.2); });
  }
};
SC.risk = {
  h: 384, alt: 'A payment collects points for each unusual thing. Few points pass, some ask back, many are refused',
  params: [{ k: 'x', label: 'The payment', opts: ['₹250 to the milkman', '₹8,000, new phone', 'sixth in 10 minutes', 'the check is down'], def: '₹8,000, new phone' }],
  build(s) {
    const x = s.p.x, R = [['new phone', 30], ['new receiver', 25], ['far above usual', 30], ['many in 10 minutes', 40]], hit = { '₹250 to the milkman': [], '₹8,000, new phone': [0, 1], 'sixth in 10 minutes': [1, 2, 3], 'the check is down': [] }[x], B = R.map(([t], i) => s.box(12, 62 + i * 46, 236, 38, null, null, 'pbox')), L = R.map(([t], i) => s.t(28, 86 + i * 46, t, 'nm sm', 'start')), N = R.map(([, n], i) => s.t(232, 86 + i * 46, '', 'mono', 'end')), hd = s.t(200, 34, x, 'nm'), sum = s.t(326, 118, '0', 'huge'), sl = s.t(326, 84, 'points', 'lb'), V = s.box(264, 160, 124, 78, null, null, 'chip'), v = s.t(326, 205, '…', 'big'), msg = s.t(200, 296, '', 'nm sm'), foot = s.t(200, 360, '', 'big'), tot = hit.reduce((a, i) => a + R[i][1], 0);
    s.step('Before any money moves, we ask: is this normal for this person? There is a tenth of a second for the answer.', null, () => { s.pop(hd, .1); B.forEach((b, i) => s.pop(b, .3 + i * .1, 1.03)); s.w(1); });
    if (x === 'the check is down') {
      s.step('The check does not answer in time. We do not simply let everything pass, and we do not close everything either.', 'Promise.race', () => { s.cls(B, 'pbox err', .2); s.shake(V, .3); s.txt(sum, '?', .3); s.w(1); });
      s.step('Small amounts go through. Large ones wait until the check is back. The loss has a limit, and most people notice nothing.', "p.rupees <= 500 ? 'yes' : 'wait'", () => { s.txt(v, '≤ ₹500', .2); s.cls(V, 'donebox', .2); s.pop(v, .3); s.txt(msg, 'above: “please try again in a minute”', .6); s.txt(foot, 'a limit instead of a guess', .8); s.w(1.2); }); return;
    }
    s.step(hit.length ? 'Each unusual thing gives points. One alone means nothing. People do buy new phones.' : 'Nothing is unusual: the same phone, the same milkman, the usual amount.', hit.length ? "'new phone'" : null, () => { let t = 0; hit.forEach((h, k) => { s.cls(B[h], 'pbox warn', .1 + k * .5); s.txt(N[h], '+' + R[h][1], .1 + k * .5); s.pop(N[h], .1 + k * .5); t += R[h][1]; s.txt(sum, t, .3 + k * .5); }); if (!hit.length) s.cls(B, 'pbox ok', .2); s.w(.7 + hit.length * .5); });
    const say = tot >= 80 ? ['no', 'chan err', 'Too much at once. The payment is refused before the booking, and the person gets a call or a message.', 'stopped before the money moves'] : tot >= 50 ? ['ask', 'parkbox on', 'Not enough for a no. So we ask back: a face, a PIN, a code. The real Asha loses five seconds. A thief is stuck.', 'ask back, do not lock out'] : ['yes', 'donebox', 'It passes at once. Nearly all payments look like this, and nobody notices the check.', 'invisible for honest people'];
    s.step(say[2], 'const say', () => { s.txt(v, say[0], .2); s.cls(V, say[1], .2); s.pop(v, .3); s.txt(foot, say[3], .7); s.w(1.1); });
    s.step('The reasons are stored with the payment. Support can explain them, and tomorrow we learn which rules were wrong.', 'why:', () => { s.txt(msg, hit.length ? hit.map(h => R[h][0]).join(', ') : 'nothing unusual', .2); s.w(.8); });
  }
};

DG.card = { h: 262, alt: 'Who sees the number of the card: only the card company and the bank',
  draw(s) {
    const n = (x, y, i, t, k) => s.node(x, y, i, t, null, k, 96, 64); n(60, 50, 'smartphone', 'Asha', 'pbox'); n(200, 50, 'credit-card', 'card company', 'pbox warn'); n(340, 50, 'landmark', 'her bank', 'pbox warn'); n(60, 170, 'shopping-cart', 'shop', 'pbox ok'); n(200, 170, 'server', 'we', 'pbox ok'); s.arrow('M112 50H147'); s.arrow('M252 50H287'); s.arrow('M200 86V133'); s.arrow('M147 170H112'); s.t(208, 114, 'token', 'lb', 'start'); s.t(130, 158, 'token', 'lb'); s.t(270, 118, 'number of the card', 'lb', 'start'); s.t(318, 166, 'orange: sees it', 'lb'); s.t(318, 188, 'green: never', 'lb'); s.t(200, 242, 'what you do not have cannot be stolen', 'nm sm');
  } };
DG.risk = { h: 226, alt: 'Two mistakes of a fraud check: stopping an honest person, and letting a thief pass',
  draw(s) {
    [['stops an honest one', ['stands at the till', 'pays with another app', 'never comes back'], 'warn', 100], ['lets a thief pass', ['money is gone', 'we may have to pay', 'trust is gone'], 'err', 300]].forEach(([t, L, c, x]) => { s.box(x - 94, 12, 188, 138, null, null, 'pbox ' + c); s.t(x, 40, t, 'nm sm'); L.forEach((l, i) => s.t(x, 72 + i * 26, l, 'lb')); }); s.t(200, 182, 'both cost something', 'nm sm'); s.t(200, 204, '“ask back” makes both smaller', 'nm sm');
  } };

/* ---------- page ---------- */
document.querySelectorAll('.dia').forEach(el => { const d = DG[el.dataset.dia]; if (!d) return el.remove(); el.s = new Scene({ h: d.h, alt: d.alt, build: d.draw }); el.append(el.s.svg); el.s.draw(0); });
document.querySelectorAll('.player').forEach(el => { const d = SC[el.dataset.scene]; if (d) el.p = new Player(el, d); else el.remove(); });
const away = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting && e.target.p.playing) e.target.p.pause(); }), { threshold: 0 });
document.querySelectorAll('.player').forEach(el => away.observe(el));
[...seen].forEach(markSeen); if (!seen.size) document.querySelectorAll('.prog').forEach(p => p.textContent = `0 of ${document.querySelectorAll('#side a[data-t]').length} watched`);
const dlg = document.getElementById('menu');
document.getElementById('open').addEventListener('click', () => dlg.showModal());
dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('a,.x')) dlg.close(); });
const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { document.querySelectorAll('#side a[aria-current],#menu a[aria-current]').forEach(a => a.removeAttribute('aria-current')); document.querySelectorAll(`nav a[href="#${e.target.id}"]`).forEach(a => { a.setAttribute('aria-current', 'true'); const s = a.closest('#side'); if (s && s.offsetParent !== null) { const r = a.getBoundingClientRect(), q = s.getBoundingClientRect(); if (r.top < q.top + 40 || r.bottom > q.bottom - 40) s.scrollTop += r.top - q.top - q.height / 2; } }); } }), { rootMargin: '-20% 0px -70% 0px' });
document.querySelectorAll('.topic').forEach(s => spy.observe(s));
document.addEventListener('click', async e => {
  const b = e.target.closest('.cp'); if (!b) return;
  try { await navigator.clipboard.writeText([...b.closest('.code').querySelectorAll('.ln')].map(l => l.textContent.trimEnd()).join('\n')); b.textContent = 'Copied'; } catch { b.textContent = 'Select and copy'; }
  setTimeout(() => b.textContent = 'Copy', 1600);
});
if (!reduce && !location.hash) setTimeout(() => { const h = document.querySelector('.hero .player').p; if (!current) h.play(); }, 700);

}
