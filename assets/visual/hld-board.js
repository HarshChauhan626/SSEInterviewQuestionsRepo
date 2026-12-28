{
const GUIDE = {"key":"guide-hld-leaderboard"};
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
  h: 396, alt: 'A table of players sorted by points. After a six, rows change their places',
  params: [{ k: 'x', label: 'What happens?', opts: ['a six', 'a tie', 'where am I?', 'the match ends'], def: 'a six' }],
  build(s) {
    const x = s.p.x, y = i => 40 + i * 42, D = [['Asha', 212], ['Ravi', 208], ['Meera', x === 'a tie' ? 206 : 203], ['Kabir', 190], ['Tara', 171]], B = D.map((_, i) => s.box(56, y(i) - 17, 236, 36, null, null, 'pbox')), N = D.map(([n], i) => s.t(72, y(i) + 6, n, 'nm sm', 'start')), P = D.map(([, p], i) => s.t(276, y(i) + 6, p, 'val', 'end')), pl = D.map((_, i) => s.t(34, y(i) + 6, i + 1, 'nm')), E = s.node(346, 74, 'target', 'match', null, 'mbox', 80, 64), me = s.box(56, 262, 236, 40, null, null, 'pbox on'), mt = [s.t(72, 287, 'you', 'nm sm', 'start'), s.t(276, 287, '', 'val', 'end'), s.t(28, 287, '', 'lb')], msg = s.t(200, 328, '', 'nm sm'), foot = s.t(200, 376, '', 'big'), dots = s.t(174, 250, '…', 'nm'); s.hide([me, ...mt, dots]);
    const row = (i, k, at) => { s.mv(B[i], null, y(k) + 1, .6, at); s.mv(N[i], null, y(k) + 6, .6, at); s.mv(P[i], null, y(k) + 6, .6, at); };
    s.step('Five players, sorted by points. In a real contest there are five million, and all of them look at the table at the same time.', null, () => { B.forEach((b, i) => s.pop(b, i * .08, 1.05)); s.w(.8); });
    if (x === 'a six' || x === 'a tie') {
      const six = x === 'a six';
      s.step(six ? 'A six! The batsman is in the team of Meera, and he is her captain. That gives her twelve points.' : 'A boundary. Meera gets two points and now has 208, exactly like Ravi.', null, () => { s.cls(E, 'mbox on', .1); s.pop(E, .1); s.pkt([306, 74], [292, y(2)], six ? '+12' : '+2', 'val', .5, .4); s.txt(P[2], six ? 215 : 208, 1); s.pop(P[2], 1); s.cls(B[2], 'pbox on', 1); s.w(1.4); });
      if (six) { s.step('She passes Ravi and Asha. The places are not stored. They follow from the order of the points.', null, () => { row(0, 1, .1); row(1, 2, .1); row(2, 0, .1); s.w(.9); });
        s.step('But the same batsman is in the teams of three million others. One ball changes three million rows at once. That is the hard part of this question.', null, () => { s.cls([B[0], B[3]], 'pbox warn', .2); s.txt(P[0], 218, .3); s.txt(P[3], 196, .3); row(2, 1, .7); row(0, 0, .7); s.txt(foot, 'one event, three million changes', .8); s.w(1.5); });
      } else { s.step('Who is higher? “By chance” is a bad answer, because the table would jump. And in the end there is a prize for one place only.', null, () => { s.cls([B[1], B[2]], 'pbox warn', .1); s.shake(B[1], .2); s.shake(B[2], .2); s.txt(msg, '208 = 208', .3); s.w(.9); });
        s.step('So there is a second rule, and it was written down before the match: who joined earlier is higher. Meera was first.', null, () => { row(1, 2, .1); row(2, 1, .1); s.cls(B[2], 'pbox ok', .7); s.cls(B[1], 'pbox', .7); s.txt(msg, 'Meera 10:02, Ravi 11:40', .3); s.txt(foot, 'decide ties before the match', .8); s.w(1.2); }); }
    } else if (x === 'where am I?') {
      s.step('The first ten are the same for everybody. Your own place is only interesting for you: 1,204,331.', null, () => { s.show([me, ...mt, dots], .2); s.txt(mt[1], 611 - 440, .2); s.txt(mt[2], '1.2 M', .2); s.pop(me, .4, 1.05); s.w(1); });
      s.step('Counting everybody who is better takes too long if five million people ask. But we know how many have 172 points, 173, 174 … Adding up these numbers gives your place.', null, () => { s.txt(msg, 'place = 1 + all with more points', .2); s.w(.9); });
      s.step('Next to it, you see who is just above and just below you. That is more fun than the first ten, whom you will never reach.', null, () => { s.txt(foot, 'the top for all, the middle for you', .3); s.w(.8); });
    } else {
      s.step('The last ball. No points can change any more. But now everybody looks, because there are prizes.', null, () => { s.cls(E, 'mbox ok', .2); s.txt(msg, 'preliminary', .3); s.w(.8); });
      s.step('We wait. Sometimes a run is corrected ten minutes later. So first the points are checked and fixed.', null, () => { s.shake(P[1], .2); s.txt(P[1], 209, .5); s.pop(P[1], .5); s.txt(msg, 'corrected: Ravi 209', .5); s.w(1); });
      s.step('Then all points are calculated once more from the events, places and prizes are written into the database, and nobody can change them.', null, () => { s.cls(B, 'pbox ok', .1); s.txt(msg, 'final', .4); s.txt(foot, 'live for the fun, final for the prizes', .7); s.w(1); });
    }
  }
};

