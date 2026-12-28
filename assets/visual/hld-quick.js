{
const GUIDE = {"key":"guide-hld-quick-commerce"};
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
  h: 396, alt: 'An order travels from the phone to a small store, is picked, packed and brought home within ten minutes',
  params: [{ k: 'x', label: 'What happens?', opts: ['all goes well', 'milk is missing', 'too many orders'], def: 'all goes well' }],
  build(s) {
    const x = s.p.x, U = s.node(48, 56, 'smartphone', 'Asha', null, 'chip', 78, 64), S = s.box(104, 14, 190, 190, 'store 12', null, 'chan'), it = [['milk', '3'], ['bread', '8'], ['eggs', '5']].map(([n, q], i) => ({ n: s.t(122, 66 + i * 44, n, 'nm sm', 'start'), q: s.t(276, 66 + i * 44, q, 'val', 'end'), b: s.bar(122, 74 + i * 44, 154, 6, 'ready', 154) })), R = s.node(346, 56, 'route', 'rider', null, 'mbox', 78, 64), H = s.node(346, 160, 'map-pin', 'door', null, 'chip', 78, 64), msg = s.t(200, 322, '', 'nm sm'), foot = s.t(200, 376, '', 'big'), T = s.bar(20, 268, 0, 16, 'run', 360), tm = s.t(20, 258, 'minutes', 'lb', 'start'), n = s.t(380, 258, '0 of 10', 'mono', 'end'); s.wire('M89 56H100', 'ar'); s.wire('M296 56H304', 'ar'); s.wire('M346 90V124', 'ar');
    const time = (a, b, d, at) => { s.wd(T, b * 36, d, at); s.count(n, a, b, d, at, v => Math.round(v) + ' of 10'); }, take = (i, q, at) => { s.txt(it[i].q, q, at); s.pop(it[i].q, at); s.wd(it[i].b, 154 * q / 8, .3, at); }; [3, 8, 5].forEach((q, i) => { it[i].b.v.w = 154 * q / 8; });
    s.step('A small store, two kilometres from Asha. No customers walk around in it. Everything in the app is only what is on these shelves.', null, () => { s.pop(S, .1, 1.04); s.w(.6); });
    if (x === 'too many orders') {
      s.step('It rains, and everybody orders at once. The five people in the store can pack 40 orders in ten minutes. Now 60 are waiting.', null, () => { s.cls(S, 'chan err', .3); s.txt(msg, '60 waiting, room for 40', .3); s.w(.9); });
      s.step('Promising “10 minutes” would be a lie. The app now says 18 minutes, before people pay.', null, () => { GO(s, S, U, '18 min', 'hot', .6, .1); s.cls(S, 'chan warn', .7); s.w(1.1); });
      s.step('If that is not enough, the area of the store gets smaller. Streets at the edge see “not now”. Better a few no’s than everybody late.', null, () => { s.cls(H, 'chip err', .3); s.txt(msg, 'smaller area for one hour', .3); s.txt(foot, 'the promise follows the work', .7); s.w(1.1); }); return;
    }
    s.step('Asha orders milk, bread and eggs. All three are reserved in one step, so nobody else can take them.', null, () => { GO(s, U, S, '3', 'val', .4, .1); take(0, 2, .7); take(1, 7, .9); take(2, 4, 1.1); time(0, 1, .8, .5); s.w(1.6); });
    if (x === 'milk is missing') {
      s.step('The picker walks to the milk. The system says that there are two left. The shelf is empty.', null, () => { time(1, 3, .8, .1); s.cls(it[0].b, 'err', .8); s.shake(it[0].n, .8); s.txt(msg, 'the shelf is right, always', .9); s.w(1.4); });
      s.step('The picker presses “not there”. The number is corrected to zero, and at once nobody can order milk here any more.', null, () => { take(0, 0, .2); time(3, 4, .4, .3); s.w(.9); });
      s.step('Asha gets another brand if she agreed to that before, or her money back for the milk. The rest leaves on time.', null, () => { s.cls(R, 'mbox on', .1); GO(s, R, H, '2 bags', 'val', .7, .3); time(4, 9, .8, .2); s.cls(H, 'chip ok', 1.1); s.txt(foot, 'one missing thing does not stop the order', 1.1); s.w(1.6); });
    } else {
      s.step('A picker gets the list, sorted by the way through the store. Two minutes later the bag is packed.', null, () => { it.forEach((o, i) => { s.cls(o.b, 'done', .2 + i * .25); }); time(1, 3, .8, .1); s.txt(msg, 'picked in 2 minutes', .9); s.w(1.3); });
      s.step('The rider was called while the bag was being packed, not afterwards. That saves two minutes.', null, () => { s.cls(R, 'mbox on', .1); s.pop(R, .1); s.pkt([296, 56], [304, 56], 'bag', 'val', .3, .4); time(3, 4, .4, .3); s.w(.9); });
      s.step('Six minutes on the road. Most of the time is the way, so the store must be close. Good software only wins the small rest.', null, () => { GO(s, R, H, 'bag', 'val', .8, .1); time(4, 9, .9, .1); s.cls(H, 'chip ok', 1); s.txt(foot, 'close by, and no lost minute', 1); s.w(1.4); });
    }
  }
};

