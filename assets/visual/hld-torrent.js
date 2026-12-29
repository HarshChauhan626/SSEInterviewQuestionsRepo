{
const GUIDE = {"key":"guide-hld-bittorrent"};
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
  h: 392, alt: 'One server sends a file with four pieces to six computers. Alone it needs 24 turns. If the computers give pieces to each other, it goes much faster',
  params: [{ k: 'x', label: 'Who sends?', opts: ['only the server', 'everybody'], def: 'everybody' }],
  build(s) {
    const all = s.p.x === 'everybody', S = s.node(200, 48, 'server', 'server', null, 'mbox', 92, 64), X = i => 70 + (i % 3) * 130, Y = i => 150 + (i / 3 | 0) * 94, N = Array.from({ length: 6 }, (_, i) => s.box(X(i) - 52, Y(i) - 32, 104, 72, null, null, 'pbox')), nm = N.map((_, i) => s.t(X(i), Y(i) - 10, 'ABCDEF'[i], 'nm sm')), P = N.map((_, i) => [0, 1, 2, 3].map(k => s.tok(k + 1, X(i) - 33 + k * 22, Y(i) + 18, 'idle', 9))), t = s.t(34, 52, 'turn 0', 'mono', 'start'), msg = s.t(200, 316, '', 'nm sm'), foot = s.t(200, 376, '', 'big');
    const snd = (a, b, k, at) => { const f = a < 0 ? [200, 80] : [X(a), Y(a)]; s.pkt(f, [X(b), Y(b) + 4], k + 1, a < 0 ? 'val' : 'vio', .4, at); s.cls(P[b][k], 'done', at + .4); }, full = (i, at) => s.cls(N[i], 'pbox ok', at);
    s.step('A file, cut into four pieces. Six computers want it. In each turn, everybody can send one piece.', null, () => { s.pop(S, .1); N.forEach((n, i) => s.pop(n, .2 + i * .07, 1.05)); s.w(1); });
    if (!all) {
      s.step('The server sends one piece after the other. The six computers can only wait.', null, () => { [0, 1, 2, 3, 4, 5].forEach(i => { snd(-1, i, 0, .1 + i * .3); s.txt(t, 'turn ' + (i + 1), .3 + i * .3); }); s.w(2.2); });
      s.step('After 12 turns, everybody has half of it. After 24 turns, it is done. With a million computers, it would be four million turns.', null, () => { [1, 2, 3].forEach(k => N.forEach((_, i) => { const at = .1 + ((k - 1) * 6 + i) * .11; s.cls(P[i][k], 'done', at); s.txt(t, 'turn ' + (k * 6 + i + 1), at); if (k === 3) full(i, at); })); s.txt(msg, '24 turns', 2.1); s.txt(foot, 'more people, longer line', 2.2); s.w(2.5); }); return;
    }
    s.step('In the first turn, only the server has something. But it sends a different piece to each one, not the same.', null, () => { snd(-1, 0, 0, .1); s.txt(t, 'turn 1', .5); snd(-1, 1, 1, .8); snd(0, 2, 0, .8); s.txt(t, 'turn 2', 1.2); s.w(1.5); });
    s.step('Whoever has a piece gives it on. In turn three, four pieces are on their way at the same time.', null, () => { snd(-1, 3, 2, .1); snd(0, 4, 0, .1); snd(1, 5, 1, .1); snd(2, 1, 0, .1); s.txt(t, 'turn 3', .5); s.w(.9); });
    s.step('Each turn, more computers can help. In turn four, six are sending: the server and five others.', null, () => { snd(-1, 0, 3, .1); snd(3, 1, 2, .1); snd(1, 2, 1, .1); snd(4, 3, 0, .1); snd(5, 4, 1, .1); snd(2, 5, 0, .1); s.txt(t, 'turn 4', .5); snd(-1, 2, 3, .8); snd(1, 0, 1, .8); snd(0, 1, 3, .8); snd(3, 4, 2, .8); snd(4, 3, 1, .8); full(1, 1.3); s.txt(t, 'turn 5', 1.2); s.w(1.6); });
    s.step('After seven turns everybody has everything. More people would hardly make it longer, because each of them also helps.', null, () => { snd(1, 0, 2, .1); snd(-1, 5, 2, .1); snd(3, 2, 2, .1); snd(0, 3, 3, .1); snd(2, 4, 3, .1); s.txt(t, 'turn 6', .5); snd(1, 5, 3, .8); s.txt(t, 'turn 7', 1.2); [0, 2, 3, 4, 5].forEach(i => full(i, 1.3)); s.txt(msg, '7 turns instead of 24', 1.3); s.txt(foot, 'more people, more helpers', 1.5); s.w(1.8); });
  }
};
SC.check = {
  h: 392, alt: 'A stranger sends a block. Its fingerprint is joined with two others up to the root, and compared with the known one',
  params: [{ k: 'x', label: 'The stranger sends', opts: ['the real block', 'a changed block'], def: 'a changed block' }],
  build(s) {
    const ok = s.p.x === 'the real block', L = [55, 152, 248, 345], F = L.map((x, i) => s.item('h' + (i + 1), x, 214, i === 2 ? 'idle' : 'ready', 60)), M = [103, 296].map((x, i) => s.item(i ? 'h34' : 'h12', x, 144, i ? 'idle' : 'ready', 66)), R = s.item('root', 200, 76, 'idle', 80), K = s.box(262, 20, 126, 40, null, null, 'chan'), kt = s.t(325, 45, 'known: 9c1f', 'mono'), rt = s.t(200, 46, '', 'mono'), B = s.box(200, 252, 96, 44, null, null, 'chip'), bt = s.t(248, 279, 'block 3', 'nm sm'), Z = s.node(56, 290, 'user', 'stranger', null, 'pbox', 88, 62), msg = s.t(248, 326, '', 'nm sm'), foot = s.t(200, 376, '', 'big'); s.hide([B, bt]);
    ['M55 200L95 158', 'M152 200L112 158', 'M248 200L288 158', 'M345 200L305 158', 'M103 130L180 90', 'M296 130L220 90'].forEach(d => s.wire(d));
    s.step('We know only one thing for sure: the fingerprint of the whole file. It came with the small torrent file, from a source that we trust.', null, () => { s.pop(K, .1, 1.05); s.pop(kt, .1); s.w(.8); });
    s.step('A stranger sends block 3, and with it two fingerprints: h4 and h12. We do not trust any of this yet.', null, () => { s.pkt([100, 290], [200, 274], '', ok ? 'val' : 'err', .5, .1); s.show([B, bt], .6); s.pop(F[3], .8); s.pop(M[0], 1); s.w(1.3); });
    s.step('We calculate the fingerprint of the block ourselves, join it with h4, then join the result with h12.', 'sha(h, other)', () => { s.cls(F[2], 'val', .1); s.pop(F[2], .1); s.cls(M[1], 'val', .6); s.pop(M[1], .6); s.cls(R, 'val', 1.1); s.pop(R, 1.1); s.txt(rt, ok ? '9c1f' : '51b2', 1.2); s.w(1.5); });
    if (ok) s.step('The result is the known one. So the block is real, no matter who sent it. We store it and offer it to others.', 'h.equals(wanted)', () => { s.cls([F[2], M[1], R], 'done', .1); s.cls(B, 'donebox', .3); s.txt(msg, 'real', .3); s.txt(foot, 'trust the number, not the person', .6); s.w(1); });
    else s.step('The result is another one. A single changed bit is enough. We throw the block away and ask somebody else. After some bad blocks, we stop talking to this stranger.', 'h.equals(wanted)', () => { s.cls([F[2], M[1], R], 'err', .1); s.shake(R, .2); s.cls(B, 'chan err', .4); s.txt(msg, 'thrown away', .4); s.cls(Z, 'pbox err', .7); s.txt(foot, 'trust the number, not the person', .9); s.w(1.2); });
  }
};
SC.find = {
  h: 384, alt: 'Looking for the number 9c among many computers. Each answer brings us closer, in three rounds',
  build(s) {
    const pts = [[40, 60, '1f'], [96, 118, 'f0'], [60, 196, '4a'], [150, 58, 'c4'], [178, 156, 'e3'], [140, 236, '58'], [246, 86, 'a5'], [262, 206, 'b1'], [318, 60, '62'], [322, 138, '9a'], [360, 196, '9e'], [214, 262, '35']], N = pts.map(([x, y, t]) => s.tok(t, x, y, 'idle', 15)), msg = s.t(200, 312, '', 'nm sm'), foot = s.t(200, 366, '', 'big'), key = s.t(388, 26, 'looking for 9c', 'mono', 'end'), me = s.t(40, 34, 'me', 'lb');
    const line = (a, b, at, c = 'ar on') => { const w = s.hide(s.wire(`M${pts[a][0]} ${pts[a][1]}L${pts[b][0]} ${pts[b][1]}`, c)); s.show(w, at); s.cls(N[b], 'ready', at + .1); s.pop(N[b], at + .1); };
    s.step('No tracker, no list of all computers. The number of our file is 9c. The computers whose own numbers are closest to 9c keep the list of helpers.', null, () => { s.cls(N[0], 'run', .1); s.pop(key, .4); s.w(1); });
    s.step('I know only a few computers. I ask the ones that are closest to 9c among them. They do not know the answer either, but they know closer ones.', 'far(a, key) - far(b, key)', () => { line(0, 1, .1); line(0, 3, .3); line(0, 4, .5); s.txt(msg, 'round 1', .1); s.w(1.1); });
    s.step('I ask those. In each round, the distance becomes at most half as large. That is why it goes so fast.', 'asked.has(n)', () => { line(3, 6, .1); line(4, 7, .3); s.txt(msg, 'round 2', .1); s.w(1); });
    s.step('Round three: 9a and 9e. Nobody is closer. These two know who has our file at the moment.', null, () => { line(6, 9, .1); line(7, 10, .3); s.cls([N[9], N[10]], 'done', .8); s.txt(msg, 'round 3', .1); s.w(1.2); });
    s.step('In our test with 20,000 computers, seven rounds and about 20 questions were enough. And I also enter myself there, so that others find me.', null, () => { s.pkt([322, 138], [40, 60], '5 helpers', 'done', .8, .1); s.txt(msg, '20,000 computers, 7 rounds', .5); s.txt(foot, 'everybody knows a few, together all', .9); s.w(1.3); });
  }
};