SC.sorted = {
  h: 388, alt: 'A list with express lanes. Finding a place needs a few jumps instead of counting all rows',
  build(s) {
    const V = [98, 91, 87, 80, 76, 71, 64, 58, 52, 45], X = i => 30 + i * 37.5, L = [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [0, 2, 4, 6, 8], [0, 4, 8]], Y = [196, 146, 96], lane = L.map((l, k) => s.wire(`M${X(0)} ${Y[k]}H${X(9)}`, k ? 'dash' : '')), N = L.map((l, k) => l.map(i => s.item(V[i], X(i), Y[k], 'idle', 30))), dn = L.slice(1).map((l, k) => l.map(i => s.wire(`M${X(i)} ${Y[k + 1]}V${Y[k]}`, ''))), me = s.tok('', X(0), 60, 'run', 9), msg = s.t(200, 262, '', 'nm sm'), n = s.t(200, 304, '', 'huge'), nl = s.t(200, 326, '', 'lb'), foot = s.t(200, 370, '', 'big'), sk = s.t(200, 230, '', 'mono'); s.hide([...N[1], ...N[2], lane[1], lane[2], ...dn.flat(), me]);
    s.step('Ten scores, sorted. What place does the player with 58 points have?', null, () => { N[0].forEach((o, i) => s.pop(o, i * .05)); s.cls(N[0][7], 'val', .7); s.w(1); });
    s.step('Simple: begin on the left and count. Eight steps. With a million players it is on average half a million steps, for each question.', null, () => { for (let i = 0; i < 7; i++) s.cls(N[0][i], 'hot', .1 + i * .12); s.count(n, 0, 8, .9, .1); s.txt(nl, 'steps', .1); s.w(1.2); });
    s.step('A trick: put a faster lane on top that only stops at every second score. And another one that stops at every fourth.', null, () => { s.cls(N[0].filter((_, i) => i !== 7), 'idle', .1); s.show([lane[1], ...N[1], ...dn[0]], .2); s.show([lane[2], ...N[2], ...dn[1]], .6); s.txt(n, '', .1); s.txt(nl, '', .1); s.w(1); });
    s.step('Now start at the top. 76 is still higher than 58, so ride on. 52 would be too far. Go down one lane.', 'ZREVRANK', () => { s.show(me, .1); s.mv(me, X(0), Y[2] - 24, .2, .1); s.mv(me, X(4), Y[2] - 24, .5, .5); s.cls(N[2][1], 'val', .9); s.mv(me, X(4), Y[1] - 24, .3, 1.2); s.txt(sk, '4 skipped', 1); s.w(1.6); });
    s.step('Here 64 is fine, then down again, and one step to 58. Each jump knows how many it has skipped: 4 + 2 + 1. So the place is 8.', null, () => { s.mv(me, X(6), Y[1] - 24, .4, .1); s.cls(N[1][3], 'val', .5); s.mv(me, X(6), Y[0] - 24, .3, .7); s.mv(me, X(7), Y[0] - 24, .3, 1.1); s.txt(sk, '4 + 2 + 1 = 7 are better', 1.2); s.txt(n, '3', 1.2); s.txt(nl, 'jumps instead of 8 steps', 1.2); s.w(1.6); });
    s.step('With a million players, about 30 jumps are enough. That is how a sorted set in Redis works. We measured 170,000 such questions a second.', null, () => { s.txt(msg, 'twice as many players: one or two more', .2); s.txt(foot, 'sorted at every moment, not when asked', .6); s.w(.9); });
  }
};