SC.area = {
  h: 384, alt: 'A map of cells. Each cell knows its store. Rivers and busy hours change the borders',
  build(s) {
    const g = s.grid(12, 40, 6, 9, 38, { cls: 'ready' }), A = [], B = [], st = [[2, 2], [3, 6]], own = (r, c) => c < 4.5 + (r > 3 ? -.6 : 0) ? 'A' : 'B', S = st.map(([r, c], i) => s.tok('AB'[i], ...g.at(r, c), i ? 'vio' : 'run', 15)), me = s.tok('?', 40, 340, 'block', 12), msg = s.t(200, 310, '', 'nm sm'), foot = s.t(200, 366, '', 'big'), riv = s.wire('M12 170C110 150 160 196 208 176S300 150 382 176', 'vio'), C = s.drawable(s.over(s.wire(`M${g.at(2, 2)}m-88 0a88 88 0 1 0 176 0a88 88 0 1 0 -176 0`, 'dash ')), 1); s.over(riv); s.hide([riv, C, me]);
    for (let r = 0; r < 6; r++) for (let c = 0; c < 9; c++) (own(r, c) === 'A' ? A : B).push([r, c]);
    s.step('Two small stores in one part of the city. An address comes in. Which store delivers there in ten minutes?', null, () => { S.forEach((t, i) => s.pop(t, i * .2)); s.w(.6); });
    s.step('The first idea is a circle around each store. But two kilometres through the air can be six kilometres by road.', null, () => { s.show(C, .1); s.txt(msg, '2 km in a straight line', .3); s.w(.8); });
    s.step('There is a river, for example, and only one bridge. The circle promises ten minutes to people who will wait thirty.', null, () => { s.show(riv, .1); s.txt(msg, 'the bridge is far away', .3); s.cls(riv, 'bad', .5); s.w(.9); });
    s.step('So divide the map into small cells. A job calculates the real driving time from each store to each cell, and notes the best store.', null, () => { s.fade(C, 0, .2, .1); s.cls(riv, 'vio', .1); A.forEach(([r, c], i) => { const near = r < 4; s.cls(g.cell(r, c), near ? 'run' : 'idle', 0); g.set(r, c, near ? .55 : .12, .2, .2 + i * .02); }); B.forEach(([r, c], i) => { s.cls(g.cell(r, c), 'vio', 0); g.set(r, c, .55, .2, .4 + i * .02); }); s.txt(msg, 'cell → store, calculated before', .5); s.w(1.5); });
    s.step('Now a request is one lookup. Address to cell, cell to store. No map is needed while somebody waits.', 'GET /v1/store', () => { s.show(me, .1); s.mv(me, ...g.at(1, 3), .7, .2); s.pop(me, 1); s.txt(msg, 'cell 1·3 → store A, 7 minutes', 1); s.w(1.4); });
    s.step('Store A is overloaded. For one hour, its outer cells are given away or switched off. Changing a border means changing rows, not code.', null, () => { A.filter(([r, c]) => r < 4 && (c === 4 || c === 0 || r === 0)).forEach(([r, c], i) => { s.cls(g.cell(r, c), c === 4 ? 'vio' : 'idle', .2); g.set(r, c, c === 4 ? .55 : .12, .3, .2 + i * .03); }); s.txt(msg, 'store A: smaller until 19:00', .3); s.txt(foot, 'the area is data', .7); s.w(1.1); });
  }
};

