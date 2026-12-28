{
const GUIDE = {"key":"guide-hld-cart-coupons"};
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
  h: 400, alt: 'A cart with three items, a coupon and a total, and the check when ordering',
  params: [{ k: 'x', label: 'What happens?', opts: ['all goes well', 'the price changed', 'the coupon is gone', 'she adds a second one'], def: 'all goes well' }],
  build(s) {
    const x = s.p.x, I = [['shirt', '499'], ['cap', '249'], ['socks', '249']], C = s.box(8, 14, 236, 236, 'cart of Asha', null, 'pbox'), it = I.map(([n, p], i) => [s.t(24, 68 + i * 34, n, 'nm sm', 'start'), s.t(228, 68 + i * 34, p, 'mono', 'end')]), cl = [s.t(24, 180, '', 'nm sm', 'start'), s.t(228, 180, '', 'mono', 'end')], ln = s.over(s.wire('M24 200H228')), tl = s.t(24, 228, 'total', 'nm', 'start'), tot = s.t(228, 230, '997', 'nm', 'end'), P = s.node(324, 56, 'coins', 'prices', null, 'mbox', 104, 64), K = s.node(324, 136, 'sparkles', 'coupons', null, 'mbox', 104, 64), S = s.node(324, 216, 'boxes', 'stock', null, 'mbox', 104, 64), B = s.box(8, 268, 236, 40, 'order', null, 'chip', { c: 1 }), msg = s.t(200, 338, '', 'nm sm'), foot = s.t(200, 384, '', 'big'); [56, 136, 216].forEach(y => s.wire(`M246 ${y}H268`, 'dash'));
    const ok = (n, at) => { s.cls(n, 'mbox ok', at); s.pop(n, at); };
    s.step('Three things in the cart. The cart itself only knows what and how many. The prices are looked up each time.', null, () => { it.forEach((q, i) => s.pop(q, i * .1)); s.pkt([270, 56], [230, 90], '499', 'ready', .4, .5); s.w(1.1); });
    s.step('She types DIWALI. The rule says: 100 off, if the cart is worth at least 500. It is.', null, () => { s.pkt([246, 136], [270, 136], '?', 'ready', .3, .1); s.cls(K, 'mbox on', .5); s.txt(cl[0], 'DIWALI', .7); s.txt(cl[1], '−100', .7); s.cls(cl[1], 'val', .7); s.txt(tot, '897', .9); s.pop(tot, .9); s.w(1.3); });
    if (x === 'she adds a second one') {
      s.step('She has another code: TWENTY, 20 percent off. Two big coupons together are not allowed.', null, () => { s.cls(K, 'mbox warn', .3); s.shake(K, .3); s.txt(msg, 'DIWALI 100, or TWENTY 150 at most', .4); s.w(.9); });
      s.step('So the system takes the better one for her: 20 percent of 997 would be 199, but the rule says 150 at most. That is more than 100.', null, () => { s.txt(cl[0], 'TWENTY', .2); s.txt(cl[1], '−150', .2); s.txt(tot, '847', .4); s.pop(tot, .4); s.txt(foot, 'the best allowed coupon, by itself', .7); s.w(1.1); }); return;
    }
    s.step('She presses “order”. Now everything is checked once more: price, coupon, stock. The cart was only a wish list.', null, () => { s.cls(B, 'chip on', .1); [P, K, S].forEach((n, i) => { const bad = (x === 'the price changed' && i === 0) || (x === 'the coupon is gone' && i === 1); if (bad) { s.cls(n, 'mbox err', .4 + i * .25); s.shake(n, .4 + i * .25); } else ok(n, .4 + i * .25); }); s.w(1.4); });
    if (x === 'the price changed') { s.step('The shirt costs 549 since ten minutes. She has seen 897, and now it would be 947. So the order stops here.', null, () => { s.txt(it[0][1], '549', .2); s.pop(it[0][1], .2); s.txt(tot, '947', .5); s.cls(B, 'chip err', .5); s.txt(msg, 'seen 897, now 947', .5); s.w(1); });
      s.step('She sees the new price and decides again. Nobody pays an amount that was never on the screen.', null, () => { s.txt(foot, 'no surprise on the bill', .3); s.w(.7); });
    } else if (x === 'the coupon is gone') { s.step('A minute ago, somebody else took the last DIWALI. That is why we count uses only when ordering, and not when somebody types the code.', null, () => { s.txt(cl[1], '0', .2); s.txt(tot, '997', .4); s.cls(B, 'chip err', .4); s.txt(msg, 'DIWALI is used up', .4); s.w(1); });
      s.step('We say it clearly and offer the next best coupon. The things in her cart stay where they are.', null, () => { s.txt(foot, 'typed is not used', .3); s.w(.7); });
    } else s.step('All three say yes. Prices and discount are copied into the order. From now on, nobody can change them.', null, () => { s.cls(B, 'chip ok', .1); s.txt(msg, 'order 71: 897 rupees', .2); s.txt(foot, 'cart: a wish. Order: a promise', .5); s.w(.9); });
  }
};