SC.event = {
  h: 380, alt: 'One six changes three million scores. Writing them one by one takes seconds, calculating all again takes milliseconds',
  build(s) {
    const E = s.node(56, 54, 'target', 'a six', null, 'mbox', 84, 64), g = s.grid(112, 26, 6, 12, 19, { gap: 4, cls: 'run' }), hit = (r, c) => (r * 3 + c * 7) % 5 < 3, lab = [s.t(12, 208, 'one Redis: 5 million writes', 'nm sm', 'start'), s.t(12, 258, 'calculate all again', 'nm sm', 'start')], b = [s.bar(12, 218, 0, 14, 'hot', 300), s.bar(12, 268, 0, 14, 'done', 300)], v = [s.t(388, 230, '', 'mono', 'end'), s.t(388, 280, '', 'mono', 'end')], W = s.box(112, 176, 272, 2, null, null, 'chip'), msg = s.t(200, 316, '', 'nm sm'), foot = s.t(200, 362, '', 'big'); s.hide([W, ...lab, ...b]);
    s.step('A normal game: one player gets points, one score changes. A sorted set is perfect for that.', null, () => { s.pkt([98, 54], g.at(1, 2), '+6', 'val', .5, .2); g.set(1, 2, 1, .2, .7); s.w(1.1); });
    s.step('Fantasy cricket is different. The batsman is in three million teams. One ball, and all these scores are wrong.', null, () => { for (let r = 0; r < 6; r++) for (let c = 0; c < 12; c++) if (hit(r, c)) g.set(r, c, 1, .15, .1 + (r + c) * .05); else if (r === 1 && c === 2) g.set(r, c, .06, .1, .1); s.txt(msg, '60 of 100 teams have him', .5); s.w(1.2); });
    s.step('Shall we write three million new scores into Redis? A million took 2.5 seconds on our machine. The next ball comes before we are finished.', null, () => { s.show([lab[0], b[0]], .1); s.wd(b[0], 300, 1.6, .3); s.count(v[0], 0, 12.5, 1.6, .3, q => q.toFixed(1) + ' s'); s.w(2.1); });
    s.step('Turn it around. There are only 22 players on the field. Their points are 22 numbers. A team is a list of eleven of them.', 'func score', () => { for (let r = 0; r < 6; r++) for (let c = 0; c < 12; c++) g.set(r, c, .06, .2, .1); s.txt(msg, 'team = the points of 11 players, added up', .2); s.w(.8); });
    s.step('All teams stand in memory. After each ball, we calculate all five million again, from the beginning. One core needs 54 milliseconds.', null, () => { s.show([lab[1], b[1]], .1); for (let r = 0; r < 6; r++) for (let c = 0; c < 12; c++) g.set(r, c, hit(r, c) ? 1 : .4, .1, .3 + r * .03); s.wd(b[1], 1.6, .1, .4); s.txt(v[1], '0.05 s', .5); s.pop(v[1], .5); s.w(1); });
    s.step('And if a run is corrected later, nothing has to be subtracted. Change the 22 numbers and calculate again. The result cannot drift away.', null, () => { s.txt(msg, 'corrections cost nothing', .2); s.txt(foot, 'calculate again instead of changing', .6); s.w(.9); });
  }
};