SC.pick = {
  h: 384, alt: 'Four computers have different pieces. Piece 4 exists only once. It is fetched first, before its owner leaves',
  params: [{ k: 'x', label: 'Which piece first?', opts: ['in order', 'the rarest'], def: 'the rarest' }],
  build(s) {
    const rare = s.p.x === 'the rarest', H = [[1, 1, 1, 1], [1, 1, 1, 0], [1, 1, 0, 0]], Y = i => 52 + i * 52, N = H.map((_, i) => s.t(18, Y(i) + 5, 'ABC'[i], 'nm', 'start')), G = H.map((r, i) => r.map((v, k) => s.item(k + 1, 86 + k * 58, Y(i), v ? 'ready' : 'idle', 48))), me = s.t(18, 233, 'me', 'nm', 'start'), M = [0, 1, 2, 3].map(k => s.item(k + 1, 86 + k * 58, 228, 'idle', 48)), C = [0, 1, 2, 3].map(k => s.t(86 + k * 58, 192, ['3×', '3×', '2×', '1×'][k], 'mono')), msg = s.t(200, 288, '', 'nm sm'), foot = s.t(200, 366, '', 'big'), stA = s.t(330, 57, 'has all', 'lb', 'start'); H.forEach((r, i) => r.forEach((v, k) => { if (!v) s.fade(G[i][k], .25, .01, 0); }));
    s.step('Three computers have pieces, and I have none. Everybody has piece 1. Only A has piece 4.', null, () => { C.forEach((c, k) => s.pop(c, .1 + k * .12)); s.w(.9); });
    const get = (k, from, at) => { s.pkt([86 + k * 58, Y(from) + 16], [86 + k * 58, 212], '', 'val', .45, at); s.cls(M[k], 'done', at + .45); };
    if (!rare) {
      s.step('I begin in order: 1, then 2, then 3. All the others do the same. So nobody asks for piece 4.', null, () => { get(0, 2, .1); get(1, 2, .6); get(2, 1, 1.1); s.w(1.7); });
      s.step('A switches the computer off. Piece 4 is gone, and nobody can ever finish.', null, () => { G[0].forEach(g => s.fade(g, .12, .3, .1)); s.cls(G[0], 'err', .1); s.txt(stA, 'gone', .1); s.txt(C[3], '0×', .4); s.cls(M[3], 'err', .7); s.shake(M[3], .7); s.txt(msg, 'three of four, for ever', .8); s.txt(foot, 'order is comfortable and dangerous', 1); s.w(1.3); }); return;
    }
    s.step('So I ask for the rarest piece first: number 4, from A. Now it exists twice.', 'Math.min(...can.map(count))', () => { get(3, 0, .1); s.txt(C[3], '2×', .7); s.pop(C[3], .7); s.w(1.1); });
    s.step('A leaves. That is no problem any more, because I have number 4 and can give it to the others.', null, () => { G[0].forEach(g => s.fade(g, .12, .3, .1)); s.txt(stA, 'gone', .1); ['2×', '2×', '1×', '1×'].forEach((t, k) => s.txt(C[k], t, .4)); s.w(.9); });
    s.step('Next is piece 3, which has become rare. Then the rest. Everybody follows this rule, and the pieces spread evenly, without a boss.', 'rare[Math.floor', () => { get(2, 1, .1); get(0, 2, .6); get(1, 1, 1.1); s.txt(msg, 'in the test with 300: 73 rounds, not 447', 1.6); s.txt(foot, 'save first what could disappear', 1.7); s.w(2); });
  }
};
SC.trade = {
  h: 392, alt: 'I give pieces to the three who gave me most, and to one by chance. A computer that never gives gets little',
  build(s) {
    const D = [['B', 9], ['C', 7], ['D', 5], ['E', 1], ['F', 0], ['G', 0]], me = s.node(70, 172, 'user', 'me', null, 'mbox', 84, 66), Y = i => 34 + i * 48, N = D.map(([t], i) => s.box(232, Y(i) - 18, 156, 38, null, null, 'chip')), nt = D.map(([t], i) => s.t(248, Y(i) + 6, t, 'nm sm', 'start')), b = D.map(([, v], i) => s.bar(274, Y(i) - 6, 0, 13, 'done', 100)), W = D.map((_, i) => s.hide(s.wire(`M116 172L228 ${Y(i)}`, 'ar on'))), msg = s.t(70, 236, '', 'nm sm'), foot = s.t(200, 376, '', 'big'), m2 = s.t(200, 334, '', 'nm sm');
    s.step('Six others want pieces from me. My line can serve four of them well. Whom do I choose?', null, () => { N.forEach((n, i) => s.pop(n, .1 + i * .07, 1.04)); s.w(.9); });
    s.step('I look at the last 20 seconds: how much did each of them give me? The bars show it.', 'b.gaveMe - a.gaveMe', () => { D.forEach(([, v], i) => s.wd(b[i], v * 11, .4, .1 + i * .08)); s.w(1); });
    s.step('The three best get pieces from me. So it is worth giving. Whoever gives much, gets much, without any police.', 'slice(0, 3)', () => { [0, 1, 2].forEach(i => { s.show(W[i], .1 + i * .2); s.cls(N[i], 'chip ok', .1 + i * .2); }); s.w(1); });
    s.step('But G is new. It has nothing yet and could never give. So there is a fourth place, by chance. Every 30 seconds it goes to another one.', 'round % 3 === 0', () => { s.show(W[5], .2); s.cls(N[5], 'parkbox on', .2); s.pop(N[5], .2, 1.05); s.txt(m2, 'the lucky place: G', .3); s.w(1); });
    s.step('G has got its first pieces and gives them on. Soon it is among the best. E only takes and gives nearly nothing. It stays slow.', null, () => { s.wd(b[5], 88, .6, .1); s.cls(N[5], 'chip ok', .7); s.fade(W[2], 0, .2, .7); s.cls(N[2], 'chip', .7); s.cls(N[3], 'chan err', .9); s.txt(m2, '', .3); s.txt(foot, 'give, and you get', 1); s.w(1.3); });
  }
};
SC.door = {
  h: 392, alt: 'Two computers behind routers cannot reach each other. With the help of a third, both knock at the same time',
  build(s) {
    const A = s.node(48, 70, 'monitor', 'Asha', null, 'pbox', 78, 64), RA = s.node(140, 180, 'network', 'router', null, 'mbox', 80, 62), RB = s.node(260, 180, 'network', 'router', null, 'mbox', 80, 62), B = s.node(352, 70, 'monitor', 'Ravi', null, 'pbox', 78, 64), C = s.node(200, 62, 'globe', 'helper', null, 'chan', 84, 64), da = s.t(140, 232, 'door: closed', 'lb'), db = s.t(260, 232, 'door: closed', 'lb'), msg = s.t(200, 286, '', 'nm sm'), foot = s.t(200, 376, '', 'big'); LINK(s, A, RA, 'dash'); LINK(s, B, RB, 'dash');
    s.step('At home, a router stands between the computer and the internet. It lets answers in, but no strangers. That is good for safety and bad for us.', null, () => { s.pop([RA, RB], .1); s.w(.8); });
    s.step('Asha wants to reach Ravi. His router has never heard of her and throws the message away. The other way round it is the same.', null, () => { GO(s, A, RA, 'hello', 'val', .4, .1); GO(s, RA, RB, 'hello', 'err', .4, .6); s.shake(RB, 1); s.cls(RB, 'mbox err', 1); s.w(1.4); });
    s.step('Both can talk to a third computer that everybody can reach. It tells each of them under which address the other one appears outside.', null, () => { s.cls(RB, 'mbox', .1); GO(s, C, A, 'Ravi: 103.5:51413', 'vio', .6, .1); GO(s, C, B, 'Asha: 49.36:6881', 'vio', .6, .4); s.w(1.3); });
    s.step('Now both send at the same moment. When Asha’s message leaves, her router opens a door for answers from Ravi. His router does the same for her.', null, () => { GO(s, A, RA, '', 'val', .3, .1); GO(s, B, RB, '', 'val', .3, .1); s.txt(da, 'lets Ravi in', .5); s.txt(db, 'lets Asha in', .5); s.cls([RA, RB], 'mbox ok', .5); s.w(1); });
    s.step('The messages meet, and each one looks like an answer. From now on they talk directly, and the helper is no longer needed.', null, () => { GO(s, RA, RB, 'hello', 'done', .4, .1); GO(s, RB, RA, 'hello', 'done', .4, .6); s.cls([A, B], 'pbox ok', 1.1); s.txt(msg, 'works with most routers, not with all', 1.1); s.txt(foot, 'both knock at the same time', 1.3); s.w(1.5); });
  }
};
const TNN = { mak: [56, 50, 'user', 'publisher'], web: [200, 50, 'globe', 'website', 'small file', 'pbox'], sd: [344, 50, 'server', 'our server', 'has all', 'mbox', 96], trk: [56, 170, 'server', 'tracker', 'who is here?', 'mbox', 96], me: [200, 170, 'monitor', 'me', 'pieces', 'chan'], p1: [344, 170, 'monitor', 'Asha', 'pieces', 'pbox'], dht: [56, 290, 'network', 'DHT', 'no boss', 'chan'], p2: [200, 290, 'monitor', 'Ravi', 'pieces', 'pbox'], p3: [344, 290, 'monitor', 'Tara', 'pieces', 'pbox'], hlp: [56, 384, 'route', 'helper', null, 'pbox'] };
SC.grow = GROW('The drawing of BitTorrent grows from two boxes to ten', TNN, [
  { cap: 'Two boxes: a server has a large file, and I want it. This is a normal download. For ten people it is the best solution.', add: ['sd', 'me'], link: [['sd', 'me']], go: [['sd', 'me', 'file']], foot: 'begin with what is simple' },
  { cap: 'Problem: a million people want it on the same day. So the file is cut, and all who have pieces give them on.', add: ['p1', 'p2', 'p3'], link: [['me', 'p1'], ['me', 'p2'], ['p1', 'p3'], ['p2', 'p3'], ['sd', 'p1']], go: [['sd', 'p1', '7'], ['p1', 'me', '7', 'done'], ['me', 'p2', '3', 'done']], foot: 'who takes, also gives' },
  { cap: 'Problem: these are strangers. A small file with fingerprints comes from a website that we trust.', add: ['mak', 'web'], link: [['mak', 'web'], ['web', 'me']], go: [['mak', 'web', 'fingerprints'], ['web', 'me', '160 KB', 'ready']], foot: 'small and trusted, large and checked' },
  { cap: 'Problem: how do I find the others? A tracker keeps a list of who is here. It never sees the file.', add: ['trk'], link: [['me', 'trk']], go: [['me', 'trk', 'who?', 'ready'], ['trk', 'me', '50 names', 'done']], foot: 'a notice board, nothing more' },
  { cap: 'Problem: if the tracker is gone, nobody finds anybody. So the computers keep the lists themselves, each one a small part.', add: ['dht'], link: [['me', 'dht']], go: [['me', 'dht', '9c?', 'ready'], ['dht', 'me', 'helpers', 'done']], foot: 'no single point any more' },
  { cap: 'Problem: many are behind a router at home. A helper that both can reach brings them together.', add: ['hlp'], link: [['dht', 'hlp', 'dash']], go: [['dht', 'hlp', '', 'ready']], foot: 'only for the first hello' }]);