SC.reserve = {
  h: 368, alt: 'Two baskets take locks in different order and block each other. Sorted order solves it',
  build(s) {
    const I = [['bread', 100], ['milk', 200], ['eggs', 300]].map(([t, x]) => s.box(x - 44, 118, 88, 62, t, null, 'chan')), q = [8, 5, 1].map((v, i) => s.t(100 + i * 100, 166, v, 'val')), A = s.node(100, 44, 'shopping-cart', 'Asha', null, 'pbox', 92, 62), R = s.node(300, 250, 'shopping-cart', 'Ravi', null, 'pbox', 92, 62), k = [s.tok('A', 100, 104, 'run', 11), s.tok('R', 200, 196, 'vio', 11), s.tok('R', 100, 196, 'vio', 11), s.tok('A', 200, 104, 'run', 11)], msg = s.t(200, 316, '', 'nm sm'), foot = s.t(200, 350, '', 'big'), la = s.t(156, 48, '', 'mono', 'start'), lr = s.t(244, 254, '', 'mono', 'end'); s.hide(k);
    s.step('A basket has several things. Asha wants bread and milk, Ravi wants milk and bread. The last eggs come later.', null, () => { s.txt(la, 'bread, milk', .2); s.txt(lr, 'milk, bread', .4); s.w(.8); });
    s.step('Each program locks one row after the other. Asha has the bread, Ravi has the milk.', null, () => { s.show(k[0], .2); s.pop(k[0], .3); s.show(k[1], .5); s.pop(k[1], .6); s.w(1); });
    s.step('Now each of them waits for the row that the other one has. Nobody gives up. That is a deadlock.', null, () => { s.cls([A, R], 'pbox err', .4); s.shake(A, .4); s.shake(R, .5); s.txt(msg, 'both wait for ever', .6); s.w(1.1); });
    s.step('The solution is almost silly: everybody takes the rows in the same order, for example by number. Then Ravi also begins with the bread, and waits right there.', 'ORDER BY s.product_id', () => { s.txt(msg, 'always bread first, then milk', .2); s.txt(lr, 'bread, milk', .2); s.fade(k[1], 0, .2, .1); s.cls([A, R], 'pbox', .1); s.show(k[3], .6); s.pop(k[3], .7); s.cls(A, 'pbox ok', .9); s.txt(q[0], 7, .9); s.txt(q[1], 4, .9); s.w(1.3); });
    s.step('A moment later, Asha is done, and Ravi gets both. Two baskets, one after the other, in a few milliseconds.', null, () => { s.fade([k[0], k[3]], 0, .2, .1); s.show([k[2], k[1]], .3); s.cls(R, 'pbox ok', .6); s.txt(q[0], 6, .6); s.txt(q[1], 3, .6); s.w(1); });
    s.step('And if one thing is missing? Meera wants milk and two eggs, but there is one egg. Then nothing is reserved, and she is asked first.', 'all or nothing', () => { s.fade([k[1], k[2]], 0, .2, .1); s.cls(R, 'pbox', .1); s.cls(I[2], 'chan err', .4); s.shake(I[2], .4); s.txt(msg, '2 eggs wanted, 1 there: ask Meera', .5); s.txt(foot, 'all or nothing', .8); s.w(1.2); });
  }
};

SC.pick = {
  h: 392, alt: 'A picker walks through a store with shelves. A sorted list shortens the way, two orders together save more',
  build(s) {
    const X = [70, 135, 200, 265, 330], sh = X.map((x, i) => s.box(x - 13, 50, 26, 168, null, null, 'chip')), nm = X.map((x, i) => s.t(x, 40, 'ABCDE'[i], 'nm sm')), I = { milk: [102, 74], curd: [102, 118], bread: [297, 200], eggs: [167, 190], rice: [232, 76], soap: [297, 90] }, T = {}; for (const k in I) T[k] = s.item(k, ...I[k], 'ready', 46); s.hide(T.soap); s.t(38, 258, 'packing', 'lb'); const me = s.tok('', 38, 226, 'run', 12), path = (pts, cls, d) => { const w = s.over(s.wire('M' + pts.map(p => p.join(' ')).join('L'), cls)); s.drawable(w, 0); return w; };
    const corr = (list) => { const out = [[38, 226]]; let y = 226; for (const k of list) { const [x, iy] = I[k], [px] = out.at(-1); if (px !== x) { const c = (y + iy) / 2 < 134 ? 34 + 192 : 226; out.push([px, 226]); out.push([x, 226]); } out.push([x, iy]); y = iy; } out.push([I[list.at(-1)][0], 226], [38, 226]); return out; }, len = p => p.slice(1).reduce((a, q, i) => a + Math.abs(q[0] - p[i][0]) + Math.abs(q[1] - p[i][1]), 0), p1 = corr(['milk', 'bread', 'curd', 'rice', 'eggs']), p2 = corr(['milk', 'curd', 'eggs', 'rice', 'bread']), w1 = path(p1, 'warn'), w2 = path(p2, 'on'), m = v => Math.round(v / 9) + ' m', L = s.t(200, 288, '', 'huge'), msg = s.t(200, 322, '', 'nm sm'), foot = s.t(200, 374, '', 'big'), walk = (p, d) => { const tot = len(p); let t = .1; p.slice(1).forEach((q, i) => { const k = (Math.abs(q[0] - p[i][0]) + Math.abs(q[1] - p[i][1])) / tot * d; if (k > 0) { s.mv(me, ...q, k, t, linear); t += k; } }); };
    s.step('A store with five shelves. The order says milk, bread, curd, rice, eggs, as Asha has put them into the basket.', null, () => { Object.values(T).slice(0, 5).forEach((t, i) => s.pop(t, i * .1)); s.w(.8); });
    s.step('The picker walks exactly in this order: milk on the left, bread on the right, and back to the left for the curd.', null, () => { s.draw1(w1, 1, 2.2, .1); walk(p1, 2.2); s.count(L, 0, len(p1), 2.2, .1, m); s.txt(msg, 'in the order of the basket', .2); s.w(2.5); });
    s.step('The system knows the shelf of each product. Sorted by shelf, the same five things need over a quarter less walking.', "shelf      TEXT NOT NULL", () => { s.fade(w1, 0, .3, .1); s.draw1(w2, 1, 1.7, .3); walk(p2, 1.9); s.count(L, 0, len(p2), 1.7, .3, m); s.txt(msg, 'sorted by shelf', .2); s.w(2.2); });
    s.step('Ravi orders bread and soap at the same moment. That is on the same way. One walk, two bags.', null, () => { s.show(T.soap, .1); s.cls(T.soap, 'vio', .1); s.pop(T.soap, .3); s.txt(msg, 'two orders, the same way', .3); s.cls(T.bread, 'hot', .4); s.w(.9); });
    s.step('But do not wait long for a second order. If the first one has to leave in two minutes, it goes alone.', null, () => { s.txt(msg, 'wait at most 20 seconds', .2); s.txt(foot, 'save steps, not promises', .6); s.w(.9); });
  }
};