SC.shard = {
  h: 384, alt: 'Bars show how many teams have each score. A place is one plus everything to the right. Two machines add up their bars',
  build(s) {
    const A = [6, 12, 22, 34, 44, 38, 26, 14, 6, 2], B = [4, 14, 26, 30, 40, 42, 22, 12, 8, 1], X = i => 38 + i * 36, base = 178, a = A.map((v, i) => s.col(X(i), base, 26, 0, 'ready')), b = B.map((v, i) => s.col(X(i), base, 26, 0, 'vio')), lab = A.map((_, i) => s.t(X(i), base + 18, 500 + i * 20, 'lb')), me = s.tok('you', X(5), 28, 'run', 15), msg = s.t(200, 232, '', 'nm sm'), n = s.t(200, 278, '', 'huge'), nl = s.t(200, 300, '', 'lb'), foot = s.t(200, 366, '', 'big'), M = [s.t(20, 332, '', 'nm sm', 'start'), s.t(380, 332, '', 'nm sm', 'end')]; s.wire(`M14 ${base}H386`); s.hide(me);
    s.step('We do not need a sorted list of five million teams. We count: how many teams have 500 points, how many 520, and so on.', 'func histogram', () => { a.forEach((c, i) => s.ht(c, A[i] * 1.5, .4, .1 + i * .06)); s.txt(nl, 'points', .1); s.w(1.1); });
    s.step('You have 600 points. Everybody to the right of you is better. Add up these bars, plus one. That is your place.', 'above + 1', () => { s.txt(nl, '', .1); s.show(me, .1); s.pop(me, .3); s.cls(a.slice(6), 'hot', .5); s.pop(a.slice(6), .6, 1.05); s.txt(msg, '26 + 14 + 6 + 2 = 48 are better', .7); s.txt(n, 'place 49', .9); s.w(1.3); });
    s.step('It is exact, not guessed. There are at most 2,000 different scores, so the list is tiny. Counting five million teams took 8 milliseconds.', null, () => { s.pop(n, .2); s.txt(nl, '2,000 numbers instead of 5 million rows', .3); s.w(.8); });
    s.step('Now the contest gets too big for one machine. The violet teams live on a second one. It makes the same list.', null, () => { a.forEach((c, i) => { s.ht(c, A[i] * 1.25, .3, .1); }); b.forEach((c, i) => { s.mv(c, null, base - A[i] * 1.25, .01, .35); s.ht(c, B[i] * 1.25, .4, .4 + i * .03); }); s.txt(M[0], 'machine 1', .3); s.txt(M[1], 'machine 2', .5); s.txt(n, '', .1); s.txt(nl, '', .1); s.txt(msg, '', .1); s.w(1.1); });
    s.step('Lists can simply be added up. Better than you: 48 here and 43 there. So you are on place 92, over all machines.', 'func places', () => { s.cls(b.slice(6), 'hot', .2); s.txt(msg, '48 + 43 = 91 are better', .4); s.txt(n, 'place 92', .7); s.pop(n, .7); s.w(1.1); });
    s.step('Each machine calculates its own teams, and only 2,000 numbers travel. Ten times as many players need ten machines, and nothing gets slower.', null, () => { s.txt(nl, 'only the small lists travel', .2); s.txt(foot, 'count together, do not sort together', .5); s.w(.9); });
  }
};

SC.ties = {
  h: 356, alt: 'Points and joining time become one number, so that sorting needs no second question',
  build(s) {
    const y = i => 54 + i * 46, D = [['Ravi', '611', '11:40'], ['Meera', '611', '10:02'], ['Kabir', '612', '18:55']], B = D.map((_, i) => s.box(8, y(i) - 18, 384, 38, null, null, 'pbox')), T = D.map((r, i) => [s.t(24, y(i) + 6, r[0], 'nm sm', 'start'), s.t(130, y(i) + 6, r[1], 'val', 'end'), s.t(200, y(i) + 6, r[2], 'mono', 'end')]), K = ['611 | 08:50', '611 | 09:28', '612 | 00:35'].map((t, i) => s.item(t, 306, y(i) + 1, 'ready', 130)), h = [s.t(24, 24, 'name', 'lb', 'start'), s.t(130, 24, 'points', 'lb', 'end'), s.t(200, 24, 'joined', 'lb', 'end'), s.t(306, 24, 'one number for sorting', 'lb')], msg = s.t(200, 226, '', 'nm sm'), m2 = s.t(200, 256, '', 'mono'), foot = s.t(200, 338, '', 'big'); s.hide([...K, h[3]]); const row = (i, k, at) => { [B[i], K[i]].forEach(o => s.mv(o, null, y(k) + 1, .6, at)); T[i].forEach(o => s.mv(o, null, y(k) + 6, .6, at)); };
    s.step('Ravi and Meera both have 611 points. The rule says: who joined earlier is higher. The match begins at 19:30.', null, () => { B.forEach((b, i) => s.pop(b, i * .1, 1.04)); s.w(.9); });
    s.step('A sorted set knows only one number for each player. With equal numbers, Redis sorts by name. Nobody has asked for that.', null, () => { s.cls([B[0], B[1]], 'pbox warn', .2); s.txt(msg, 'equal points: sorted by the letters of the name', .3); s.w(.9); });
    s.step('So we put both into one number. In front the points, behind them how long before the start somebody joined.', 'points * 1000 * HOUR_MS', () => { s.txt(msg, '', .1); s.cls([B[0], B[1]], 'pbox', .1); s.show([...K, h[3]], .2); s.txt(m2, 'points × big + earliness', .4); s.w(1); });
    s.step('Now sort by this one number. Points decide first, because they stand in front. Only if they are equal, the time has a say.', null, () => { row(2, 0, .1); row(0, 2, .1); row(1, 1, .1); s.cls(K, 'val', .8); s.w(1.2); });
    s.step('Kabir joined late, but one point more is enough. Meera is above Ravi, because 9 hours and 28 minutes is more than 8 hours and 50.', null, () => { s.txt(msg, 'Kabir, Meera, Ravi', .2); s.w(.7); });
    s.step('Watch the size. JavaScript and the scores in Redis are only exact up to 9 million billion. Calculate once whether your biggest number fits.', null, () => { s.txt(m2, '2 to the power of 53', .2); s.txt(foot, 'one number, one order, no surprise', .5); s.w(.8); });
  }
};