SC.fails = FAILS('A part of the swarm fails, and going on, finding others and finishing keep working or stop', { trk: [60, 50, 'server', 'tracker', null, 'mbox'], me: [204, 50, 'monitor', 'me', null, 'chan'], sd: [344, 50, 'server', 'our server', null, 'mbox', 98], dht: [60, 164, 'network', 'DHT', null, 'chan'], p1: [204, 164, 'monitor', 'Asha', null, 'pbox'], p2: [344, 164, 'monitor', 'Ravi', null, 'pbox'] },
  [['trk', 'me'], ['sd', 'me'], ['dht', 'me'], ['me', 'p1'], ['p1', 'p2'], ['sd', 'p2']], ['get more pieces', 'new people join', 'finish the file'], {
  'the tracker': [
    { cap: 'The tracker is gone. Those who know each other simply go on.', dead: ['trk'], rows: ['works', 'slower', 'works'], foot: 'it was only the notice board' },
    { cap: 'New people ask the DHT, or a second tracker from the list. And everybody tells the others whom they know.', hot: ['dht'], go: [['dht', 'me', 'helpers', 'done']], rows: ['works', 'works', 'works'], foot: 'three ways to find somebody' }],
  'our server': [
    { cap: 'Our server with the whole file is gone. Is every piece somewhere else? Because of “rarest first”, nearly always yes.', dead: ['sd'], rows: ['works', 'works', 'works'], foot: 'after the first hour it is not needed' },
    { cap: 'In the first minutes it would be bad. If one piece exists nowhere, all stop at 99 percent.', hot: ['me', 'p1', 'p2'], rows: ['works', 'works', 'maybe'], foot: 'so stay until the pieces have spread' },
    { cap: 'The server is back and gives out the missing piece once. That is enough for everybody.', back: ['sd'], go: [['sd', 'me', '7'], ['me', 'p1', '7', 'done']], rows: ['works', 'works', 'works'], foot: 'one copy heals all' }],
  'a helper': [
    { cap: 'Asha closes her laptop in the middle of a piece. The part that came is not enough to check it.', dead: ['p1'], rows: ['slower', 'works', 'works'], foot: 'one piece, not the whole file' },
    { cap: 'I ask somebody else for this piece. This happens all the time and is normal here.', hot: ['me'], rows: ['works', 'works', 'works'], foot: 'built for people who leave' }],
  'the honesty': [
    { cap: 'Asha sends changed blocks, on purpose or because her disk is broken. The fingerprints do not fit.', dead: ['p1'], rows: ['slower', 'works', 'works'], foot: 'found before it is stored' },
    { cap: 'The blocks are thrown away. After a few of them, I do not talk to her any more and get them elsewhere.', hot: ['me'], rows: ['works', 'works', 'works'], foot: 'a liar costs time, not safety' }] });