SC.wrong = {
  h: 384, alt: 'The number in the system drifts away from the shelf. A list of movements explains and repairs it',
  build(s) {
    const lab = [s.t(104, 28, 'the system says', 'nm sm'), s.t(300, 28, 'on the shelf', 'nm sm')], n = s.t(104, 82, '24', 'huge'), sh = s.box(212, 42, 176, 66, null, null, 'chip'), P = Array.from({ length: 6 }, (_, i) => s.icon(232 + i * 27, 76, 'box', 20)), M = [['+24', 'delivery', 'truck 1'], ['−19', 'sold', '19 orders'], ['−2', 'broken', 'not written down'], ['−2', 'counted', 'picker, order 7']], L = M.map((_, i) => s.box(8, 138 + i * 38, 384, 32, null, null, 'lane')), T = M.map((r, i) => [s.t(58, 159 + i * 38, r[0], 'mono', 'end'), s.t(84, 159 + i * 38, r[1], 'nm sm', 'start'), s.t(376, 159 + i * 38, r[2], 'lb', 'end')]), msg = s.t(200, 322, '', 'nm sm'), foot = s.t(200, 366, '', 'big'); L.forEach((b, i) => s.hide([b, ...T[i]])); const row = (i, at) => s.show([L[i], ...T[i]], at);
    s.step('A truck brings 24 packs of milk. The system says 24, and the shelf is full.', null, () => { row(0, .2); s.pop(n, .3); s.w(.7); });
    s.step('Nineteen are sold. Each sale is a movement. The system says five. But on the shelf there are only three.', null, () => { row(1, .1); s.count(n, 24, 5, .7, .2); s.fade(P.slice(3), .0, .3, .6); s.cls(n, '', .9); s.w(1.2); });
    s.step('Two packs broke, and nobody wrote it down. This happens every day: broken, stolen, put on the wrong shelf.', null, () => { row(2, .1); s.cls(L[2], 'lane err', .2); s.txt(msg, 'system 5, shelf 3', .3); s.shake(n, .4); s.w(.9); });
    s.step('Later the system says two, and the picker finds nothing. Pressing “not there” writes a new movement. The old ones stay as they are.', "'counted'", () => { s.fade([L[2], ...T[2]], .25, .2, .1); s.count(n, 5, 2, .3, .1); s.fade(P, 0, .3, .1); row(3, .7); s.cls(L[3], 'lane on', .8); s.count(n, 2, 0, .3, .9); s.txt(msg, 'correct it with a new row', .8); s.w(1.4); });
    s.step('Now the number is right again. And because every change has a reason, you can ask: which products are wrong again and again?', 'GROUP BY product_id', () => { s.txt(msg, 'eggs: 31 corrections this month', .2); s.w(.8); });
    s.step('The app adds a small lie on purpose: it shows “sold out” when two are left, for things that are often wrong. That is better than a phone call.', null, () => { s.txt(msg, 'show as available: from 3 on', .2); s.txt(foot, 'the shelf is right, the system learns', .5); s.w(.9); });
  }
};