SC.around = {
  h: 384, alt: 'The top list is one file for everyone. The own place is a small personal question',
  build(s) {
    const T = s.box(8, 34, 118, 128, 'top 10', null, 'chan'), r = [1, 2, 3].map(i => s.t(22, 62 + i * 26, `${i}  ${['Asha', 'Ravi', 'Tara'][i - 1]}`, 'nm sm', 'start')), C = s.node(200, 98, 'globe', 'CDN', null, 'pbox', 84, 66), P = Array.from({ length: 6 }, (_, i) => s.tok('', 300 + (i % 3) * 36, 72 + (i / 3 | 0) * 52, 'ready', 11)), S = s.node(67, 252, 'sigma', 'place', null, 'mbox', 92, 66), me = s.box(202, 196, 190, 116, null, null, 'pbox on'), mt = [['1,204,330', 'Lila', '612'], ['1,204,331', 'you', '611'], ['1,204,332', 'Omar', '611']].map((q, i) => [s.t(292, 226 + i * 30, q[0], i === 1 ? 'val' : 'mono', 'end'), s.t(304, 226 + i * 30, q[1], 'nm sm', 'start'), s.t(384, 226 + i * 30, q[2], 'mono', 'end')]), foot = s.t(200, 366, '', 'big'), msg = s.t(200, 340, '', 'nm sm'); s.hide([me, ...mt.flat()]); s.wire('M128 98H154', 'ar'); s.wire('M244 98H284', 'ar'); const w = s.wire('M115 252H198', 'ar');
    s.step('Five million people open the table after each six. What do they want to see? First, the best ten.', null, () => { P.forEach((p, i) => s.pop(p, i * .06)); s.pop(T, .3, 1.05); s.w(.9); });
    s.step('These are the same for everybody. So we write them into a file every two seconds, and the CDN gives it to all.', 'from the CDN', () => { s.pkt([128, 98], [156, 98], '10', 'val', .3, .1); P.forEach((p, i) => s.pkt([244, 98], [p.v.x, p.v.y], '10', 'done', .4, .5 + i * .06)); s.cls(P, 'done', 1); s.w(1.3); });
    s.step('Second, their own place. This is personal, but it is a small question: your points, and one look into the list with the bars.', 'contests/m_9/me', () => { s.cls(S, 'mbox on', .1); s.show(me, .3); s.show(mt[1], .4); s.pop(mt[1], .6); s.w(1); });
    s.step('And the neighbours: Lila is one point ahead, Omar is just behind. That is why people come back after each ball.', null, () => { s.show(mt[0], .1); s.show(mt[2], .3); s.w(.8); });
    s.step('Must place 1,204,331 be exact? For somebody in the middle, “better than 76 percent” is enough. For those near a prize, we calculate it exactly.', null, () => { s.txt(msg, 'exact near a prize, about right elsewhere', .2); s.w(.8); });
    s.step('The app does not ask by itself every second. It asks when somebody looks, and at most every few seconds. In your pocket, nobody needs a table.', null, () => { s.cls(P.slice(2), 'idle', .2); s.txt(foot, 'same for all: a file. Personal: a small sum', .4); s.w(.8); });
  }
};
const BN = { mat: [56, 50, 'target', 'match'], ev: [200, 50, 'inbox', 'events', 'each once', 'chan'], db: [344, 50, 'database', 'database', 'teams, events', 'chan', 100], rs: [200, 164, 'zap', 'sorted set', 'Redis', 'chan', 100], s1: [68, 164, 'cpu', 'scorer 1', '500,000 teams', 'pbox', 112], s2: [232, 164, 'cpu', 'scorer 10', '500,000 teams', 'pbox', 112], pl: [200, 272, 'sigma', 'places', '2,000 numbers', 'mbox', 108], cdn: [56, 272, 'globe', 'CDN'], me: [200, 376, 'server', 'my place', null, 'mbox'], app: [56, 376, 'smartphone', 'players'], fin: [344, 272, 'credit-card', 'prizes'] };
SC.grow = GROW('The leaderboard drawing begins with a sorted set, which is then replaced by scorers', BN, [
  { cap: 'For a normal game, this is the whole answer. One event changes one score, and the sorted set always knows the place.', add: ['mat', 'ev', 'rs', 'me', 'app'], link: [['mat', 'ev'], ['ev', 'rs'], ['rs', 'me'], ['me', 'app']], go: [['ev', 'rs', '+6'], ['rs', 'me', 'place 3', 'ready']], foot: 'one event, one score' },
  { cap: 'Problem: in fantasy cricket, one six changes three million scores. So the teams lie in memory, and scorers calculate all of them again.', add: ['db', 's1', 's2'], drop: ['rs'], cut: [['ev', 'rs'], ['rs', 'me']], link: [['ev', 'db'], ['db', 's2'], ['ev', 's1'], ['ev', 's2']], go: [['db', 's2', 'teams', 'ready'], ['ev', 's1', '+6'], ['ev', 's2', '+6']], foot: 'the event travels, not the scores' },
  { cap: 'Problem: which place is mine? Each scorer counts how many teams have each score. These short lists are added up.', add: ['pl'], link: [['s1', 'pl'], ['s2', 'pl'], ['pl', 'me']], go: [['s1', 'pl', 'list'], ['s2', 'pl', 'list'], ['pl', 'me', 'list', 'ready']], foot: 'exact, without sorting' },
  { cap: 'Problem: after a wicket, two million people look. The top ten are the same for all, so they become a file in the CDN.', add: ['cdn'], link: [['pl', 'cdn'], ['cdn', 'app']], go: [['pl', 'cdn', 'top 10'], ['cdn', 'app', 'top 10', 'ready']], foot: 'only “my place” is personal' },
  { cap: 'At the end, there are prizes. A job of its own reads teams and events from the database and calculates everything once more.', add: ['fin'], link: [['db', 'fin']], go: [['db', 'fin', 'all events', 'ready']], foot: 'nothing from the live system is used' }]);