DG.bigpicture = PLAN([['0', 'Ask and count', 'how large, how many, how fast?', 'message-square'], ['8', 'Draw', 'a server, then a swarm', 'boxes'], ['18', 'Go deep', 'trust, finding, rare pieces, fairness', 'layers'], ['35', 'Harder questions', 'an update for our own servers', 'triangle-alert'], ['42', 'Close', 'what can still go wrong', 'circle-check']]);
DG.picture = ARCH(446, 'Publisher and website on top, tracker and DHT on the left, me and three others in the middle', TNN, [['mak', 'web', 1], ['web', 'me', 2], ['me', 'trk', 3], ['me', 'dht', 4], ['sd', 'p1', 5], ['me', 'p1', 6], ['me', 'p2', 7], ['p1', 'p3', 8], ['p2', 'p3'], ['dht', 'hlp', 0, 'dash']], 'left: finding each other. Right: giving');
DG.swarm = { h: 238, alt: 'Rounds needed for 10, 100 and 300 computers, with one server and with a swarm. From our simulation',
  draw(s) { [['10', 640, 67], ['100', 6400, 71], ['300', 19200, 73]].forEach(([n, a, b], i) => { const y = 14 + i * 62; s.t(14, y + 26, n, 'nm', 'start'); s.bar(70, y, Math.max(8, a / 19200 * 230), 16, 'err', 0); s.t(386, y + 13, a.toLocaleString('en-US'), 'mono', 'end'); s.bar(70, y + 24, 8, 16, 'done', 0); s.t(386, y + 37, b + '', 'mono', 'end'); }); s.t(200, 210, 'red: one server. Green: everybody helps', 'nm sm'); s.t(200, 230, 'rounds in our simulation, 64 pieces', 'lb'); } };