SC.refill = {
  h: 356, alt: 'Stock falls during the day and jumps up when the truck comes. A reserve covers a strong day',
  build(s) {
    const D = [60, 60, 60, 95], pts = (rate, order) => { const out = []; let v = 154; for (let d = 0; d < 4; d++) { out.push([d, v]); v -= rate[d]; out.push([d + .97, v]); v = Math.max(v, 0) + order[d]; } return out; }, mkf = P => p => { for (let i = 1; i < P.length; i++) if (p <= P[i][0]) { const [a, b] = [P[i - 1], P[i]], k = b[0] === a[0] ? 1 : (p - a[0]) / (b[0] - a[0]); return Math.max(0, a[1] + (b[1] - a[1]) * k); } return Math.max(0, P.at(-1)[1]); }, opt = { x0: 0, x1: 4, y0: 0, y1: 170, n: 200, hidden: true }, a = s.plot(30, 40, 350, 160, mkf(pts([60, 60, 60, 95], [60, 60, 60, 60])), opt), z = s.plot(30, 40, 350, 160, mkf([[0, 120], [.97, 60], [1, 120], [1.97, 60], [2, 120], [2.97, 60], [3, 60], [3.63, 0], [4, 0]]), { ...opt, axes: false, cls: 'warn' }), line = s.over(s.wire(`M30 ${a.py(34)}H380`, 'dash ready')), lt = s.t(376, a.py(34) - 7, 'reserve: 34', 'lb', 'end'), Dn = ['Mon', 'Tue', 'Wed', 'Thu'].map((t, i) => s.t(a.px(i + .5), 220, t, 'lb')), tr = [1, 2, 3].map(d => s.tok('', a.px(d), 32, 'done', 9)), msg = s.t(200, 268, '', 'nm sm'), m2 = s.t(200, 294, '', 'mono'), foot = s.t(200, 338, '', 'big'); s.over(a.line); s.over(z.line); s.hide([line, lt, z.line, ...tr]);
    s.step('Milk in one store. It falls all day, and every night a truck comes. About 60 packs are sold in a day.', null, () => { s.draw1(a.line, 1, 1.4, .1); s.show(tr, .8); s.w(1.7); });
    s.step('How many should the truck bring? If we only bring what is sold on a normal day, a hot Thursday empties the shelf by three in the afternoon.', null, () => { s.fade(a.line, .15, .2, .1); s.show(z.line, .1); s.draw1(z.line, 1, 1.2, .2); s.txt(msg, 'Thursday: 95 wanted, too few there', 1); s.w(1.6); });
    s.step('So we add a reserve. It depends on how much the sales change from day to day, not on how big they are.', 'const reserve', () => { s.fade(z.line, 0, .2, .1); s.fade(a.line, 1, .3, .2); s.show([line, lt], .3); s.txt(msg, '2 × 12 × √2 = 34', .4); s.w(1); });
    s.step('With the reserve, the strong Thursday is still fine.', null, () => { s.pop(Dn[3], .2); s.txt(msg, 'Thursday: 95 sold, some left', .3); s.w(.7); });
    s.step('But milk keeps for two days only. More than that would be thrown away. So for fresh things there is a second limit.', 'perDay * keepsDays', () => { s.txt(msg, 'milk: never more than two days', .2); s.w(.7); });
    s.step('Rice is easy: a big reserve costs only space. The formula is the same, but the limit is far away.', null, () => { s.txt(msg, 'rice: enough for two days, order 0', .2); s.txt(foot, 'too little costs a sale, too much costs milk', .5); s.w(.8); });
  }
};
const QN = { app: [56, 50, 'smartphone', 'app'], area: [200, 50, 'map-pin', 'area', 'cell → store', 'mbox', 100], cat: [344, 50, 'zap', 'products', 'cache', 'chan'], ord: [56, 164, 'shopping-cart', 'orders', null, 'mbox'], stk: [200, 164, 'database', 'stock', 'the truth', 'chan'], ref: [344, 164, 'chart-line', 'refill'], pay: [56, 272, 'credit-card', 'payment'], pick: [200, 272, 'list-ordered', 'picking', null, 'mbox'], wh: [344, 272, 'building', 'warehouse'], rid: [200, 376, 'route', 'riders'], track: [56, 376, 'bell', 'messages'] };
SC.grow = GROW('The ten-minute delivery drawing grows from three boxes to eleven', QN, [
  { cap: 'Three boxes: the app, the orders, and the stock of each store. An order reserves all its things in one step.', add: ['app', 'ord', 'stk'], link: [['app', 'ord'], ['ord', 'stk']], go: [['app', 'ord', 'basket'], ['ord', 'stk', 'reserve']], foot: 'store 12, never “the city”' },
  { cap: 'Problem: which store? An address becomes a cell, and a table knows the store for each cell.', add: ['area'], link: [['app', 'area']], go: [['app', 'area', 'where?'], ['area', 'app', 'store 12', 'ready']], foot: 'calculated at night, looked up by day' },
  { cap: 'Problem: lists ask 75,000 times a second “is it there?”. A cache answers that. It follows the stock, some seconds behind.', add: ['cat'], link: [['stk', 'cat']], go: [['stk', 'cat', 'eggs: no']], foot: 'exact only at the order button' },
  { cap: 'Problem: some people do not pay. Payment has five minutes. After that, everything goes back to the shelf.', add: ['pay'], link: [['ord', 'pay']], go: [['ord', 'pay', '₹ 412'], ['pay', 'ord', 'paid', 'done']], foot: 'reserved is not sold' },
  { cap: 'Problem: ten minutes are won in the store. The list is sorted by shelf, and the rider is called while the bag is being packed.', add: ['pick', 'rid', 'track'], link: [['stk', 'pick'], ['pick', 'rid'], ['rid', 'track']], go: [['pick', 'rid', 'come']], foot: 'people are slower than databases' },
  { cap: 'Problem: the shelves are empty tomorrow. All movements feed a forecast, and the warehouse sends the truck.', add: ['ref', 'wh'], link: [['stk', 'ref'], ['ref', 'wh']], go: [['stk', 'ref', 'sales', 'ready'], ['ref', 'wh', '40 eggs']], foot: 'what was sold decides what comes' }]);