SC.fails = FAILS('A part of the leaderboard fails. The table gets old, but the prizes stay right', { mat: [56, 50, 'target', 'match data'], ev: [200, 50, 'inbox', 'events', null, 'chan'], sc: [344, 50, 'cpu', 'a scorer', null, 'mbox'], db: [56, 164, 'database', 'database', null, 'chan'], pl: [200, 164, 'sigma', 'places', null, 'mbox'], cdn: [344, 164, 'globe', 'CDN'] },
  [['mat', 'ev'], ['ev', 'sc'], ['ev', 'db'], ['sc', 'pl'], ['pl', 'cdn']], ['see the top ten', 'see my place', 'get the right prize'], {
  'the match data': [
    { cap: 'No points come in. The ranking stands still, and it says so: “last update 20:15”.', dead: ['mat'], rows: ['old', 'old', 'works'], foot: 'an honest old number is fine' },
    { cap: 'The source is back, and all missed events come at once. Each has an ID, so none counts twice. One calculation, and everything is right again.', back: ['mat'], go: [['mat', 'ev', '9 events'], ['ev', 'sc', '9 events']], rows: ['works', 'works', 'works'], foot: 'we calculate from the sum, not from steps' }],
  'a scorer': [
    { cap: 'One of ten scorers dies. Half a million teams get no new points. Their last points are still shown, marked as old.', dead: ['sc'], rows: ['old', 'old', 'works'], foot: 'the other nine go on' },
    { cap: 'Another machine loads the same teams and all events from the database and calculates. That takes some seconds.', back: ['sc'], go: [['ev', 'sc', 'events', 'ready'], ['sc', 'pl', 'list']], rows: ['works', 'works', 'works'], foot: 'it had nothing that was not stored elsewhere' }],
  'the places': [
    { cap: 'Nobody adds up the lists. Each server still has the last list in its memory, and the file in the CDN stays as it was.', dead: ['pl'], rows: ['old', 'old', 'works'], foot: 'old, but not empty' },
    { cap: 'A new one starts and asks all scorers for their lists. Ten lists with 2,000 numbers: done at once.', back: ['pl'], go: [['sc', 'pl', 'list'], ['pl', 'cdn', 'top 10']], rows: ['works', 'works', 'works'], foot: 'nothing had to be saved' }] });