SC.merge = {
  h: 372, alt: 'A guest cart and an account cart are merged. The larger number counts, not the sum',
  build(s) {
    const G = s.box(8, 34, 184, 112, 'phone, as a guest', null, 'pbox'), A = s.box(208, 34, 184, 112, 'account, last week', null, 'chan'), g = [['milk', '3'], ['book', '1']], a = [['shoes', '1'], ['milk', '2']], tg = g.map(([n, c], i) => [s.t(24, 88 + i * 30, n, 'nm sm', 'start'), s.t(176, 88 + i * 30, c, 'val', 'end')]), ta = a.map(([n, c], i) => [s.t(224, 88 + i * 30, n, 'nm sm', 'start'), s.t(376, 88 + i * 30, c, 'val', 'end')]), M = s.box(98, 178, 204, 124, 'one cart', null, 'pbox on'), tm = [0, 1, 2].map(i => [s.t(114, 230 + i * 28, '', 'nm sm', 'start'), s.t(286, 230 + i * 28, '', 'val', 'end')]), msg = s.t(200, 326, '', 'nm sm'), foot = s.t(200, 358, '', 'big'); s.hide(M); const set = (i, n, c, at) => { s.txt(tm[i][0], n, at); s.txt(tm[i][1], c, at); s.pop(tm[i], at); };
    s.step('Asha puts milk and a book into the cart, without being logged in. In her account, there is still something from last week.', null, () => { s.pop(G, .1, 1.04); s.pop(A, .5, 1.04); s.w(1); });
    s.step('Now she logs in. Throwing one of the carts away would be bad. She sees an empty cart and goes away.', null, () => { s.fade([G, ...tg.flat()], .3, .3, .2); s.shake(G, .3); s.fade([G, ...tg.flat()], 1, .3, 1); s.w(1.4); });
    s.step('So we put both together. Shoes and book are easy, they are only in one of them.', 'out.set(g.id', () => { s.show(M, .1); set(0, 'shoes', '1', .4); set(2, 'book', '1', .7); s.w(1.1); });
    s.step('Milk is in both: 2 and 3. Do we add? Then she would have 5, although she never wanted 5. We take the larger number.', 'Math.max(a.count, g.count)', () => { s.cls([tg[0][1], ta[1][1]], 'val', .1); s.pop([tg[0][1], ta[1][1]], .2); set(1, 'milk', '3', .7); s.txt(msg, '3, not 2 + 3', .8); s.w(1.2); });
    s.step('This has another advantage. If the app sends the guest cart twice, because the network was bad, nothing changes the second time.', null, () => { s.flow([[100, 148], [160, 200]], 'again', 'hot', .5, .1); s.pop(tm[1], .8); s.txt(msg, 'once or twice: the same result', .7); s.w(1.2); });
    s.step('With a sum, the milk would grow with each try: 5, 8, 11. Choose operations that you can repeat.', null, () => { s.txt(msg, 'sum: 5, 8, 11 …', .1); s.txt(foot, 'merge so that repeating is harmless', .4); s.w(.8); });
  }
};

