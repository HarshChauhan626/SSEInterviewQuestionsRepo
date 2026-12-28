{
const GUIDE = {"key":"guide-lld-lru-cache"};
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
const LR = { y: 206, x: i => 96 + i * 70, head: 30, tail: 370 };
/* the map on top and the list below, newest on the left */
function mapList(s, keys, n = 4) {
  const x = i => n === 3 ? 112 + i * 88 : LR.x(i);
  const m = s.box(8, 8, 384, 72, 'map: key to node', null, 'chan'), k = {}, nd = {};
  s.wire(`M44 ${LR.y}H356`); s.item('head', LR.head, LR.y, 'idle', 44); s.item('tail', LR.tail, LR.y, 'idle', 44);
  s.slots(x(0), LR.y, n, x(1) - x(0), 46, 34);
  keys.forEach((q, i) => { k[q] = s.item(q, x(i), 56, 'ready', 34); nd[q] = s.item(q, x(i), LR.y, 'ready', 38); });
  s.t(x(0), LR.y + 40, 'newest', 'lb'); s.t(x(n - 1), LR.y + 40, 'oldest', 'lb');
  return { m, k, nd, x };
}

SC.play = {
  h: 330, alt: 'Ten requests going through a small cache, with hits, misses and evictions',
  params: [{ k: 'cap', label: 'Places in the cache', opts: [2, 3, 4], def: 3 }, { k: 'rule', label: 'Who leaves', opts: ['LRU', 'LFU'], def: 'LRU' }],
  build(s) {
    const R = [...'ABCADABEAC'], cap = s.p.cap, lfu = s.p.rule === 'LFU', X = i => 200 + (i - (cap - 1) / 2) * 72, rx = i => 30 + i * 37.8;
    s.t(8, 20, 'requests', 'nm', 'start'); const req = R.map((r, i) => s.item(r, rx(i), 46, 'ready', 28));
    s.box(X(0) - 40, 98, (cap - 1) * 72 + 80, 84, null, null, 'chan'); s.slots(X(0), 146, cap, 72, 54, 36); s.t(X(0) - 30, 116, lfu ? 'most used' : 'newest', 'lb', 'start'); s.t(X(cap - 1) + 30, 116, 'next out', 'lb', 'end');
    s.t(8, 222, 'evicted', 'nm', 'start'); const h = s.t(100, 300, '0', 'huge'), m = s.t(300, 300, '0', 'huge'); s.t(100, 322, 'hits', 'lb'); s.t(300, 322, 'misses', 'lb');
    let row = [], hits = 0, miss = 0, out = 0; const uses = {}, obj = {}, last = {}; let tick = 0;
    const op = (i, t) => {
      const q = R[i]; s.cls(req[i], 'run', t); s.pop(req[i], t);
      if (row.includes(q)) { s.txt(h, ++hits, t + .45); s.cls(obj[q], 'val', t + .1); s.cls(obj[q], 'ready', t + .85); }
      else {
        s.txt(m, ++miss, t + .45);
        if (row.length === cap) { const v = row.pop(); s.cls(obj[v], 'err', t + .1); s.mv(obj[v], 40 + out++ * 52, 244, .35, t + .15); s.cls(obj[v], 'idle', t + .6); delete uses[v]; }
        const o = s.item(q, rx(i), 46, 'run', 46); s.hide(o); s.fade(o, 1, .05, t + .2); s.cls(o, 'ready', t + .85); obj[q] = o;
      }
      uses[q] = (uses[q] || 0) + 1; last[q] = ++tick; row = [q, ...row.filter(z => z !== q)]; if (lfu) row.sort((a, b) => uses[b] - uses[a] || last[b] - last[a]);
      if (lfu) s.txt(obj[q], `${q} ×${uses[q]}`, t + .3); row.forEach((z, j) => s.mv(obj[z], X(j), 146, .4, t + .3)); s.cls(req[i], 'idle', t + .85);
    };
    s.step(`Ten requests come in for five different keys. The cache has room for ${cap}.`, null, () => { req.forEach((o, i) => s.pop(o, i * .06)); s.w(.9); });
    s.step(lfu ? 'LFU counts how often each key was used. The key with the fewest uses stands at the right end and leaves first.' : 'LRU puts every key that is used at the left end. The one at the right end was not used for the longest time, so it leaves first.', null, () => { for (let i = 0; i < 5; i++) op(i, i * .95); s.w(4.85); });
    s.step('A hit costs almost nothing. A miss means a slow trip to the database, and maybe an eviction.', null, () => { for (let i = 5; i < 10; i++) op(i, (i - 5) * .95); s.w(4.85); });
    s.step(`${hits} of 10 were hits. ${cap === 4 ? 'More room helps, but memory costs money.' : 'Try more places, or the other rule, and compare.'}`, null, () => { s.pop(h); s.pop(m, .2); s.w(.6); });
  }
};

SC.choice = {
  h: 336, alt: 'Three data structures doing the same job: a map alone, a slice, and a map with a linked list',
  build(s) {
    const K = [...'ABCDEFGH'], x = i => 32 + i * 48, y = 176; const a = s.box(8, 10, 122, 48, 'map only', null, 'pbox', { c: 1 }), b = s.box(139, 10, 122, 48, 'map + slice', null, 'pbox', { c: 1 }), c = s.box(270, 10, 122, 48, 'map + list', null, 'pbox', { c: 1 });
    const it = K.map((k, i) => s.item(k, x(i), y, 'ready', 36)), foot = s.t(200, 316, '', 'big'), work = s.t(200, 268, '', 'huge'), wl = s.t(200, 288, '', 'lb'), links = s.wire(`M32 ${y}H368`); s.hide(links); s.t(32, y + 38, 'newest', 'lb'); s.t(368, y + 38, 'oldest', 'lb');
    s.step('Two jobs must both be fast: find a key, and know which key is oldest. Try the simplest idea first.', null, () => { it.forEach((o, i) => s.pop(o, i * .06)); s.w(.9); });
    s.step('A map finds any key at once. But it has no order, so to evict you must look at the age of every single key.', null, () => { s.cls(a, 'pbox on'); it.forEach((o, i) => { s.cls(o, 'hot', i * .16); s.pop(o, i * .16); }); s.count(work, 0, 8, 1.3, 0, v => Math.round(v)); s.txt(wl, 'keys looked at'); s.txt(foot, 'evict is slow'); s.w(1.6); });
    s.step('A slice keeps the order. Now use G: it goes to the front, and the six keys before it all move one place.', null, () => { s.cls(a, 'pbox err'); s.cls(b, 'pbox on'); it.forEach(o => s.cls(o, 'ready')); s.cls(it[6], 'run'); s.mv(it[6], null, y - 44, .3); s.mv(it[6], x(0), y - 44, .5, .3); for (let i = 5; i >= 0; i--) { s.mv(it[i], x(i + 1), y, .22, .5 + (5 - i) * .14); s.cls(it[i], 'hot', .5 + (5 - i) * .14); } s.mv(it[6], x(0), y, .3, 1.6); s.count(work, 0, 6, .9, .5, v => Math.round(v)); s.txt(wl, 'keys moved'); s.txt(foot, 'every use is slow'); s.w(2); });
    s.step('In a linked list each key knows its two neighbours. Use H: it steps out and goes to the front. No other key moves.', null, () => { s.cls(b, 'pbox err'); s.cls(c, 'pbox on'); s.fade(links, 1, .2); it.forEach(o => s.cls(o, 'ready')); s.cls(it[7], 'run'); s.mv(it[7], null, y - 44, .35, .2); s.mv(it[7], x(0) - 0, y - 44, .6, .6); s.count(work, 6, 0, .4, .3, v => Math.round(v)); s.txt(foot, 'only a few links change'); s.w(1.4); });
    s.step('The map jumps straight to the node, the list keeps the order. Together, every operation takes the same short time.', null, () => { s.cls(c, 'pbox ok'); s.cls(it[7], 'done'); [6, 0, 1, 2, 3, 4, 5].forEach((k, j) => s.mv(it[k], x(j + 1), y, .5)); s.mv(it[7], x(0), y, .4, .15); s.txt(foot, 'find, move, evict: all O(1)'); s.pop(foot); s.w(.8); });
  }
};

SC.get = {
  h: 322, alt: 'Get finds the node through the map and moves it to the front of the list',
  build(s) {
    const { m, k, nd, x } = mapList(s, [...'ABCD']), y = LR.y, foot = s.t(200, 300, '', 'big');
    s.step('`Get("C")`. The map holds a pointer to the node of C. One lookup and we are there, however big the cache is.', 'c.items[key]', () => { s.cls(k.C, 'run'); s.pop(k.C); s.flow([[x(2), 72], [x(2), y - 16]], '', 'val', .6, .3); s.cls(nd.C, 'run', .9); s.pop(nd.C, .9); s.w(1.3); });
    s.step('First take C out of the list. Its neighbours B and D now point at each other.', 'c.unlink(n)', () => { s.mv(nd.C, null, y - 56, .5); s.mv(nd.D, x(2), y, .5, .4); s.txt(foot, 'unlink'); s.w(1.1); });
    s.step('Then put it right behind `head`. That place means: used just now.', 'c.pushFront(n)', () => { s.mv(nd.C, x(0), y - 56, .5); s.mv(nd.D, x(3), y, .4, .3); s.mv(nd.B, x(2), y, .4, .3); s.mv(nd.A, x(1), y, .4, .3); s.mv(nd.C, x(0), y, .3, .75); s.txt(foot, 'push to the front'); s.w(1.2); });
    s.step('Return the value. Notice that this "read" changed the list. Remember it for the question about locks.', 'return n.value', () => { s.cls(nd.C, 'done'); s.cls(k.C, 'ready'); s.pop(nd.C); s.txt(foot, 'found: value, true'); s.w(.7); });
    s.step('`Get("X")`. The map has no such key. Return the zero value and `false`. The list stays as it is.', 'return zero, false', () => { s.cls(nd.C, 'ready'); const q = s.item('X', 200, 118, 'err', 34); s.hide(q); s.fade(q, 1, .2); s.mv(q, 200, 88, .4, .2); s.cls(m, 'chan err', .5); s.shake(m, .5); s.fade(q, 0, .3, 1); s.cls(m, 'chan', 1.3); s.txt(foot, 'not found: zero, false', .5); s.w(1.4); });
  }
};

SC.put = {
  h: 322, alt: 'Put replaces a value, or evicts the oldest node when the cache is full',
  build(s) {
    const { m, k, nd, x } = mapList(s, [...'ABC'], 3), y = LR.y, foot = s.t(200, 300, '', 'big');
    s.step('The cache has room for 3 and is full. `Put("B", 9)`: B exists, so only its value changes and it moves to the front.', ['n.value = value', 'c.items[key]; ok'], () => { s.cls(nd.B, 'run'); s.cls(k.B, 'run'); s.mv(nd.B, null, y - 56, .35, .3); s.mv(nd.B, x(0), y - 56, .35, .7); s.mv(nd.A, x(1), y, .4, .7); s.mv(nd.B, x(0), y, .3, 1.1); s.txt(foot, 'update: nobody leaves', .4); s.w(1.5); });
    s.step('`Put("D", 4)`: D is new and there is no room. The victim is the node before `tail`. That is C.', ['len(c.items) == c.capacity', 'c.tail.prev'], () => { s.cls(nd.B, 'ready'); s.cls(k.B, 'ready'); s.cls(m, 'chan warn'); s.cls(nd.C, 'hot', .3); s.pop(nd.C, .3); s.txt(foot, 'full: C is the oldest', .3); s.w(.9); });
    s.step('C leaves the list. It must also leave the map, and for that we need its key. That is why the node stores the key.', ['c.unlink(oldest)', 'delete(c.items, oldest.key)'], () => { s.cls(nd.C, 'err'); s.mv(nd.C, null, y + 62, .5); s.fade(nd.C, 0, .3, .6); s.cls(k.C, 'err', .5); s.pop(k.C, .5); s.fade(k.C, 0, .3, .9); s.cls(m, 'chan', 1.1); s.txt(foot, 'gone from both places', .6); s.w(1.3); });
    s.step('Now D goes into the map and to the front of the list. A and B move one place towards the exit.', ['c.items[key] = n', 'n := &node'], () => { const a = s.item('D', x(2), 56, 'run', 34), b = s.item('D', x(2), 118, 'run', 38); s.hide([a, b]); s.fade(a, 1, .2); s.pop(a); s.fade(b, 1, .2, .3); s.mv(nd.A, x(2), y, .4, .5); s.mv(nd.B, x(1), y, .4, .5); s.mv(b, x(0), y - 40, .4, .5); s.mv(b, x(0), y, .3, .95); s.txt(foot, 'still 3 entries', .8); s.w(1.4); });
  }
};

SC.links = {
  h: 330, alt: 'The four pointers around a node while it is taken out and put to the front',
  build(s) {
    const X = [62, 200, 338], y = 122, n = ['A', 'B', 'C'].map((t, i) => s.box(X[i] - 34, y - 24, 68, 48, t, null, i === 1 ? 'pbox on' : 'pbox', { c: 1 })), foot = s.t(200, 306, '', 'big');
    const f = [s.arrow('M98 114H162'), s.arrow('M236 114H300')], b = [s.arrow('M164 132H100'), s.arrow('M302 132H238')]; s.t(130, 104, 'next', 'lb'); const l2 = s.t(268, 104, 'next', 'lb'), l3 = s.t(130, 152, 'prev', 'lb'), l4 = s.t(268, 152, 'prev', 'lb');
    const over = s.arrow('M76 96C100 30 300 30 324 94', 'ar on'), under = s.arrow('M324 148C300 214 100 214 76 150', 'ar on'); s.hide([over, under]); const c1 = s.item('1', 200, 42, 'val', 24), c2 = s.item('2', 200, 200, 'val', 24); s.hide([c1, c2]);
    s.step('Three nodes in a row. Each one knows the next and the one before. We want to take B out.', null, () => { n.forEach((q, i) => s.pop(q, i * .15)); s.w(.8); });
    s.step('One: the node before B now points to the node after B.', 'n.prev.next = n.next', () => { s.fade(over, 1, .3); s.fade(c1, 1, .3); s.fade(f[0], .15, .3); s.txt(foot, 'A.next = C'); s.w(.7); });
    s.step('Two: the node after B points back to the node before B. Nobody points at B any more, so it is out.', 'n.next.prev = n.prev', () => { s.fade(under, 1, .3); s.fade(c2, 1, .3); s.fade(b[1], .15, .3); s.cls(n[1], 'pbox', .4); s.txt(foot, 'C.prev = A'); s.w(.8); });
    s.step('What if B were the first or the last? With empty end nodes there is always a neighbour, so the same two lines work.', null, () => { s.cls(n[0], 'chip on'); s.cls(n[2], 'chip on'); s.txt(n[0].t, 'head'); s.txt(n[2].t, 'tail'); s.pop(n[0]); s.pop(n[2], .2); s.txt(foot, 'no nil checks at all'); s.w(.8); });
    s.step('Putting B back behind `head` takes four pointers: two in B itself, then the old first node, then `head`. Set B first.', ['n.prev, n.next = c.head', 'c.head.next.prev = n', 'c.head.next = n'], () => { s.fade([over, under, c1, c2], 0, .25); [b[0], f[1], b[1], f[0]].forEach((w, i) => { s.fade(w, 1, .2, .3 + i * .35); s.cls(w, 'ar on', .3 + i * .35); }); s.cls(n[1], 'pbox ok', 1.7); s.txt(foot, 'B first, then its neighbours'); s.w(1.9); });
  }
};

SC.lock = {
  h: 344, alt: 'Two goroutines change the list at the same time, then a mutex lets them in one by one',
  build(s) {
    const g = [90, 310].map((x, i) => s.box(x - 78, 10, 156, 66, 'goroutine ' + (i + 1), i ? 'Get("C")' : 'Get("B")', 'mbox')), y = 206, x = i => 80 + i * 80;
    const room = s.box(8, 136, 384, 112, 'the list', null, 'chan'), foot = s.t(200, 326, '', 'big'); s.over(s.wire(`M${x(0)} ${y}H${x(3)}`)); const n = [...'ABCD'].map((q, i) => s.item(q, x(i), y, 'ready', 40)), lk = s.box(150, 88, 100, 36, 'mutex', null, 'chip', { c: 1 }); s.hide(lk);
    const down = (i, d, at) => s.flow([[i ? 310 : 90, 76], [x(i + 1), y - 16]], '', 'hot', d, at);
    s.step('`Get` looks like a read. But we just saw that it moves a node, so it writes to the list.', null, () => { s.pop(g[0]); s.pop(g[1], .2); s.w(.7); });
    s.step('Both run at the same moment. B sets the link from A to C, while C is being taken out. B and C are neighbours, so their pointer changes mix.', null, () => { down(0, .5, 0); down(1, .5, .05); s.cls(n[1], 'hot', .5); s.cls(n[2], 'hot', .5); s.mv(n[1], null, y - 28, .3, .5); s.mv(n[2], null, y + 22, .3, .5); s.w(1); });
    s.step('Now A points to a node that is no longer in the list. Entries get lost, or the program crashes in the map.', null, () => { s.cls(room, 'chan err'); s.cls(n[2], 'err'); s.shake(n[2]); s.txt(foot, 'broken list'); s.w(.8); });
    s.step('A read lock does not help. `RWMutex` lets all readers in together, and here every reader also writes.', null, () => { s.txt(foot, 'RLock would be a bug here'); s.pop(foot); s.w(.6); });
    s.step('A plain `Mutex` lets one in at a time. Goroutine 2 waits until goroutine 1 is done.', ['c.mu.Lock()', 'defer c.mu.Unlock()'], () => { s.fade(lk, 1, .2); s.cls(room, 'chan'); s.cls([n[1], n[2]], 'ready'); s.mv(n[1], x(1), y, .3); s.mv(n[2], x(2), y, .3); s.cls(g[0], 'mbox on', .5); s.cls(g[1], 'mbox warn', .5); s.cls(lk, 'chip on', .5); s.txt(g[1].s, 'waits', .5); s.cls(n[1], 'run', .9); s.mv(n[1], x(0), y, .4, 1); s.mv(n[0], x(1), y, .4, 1); s.cls(n[1], 'ready', 1.5); s.cls(g[0], 'mbox ok', 1.6); s.txt(g[0].s, 'done', 1.6); s.txt(foot, 'one at a time', .5); s.w(1.8); });
    s.step('Then it is the turn of goroutine 2. The time under the lock is tiny: one map lookup and a few pointers.', 'c.policy.Touch(key)', () => { s.cls(g[1], 'mbox on'); s.txt(g[1].s, 'Get("C")'); s.cls(n[2], 'run', .2); s.mv(n[2], x(0), y, .4, .4); s.mv(n[1], x(1), y, .4, .4); s.mv(n[0], x(2), y, .4, .4); s.cls(g[1], 'mbox ok', 1); s.cls(n[2], 'done', 1); s.cls(lk, 'chip', 1); s.txt(foot, 'correct, and still fast', .9); s.w(1.3); });
  }
};

SC.policy = {
  h: 340, alt: 'A cache with a socket for the eviction policy. LRU and LFU plug into it',
  build(s) {
    const c = s.box(12, 40, 156, 176, 'Cache', 'map, lock, values', 'pbox'), it = ['A', 'B', 'C'].map((k, i) => s.item(k, 44 + i * 44, 112, 'ready', 34)); s.t(200, 24, '', 'lb');
    const sock = s.box(236, 40, 152, 176, 'Policy', 'who has to leave?', 'room'), p1 = s.box(248, 104, 128, 48, 'LRU', 'newest first', 'mbox', { c: 1 }), p2 = s.box(248, 104, 128, 48, 'LFU', 'counts uses', 'mbox', { c: 1 }), p3 = s.box(248, 104, 128, 48, 'your own', 'three methods', 'mbox', { c: 1 }), foot = s.t(200, 322, '', 'big'); s.hide([p2, p3]);
    s.wire('M168 130H236', 'dash'); const m = s.t(202, 252, '', 'mono');
    s.step('The interviewer asks for LFU as well. Do not copy the class. Ask what really changes: only the choice of who leaves.', null, () => { s.pop(sock); s.w(.6); });
    s.step('So the cache keeps the map, the lock and the values. It tells the policy when a key was used.', 'Touch(key K)', () => { s.cls(it[1], 'run'); s.txt(m, 'Touch("B")'); s.flow([[168, 130], [248, 130]], 'B', 'val', .7, .2); s.pop(p1, .9); s.cls(it[1], 'ready', 1.1); s.w(1.4); });
    s.step('When it is full, it asks for a victim. The policy names one key. How it found it is its own business.', ['Evict() (K, bool)', 'c.policy.Evict()'], () => { s.txt(m, 'Evict()  →  "A"'); s.flow([[168, 130], [248, 130]], '?', 'ready', .5); s.pop(p1, .5); s.flow([[248, 130], [168, 130]], 'A', 'hot', .5, .7); s.cls(it[0], 'err', 1.3); s.fade(it[0], 0, .3, 1.5); s.w(1.9); });
    s.step('To get LFU, plug in another policy. Not one line of the cache changes, and its tests still pass.', null, () => { s.txt(m, 'New(cfg, NewLFUPolicy())'); s.fade(p1, 0, .2); s.mv(p1, null, 60, .4); s.fade(p2, 1, .3, .3); s.pop(p2, .5); s.cls(sock, 'room', 0); s.txt(foot, 'open for new rules, closed for edits', .5); s.w(1); });
    s.step('The same socket takes FIFO, random or a rule of your own. This is the strategy pattern.', 'type Policy', () => { s.fade(p2, 0, .2); s.fade(p3, 1, .3, .2); s.pop(p3, .4); s.txt(m, ''); s.txt(foot, 'strategy pattern'); s.pop(foot, .2); s.w(.9); });
  }
};

SC.lfu = {
  h: 336, alt: 'Keys sorted into buckets by how often they were used',
  build(s) {
    const X = i => 74 + i * 126, bx = [0, 1, 2].map(i => s.box(X(i) - 56, 60, 112, 186, ['1 use', '2 uses', '3 uses'][i], null, 'chan')), foot = s.t(200, 318, '', 'big'), pos = (b, r) => [X(b), 112 + r * 34];
    const A = s.item('A', ...pos(2, 0), 'ready', 44), B = s.item('B', ...pos(0, 0), 'ready', 44), C = s.item('C', ...pos(0, 1), 'ready', 44), min = s.tok('min', X(0), 32, 'vio', 17); s.t(18, 266, 'last in the row leaves first', 'lb', 'start');
    s.step('Each bucket holds the keys with the same number of uses, newest on top. `min` marks the lowest bucket that is not empty.', 'min', () => { s.pop(min); bx.forEach((b, i) => s.pop(b, .1 + i * .1)); s.w(.8); });
    s.step('B is used. It leaves bucket 1 and goes to the top of bucket 2. No sorting, no searching.', ['p.leave(key, n)', 'p.join(key, n+1)'], () => { s.cls(B, 'run'); s.via(B, [[X(0) + 63, 100], pos(1, 0)], .4); s.mv(C, ...pos(0, 0), .3, .5); s.cls(B, 'ready', 1); s.txt(foot, 'B: 1 use → 2 uses', .5); s.w(1.2); });
    s.step('C is used too. Bucket 1 is now empty and `min` pointed to it, so `min` goes up by one.', 'p.min = n + 1', () => { s.cls(C, 'run'); s.mv(B, ...pos(1, 1), .3); s.via(C, [[X(0) + 63, 100], pos(1, 0)], .4); s.cls(C, 'ready', .9); s.mv(min, X(1), 32, .4, .9); s.pop(min, 1.35); s.txt(foot, 'min is 2', 1); s.w(1.6); });
    s.step('A new key D needs room. Look in the bucket at `min` and take the last one: B. It has few uses, and it is older than C.', null, () => { s.cls(B, 'err'); s.pop(B); s.mv(B, null, 290, .5, .4); s.fade(B, 0, .3, .8); s.txt(foot, 'B leaves', .4); s.w(1.2); });
    s.step('D starts with one use. So `min` always goes back to 1 when a new key comes in.', 'p.min = 1', () => { const D = s.item('D', 20, 32, 'run', 44); s.hide(D); s.fade(D, 1, .1); s.mv(D, ...pos(0, 0), .5, .1); s.cls(D, 'ready', .9); s.mv(min, X(0), 32, .4, .5); s.pop(min, .95); s.txt(foot, 'min is 1 again', .7); s.w(1.3); });
  }
};

SC.ttl = {
  h: 330, alt: 'Entries with a time to live. One is removed when it is read, others by a sweep',
  build(s) {
    const y = i => 74 + i * 52, L = [120, 70, 200, 95], K = [...'ABCD'], foot = s.t(200, 312, '', 'big'); s.t(8, 28, 'key', 'lb', 'start'); s.t(70, 28, 'time left', 'lb', 'start'); const clock = s.t(392, 28, '0 s', 'val', 'end');
    const it = K.map((k, i) => s.item(k, 32, y(i), 'ready', 36)), b = K.map((k, i) => s.bar(70, y(i) - 5, L[i], 10, 'ready', 0)), st = K.map((k, i) => s.t(392, y(i) + 5, '', 'lb', 'end'));
    const go = (from, to, d, at = 0) => { b.forEach((q, i) => { const a = Math.max(0, L[i] - from), z = Math.max(0, L[i] - to); if (a > 0) s.wd(q, z, z > 0 ? d : d * a / (to - from), at); }); s.count(clock, from / 2, to / 2, d, at, v => Math.round(v) + ' s'); };
    s.step('Every entry gets an end time when it is written. The bars show how long each one still counts.', null, () => { go(0, 40, 1.2, .2); s.w(1.5); });
    s.step('B has run out. Nothing happens at that moment: no timer rings. B just sits in memory.', null, () => { go(40, 80, 1.2); s.cls(it[1], 'hot', 1); s.txt(st[1], 'expired, still here', 1); s.txt(foot, 'no timer per key', 1); s.w(1.4); });
    s.step('`Get("B")` checks the end time first. It is over, so the entry is removed and the caller gets a miss.', ['func (c *Cache[K, V]) expired', 'Before(e.expires)'], () => { s.cls(it[1], 'err'); s.shake(it[1]); s.txt(st[1], 'removed: miss', .4); s.fade(it[1], .15, .3, .6); s.txt(foot, 'clean up when read', .4); s.w(1); });
    s.step('But A and D have also run out, and nobody asks for them. They would hold memory for ever.', null, () => { go(80, 130, 1.1); s.cls([it[0], it[3]], 'hot', 1.1); s.txt([st[0]][0], 'expired, still here', 1.1); s.txt(st[3], 'expired, still here', 1.1); s.txt(foot, 'memory is wasted', 1.1); s.w(1.4); });
    s.step('So a small background job sweeps now and then. Reading keeps the answers right, the sweep keeps memory small.', ['func (c *Cache[K, V]) Sweep', 'c.remove(key)'], () => { const w = s.drawable(s.arrow('M58 48V252', 'on'), 0); s.draw1(w, 1, .7); [0, 3].forEach((i, j) => { s.cls(it[i], 'err', .3 + j * .4); s.fade(it[i], .15, .3, .6 + j * .4); s.txt(st[i], 'swept', .6 + j * .4); }); s.cls(it[2], 'done', 1.1); s.txt(foot, 'lazy check + sweep', 1); s.w(1.5); });
  }
};

SC.shards = {
  h: 352, alt: 'Eight goroutines at one lock, then at four locks',
  params: [{ k: 'n', label: 'Shards', opts: [1, 2, 4], def: 4 }],
  build(s) {
    const N = 8, n = s.p.n, w = (384 - (n - 1) * 8) / n, cx = i => 8 + i * (w + 8) + w / 2, H = [2, 0, 3, 1, 0, 2, 1, 3], foot = s.t(200, 334, '', 'big'), time = s.t(392, 26, '', 'val', 'end'); s.t(8, 26, 'goroutines', 'nm', 'start');
    const r = H.map((_, i) => s.tok(i + 1, 34 + i * 47.4, 58, 'ready', 15)), sh = Array.from({ length: n }, (_, i) => s.box(cx(i) - w / 2, 158, w, 78, n > 2 ? 'S' + (i + 1) : 'shard ' + (i + 1), null, 'chan')); sh.forEach((b, i) => s.icon(cx(i) + w / 2 - 17, 176, 'lock', 18));
    s.t(8, 262, 'done', 'nm', 'start');
    s.step(n === 1 ? 'One cache, one lock. Eight goroutines want in at the same time.' : `The cache is cut into ${n} smaller caches. Each has its own lock, its own map and its own list.`, n === 1 ? null : 'shards []*Cache', () => { r.forEach((o, i) => s.pop(o, i * .05)); s.w(.8); });
    s.step(n === 1 ? 'Every key goes to the same place.' : 'The hash of the key says which shard it belongs to. The same key always goes to the same shard.', 'h%uint64(len(s.shards))', () => { H.forEach((h, i) => { const k = h % n, before = H.slice(0, i).filter(q => q % n === k).length; s.mv(r[i], cx(k) + (n === 4 ? (before - .5) * 38 : n === 2 ? (before - 1.5) * 38 : (before - 3.5) * 42), 120, .5, i * .06); }); s.txt(foot, 'hash(key) % ' + n, .5); s.w(1.2); });
    let end = 0;
    s.step(n === 1 ? 'They go through one after the other. More CPU cores would not help.' : 'Goroutines on different shards no longer wait for each other. Only those on the same shard still do.', null, () => { const free = Array(n).fill(0); let d = 0; H.map((h, i) => { const k = h % n, t = free[k]; free[k] += .6; return { i, k, t }; }).sort((a, b) => a.t - b.t || a.k - b.k).forEach(({ i, k, t }) => { s.mv(r[i], cx(k), 210, .2, t); s.cls(r[i], 'run', t); s.cls(sh[k], 'chan on', t); s.mv(r[i], 34 + d++ * 47.4, 290, .3, t + .4 + .01 * k); s.cls(r[i], 'done', t + .4); s.cls(sh[k], 'chan', t + .45); end = Math.max(end, t + .8); }); s.count(time, 0, free.reduce((a, b) => Math.max(a, b)) / .6, end - .3, 0, v => Math.round(v) + (Math.round(v) === 1 ? ' round' : ' rounds')); s.w(end + .1); });
    s.step(n === 1 ? 'Eight rounds for eight requests. Try 4 shards.' : 'The price: each shard evicts on its own. The key that leaves is the oldest of its shard, not of the whole cache.', null, () => { s.txt(foot, n === 1 ? '8 rounds' : 'faster, but only roughly LRU'); s.pop(foot); s.w(.6); });
  }
};

const L2 = (s, x, y, a, b, an = 'middle') => { s.t(x, y, a, 'lb', an); if (b) s.t(x, y + 16, b, 'lb', an); };

DG.bigpicture = { h: 420, alt: 'The 45 minutes of the interview: ask, decide, write, extend, close',
  draw(s) {
    s.wire('M40 34V392', 'pipe'); [['0', 'Ask', 'size, speed, threads, expiry', 'message-square', ''], ['5', 'Decide', 'map + linked list, and why', 'scale', ''], ['12', 'Write', 'Get, Put, two helpers, two tests', 'code', ' on'], ['27', 'Extend', 'lock, LFU, expiry, shards', 'layers', ''], ['42', 'Close', 'say what you would do next', 'circle-check', '']].forEach(([m, a, b, i, c], k) => { const y = 44 + k * 82; s.tok(m, 40, y, k === 2 ? 'run' : 'ready', 20); s.box(80, y - 30, 312, 60, null, null, 'pbox' + c); s.icon(108, y, i, 24); s.t(136, y - 4, a, 'nm', 'start'); s.t(136, y + 15, b, 'lb', 'start'); });
  } };

DG.choice = { h: 270, alt: 'Costs of finding, moving and evicting for three designs',
  draw(s) {
    ['find', 'mark used', 'evict'].forEach((t, i) => s.t(176 + i * 84, 24, t, 'nm sm')); [['map only', 'O(1)', 'O(1)', 'O(n)', ''], ['map + slice', 'O(1)', 'O(n)', 'O(1)', ''], ['map + list', 'O(1)', 'O(1)', 'O(1)', ' ok']].forEach(([a, ...r], k) => { const y = 64 + k * 62; s.box(8, y - 25, 384, 50, null, null, 'pbox' + r[3]); s.t(20, y + 5, a, 'nm sm', 'start'); r.slice(0, 3).forEach((v, i) => s.item(v, 176 + i * 84, y, v === 'O(n)' ? 'err' : 'done', 52)); });
    s.t(200, 246, 'one slow column is enough to lose', 'nm sm');
  } };

DG.get = { h: 262, alt: 'A pile of files on a desk: the one you use goes on top',
  draw(s) {
    const pile = (x, L, t, hot) => { s.t(x, 26, t, 'nm sm'); L.forEach((l, i) => s.box(x - 58, 44 + i * 36, 116, 30, l, null, l === hot ? 'pbox on' : 'pbox', { c: 1, r: 6 })); }; pile(80, ['rent', 'bank', 'tax', 'school'], 'before', 'tax'); pile(320, ['tax', 'rent', 'bank', 'school'], 'after', 'tax'); s.arrow('M150 110H250', 'ar on'); s.t(200, 98, 'use "tax"', 'nm sm');
    s.t(80, 206, 'bottom: not used', 'lb'); s.t(320, 206, 'still at the bottom', 'lb'); s.t(200, 246, 'the order on the desk is the memory of use', 'nm sm');
  } };

DG.put = { h: 300, alt: 'Decision path of Put: does the key exist, is the cache full',
  draw(s) {
    s.box(120, 10, 160, 40, 'Put(key, value)', null, 'chip', { c: 1 }); s.arrow('M200 50V74'); s.box(120, 78, 160, 44, 'key exists?', null, 'mbox', { c: 1 }); s.arrow('M120 100H92'); s.t(106, 90, 'yes', 'lb'); s.box(8, 70, 82, 60, 'replace', 'to front', 'pbox', { c: 1 });
    s.arrow('M200 122V150'); s.t(212, 142, 'no', 'lb', 'start'); s.box(120, 154, 160, 44, 'cache full?', null, 'mbox', { c: 1 }); s.arrow('M280 176H306'); s.t(293, 166, 'yes', 'lb'); s.box(310, 146, 82, 60, 'evict', 'the oldest', 'pbox warn', { c: 1 }); s.arrow('M200 198V228'); s.t(212, 218, 'no', 'lb', 'start'); s.arrow('M351 206V250H284'); s.box(120, 232, 160, 44, 'new node', 'map and front', 'pbox ok', { c: 1 }); s.t(60, 250, 'three endings,', 'lb'); s.t(60, 266, 'three tests', 'lb');
  } };

DG.links = { h: 250, alt: 'Without end nodes there are four cases, with end nodes only one',
  draw(s) {
    s.t(100, 24, 'without end nodes', 'nm sm'); s.t(300, 24, 'with end nodes', 'nm sm'); ['first?', 'last?', 'the only one?', 'in the middle?'].forEach((t, i) => s.box(20, 42 + i * 40, 160, 32, 'is it ' + t, null, 'pbox warn', { c: 1, r: 8 })); s.wire('M200 14V206', 'dash');
    s.item('head', 236, 78, 'idle', 44); s.item('B', 300, 78, 'val', 34); s.item('tail', 364, 78, 'idle', 44); s.arrow('M258 78H279'); s.arrow('M317 78H338'); s.box(220, 118, 160, 72, 'always the same', 'two lines', 'pbox ok', { c: 1 }); s.t(200, 236, 'fewer cases, fewer bugs while you talk', 'nm sm');
  } };

DG.lock = { h: 246, alt: 'What each operation touches: map, list and values',
  draw(s) {
    ['map', 'list'].forEach((t, i) => s.t(230 + i * 100, 26, t, 'nm sm')); [['Get, normal map', 'reads', '', ''], ['Get, LRU', 'reads', 'writes', ' on'], ['Put, LRU', 'writes', 'writes', '']].forEach(([a, b, c, k], i) => { const y = 62 + i * 54; s.box(8, y - 22, 384, 44, null, null, 'pbox' + k); s.t(20, y + 5, a, 'nm sm', 'start'); [b, c].forEach((v, j) => v && s.item(v, 230 + j * 100, y, v === 'writes' ? 'hot' : 'ready', 62)); });
    s.t(200, 230, 'an LRU read is a write in disguise', 'nm sm');
  } };

DG.policy = { h: 262, alt: 'One class full of ifs, against a cache that asks a policy',
  draw(s) {
    s.t(100, 24, 'what to avoid', 'nm sm'); s.box(12, 38, 176, 164, 'Cache', null, 'pbox err'); ['if kind == "lru"', 'if kind == "lfu"', 'if kind == "fifo"'].forEach((t, i) => s.t(26, 92 + i * 34, t, 'mono', 'start')); s.wire('M200 14V212', 'dash'); s.t(300, 24, 'what to build', 'nm sm');
    s.box(214, 38, 174, 50, 'Cache', 'asks', 'pbox ok', { c: 1 }); s.arrow('M301 88V112', 'ar on'); s.box(214, 116, 174, 38, 'Policy', null, 'room', { c: 1 }); ['LRU', 'LFU', 'FIFO'].forEach((t, i) => { s.arrow(`M${243 + i * 58} 176V156`); s.item(t, 243 + i * 58, 190, 'vio', 50); });
    s.t(100, 226, 'every rule edits this class', 'lb'); s.t(300, 226, 'every rule is a new file', 'lb'); s.t(200, 254, 'separate what changes from what stays', 'nm sm');
  } };

DG.lfu = { h: 270, alt: 'The same history gives two different victims under LRU and LFU',
  draw(s) {
    s.t(200, 24, 'history: A A A A B C', 'mono'); s.t(200, 44, 'now D comes, and there is room for 3', 'lb'); [['LRU', 'who is oldest?', 'A', 100], ['LFU', 'who is used least?', 'B', 300]].forEach(([a, b, v, x]) => { s.box(x - 90, 62, 180, 148, a, b, 'pbox'); ['A', 'B', 'C'].forEach((k, i) => s.item(k, x - 50 + i * 50, 132, k === v ? 'err' : 'ready', 38)); ['4 uses', '1 use', '1 use'].forEach((t, i) => s.t(x - 50 + i * 50, 162, t, 'lb')); s.t(x, 194, `${v} leaves`, 'nm sm'); });
    s.t(200, 238, 'LRU throws out the favourite of the day.', 'nm sm'); s.t(200, 258, 'LFU may keep a favourite of last month.', 'nm sm');
  } };

DG.ttl = { h: 236, alt: 'Two ways to remove expired entries and what each is good for',
  draw(s) {
    [['on read', 'check the end time', ['answers are right', 'costs nothing extra'], 'unread keys stay', 100], ['sweep', 'a job now and then', ['memory gets free', 'also for unread keys'], 'holds the lock a while', 300]].forEach(([a, b, g, n, x]) => { s.box(x - 92, 12, 184, 172, a, b, 'pbox'); g.forEach((t, i) => { s.icon(x - 74, 78 + i * 28, 'circle-check', 16); s.t(x - 60, 83 + i * 28, t, 'lb', 'start'); }); s.icon(x - 74, 150, 'triangle-alert', 16); s.t(x - 60, 155, n, 'lb', 'start'); });
    s.t(200, 218, 'use both: they cover each other', 'nm sm');
  } };

DG.shards = { h: 250, alt: 'Three steps from one lock to shards, with the reason to go to the next step',
  draw(s) {
    [['one mutex', 'start here', 'pbox ok'], ['shards', 'if the lock is hot', 'pbox'], ['a ready library', 'if you ship it', 'pbox']].forEach(([a, b, c], i) => { s.box(8 + i * 132, 60 - 0, 120, 70, a, b, c, { c: 1 }); if (i) s.arrow(`M${i * 132 - 2} 95H${4 + i * 132}`, 'ar on'); }); s.t(68, 40, 'step 1', 'lb'); s.t(200, 40, 'step 2', 'lb'); s.t(332, 40, 'step 3', 'lb');
    s.t(200, 166, 'before you go to the next step,', 'nm sm'); s.t(200, 186, 'measure that the lock is really the problem', 'nm sm'); s.t(200, 230, 'say this sentence in the interview', 'lb');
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