SC.final = { h: 412, alt: 'After the match a catch is corrected, everything is calculated again from the events, compared with the live result, and prizes are given out once',
  build(s) {
    const L = s.box(8, 14, 184, 152, 'live', null, 'chan'), F = s.box(208, 14, 184, 152, 'final', null, 'donebox'), y = [66, 104, 142], who = ['Asha', 'Ravi', 'Tara'], n = who.map((w, i) => s.t(24, y[i], w, 'nm sm', 'start')), p = [912, 910, 905].map((v, i) => s.t(176, y[i], v, 'mono', 'end')), fn = ['Tara', 'Ravi', 'Asha'].map((w, i) => s.t(224, y[i], `${i + 1}. ${w}`, 'nm sm', 'start')), fp = [913, 910, 904].map((v, i) => s.t(376, y[i], v, 'mono', 'end')); s.hide([...fn, ...fp, F]);
    const D = s.node(72, 226, 'database', 'events', null, 'chan', 100, 64), J = s.node(200, 226, 'sigma', 'final job', null, 'mbox', 100, 64), G = s.node(328, 226, 'credit-card', 'prizes', null, 'pbox', 100, 64), k = [0, 1].map(i => s.t(328, 282 + i * 22, '', 'mono')), msg = s.t(150, 330, '', 'nm sm'), foot = s.t(200, 394, '', 'nm'); const W = [LINK(s, D, J, 'ar'), LINK(s, J, G, 'ar')]; s.hide([J, G, ...W]);
    s.step('The last ball. Asha is first, with 912 points. The app says “preliminary”, and nobody has won anything yet.', null, () => { s.pop(n[0], .2); s.pop(p[0], .2); s.txt(msg, 'preliminary', .4); s.w(.9); });
    s.step('Ten minutes later, a correction: a catch belongs to another fielder. Two new events come in, minus 8 and plus 8. The old event is not changed.', null, () => { s.cls(D, 'chan on', .1); s.pkt([72, 192], [150, 100], '−8', 'err', .5, .3); s.pkt([72, 192], [150, 140], '+8', 'val', .5, .7); s.txt(p[0], '904', .9); s.pop(p[0], .9); s.txt(p[2], '913', 1.3); s.pop(p[2], 1.3); const mv = (i, k, at) => { s.mv(n[i], null, y[k], .5, at); s.mv(p[i], null, y[k], .5, at); }; mv(0, 2, 1.8); mv(2, 0, 1.8); s.txt(msg, 'that is why we wait', 1.8); s.w(2.4); });
    s.step('The match is official. The final job begins: all events from the first ball, a simple query, and nothing from the live system.', 'sum(points)', () => { s.cls(D, 'chan', .1); s.show([J, G, ...W], .1); s.cls(J, 'mbox on', .2); GO(s, D, J, 'all', 'ready', .5, .4); s.show(F, .8); s.show([...fn, ...fp], 1.1); s.txt(msg, 'slow, simple, easy to check', .3); s.w(1.6); });
    s.step('Compare both. Every team must have the same points and the same place. If not, stop, and a person looks for the reason.', null, () => { s.cls([L, F], 'donebox on', .3); s.txt(msg, '913 = 913, 910 = 910, 904 = 904', .3); s.w(1); });
    s.step('Now the prizes, each with a key from contest and user. The job stops after the first one, in the middle of its work.', null, () => { s.cls(L, 'chan', .1); s.cls(F, 'donebox', .1); GO(s, J, G, 'Tara', 'done', .5, .2); s.txt(k[0], '9:tara', .8); s.cls(J, 'mbox err', 1.1); s.shake(J, 1.1); s.txt(msg, 'who has already got one?', 1.2); s.w(1.6); });
    s.step('It starts again from the beginning. Tara’s key is already there, so she gets nothing more. Ravi gets his. Nobody is forgotten, nobody gets two.', 'a second run', () => { s.cls(J, 'mbox on', .1); GO(s, J, G, 'Tara', 'err', .5, .3); s.pop(k[0], .8); GO(s, J, G, 'Ravi', 'done', .5, 1.1); s.txt(k[1], '9:ravi', 1.6); s.txt(msg, '', .1); s.cls(G, 'pbox ok', 1.7); s.txt(foot, 'live for the fun, final for the prizes', 1.8); s.w(2.1); });
  } };

DG.bigpicture = PLAN([['0', 'Ask and count', 'what kind of game? are there prizes?', 'message-square'], ['8', 'Draw', 'events, scores, places', 'boxes'], ['18', 'Go deep', 'sorted sets, one six, counting', 'layers'], ['35', 'Harder questions', 'friends, cheating, last week', 'triangle-alert'], ['42', 'Close', 'what can still go wrong', 'circle-check']]);
DG.picture = ARCH(446, 'Events from the match go to scorers, which hold the teams in memory. Places come from added lists', {
  mat: [56, 50, 'target', 'match'], ev: [200, 50, 'inbox', 'events', 'each once', 'chan'], db: [344, 50, 'database', 'database', 'teams, events', 'chan', 100],
  s1: [68, 164, 'cpu', 'scorer 1', '500,000 teams', 'pbox on', 112], s2: [232, 164, 'cpu', 'scorer 10', '500,000 teams', 'pbox on', 112], pl: [200, 272, 'sigma', 'places', '2,000 numbers', 'mbox', 108],
  cdn: [56, 272, 'globe', 'CDN'], me: [200, 376, 'server', 'my place', null, 'mbox'], app: [56, 376, 'smartphone', 'players'], fin: [344, 272, 'credit-card', 'prizes'] },
  [['mat', 'ev', 1], ['ev', 'db'], ['db', 's2', 2], ['ev', 's1', 3], ['ev', 's2', 3], ['s1', 'pl', 4], ['s2', 'pl', 4], ['pl', 'cdn', 5], ['pl', 'me', 6], ['me', 'app'], ['cdn', 'app'], ['db', 'fin', 7]], 'teams stay still, 22 numbers move');