SC.price = {
  h: 368, alt: 'The cart stores product and count. The price comes from the price service and is compared when ordering',
  build(s) {
    const C = s.box(8, 34, 150, 92, 'cart', null, 'chan'), ct = [s.t(24, 92, 'shirt', 'nm sm', 'start'), s.t(142, 92, '× 2', 'mono', 'end')], P = s.box(242, 34, 150, 92, 'price list', null, 'mbox'), pt = [s.t(258, 92, 'shirt', 'nm sm', 'start'), s.t(376, 92, '499', 'val', 'end')], S = s.box(104, 164, 192, 92, 'on her screen', null, 'pbox'), st = [s.t(120, 214, '2 × 499', 'mono', 'start'), s.t(280, 240, '998', 'nm', 'end')], old = s.t(142, 116, '', 'lb', 'end'), msg = s.t(200, 292, '', 'nm sm'), foot = s.t(200, 350, '', 'big'), m2 = s.t(200, 318, '', 'mono'); s.wire('M84 128L150 160', 'ar'); s.wire('M316 128L250 160', 'ar');
    s.step('What belongs into the cart? The product and how many. The price comes from the price list, each time the cart is opened.', null, () => { s.pop(C, .1, 1.04); s.pop(P, .3, 1.04); s.pop(S, .6, 1.04); s.w(1); });
    s.step('If we had stored the price in the cart, it would still be the one from last week. Carts lie around for months.', null, () => { s.txt(old, '399 last week', .2); s.shake(old, .3); s.txt(msg, 'a stored price gets old', .3); s.w(.9); });
    s.step('Only one use for the old price: “This has become 100 more expensive.” That is a friendly hint, not a promise.', '"notes"', () => { s.txt(msg, 'was 399, is now 499', .2); s.w(.7); });
    s.step('She reads the screen for five minutes. Meanwhile, the price changes. Her screen does not know that.', null, () => { s.txt(old, '', .1); s.txt(msg, '', .1); s.txt(pt[1], '549', .4); s.pop(pt[1], .4); s.cls(P, 'mbox warn', .4); s.w(.9); });
    s.step('She presses “order”. The app also sends the total that she has seen: 998. The server calculates again: 1,098. Not equal, so stop.', '"total": 89800}', () => { s.cls(S, 'pbox warn', .1); s.txt(m2, 'seen 998, now 1,098', .3); s.cls(S, 'pbox err', .8); s.shake(S, .8); s.txt(msg, 'price_changed', .8); s.w(1.3); });
    s.step('After her yes, the price is copied into the order. The order is a photo, the cart is a window.', null, () => { s.cls(S, 'pbox ok', .4); s.txt(st[0], '2 × 549', .1); s.txt(st[1], '1,098', .1); s.txt(m2, '', .1); s.txt(msg, 'order 71: 2 × 549, for ever', .4); s.txt(foot, 'look it up in the cart, copy it into the order', .7); s.w(1); });
  }
};

SC.limit = {
  h: 372, alt: 'A coupon with three uses. It is held when ordering, used when paid, and given back if not',
  build(s) {
    const T = [0, 1, 2].map(i => s.item('100 off', 74 + i * 126, 52, 'ready', 84)), P = ['Asha', 'Ravi', 'Meera', 'Kabir'].map((n, i) => s.node(52 + i * 99, 156, 'user', n, null, 'pbox', 82, 64)), st = P.map(p => s.t(p.cx, 206, '', 'lb')), n = s.t(200, 24, 'DIWALI: 3 uses left', 'nm'), msg = s.t(200, 258, '', 'nm sm'), m2 = s.t(200, 286, '', 'mono'), foot = s.t(200, 354, '', 'big'); const take = (t, p, at) => { s.mv(T[t], P[p].cx, 104, .5, at); s.cls(T[t], 'hot', at + .3); s.cls(P[p], 'pbox warn', at + .3); s.txt(st[p], 'held', at + .4); };
    s.step('A coupon for 100 rupees that may be used three times. Four people want it.', null, () => { T.forEach((t, i) => s.pop(t, i * .1)); P.forEach((p, i) => s.pop(p, .4 + i * .08)); s.w(1); });
    s.step('Typing the code costs nothing. Many people type it and never order. If we counted now, all three would be gone, and nobody would have bought anything.', null, () => { P.forEach((p, i) => s.flow([[p.cx, 122], [p.cx, 80]], '?', 'ready', .3, .1 + i * .12)); s.txt(msg, 'typed: only checked, not counted', .5); s.w(1); });
    s.step('Counting begins with the order. Asha, Ravi and Meera each get one, for fifteen minutes. In the same step, the number goes down.', 'uses_left - 1', () => { [0, 1, 2].forEach(i => { take(i, i, .1 + i * .3); s.txt(n, `DIWALI: ${2 - i} uses left`, .4 + i * .3); }); s.txt(msg, '', .1); s.w(1.5); });
    s.step('Kabir is too late. The condition “more than zero” does not fit, no row changes, and he sees it before he pays.', 'uses_left > 0', () => { s.cls(P[3], 'pbox err', .2); s.shake(P[3], .2); s.txt(st[3], 'used up', .3); s.w(.9); });
    s.step('Asha pays, and her coupon is used. Ravi closes the app. After fifteen minutes, his goes back, and the number goes up again.', "interval '15 minutes'", () => { s.cls(T[0], 'done', .2); s.cls(P[0], 'pbox ok', .2); s.txt(st[0], 'used', .2); s.mv(T[1], 200, 52, .6, .8); s.cls(T[1], 'ready', 1.1); s.cls(P[1], 'pbox', .8); s.txt(st[1], 'gone', .8); s.txt(n, 'DIWALI: 1 use left', 1.3); s.pop(n, 1.3); s.w(1.7); });
    s.step('And Meera wants a second one? For her, there may be only one row that is held or used. The table itself says no.', 'second time for this user', () => { s.cls(T[2], 'done', .1); s.cls(P[2], 'pbox ok', .1); s.txt(st[2], 'used', .1); s.txt(m2, 'unique: coupon + user', .4); s.txt(msg, 'one for each person', .4); s.txt(foot, 'held, used, or given back', .7); s.w(1.1); });
  }
};