SC.fails = FAILS('A part of the system fails, and three things that happen every minute go on, wait or stop', { app: [56, 50, 'smartphone', 'app'], cat: [200, 50, 'zap', 'lists', 'cache', 'chan'], st: [344, 50, 'building', 'store 12', 'tablets', 'mbox'], ord: [56, 164, 'shopping-cart', 'orders', null, 'mbox'], db: [200, 164, 'database', 'stock', null, 'chan'], cp: [344, 164, 'database', 'its copy', null, 'chan'] },
  [['app', 'cat'], ['app', 'ord'], ['ord', 'db'], ['db', 'cat'], ['db', 'cp'], ['db', 'st']], ['look at products', 'place an order', 'pack the bags'], {
  'the stock database': [
    { cap: 'The stock database dies. Lists still come from the cache. Nobody can reserve, so nobody can order. Packing goes on, because the tablets have their lists.', dead: ['db'], rows: ['old', 'stops', 'works'], foot: 'no order without a reservation' },
    { cap: 'The copy takes over. The app sends the same basket again, with the same key. So there is one order, even if the first try had worked.', back: ['cp'], go: [['app', 'ord', 'basket']], rows: ['works', 'works', 'works'], foot: 'then compare reserved with open orders' }],
  'the list cache': [
    { cap: 'The cache is empty. Do not send 75,000 questions a second to the stock table instead. Show the products without “available”.', dead: ['cat'], rows: ['old', 'works', 'works'], foot: 'protect the truth from the crowd' },
    { cap: 'Orders still work, because the order button always asks the stock table. Meanwhile, fill the cache again, busy stores first.', back: ['cat'], go: [['db', 'cat', 'store 12'], ['db', 'cat', 'store 40']], rows: ['works', 'works', 'works'], foot: 'five million small answers' }],
  'the line to store 12': [
    { cap: 'Store 12 is offline. The tablets go on with the loaded lists and remember each scan. After a minute, new orders for this store are stopped.', dead: ['st'], rows: ['works', 'stops', 'works'], foot: 'only store 12, not the city' },
    { cap: 'Its cells go to the neighbour. People there can order again, but the way is longer, and the app says so.', rows: ['works', 'slower', 'works'], foot: '“16 minutes instead of 9”' },
    { cap: 'The line is back. The tablets send the stored scans. Each has an ID, so none counts twice.', back: ['st'], go: [['st', 'db', 'scans']], rows: ['works', 'works', 'works'], foot: 'first the scans, then new orders' }] });