DG.sorted = { h: 236, alt: 'Three questions and how long they take with a million players',
  draw(s) {
    s.t(250, 26, 'table with index', 'lb', 'middle'); s.t(356, 26, 'sorted set', 'lb', 'middle'); [['top ten', 'fast', 'fast', 0], ['my place', 'counts half a million', '30 jumps', 1], ['one new score', 'fast', 'fast', 0], ['everybody at once', 'slow', 'slow', 2]].forEach(([a, b, c, k], i) => { const y = 40 + i * 42; s.box(8, y, 384, 36, null, null, k === 1 ? 'pbox on' : k === 2 ? 'pbox err' : 'pbox'); s.t(20, y + 23, a, 'nm sm', 'start'); s.t(250, y + 23, b, 'lb'); s.t(356, y + 23, c, 'lb'); }); s.t(200, 224, 'the last line leads to the next topic', 'nm sm');
  } };
DG.event = { h: 240, alt: 'Push the change to all teams, or keep teams and calculate from 22 numbers',
  draw(s) {
    s.t(100, 24, 'change all scores', 'nm sm'); s.t(300, 24, 'change 22 numbers', 'nm sm'); s.item('+6', 100, 52, 'hot', 40); for (let i = 0; i < 5; i++) { s.wire(`M100 66L${28 + i * 36} 112`, 'warn'); s.box(12 + i * 36, 116, 32, 32, null, null, 'pbox warn', { r: 6 }); } s.t(100, 172, '3 million writes', 'lb'); for (let i = 0; i < 11; i++) s.item('', 216 + i * 16.8, 52, i === 4 ? 'run' : 'ready', 13); s.box(214, 116, 172, 32, null, null, 'pbox on', { r: 6 }); s.t(300, 137, '5 million teams, in memory', 'lb'); s.arrow('M300 68V112', 'ar on'); s.t(300, 172, '1 write, then calculate', 'lb'); s.t(200, 214, 'bring the points to the teams', 'nm sm');
  } };
DG.shard = { h: 236, alt: 'Dividing by score, by player, and counting',
  draw(s) {
    [['by score', '“0 to 500 lives on machine 1”', 'players move all the time', 'pbox warn'], ['by player, then sort all', 'every machine sends everything', 'too much travels', 'pbox err'], ['by player, then count', 'every machine sends 2,000 numbers', 'exact and small', 'pbox ok']].forEach(([a, b, c, k], i) => { const y = 8 + i * 64; s.box(8, y, 384, 56, null, null, k); s.t(22, y + 24, a, 'nm sm', 'start'); s.t(22, y + 44, b, 'lb', 'start'); s.t(378, y + 24, c, 'lb', 'end'); }); s.t(200, 220, 'three ways to use ten machines', 'nm sm');
  } };
DG.ties = { h: 214, alt: 'Digits of the combined number',
  draw(s) {
    s.box(20, 44, 140, 54, '611', 'points', 'pbox on', { c: 1 }); s.box(164, 44, 216, 54, '34,080,000', 'milliseconds before the start', 'chan', { c: 1 }); s.t(90, 28, 'decides first', 'lb'); s.t(272, 28, 'only if equal', 'lb'); s.t(200, 134, 'like a date: 2026-12-28', 'nm sm'); s.t(200, 158, 'the year stands in front, so sorting works', 'lb'); s.t(200, 194, 'the most important part goes to the left', 'nm sm');
  } };
DG.around = { h: 232, alt: 'How exact and how fresh for whom',
  draw(s) {
    [['top 10', 'exact', '2 s old', 'everybody'], ['near a prize', 'exact', '2 s old', 'thousands'], ['in the middle', 'about right', '10 s old', 'millions'], ['app closed', 'nothing', '', 'a message at the end']].forEach(([a, b, c, d], i) => { const y = 32 + i * 42; s.box(8, y - 20, 384, 36, null, null, i < 2 ? 'pbox on' : 'pbox'); s.t(20, y + 3, a, 'nm sm', 'start'); s.t(150, y + 3, b, 'lb', 'start'); s.t(236, y + 3, c, 'mono', 'start'); s.t(382, y + 3, d, 'lb', 'end'); }); s.t(200, 214, 'spend the work where somebody cares', 'nm sm');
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