SC.split = {
  h: 384, alt: 'A discount of 100 rupees is spread over three items, to the last paisa, so that one can be returned',
  build(s) {
    const I = [['shirt', 499, 50.05], ['cap', 249, 24.98], ['socks', 249, 24.97]], y = i => 66 + i * 46, nm = I.map(([n], i) => s.t(16, y(i) + 5, n, 'nm sm', 'start')), b = I.map(([, p], i) => s.bar(76, y(i) - 9, 0, 20, 'ready')), d = I.map(([, p, q], i) => s.bar(76 + (p - q) * .4, y(i) - 9, 0, 20, 'hot')), pv = I.map(([, p], i) => s.t(384, y(i) + 5, p + '.00', 'mono', 'end')), D = s.bar(76, 194, 0, 20, 'hot'), dl = s.t(16, 209, 'coupon', 'nm sm', 'start'), dv = s.t(384, 209, '−100.00', 'mono', 'end'), msg = s.t(200, 262, '', 'nm sm'), m2 = s.t(200, 290, '', 'mono'), foot = s.t(200, 366, '', 'big'), m3 = s.t(200, 318, '', 'nm sm');
    s.step('Shirt, cap and socks for 997 rupees, minus 100 with a coupon. She pays 897.', null, () => { I.forEach(([, p], i) => s.wd(b[i], p * .4, .5, .1 + i * .15)); s.wd(D, 40, .4, .7); s.w(1.2); });
    s.step('Three days later, she sends the cap back. How much money does she get? 249 would be too much, because then the coupon would have paid for it.', null, () => { s.cls(b[1], 'hot', .2); s.pop(nm[1], .2); s.txt(msg, '249? 249 minus something?', .3); s.w(.9); });
    s.step('This must be decided when ordering, not when returning. So we spread the 100 rupees over the three items, by their price.', 'Math.floor(off * p / total)', () => { s.cls(b[1], 'ready', .1); s.wd(D, 0, .4, .1); I.forEach(([, p, q], i) => { s.wd(b[i], (p - q) * .4, .3, .2); s.wd(d[i], q * .4, .3, .4); s.txt(pv[i], '−' + ['50.05', '24.97', '24.97'][i], .6); }); s.txt(msg, 'rounded down', .5); s.w(1.1); });
    s.step('Add it up: 50.05 and 24.97 and 24.97 are 99.99. One paisa is missing. In a million orders, that makes accountants very unhappy.', null, () => { s.txt(m2, '50.05 + 24.97 + 24.97 = 99.99', .2); s.shake(m2, .4); s.txt(msg, 'where is the last paisa?', .4); s.w(1); });
    s.step('The lost paise go to the items with the largest fractions behind the point. Now it fits exactly.', 'parts[i]++', () => { s.txt(pv[1], '−24.98', .2); s.pop(pv[1], .2); s.txt(m2, '50.05 + 24.98 + 24.97 = 100.00', .5); s.pop(m2, .5); s.txt(msg, '', .1); s.w(1); });
    s.step('For the cap she paid 224.02, and exactly that goes back. The parts are stored in the order, so nobody has to calculate again.', null, () => { s.fade([nm[1], b[1], d[1], pv[1]], .3, .3, .2); s.txt(m3, 'back: 249.00 − 24.98 = 224.02', .3); s.txt(foot, 'spread it when you give it', .7); s.w(1.1); });
  }
};