DG.check = { h: 230, alt: 'What is trusted and what is checked',
  draw(s) { s.box(8, 14, 150, 120, null, null, 'pbox ok'); s.icon(83, 48, 'file-text', 26); s.t(83, 86, 'torrent file', 'nm sm'); s.t(83, 108, 'some kilobytes', 'lb'); s.box(242, 14, 150, 120, null, null, 'pbox warn'); s.icon(317, 48, 'users', 26); s.t(317, 86, 'the pieces', 'nm sm'); s.t(317, 108, 'gigabytes', 'lb'); s.arrow('M162 74H237', 'ar on'); s.t(200, 62, 'checks', 'lb'); s.t(83, 160, 'from a website', 'lb'); s.t(317, 160, 'from strangers', 'lb'); s.t(200, 204, 'trust a little, and check the rest with it', 'nm sm'); } };
DG.find = { h: 244, alt: 'Distance halves in each step, so a million computers need about twenty halvings at most',
  draw(s) { [['1,000,000', 372], ['half', 250], ['half', 160], ['half', 96], ['the closest', 50]].forEach(([t, w], i) => { const y = 14 + i * 36; s.bar(14, y, w, 20, i === 4 ? 'done' : 'ready', 0); s.t(i ? 14 + w + 12 : 200, y + 15, t, i ? 'lb' : 'nm sm', i ? 'start' : 'middle'); }); s.t(200, 214, 'each answer cuts the rest in half or better', 'nm sm'); s.t(200, 234, 'ten times more computers: a round or two more', 'lb'); } };