SC.shown = { h: 400, alt: 'The stock table changes often, the cache only when the answer changes from yes to no. The order button asks the table',
  build(s) {
    s.box(8, 20, 180, 128, 'stock table, free', null, 'chan'); const C = s.box(212, 20, 180, 128, 'cache for lists', null, 'chan'), nm = (x, y, t) => s.t(x, y, t, 'nm sm', 'start'); nm(24, 82, 'milk'); nm(24, 122, 'eggs'); nm(228, 82, 'milk'); nm(228, 122, 'eggs');
    const m = s.t(170, 84, '3', 'big', 'end'), e = s.t(170, 124, '1', 'big', 'end'), cm = s.t(374, 82, 'yes', 'mono', 'end'), ce = s.t(374, 122, 'yes', 'mono', 'end'), A = s.node(62, 236, 'user', 'Asha', null, 'pbox', 88, 66), R = s.node(338, 236, 'user', 'Ravi', null, 'pbox', 88, 66), ta = s.t(62, 296, '', 'lb'), tr = s.t(338, 296, '', 'lb'), msg = s.t(200, 336, '', 'nm sm'), foot = s.t(200, 380, '', 'nm');
    s.step('Three packs of milk and one of eggs are free. The lists in the app do not read these numbers. They read a yes or a no from the cache.', null, () => { s.pop([m, e], .1); s.pop([cm, ce], .4); s.w(.9); });
    s.step('Asha buys milk. Three becomes two. The answer is still “yes”, so nobody has to be told.', null, () => { GO(s, A, { cx: 98, cy: 84, w: 40, h: 128 }, 'milk', 'val', .5, .1); s.txt(m, '2', .6); s.pop(m, .6); s.txt(ta, 'milk: reserved', .8); s.txt(msg, 'yes → yes: no message', .8); s.w(1.2); });
    s.step('Then she buys the last eggs. One becomes zero. Now the answer changes, and one short message is on its way to the cache.', null, () => { GO(s, A, { cx: 98, cy: 84, w: 40, h: 128 }, 'eggs', 'val', .5, .1); s.txt(e, '0', .6); s.pop(e, .6); s.cls(e, 'warn', .6); s.txt(msg, 'yes → no: one message', .8); s.w(1.2); });
    s.step('The message needs a moment. Exactly then, Ravi looks at the list. He still reads “yes” and puts eggs into his basket.', null, () => { s.pkt([300, 150], [326, 202], 'yes', 'ready', .5, .2); s.txt(tr, 'sees: eggs, available', .7); s.txt(msg, 'the list is one second old', .7); s.w(1.2); });
    s.step('He presses “order”. This button does not trust the list. It asks the stock table, and the answer is: no eggs.', null, () => { GO(s, R, { cx: 98, cy: 84, w: 180, h: 128 }, 'eggs?', 'val', .6, .1); s.cls(R, 'pbox warn', .8); s.txt(tr, 'eggs: just gone', .8); s.txt(msg, '409, before he pays', .8); s.pkt([188, 122], [214, 122], 'no', 'err', .4, 1); s.txt(ce, 'no', 1.4); s.pop(ce, 1.4); s.w(1.8); });
    s.step('In the evening, 24 packs arrive. No becomes yes, and again one message is enough. From 24 to 23, nobody is told.', null, () => { s.cls(R, 'pbox', .1); s.txt(tr, '', .1); s.txt(ta, '', .1); s.txt(e, '24', .3); s.pop(e, .3); s.cls(e, '', .3); s.pkt([188, 122], [214, 122], 'yes', 'ready', .4, .6); s.txt(ce, 'yes', 1); s.pop(ce, 1); s.txt(msg, '', .1); s.txt(foot, 'the list may be old, the button may not', 1.1); s.w(1.5); });
  } };

DG.bigpicture = PLAN([['0', 'Ask and count', 'which area? what if it is missing?', 'message-square'], ['8', 'Draw', 'many small stores, one app', 'boxes'], ['18', 'Go deep', 'area, basket, picking, wrong stock', 'layers'], ['35', 'Harder questions', 'rain, new year, medicine', 'triangle-alert'], ['42', 'Close', 'what can still go wrong', 'circle-check']]);
DG.picture = ARCH(446, 'App to area service, catalogue and orders. Orders go to stock, picking and riders. Moves feed refill', {
  app: [56, 50, 'smartphone', 'app'], area: [200, 50, 'map-pin', 'area', 'cell → store', 'mbox', 100], cat: [344, 50, 'zap', 'products', 'cache', 'chan'],
  ord: [56, 164, 'shopping-cart', 'orders', null, 'mbox'], stk: [200, 164, 'database', 'stock', 'the truth', 'chan'], ref: [344, 164, 'chart-line', 'refill'],
  pay: [56, 272, 'credit-card', 'payment'], pick: [200, 272, 'list-ordered', 'picking', null, 'mbox'], wh: [344, 272, 'building', 'warehouse'],
  rid: [200, 376, 'route', 'riders'], track: [56, 376, 'bell', 'messages'] },
  [['app', 'area', 1], ['app', 'ord', 3], ['stk', 'cat', 2], ['ord', 'stk', 4], ['ord', 'pay', 5], ['stk', 'pick'], ['pick', 'rid', 7], ['stk', 'ref', 8], ['ref', 'wh'], ['rid', 'track']], 'each store is a small world of its own');