SC.viral = {
  h: 380, alt: 'Money spent on a coupon over the day. After it is posted in a group the curve explodes, and the limit stops it',
  build(s) {
    const f = p => p < .5 ? p * .22 : .11 + (1 - Math.exp(-(p - .5) * 6)) * 1.35, g = p => Math.min(f(p), .62), a = s.plot(30, 40, 350, 180, f, { y1: 1.5, hidden: true, n: 160, cls: 'warn' }), b = s.plot(30, 40, 350, 180, g, { y1: 1.5, hidden: true, n: 200, axes: false }), cap = s.over(s.wire(`M30 ${b.py(.62)}H380`, 'dash bad')), ct = s.t(376, b.py(.62) + 18, 'budget: 5 lakh', 'lb', 'end'), W = s.over(s.wire(`M30 ${b.py(.4)}H380`, 'dash')), wt = s.t(36, b.py(.4) - 7, '65 %: tell a person', 'lb', 'start'), ev = s.tok('!', a.px(.5), a.py(.11) + 24, 'vio', 11), lab = ['8 h', '12 h', '16 h', '20 h'].map((t, i) => s.t([40, 146, 252, 366][i], 238, t, 'lb')), tt = s.t(36, 30, 'money given away', 'nm sm', 'start'), msg = s.t(200, 276, '', 'nm sm'), m2 = s.t(200, 304, '', 'lb'), foot = s.t(200, 362, '', 'big'); s.hide([cap, ct, W, wt, ev]); [a, b].forEach(q => s.over(q.line));
    s.step('A coupon for new customers: 100 rupees off. Planned for a few hundred people, it runs quietly all morning.', null, () => { s.draw1(a.line, .42, 1, .1); s.w(1.3); });
    s.step('Then somebody posts the code in a big group, together with a trick to be “new” again and again. Within an hour, the curve goes through the roof.', null, () => { s.show(ev, .1); s.pop(ev, .2); s.draw1(a.line, 1, 1.2, .3); s.txt(msg, 'posted in a group with 200,000 people', .3); s.w(1.7); });
    s.step('Nobody has done anything wrong in the code. What was missing is a limit for the money, not only for the number of uses.', 'money_left', () => { s.fade(a.line, .25, .3, .1); s.show([cap, ct], .3); s.txt(msg, 'uses and money: two limits', .3); s.w(.9); });
    s.step('With a budget, each order takes its discount out of it, in the same step as the use. When it is empty, the coupon ends by itself.', 'CHECK (money_left >= 0)', () => { s.draw1(b.line, 1, 1.4, .1); s.txt(msg, 'the limit is part of the UPDATE', .4); s.w(1.7); });
    s.step('And long before, a person gets a message. A coupon that uses in an hour what it should use in a day is a reason to look.', null, () => { s.show([W, wt], .1); s.pop(wt, .3); s.txt(m2, 'alarm by speed, not only by amount', .3); s.w(.9); });
    s.step('There is also a switch to turn off a coupon at once. Orders that already have it keep it. We promised it to them.', null, () => { s.txt(msg, 'switch off: no new uses, old orders stay', .2); s.txt(m2, '', .1); s.txt(foot, 'every gift needs a limit', .5); s.w(.8); });
  }
};
const KN = { app: [56, 50, 'smartphone', 'app'], cart: [200, 50, 'shopping-cart', 'cart', 'what, how many', 'mbox', 108], st: [344, 50, 'zap', 'cart store', null, 'chan'], calc: [200, 164, 'sigma', 'total', 'calculates', 'pbox'], pr: [344, 164, 'coins', 'prices', null, 'chan'], cu: [56, 164, 'sparkles', 'coupon rules', null, 'chan', 100], ord: [200, 272, 'server', 'order', 'checks again', 'mbox'], use: [56, 272, 'database', 'coupon uses', 'the truth', 'chan', 100], sk: [344, 272, 'boxes', 'stock', null, 'chan'], pay: [200, 376, 'credit-card', 'payment'], ev: [344, 376, 'inbox', 'events', null, 'chan'] };
SC.grow = GROW('The cart drawing grows from three boxes to eleven', KN, [
  { cap: 'A cart is a small list: which product, how many. It is stored for each person, and it can be read on every device.', add: ['app', 'cart', 'st'], link: [['app', 'cart'], ['cart', 'st']], go: [['app', 'cart', '2 × milk'], ['cart', 'st', '2 × milk']], foot: 'no prices in the cart' },
  { cap: 'Problem: prices change. So the total is calculated each time, on the server, with fresh prices.', add: ['calc', 'pr'], link: [['cart', 'calc'], ['pr', 'calc']], go: [['pr', 'calc', '₹ 499', 'ready'], ['calc', 'cart', '₹ 998', 'ready']], foot: 'one opinion for app and website' },
  { cap: 'Problem: marketing makes new coupons every week. So a coupon is a row with rules, not a piece of code.', add: ['cu'], link: [['cu', 'calc']], go: [['cu', 'calc', 'DIWALI', 'ready'], ['calc', 'cart', '₹ 898', 'ready']], foot: 'may be a minute old' },
  { cap: 'Now the order button. From here on, everything must be right. The same calculation runs again, with the true prices.', add: ['ord'], link: [['calc', 'ord']], go: [['calc', 'ord', '₹ 898']], foot: 'seen total = real total? then go on' },
  { cap: 'Problem: only 5,000 uses, and only so many goods. Both are taken with a condition, and held for some minutes.', add: ['use', 'sk'], link: [['ord', 'use'], ['ord', 'sk']], go: [['ord', 'use', '−1 use'], ['ord', 'sk', '−2']], foot: 'held, not yet used' },
  { cap: 'Then the payment. If it works, held becomes used. If not, coupon and goods go back. Everything else follows from events.', add: ['pay', 'ev'], link: [['ord', 'pay'], ['pay', 'ev']], go: [['ord', 'pay', '₹ 898'], ['pay', 'ev', 'paid', 'done']], foot: 'mails, invoice, statistics: later' }]);