DG.pick = { h: 236, alt: 'Three phases: the first pieces by chance, then the rarest, at the end ask several',
  draw(s) { [['the first four', 'by chance: quickly have something to give', 'pbox'], ['then', 'the rarest first', 'pbox on'], ['the last few', 'ask several people for the same block', 'pbox ok']].forEach(([a, b, c], i) => { const y = 8 + i * 62; s.box(8, y, 384, 52, null, null, c); s.t(22, y + 22, a, 'nm sm', 'start'); s.t(22, y + 41, b, 'lb', 'start'); }); s.t(200, 218, 'nobody waits for one slow helper at 99 %', 'nm sm'); } };
DG.trade = { h: 224, alt: 'Four combinations of giving and not giving',
  draw(s) { s.t(150, 24, 'you give', 'lb'); s.t(304, 24, 'you do not', 'lb'); s.t(12, 74, 'I give', 'lb', 'start'); s.t(12, 142, 'I do not', 'lb', 'start'); [[78, 40, 'both fast', 'pbox ok'], [232, 40, 'I stop soon', 'pbox warn'], [78, 108, 'you stop soon', 'pbox warn'], [232, 108, 'both slow', 'pbox err']].forEach(([x, y, t, c]) => s.box(x, y, 146, 58, t, null, c, { c: 1 })); s.t(200, 204, 'giving is the best plan for both', 'nm sm'); } };
DG.door = { h: 214, alt: 'Ways to connect, from the best to the most expensive',
  draw(s) { [['open door', 'the router was asked to open one (UPnP)', 'pbox ok'], ['knock together', 'a helper gives both addresses', 'pbox on'], ['through a third', 'always works, costs its bandwidth', 'pbox warn']].forEach(([a, b, c], i) => { const y = 8 + i * 56; s.box(8, y, 384, 48, null, null, c); s.t(22, y + 20, a, 'nm sm', 'start'); s.t(22, y + 38, b, 'lb', 'start'); }); s.t(200, 200, 'try them from top to bottom', 'nm sm'); } };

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