DG.area = { h: 246, alt: 'Address to cell to store and minutes',
  draw(s) {
    const B = [s.box(8, 40, 110, 62, 'address', 'from the phone', 'pbox', { c: 1 }), s.box(145, 40, 110, 62, 'cell', 'about 150 m wide', 'chan', { c: 1 }), s.box(282, 40, 110, 62, 'store 12', '7 minutes', 'pbox on', { c: 1 })]; s.arrow('M120 71H141'); s.arrow('M257 71H278'); s.t(200, 24, 'while somebody waits', 'nm sm'); s.t(200, 146, 'every night, and when a road is closed', 'nm sm'); s.box(60, 160, 280, 44, 'driving time from stores to cells', null, 'chip', { c: 1 }); s.arrow('M200 158V106', 'ar dash').v.o = 0; s.t(200, 230, 'the hard work is done before', 'lb');
  } };
DG.reserve = { h: 236, alt: 'On the shelf splits into reserved and free',
  draw(s) {
    s.t(12, 26, 'milk, store 12', 'nm sm', 'start'); s.t(388, 26, '10 on the shelf', 'lb', 'end'); for (let i = 0; i < 10; i++) s.item('', 30 + i * 38, 56, i < 3 ? 'hot' : 'ready', 30); s.wire('M14 80V88H122V80'); s.wire('M128 80V88H388V80'); s.t(68, 108, '3 reserved', 'nm sm'); s.t(258, 108, '7 can be sold', 'nm sm'); [['order', 'reserved + 1'], ['bag is packed', 'reserved − 1, shelf − 1'], ['not paid in time', 'reserved − 1']].forEach(([a, b], i) => { const y = 144 + i * 26; s.t(168, y, a, 'lb', 'end'); s.t(184, y, b, 'mono', 'start'); }); s.t(200, 226, '', 'lb');
  } };
DG.pick = { h: 236, alt: 'Where ten minutes go',
  draw(s) {
    const P = [['order', 1, 'ready'], ['pick', 2, ''], ['pack', 1, ''], ['ride', 5, 'hot'], ['spare', 1, 'done']]; let x = 14; P.forEach(([t, m, c]) => { s.bar(x, 48, m * 37.2 - 4, 30, c); s.t(x + m * 18.6 - 2, 100, t, 'nm sm'); s.t(x + m * 18.6 - 2, 40, m + (m > 1 ? ' min' : ''), 'lb'); x += m * 37.2; }); s.wire('M52 126H200', 'ready'); s.t(210, 131, 'the rider is called here', 'lb', 'start'); s.t(200, 178, 'half of the time is the road', 'nm sm'); s.t(200, 202, 'so the place of the store', 'lb'); s.t(200, 220, 'matters more than any code', 'lb');
  } };
DG.wrong = { h: 230, alt: 'Overwriting a number loses the reason, a movement keeps it',
  draw(s) {
    [['overwrite', ['5 → 3', 'who? why?', 'nobody knows'], 'err', 100], ['write a movement', ['−2, counted, order 7', 'the sum is the stock', 'you can ask later'], 'ok', 300]].forEach(([t, L, c, x]) => { s.box(x - 94, 12, 188, 134, null, null, 'pbox ' + c); s.t(x, 38, t, 'nm sm'); L.forEach((l, i) => s.t(x, 72 + i * 26, l, i ? 'lb' : 'mono')); }); s.t(200, 182, 'the same idea as a bank account:', 'nm sm'); s.t(200, 204, 'never change history, add to it', 'nm sm');
  } };
DG.refill = { h: 220, alt: 'Target amount: sales until the next truck plus reserve, minus what is there',
  draw(s) {
    s.t(12, 28, 'milk for tomorrow', 'nm sm', 'start'); [['sold until the truck after', 120, 'ready'], ['reserve', 34, 'hot'], ['on the shelf now', 40, 'mut']].forEach(([t, v, c], i) => { const y = 44 + i * 36; s.t(190, y + 14, t, 'lb', 'end'); s.bar(200, y, v * 1.2, 18, c); s.t(206 + v * 1.2, y + 14, v, 'mono', 'start'); }); s.t(200, 172, '120 + 34 = 154, but it keeps two days: 120', 'nm sm'); s.t(200, 198, '120 − 40 = order 80', 'nm');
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