SC.fails = FAILS('A part of the shop fails, and three things that people do go on, wait or stop', { app: [56, 50, 'smartphone', 'app'], cart: [200, 50, 'shopping-cart', 'cart', null, 'mbox'], st: [344, 50, 'zap', 'cart store', null, 'chan'], cu: [56, 164, 'database', 'coupon uses', null, 'chan', 100], ord: [200, 164, 'server', 'order', null, 'mbox'], pr: [344, 164, 'coins', 'prices', null, 'chan'] },
  [['app', 'cart'], ['cart', 'st'], ['cart', 'ord'], ['ord', 'cu'], ['pr', 'ord'], ['pr', 'cart']], ['look at the cart', 'order with a coupon', 'order without one'], {
  'the coupon uses': [
    { cap: 'Nobody can say how many uses are left. The cart still shows the discount, from the cached rules. But an order with a coupon cannot be confirmed.', dead: ['cu'], rows: ['works', 'stops', 'works'], foot: 'showing and giving are two things' },
    { cap: 'Do not guess. A wrong yes costs money, a wrong no costs a customer. Let the person choose: order now without it, or wait a moment.', rows: ['works', 'waits', 'works'], foot: 'the cart is kept' },
    { cap: 'The copy takes over. Uses that were held but never paid go back after 15 minutes, as always.', back: ['cu'], go: [['ord', 'cu', '−1 use']], rows: ['works', 'works', 'works'], foot: 'the end time cleans up' }],
  'the cart store': [
    { cap: 'The stored carts cannot be read. The app shows its last copy. Changes and orders have to wait.', dead: ['st'], rows: ['old', 'waits', 'waits'], foot: 'keep the last cart on the phone' },
    { cap: 'The copy takes over. The app sends the last changes again: “set milk to 3”. Doing this twice changes nothing.', back: ['st'], go: [['app', 'cart', 'milk = 3'], ['cart', 'st', 'milk = 3']], rows: ['works', 'works', 'works'], foot: '“set to 3”, never “one more”' }],
  'the prices': [
    { cap: 'The price service is down. The cart shows the last known prices from its cache. An order needs a price that counts, so it stops.', dead: ['pr'], rows: ['old', 'stops', 'stops'], foot: 'which price would be on the bill?' },
    { cap: 'A decision made before: for ten minutes, a cached price counts as well. If it was wrong, the shop pays the difference, not the customer.', hot: ['ord'], rows: ['old', 'works', 'works'], foot: 'the business decides this, not the code' }] });
SC.rules = { h: 416, alt: 'Four coupons meet a cart of 1,200 rupees. One does not fit, the best normal one wins, a bank coupon may join. With a bigger cart the result changes',
  build(s) {
    const y = i => 28 + i * 48, C = [['MEGA', '200 off, from 1,500'], ['DIWALI', '100 off, from 500'], ['TWENTY', '20 %, at most 150'], ['BANK5', '5 %, at most 50, may join']], B = C.map((_, i) => s.box(8, y(i) - 14, 384, 42, null, null, 'pbox')); C.forEach(([c, t], i) => { s.t(22, y(i) + 12, c, 'nm sm', 'start'); s.t(98, y(i) + 12, t, 'lb', 'start'); });
    const r = C.map((_, i) => s.t(378, y(i) + 12, '', 'mono', 'end')), R = s.box(60, 216, 280, 124, null, null, 'chan'), L = ['cart', '', '', 'to pay'].map((t, i) => s.t(80, 244 + i * 27, t, 'nm sm', 'start')), V = ['1,200', '', '', '1,200'].map((t, i) => s.t(320, 244 + i * 27, t, i === 3 ? 'nm' : 'mono', 'end')), msg = s.t(200, 364, '', 'nm sm'), foot = s.t(200, 400, '', 'nm');
    s.step('A cart of 1,200 rupees, and four coupons are running today. The server tries them. Nobody has to type a code.', null, () => { B.forEach((b, i) => s.pop(b, i * .1, 1.03)); s.pop(V[0], .5); s.w(.9); });
    s.step('First question: who fits? MEGA needs 1,500. It stays in the list, with the reason: 300 more, and you get it.', 'cart.total >= c.min', () => { s.cls(B[0], 'pbox warn', .2); s.txt(r[0], '300 missing', .3); s.pop(r[0], .3); s.w(.9); });
    s.step('Only one normal coupon is allowed. DIWALI gives 100. TWENTY would give 240, but at most 150. That is still more, so TWENTY wins.', '.sort((a, b) =>', () => { s.txt(r[1], '100', .2); s.txt(r[2], '150', .5); s.cls(B[1], 'pbox', .8); s.cls(B[2], 'pbox ok', .9); s.txt(L[1], 'TWENTY', 1); s.txt(V[1], '−150', 1); s.txt(V[3], '1,050', 1.2); s.w(1.6); });
    s.step('The bank coupon may join. It counts from what is left: 5 percent of 1,050 is 52.50, but at most 50.', 'left -= off', () => { s.txt(r[3], '50', .3); s.cls(B[3], 'pbox ok', .4); s.txt(L[2], 'BANK5', .5); s.txt(V[2], '−50', .5); s.txt(V[3], '1,000', .8); s.pop(V[3], .8); s.txt(msg, 'the order of the rules is written down', .6); s.w(1.2); });
    s.step('She adds a pen for 300. Now MEGA fits and gives 200, more than 150. The best coupon changes, without a click.', "code: 'MEGA'", () => { s.txt(V[0], '1,500', .2); s.pop(V[0], .2); s.txt(r[0], '200', .6); s.cls(B[0], 'pbox ok', .7); s.cls(B[2], 'pbox', .7); s.txt(L[1], 'MEGA', .8); s.txt(V[1], '−200', .8); s.txt(V[3], '1,250', 1.1); s.pop(V[3], 1.1); s.txt(msg, '1,500 − 200 − 50', 1.1); s.w(1.6); });
    s.step('So nothing is stored in the cart except the wish. The offer is found again each time, and once more when she orders.', null, () => { s.txt(msg, '', .1); s.txt(foot, 'rules are data, the calculation is code', .3); s.w(.9); });
  } };

DG.bigpicture = PLAN([['0', 'Ask and count', 'which rules? who pays for it?', 'message-square'], ['8', 'Draw', 'cart, prices, coupons, order', 'boxes'], ['18', 'Go deep', 'merging, prices, limits, returns', 'layers'], ['35', 'Harder questions', 'families, cashback, a sale', 'triangle-alert'], ['42', 'Close', 'what can still go wrong', 'circle-check']]);
DG.picture = ARCH(446, 'App to cart service, which asks prices, coupons and stock. The order checks everything again', {
  app: [56, 50, 'smartphone', 'app'], cart: [200, 50, 'shopping-cart', 'cart', 'what, how many', 'mbox', 108], st: [344, 50, 'zap', 'cart store', null, 'chan'],
  calc: [200, 164, 'sigma', 'total', 'calculates', 'pbox on'], pr: [344, 164, 'coins', 'prices', null, 'chan'], cu: [56, 164, 'sparkles', 'coupon rules', null, 'chan', 100],
  ord: [200, 272, 'server', 'order', 'checks again', 'mbox'], use: [56, 272, 'database', 'coupon uses', 'the truth', 'chan', 100], sk: [344, 272, 'boxes', 'stock', null, 'chan'],
  pay: [200, 376, 'credit-card', 'payment'], ev: [344, 376, 'inbox', 'events', null, 'chan'] },
  [['app', 'cart', 1], ['cart', 'st', 2], ['cart', 'calc', 3], ['pr', 'calc'], ['cu', 'calc', 4], ['calc', 'ord', 5], ['ord', 'use', 6], ['ord', 'sk', 7], ['ord', 'pay', 8], ['pay', 'ev']], 'above: may be old. Below: must be right');
DG.merge = { h: 230, alt: 'Where the cart of a guest and of a user is stored',
  draw(s) {
    [['guest', ['in the store,', 'under a random number', 'that the phone keeps'], 'gone after 30 days', 'pbox', 100], ['logged in', ['in the store,', 'under the user number', 'on all devices'], 'stays', 'pbox on', 300]].forEach(([t, L, f, c, x]) => { s.t(x, 26, t, 'nm sm'); s.box(x - 94, 40, 188, 108, null, null, c); L.forEach((l, i) => s.t(x, 70 + i * 28, l, 'lb')); s.t(x, 170, f, 'nm sm'); }); s.arrow('M178 165H266', 'ar on'); s.t(200, 212, 'log in: merge once, then the guest cart is empty', 'lb');
  } };
DG.price = { h: 228, alt: 'Look up, compare, copy',
  draw(s) {
    [['cart open', 'look up', 'may change at any time', 'chan'], ['order button', 'compare', 'seen = now ?', 'pbox on'], ['order', 'copy', 'never changes again', 'pbox ok']].forEach(([a, b, d, c], i) => { const x = 70 + i * 130; s.box(x - 58, 40, 116, 84, null, null, c); s.t(x, 28, a, 'nm sm'); s.t(x, 76, b, 'nm'); if (i < 2) s.arrow(`M${x + 60} 82H${x + 70}`); s.t(x, 146, d.split(' ').slice(0, 2).join(' '), 'lb'); s.t(x, 164, d.split(' ').slice(2).join(' '), 'lb'); }); s.t(200, 206, 'three moments, three ways to handle a price', 'nm sm');
  } };
DG.limit = { h: 236, alt: 'States of a coupon use: held, used, back',
  draw(s) {
    s.box(16, 78, 104, 48, 'held', null, 'pbox warn', { c: 1 }); s.box(276, 26, 104, 48, 'used', null, 'pbox ok', { c: 1 }); s.box(276, 130, 104, 48, 'back', null, 'pbox', { c: 1 }); s.arrow('M124 92L270 54'); s.arrow('M124 112L270 150'); s.t(190, 58, 'paid', 'lb'); s.t(178, 152, 'not paid', 'lb'); s.arrow('M328 76V126', 'ar dash'); s.t(318, 105, 'cancelled', 'lb', 'end'); s.t(200, 208, 'the same three states as a held phone or seat', 'nm sm');
  } };
DG.split = { h: 224, alt: 'Three ways to refund the cap',
  draw(s) {
    [['full price', '249.00', 'she earns money with returns', 'err'], ['take back the whole coupon', '149.00', 'she is angry', 'err'], ['her part of the coupon', '224.02', 'fair, and the sum fits', 'ok']].forEach(([a, b, c, k], i) => { const y = 8 + i * 58; s.box(8, y, 384, 50, null, null, 'pbox ' + k); s.t(22, y + 22, a, 'nm sm', 'start'); s.t(22, y + 41, c, 'lb', 'start'); s.t(378, y + 31, b, 'val', 'end'); }); s.t(200, 206, 'how much for the cap?', 'nm sm');
  } };
DG.viral = { h: 240, alt: 'Four walls around a coupon',
  draw(s) {
    [['who', 'new customers, once', 'by phone and card'], ['how often', '5,000 uses', 'in the UPDATE'], ['how much', '5 lakh rupees', 'in the UPDATE'], ['how long', 'until Sunday, 23:59', 'server time']].forEach(([a, b, c], i) => { const y = 8 + i * 50; s.box(8, y, 384, 43, null, null, i === 2 ? 'pbox on' : 'pbox'); s.t(22, y + 27, a, 'nm sm', 'start'); s.t(108, y + 27, b, 'nm sm', 'start'); s.t(378, y + 27, c, 'lb', 'end'); }); s.t(200, 228, 'most people forget the third one', 'nm sm');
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
