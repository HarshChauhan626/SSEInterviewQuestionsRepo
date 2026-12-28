{
const GUIDE = {"key":"guide-hld-flash-sale"};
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
  h: 392, alt: 'Ten people want three phones. A gate lets some in, a counter gives out holds, payment turns them into orders',
  params: [{ k: 'x', label: 'What happens?', opts: ['all goes well', 'two want the last', 'nobody pays', 'a bot arrives'], def: 'all goes well' }],
  build(s) {
    const x = s.p.x, P = Array.from({ length: 10 }, (_, i) => s.tok(i + 1, 30 + (i % 5) * 34, 52 + (i / 5 | 0) * 38, 'ready', 14)); s.t(98, 22, 'people', 'nm sm');
    const G = s.node(264, 70, 'filter', 'gate', null, 'mbox', 78, 66), C = s.box(316, 24, 76, 92, null, null, 'chan'), ct = s.t(354, 48, 'left', 'lb'), n = s.t(354, 90, x === 'two want the last' ? '1' : '3', 'huge'), H = s.box(8, 150, 186, 104, 'held, not paid', null, 'parkbox'), O = s.box(206, 150, 186, 104, 'sold', null, 'donebox'), msg = s.t(200, 296, '', 'nm sm'), foot = s.t(200, 366, '', 'big'), hs = i => [46 + i * 54, 214], os = i => [244 + i * 54, 214];
    s.wire('M190 70H222', 'ar'); s.step(x === 'two want the last' ? 'One phone is left, and the crowd is still there.' : 'Three phones for a very low price, and ten people. In real life it is ten thousand phones and five million people.', null, () => { P.forEach((p, i) => s.pop(p, i * .05)); s.pop(n, .5); s.w(.9); });
    if (x === 'two want the last') {
      s.step('Person 4 and person 7 press “buy” in the same thousandth of a second.', null, () => { s.mv(P[3], 246, 122, .5, .1); s.mv(P[6], 282, 122, .5, .1); s.cls([P[3], P[6]], 'run', .1); s.w(.9); });
      s.step('The counter does “check and take one” as a single action. So one of them is first, and only that one gets it.', null, () => { s.mv(P[6], ...hs(0), .5, .2); s.cls(P[6], 'block', .3); s.txt(n, '0', .3); s.pop(n, .3); s.cls(P[3], 'err', .8); s.shake(P[3], .8); s.w(1.3); });
      s.step('Person 4 reads “sold out” at once, and not after typing in the card number.', null, () => { s.mv(P[3], 132, 52, .5, .1); s.cls(P[3], 'idle', .5); s.txt(msg, '4: sold out', .1); s.txt(foot, 'one phone, one yes', .5); s.w(1); }); return;
    }
    if (x === 'a bot arrives') {
      const b = Array.from({ length: 5 }, (_, i) => s.tok('9', 200 - i * 26, 122, 'vio', 12)); s.hide(b);
      s.step('Person 9 is a program. It sends five requests in one second, all for the same account.', null, () => { s.cls(P[8], 'vio', .1); b.forEach((t, i) => s.show(t, .3 + i * .1)); s.w(1.1); });
      s.step('The gate remembers who is already in. The first request counts. The other four are thrown away, and cost almost nothing.', null, () => { s.cls(G, 'mbox on', .1); s.mv(b[0], ...hs(0), .6, .2); s.cls(b[0], 'block', .6); s.txt(n, '2', .6); b.slice(1).forEach((t, i) => { s.cls(t, 'err', .5 + i * .1); s.fade(t, 0, .3, .9 + i * .1); }); s.w(1.6); });
      s.step('A thousand bots with a thousand accounts are harder. So the place in the line is drawn by lot, and being faster does not help.', null, () => { s.mv(P[1], ...hs(1), .5, .2); s.mv(P[5], ...hs(2), .5, .5); s.cls([P[1], P[5]], 'block', .8); s.txt(n, '0', .9); s.txt(foot, 'speed must not decide', .9); s.w(1.3); }); return;
    }
    s.step('The gate lets in five people. The others wait and see their place in the line. The shop behind the gate stays calm.', null, () => { s.cls(G, 'mbox on', .1); [0, 1, 2, 3, 4].forEach(i => { s.cls(P[i], 'run', .2 + i * .1); s.pop(P[i], .2 + i * .1); }); s.cls(P.slice(5), 'idle', .5); s.w(1.1); });
    s.step('The first three get a phone for ten minutes. It is held, but not yet sold. The other two read “sold out” at once.', null, () => { [0, 1, 2].forEach(i => { s.mv(P[i], ...hs(i), .5, .1 + i * .3); s.cls(P[i], 'block', .3 + i * .3); s.txt(n, 2 - i, .4 + i * .3); }); s.cls([P[3], P[4]], 'err', 1.1); s.w(1.5); });
    if (x === 'nobody pays') {
      s.step('Person 1 pays. Persons 2 and 3 close the app. Ten minutes pass.', null, () => { s.mv(P[0], ...os(0), .5, .1); s.cls(P[0], 'done', .4); s.txt(msg, '10 minutes later', .8); s.w(1.3); });
      s.step('Their two phones go back. The counter shows two again, and the gate lets in the next ones.', null, () => { [1, 2].forEach(i => { s.mv(P[i], 64 + (i - 1) * 34, 52, .5, .1); s.cls(P[i], 'idle', .4); }); s.txt(n, '2', .4); s.pop(n, .4); [5, 6].forEach(i => { s.mv(P[i], ...hs(i - 5), .5, .9); s.cls(P[i], 'block', 1.2); }); s.txt(n, '0', 1.4); s.txt(foot, 'a phone in a dead cart is not sold', 1.4); s.w(1.7); });
    } else {
      s.step('All three pay in time. Held becomes sold, and an order is written for each of them.', null, () => { [0, 1, 2].forEach(i => { s.mv(P[i], ...os(i), .5, .1 + i * .25); s.cls(P[i], 'done', .4 + i * .25); }); s.w(1.2); });
      s.step('Now everybody in the line gets the same message together. Nobody waits for something that is gone.', null, () => { s.cls([...P.slice(3)], 'idle', .1); s.txt(msg, 'sold out. Thank you for waiting', .1); s.txt(foot, 'three phones, three orders', .5); s.w(.9); });
    }
  }
};

SC.start = {
  h: 356, alt: 'Requests per second around the opening. A high spike shrinks when pages come from the CDN and clicks are spread',
  build(s) {
    const base = 236, X = i => 38 + i * 36, a = [18, 22, 26, 30, 186, 120, 60, 36, 28, 22], b = [2, 2, 3, 3, 96, 62, 30, 16, 10, 8], c = [2, 2, 3, 3, 42, 44, 40, 38, 24, 12], C = a.map((_, i) => s.col(X(i), base, 24, 0, i < 4 ? 'ready' : 'run')), cap = s.wire('M14 176H386', 'bad'), cl = s.t(20, 168, 'what the shop can do', 'lb', 'start'), lab = s.t(200, 26, 'requests to our servers, each second', 'nm sm'), foot = s.t(200, 334, '', 'big'), n = s.t(200, 292, '', 'nm sm'); s.wire(`M14 ${base}H386`); s.t(X(4), base + 20, '12:00:00', 'lb'); s.t(X(9) - 6, base + 20, '+5 s', 'lb'); s.over(cap);
    const all = (v, d, at) => C.forEach((o, i) => s.ht(o, v[i], d, at));
    s.step('Ten minutes before the sale, people already press “refresh”. Every page comes from our servers.', null, () => { C.slice(0, 4).forEach((o, i) => s.ht(o, a[i], .4, i * .1)); s.w(.9); });
    s.step('At twelve o’clock all of them press at once. The bar goes far above the red line. The shop is down before the first phone is sold.', null, () => { C.slice(4).forEach((o, i) => s.ht(o, a[i + 4], .4, .1 + i * .1)); s.cls([C[4]], 'err', .5); s.shake(C[4], .6); s.txt(n, 'adding servers now takes minutes', .8); s.w(1.3); });
    s.step('First, the page. It is the same for everybody, so the CDN can deliver it. Our servers only see the real clicks.', null, () => { s.txt(n, ''); all(b, .6, .2); s.txt(lab, 'without pages and pictures', .2); s.w(1.1); });
    s.step('Still too high. So the app does not send all clicks in the same second. It adds a random wait of up to four seconds.', null, () => { all(c, .7, .2); s.cls(C[4], 'run', .6); s.txt(lab, 'and with a random wait', .2); s.w(1.2); });
    s.step('Now the whole crowd passes below the line. Nobody loses a chance, because the place in the line is drawn by lot anyway.', null, () => { s.pop(cl, .1); s.txt(foot, 'move the crowd, do not fight it', .3); s.w(.8); });
    s.step('One more thing: the countdown uses the time of our server, not of the phone. A phone with a wrong clock would open too early.', null, () => { s.txt(n, 'open = server time, never from a copy', .1); s.w(.7); });
  }
};

SC.queue = {
  h: 372, alt: 'A waiting room gives each person a place by lot and lets in as many as the shop can serve',
  build(s) {
    const R = s.box(8, 36, 250, 116, 'waiting room', null, 'parkbox'), S = s.box(274, 36, 118, 116, 'shop', null, 'room'), T = Array.from({ length: 10 }, (_, i) => s.tok('', 36 + (i % 5) * 48, 86 + (i / 5 | 0) * 40, 'ready', 15)), num = [7, 2, 9, 4, 1, 10, 5, 3, 8, 6], at = k => num.indexOf(k), sp = i => [304 + (i % 2) * 56, 86 + (i / 2 | 0) * 40], bar = s.bar(20, 208, 0, 18, 'done', 360), bl = s.t(20, 198, 'phones given out', 'lb', 'start'), bn = s.t(380, 198, '', 'mono', 'end'), msg = s.t(200, 268, '', 'nm sm'), m2 = s.t(200, 292, '', 'lb'), foot = s.t(200, 350, '', 'big');
    s.step('Everybody who is here at twelve o’clock gets a ticket. No number yet.', null, () => { T.forEach((t, i) => s.pop(t, i * .05)); s.w(.8); });
    s.step('Then the numbers are mixed. A fast connection or a program does not give a better place. Whoever comes later goes to the end.', null, () => { T.forEach((t, i) => { s.txt(t, num[i], .1 + i * .06); s.pop(t, .1 + i * .06); }); s.txt(foot, 'a lottery, not a race', .8); s.w(1.2); });
    s.step('The shop can serve four people at the same time. So the gate lets in numbers one to four, and gives each a pass for five minutes.', 'your_turn', () => { s.txt(foot, ''); [1, 2, 3, 4].forEach((k, i) => { s.mv(T[at(k)], ...sp(i), .5, .1 + i * .15); s.cls(T[at(k)], 'run', .3 + i * .15); }); s.w(1.2); });
    s.step('Three of them take a phone and leave. Number four only looks and goes away. The pass ends, and the next ones come in.', null, () => { [1, 2, 3].forEach((k, i) => { s.mv(T[at(k)], 40 + i * 36, 217, .5, .1 + i * .1); s.cls(T[at(k)], 'done', .4); s.fade(T[at(k)], 0, .2, .7 + i * .1); }); s.wd(bar, 108, .5, .4); s.txt(bn, '3 of 10', .8); s.fade(T[at(4)], 0, .3, .8); [5, 6, 7, 8].forEach((k, i) => { s.mv(T[at(k)], ...sp(i), .5, 1.1 + i * .1); s.cls(T[at(k)], 'run', 1.3 + i * .1); }); s.w(2); });
    s.step('The app asks for its place now and then. The answer also says how long to wait before asking again. When it is full, we make it longer.', 'ask_again_in', () => { s.txt(msg, 'number 9: about 1 minute', .1); s.txt(m2, 'ask again in 30 seconds', .4); s.w(.8); });
    s.step('When the last phone is gone, the state of the whole line changes in one place. Everybody reads “sold out” with the next question.', "sold_out", () => { s.fade([5, 6, 7, 8].map(k => T[at(k)]), 0, .3, .1); s.wd(bar, 360, .6, .1); s.txt(bn, '10 of 10', .6); s.cls([T[at(9)], T[at(10)]], 'idle', .7); s.txt(msg, 'sold out', .7); s.txt(m2, 'one flag, five million readers', .7); s.txt(foot, 'the line protects the shop', .9); s.w(1.3); });
  }
};

SC.stock = {
  h: 380, alt: 'Two buyers read the same last phone. Then check and take become one step inside Redis',
  build(s) {
    const D = s.box(130, 24, 140, 70, null, null, 'chan'), dt = s.t(200, 46, 'phones left', 'lb'), n = s.t(200, 80, '1', 'huge'), A = s.node(62, 176, 'user', 'Asha', null, 'pbox', 88, 66), B = s.node(338, 176, 'user', 'Ravi', null, 'pbox', 88, 66), ta = s.t(62, 234, '', 'mono'), tb = s.t(338, 234, '', 'mono'), msg = s.t(200, 282, '', 'nm sm'), foot = s.t(200, 358, '', 'big'), bars = [s.bar(150, 300, 0, 14, 'hot', 170), s.bar(150, 324, 0, 14, 'done', 170)], bl = [s.t(140, 312, 'one row, SQL', 'lb', 'end'), s.t(140, 336, 'script, Redis', 'lb', 'end'), s.t(392, 312, '4,200', 'mono', 'end'), s.t(392, 336, '129,000', 'mono', 'end')]; s.hide([...bars, ...bl]); LINK(s, A, D, 'dash'); LINK(s, B, D, 'dash');
    s.step('One phone is left. Asha and Ravi press “buy” at the same moment. Two servers handle them.', null, () => { s.pop(n, .2); s.w(.6); });
    s.step('The simple way: first read the number, then write it back, minus one. Both servers read 1.', null, () => { GO(s, D, A, '1', 'ready', .5, .1); GO(s, D, B, '1', 'ready', .5, .2); s.txt(ta, 'I read 1', .6); s.txt(tb, 'I read 1', .7); s.w(1.1); });
    s.step('Both write 0. The counter looks fine. But two people have been told yes, and we have one phone.', null, () => { GO(s, A, D, '0', 'val', .5, .1); GO(s, B, D, '0', 'val', .5, .3); s.txt(n, '0', .6); s.cls([A, B], 'pbox ok', .9); s.txt(ta, 'yes!', .9); s.txt(tb, 'yes!', .9); s.cls(D, 'chan err', 1); s.txt(foot, 'sold twice', 1); s.w(1.4); });
    s.step('Now both steps go into one small script, and Redis runs one script at a time. Asha is first and gets it.', "redis.call('DECR', KEYS[1])", () => { s.txt(n, '1', .1); s.txt(ta, '', .1); s.txt(tb, '', .1); s.txt(foot, '', .1); s.cls([A, B], 'pbox', .1); s.cls(D, 'chan', .1); GO(s, A, D, 'take', 'val', .5, .3); s.txt(n, '0', .8); s.pop(n, .8); s.txt(ta, 'YOURS', 1.1); s.cls(A, 'pbox ok', 1.1); s.w(1.5); });
    s.step('Ravi’s script starts after hers has finished. It sees 0 and says no.', "return 'SOLD OUT'", () => { GO(s, B, D, 'take', 'val', .5, .1); s.txt(tb, 'SOLD OUT', .8); s.cls(B, 'pbox err', .8); s.shake(B, .8); s.txt(msg, 'check and take are one step', .9); s.w(1.3); });
    s.step('SQL can do this too, with one UPDATE and a condition. But the whole crowd then waits for the lock of one row. Our small test machine shows the difference.', null, () => { s.txt(msg, 'takes per second, one phone model', .1); s.show([...bars, ...bl], .2); s.wd(bars[0], 5.5, .3, .4); s.wd(bars[1], 170, .8, .4); s.txt(foot, '', .1); s.w(1.4); });
  }
};

SC.hold = {
  h: 372, alt: 'A phone moves from free to held to sold, or back to free after ten minutes',
  build(s) {
    const X = [70, 200, 330], Z = [['free', 'chan'], ['held', 'parkbox'], ['sold', 'donebox']].map(([t, c], i) => s.box(X[i] - 60, 28, 120, 148, t, null, c)), P = Array.from({ length: 6 }, (_, i) => s.tok(i + 1, 44 + (i % 3) * 26, 90 + (i / 3 | 0) * 34, 'ready', 12)), c = [6, 0, 0].map((v, i) => s.t(X[i] + 46, 48, v, 'val', 'end')), clk = s.t(200, 218, '', 'mono'), msg = s.t(200, 252, '', 'nm sm'), sum = s.t(200, 298, '6 + 0 + 0 = 6', 'nm'), foot = s.t(200, 350, '', 'big'), n = (a, b, d, at) => { [a, b, d].forEach((v, i) => s.txt(c[i], v, at)); s.txt(sum, `${a} + ${b} + ${d} = 6`, at); };
    s.step('Six phones. Each one is always in exactly one of three places.', null, () => { P.forEach((p, i) => s.pop(p, i * .06)); s.pop(sum, .5); s.w(.9); });
    s.step('12:00. Three people press “buy”. Their phones are held, and each hold has an end: 12:10.', 'pay_before', () => { [0, 1, 2].forEach(i => { s.mv(P[i], 174 + i * 26, 90, .5, .1 + i * .1); s.cls(P[i], 'block', .4); }); n(3, 3, 0, .6); s.txt(clk, 'pay before 12:10', .6); s.w(1.1); });
    s.step('12:03. The payment for number 1 arrives. Held becomes sold, in one step for the hold and the counter.', null, () => { s.mv(P[0], 304, 90, .5, .1); s.cls(P[0], 'done', .4); n(3, 2, 1, .4); s.txt(clk, '12:03, paid', .1); s.w(.9); });
    s.step('12:10. Nobody has paid for 2 and 3. A small job runs every few seconds, finds them and gives them back.', "SET state = 'expired'", () => { s.txt(clk, '12:10, time is over', .1); [1, 2].forEach(i => { s.mv(P[i], 44 + i * 26, 90, .5, .3 + i * .1); s.cls(P[i], 'ready', .7); }); n(5, 0, 1, .8); s.w(1.3); });
    s.step('12:11. Now the bank says: number 2 was paid at the last second. Money without a phone? Try to take one again.', null, () => { s.txt(clk, '12:11, late payment', .1); s.txt(msg, 'is one still free? yes', .5); s.mv(P[1], 330, 90, .6, .7); s.cls(P[1], 'done', 1.2); n(4, 0, 2, 1.2); s.w(1.6); });
    s.step('If none were free, the money would go back at once. And whatever happens, the three numbers always add up to six.', null, () => { s.txt(msg, 'none free: send the money back', .1); s.pop(sum, .3); s.txt(foot, 'a phone is in one place, always', .4); s.w(.9); });
  }
};

SC.truth = {
  h: 376, alt: 'Redis says a fast no to most people, the database says the final yes to a few. After a crash the counter is rebuilt from the database',
  build(s) {
    const U = s.node(48, 92, 'users', 'crowd', null, 'chip', 76, 66), R = s.node(170, 92, 'zap', 'Redis', null, 'chan', 84, 66), D = s.node(330, 92, 'database', 'database', null, 'chan', 100, 66), rn = s.t(170, 38, 'left: 3', 'nm'), dn = s.t(330, 38, 'held 7 of 10', 'nm'), w1 = LINK(s, U, R, 'pipe'), w2 = LINK(s, R, D, 'ar'), msg = s.t(200, 190, '', 'nm sm'), L = ['100,000 a second', '170 a second'].map((t, i) => s.t([92, 254][i], 150, t, 'lb')), foot = s.t(200, 354, '', 'big'), Q = [s.box(20, 214, 360, 38, null, null, 'lane'), s.box(20, 260, 360, 38, null, null, 'lane')], qt = [s.t(36, 238, '', 'nm sm', 'start'), s.t(36, 284, '', 'nm sm', 'start')], qr = [s.t(364, 238, '', 'mono', 'end'), s.t(364, 284, '', 'mono', 'end')]; s.hide(Q);
    s.step('Redis stands in front and says “no” to nearly everybody. Only as many as there are phones get through to the database.', null, () => { s.pkt([86, 92], [128, 92], 'buy', 'val', .4, .1); s.pkt([86, 92], [128, 92], 'buy', 'err', .4, .4); s.pkt([86, 92], [128, 92], 'buy', 'err', .4, .7); s.pkt([212, 92], [280, 92], '1', 'val', .5, .6); s.w(1.4); });
    s.step('So the database has an easy life. It writes each hold with its own check. The final word is always there.', null, () => { s.cls(D, 'chan on', .1); s.show(Q, .1); s.txt(qt[0], 'Redis: fast no', .2); s.txt(qr[0], '99.8 of 100', .2); s.txt(qt[1], 'database: final yes', .5); s.txt(qr[1], 'the rest', .5); s.w(.9); });
    s.step('Suddenly Redis dies. Its copy takes over, but the copy missed the last message and thinks that four phones are left.', null, () => { s.cls(D, 'chan', .1); s.cls(R, 'chan err', .1); s.shake(R, .2); s.cls(R, 'chan warn', 1); s.txt(rn, 'left: 4', 1); s.pop(rn, 1); s.w(1.4); });
    s.step('Four more people pass Redis. The database has only three. For the fourth, the condition fails and no row changes.', null, () => { [0, 1, 2, 3].forEach(i => s.pkt([212, 92], [280, 92], i + 1, i < 3 ? 'val' : 'err', .4, .1 + i * .35)); ['held 8 of 10', 'held 9 of 10', 'held 10 of 10'].forEach((t, i) => s.txt(dn, t, .5 + i * .35)); s.shake(D, 1.6); s.txt(msg, 'number 4: sorry, sold out', 1.6); s.w(2); });
    s.step('One person got a “no” some seconds late. Nobody was sold a phone that does not exist.', null, () => { s.txt(foot, 'a wrong yes costs more than a late no', .2); s.pop(foot, .3); s.w(.7); });
    s.step('Then the counter is built again from the database: total, minus held, minus sold. The gate is closed for these few seconds.', null, () => { s.pkt([280, 92], [212, 92], '0', 'done', .5, .2); s.txt(rn, 'left: 0', .7); s.cls(R, 'chan ok', .7); s.txt(msg, 'left = total − held − sold', .3); s.txt(foot, 'Redis is a copy, not the truth', .8); s.w(1.2); });
  }
};
const SALEN = { app: [56, 50, 'smartphone', 'app'], cdn: [200, 50, 'globe', 'CDN'], gate: [56, 160, 'filter', 'waiting room', null, 'mbox', 100], sale: [200, 160, 'server', 'sale service', null, 'mbox', 100], red: [344, 160, 'zap', 'Redis', 'counter', 'chan'], db: [200, 270, 'database', 'database', 'holds', 'chan'], job: [344, 270, 'timer', 'give back'], pay: [56, 270, 'credit-card', 'payment'], ord: [200, 372, 'box', 'orders'], msg: [344, 372, 'bell', 'messages'] };
SC.grow = GROW('The flash sale drawing grows from three boxes to ten', SALEN, [
  { cap: 'Three boxes: app, service, database. On a normal day this is enough. Now five million people come at twelve.', add: ['app', 'sale', 'db'], link: [['app', 'sale'], ['sale', 'db']], go: [['app', 'sale', 'buy'], ['sale', 'db', '1']], foot: 'start with what must be right' },
  { cap: 'Problem: 250,000 page views a second. The page is the same for all, so the CDN gives it out.', add: ['cdn'], link: [['app', 'cdn']], go: [['cdn', 'app', 'page', 'ready'], ['cdn', 'app', 'page', 'ready']], foot: 'the page never reaches us' },
  { cap: 'Problem: 100,000 clicks a second. Nobody goes straight to the service any more. The waiting room lets in only as many as we can serve.', add: ['gate'], cut: [['app', 'sale']], link: [['app', 'gate'], ['gate', 'sale']], go: [['app', 'gate', 'ticket'], ['gate', 'sale', 'pass']], foot: 'people wait, errors do not happen' },
  { cap: 'Problem: everybody inside still wants the same row. Redis checks and takes in one step, and says “no” very quickly.', add: ['red'], link: [['sale', 'red']], go: [['sale', 'red', 'take'], ['red', 'sale', 'YOURS', 'ready'], ['sale', 'db', 'hold']], foot: 'the database still has the last word' },
  { cap: 'Problem: paying takes minutes, and some people never pay. So a phone is only held, and a job gives it back after ten minutes.', add: ['pay', 'job'], link: [['pay', 'db'], ['job', 'db']], go: [['pay', 'db', 'paid', 'done'], ['job', 'db', 'back', 'ready']], foot: 'held is not sold' },
  { cap: 'After payment, it is an order like any other. Messages and invoices can wait a minute.', add: ['ord', 'msg'], link: [['db', 'ord'], ['ord', 'msg']], go: [['db', 'ord', 'sold', 'done']], foot: 'the sale ends here' }]);
SC.fails = FAILS('A part of the sale fails, and three things buyers do keep working, wait or stop', { gate: [60, 50, 'filter', 'waiting room', null, 'mbox', 104], sale: [204, 50, 'server', 'sale service', null, 'mbox', 100], red: [344, 50, 'zap', 'Redis', null, 'chan'], pay: [60, 164, 'credit-card', 'payment', null, 'pbox', 104], db: [204, 164, 'database', 'database', null, 'chan', 100], cp: [344, 164, 'database', 'its copy', null, 'chan'] },
  [['gate', 'sale'], ['sale', 'red'], ['sale', 'db'], ['pay', 'db'], ['db', 'cp']], ['wait in the line', 'take a phone', 'pay for a held phone'], {
  'the database': [
    { cap: 'The database dies. No hold can be written, so nobody may hear “yours”, even if Redis would say so. Close the gate.', dead: ['db'], rows: ['works', 'stops', 'waits'], foot: 'no yes without a written hold' },
    { cap: 'The copy takes over. In a sale, each hold is only confirmed when the copy has it too. So no hold is lost.', back: ['cp'], go: [['sale', 'cp', 'hold']], rows: ['works', 'stops', 'works'], foot: '170 holds a second: waiting is fine' },
    { cap: 'Set the counter in Redis again from the holds. Then open the gate. The people in the line have only seen that it stood still for a moment.', hot: ['red'], go: [['sale', 'red', 'left']], rows: ['works', 'works', 'works'], foot: 'left = total − held − sold' }],
  'Redis': [
    { cap: 'The fast counter is gone. Nobody can take a phone. Whoever has one can still pay, because holds are in the database.', dead: ['red'], go: [['pay', 'db', 'paid', 'done']], rows: ['works', 'stops', 'works'], foot: 'Redis is needed for taking, not for paying' },
    { cap: 'A second Redis takes over. It may be a moment behind. So the gate stays closed until the counter is set from the database.', back: ['red'], go: [['sale', 'red', 'left']], rows: ['works', 'works', 'works'], foot: 'the database knows the right number' }],
  'the payment service': [
    { cap: 'Nobody can pay. If nothing is done, all holds end after ten minutes, and people lose their phones without a fault of their own.', dead: ['pay'], rows: ['works', 'works', 'stops'], foot: 'not their fault' },
    { cap: 'Move the end of all open holds by five minutes, with one update. Close the gate and tell people why.', hot: ['db'], rows: ['works', 'waits', 'waits'], foot: 'be fair to those who hold one' },
    { cap: 'Payments work again. Late ones are matched by the hold number. If a hold has ended, try to take a phone again, or send the money back.', back: ['pay'], go: [['pay', 'db', 'paid', 'done']], rows: ['works', 'works', 'works'], foot: 'no money without a phone' }] });
SC.cities = { h: 392, alt: 'Three warehouses with their own counters. Mumbai is empty, so Pune delivers, and a hold goes back to where it came from',
  build(s) {
    const X = [72, 200, 328], N = ['Mumbai', 'Pune', 'Delhi'].map((t, i) => s.box(X[i] - 58, 20, 116, 92, t, null, 'chan')), n = [1, 2, 3].map((v, i) => s.t(X[i], 90, v, 'huge')), P = s.node(72, 210, 'user', 'Asha', null, 'pbox', 88, 66), Q = s.node(200, 210, 'user', 'Ravi', null, 'pbox', 88, 66), who = s.t(136, 270, 'both live in Mumbai', 'lb'), H = s.box(268, 176, 124, 92, 'holds', null, 'parkbox'), h1 = s.t(280, 224, '', 'mono', 'start'), h2 = s.t(280, 248, '', 'mono', 'start'), msg = s.t(200, 312, '', 'nm sm'), foot = s.t(200, 372, '', 'nm'), all = s.t(200, 144, 'together: 6', 'nm sm');
    s.step('The phones are in three warehouses. Each one has its own counter. The nearest one with a phone should deliver.', null, () => { n.forEach((t, i) => s.pop(t, i * .15)); s.w(.8); });
    s.step('Asha lives in Mumbai. The script begins with the nearest counter. There is one left, so she gets it.', 'DECR', () => { GO(s, P, N[0], 'take', 'val', .5, .1); s.txt(n[0], '0', .6); s.pop(n[0], .6); s.txt(h1, 'Asha: Mumbai', .8); s.txt(all, 'together: 5', .7); s.cls(P, 'pbox ok', .8); s.w(1.2); });
    s.step('Ravi also lives in Mumbai. That counter is at 0. The script goes on to Pune, in the same step, and takes one there.', 'for i = 2, #KEYS do', () => { GO(s, Q, N[0], '0', 'err', .5, .1); GO(s, Q, N[1], 'take', 'val', .5, .8); s.txt(n[1], '1', 1.3); s.pop(n[1], 1.3); s.txt(h2, 'Ravi: Pune', 1.5); s.txt(all, 'together: 4', 1.4); s.cls(Q, 'pbox ok', 1.5); s.w(1.9); });
    s.step('The hold remembers the warehouse. It decides who packs the phone, and where it goes back to.', 'the hold remembers it', () => { s.cls(H, 'parkbox on', .1); s.pop([h1, h2], .3, 1.08); s.txt(msg, 'a hold = person + warehouse + end time', .2); s.w(.9); });
    s.step('Ravi does not pay. His phone goes back to Pune, not to Mumbai. Otherwise Mumbai would promise a phone that is not there.', null, () => { s.cls(H, 'parkbox', .1); s.txt(h2, '', .3); s.cls(Q, 'pbox', .3); s.pkt([286, 176], [226, 114], '+1', 'ready', .5, .3); s.txt(n[1], '2', .9); s.pop(n[1], .9); s.txt(all, 'together: 5', .9); s.txt(msg, 'back to where it came from', .1); s.w(1.4); });
    s.step('“Sold out” is only true when all counters are at 0. And the rule “one for each person” is checked once, for all warehouses together.', 'ONE PER PERSON', () => { s.txt(msg, '', .1); s.pop(all, .2); s.txt(foot, 'many counters, one rule for people', .4); s.w(1); });
  } };

DG.bigpicture = PLAN([['0', 'Ask and count', 'how many phones, how many people?', 'message-square'], ['8', 'Draw', 'gate, counter, holds, orders', 'boxes'], ['18', 'Go deep', 'the first second, the last phone', 'layers'], ['35', 'Harder questions', 'bots, a crash, ten cities', 'triangle-alert'], ['42', 'Close', 'what can still go wrong', 'circle-check']]);
DG.picture = ARCH(444, 'App to CDN and gate, then sale service with Redis and database, then payment', {
  app: [56, 50, 'smartphone', 'app'], cdn: [200, 50, 'globe', 'CDN'], gate: [56, 160, 'filter', 'waiting room', null, 'mbox', 100], sale: [200, 160, 'server', 'sale service', null, 'mbox', 100],
  red: [344, 160, 'zap', 'Redis', 'counter', 'chan'], db: [200, 270, 'database', 'database', 'holds', 'chan'], job: [344, 270, 'timer', 'give back'], pay: [56, 270, 'credit-card', 'payment'], ord: [200, 372, 'box', 'orders'], msg: [344, 372, 'bell', 'messages'] },
  [['app', 'cdn', 1], ['app', 'gate', 2], ['gate', 'sale', 3], ['sale', 'red', 4], ['sale', 'db', 5], ['pay', 'db', 6], ['job', 'db', 7], ['db', 'ord', 8], ['ord', 'msg']], 'each box sees fewer people than the one before');
DG.start = { h: 262, alt: 'Which part of the page comes from where',
  draw(s) {
    [['page, pictures, price', 'CDN', 'the same for all, 60 seconds old is fine', 'ready', 360], ['what time is it?', 'time server', 'never from a copy', 'ready', 200], ['give me a ticket', 'waiting room', 'one short write', 'run', 150], ['take a phone', 'sale service', 'only with a pass', 'block', 14]].forEach(([a, b, c, k, w], i) => { const y = 14 + i * 52; s.t(12, y + 12, a, 'nm sm', 'start'); s.t(388, y + 12, b, 'lb', 'end'); s.bar(12, y + 22, w, 9, k === 'block' ? 'hot' : k === 'run' ? '' : 'ready', 376); }); s.t(200, 244, 'long bar: many requests, simple answer', 'nm sm');
  } };
DG.queue = { h: 250, alt: 'With and without a waiting room',
  draw(s) {
    s.t(100, 24, 'without', 'nm sm'); s.t(300, 24, 'with', 'nm sm'); s.box(8, 38, 184, 150, null, null, 'pbox err'); s.box(208, 38, 184, 150, null, null, 'pbox ok'); for (let i = 0; i < 12; i++) s.tok('', 34 + (i % 4) * 28, 66 + (i / 4 | 0) * 30, 'ready', 9); s.node(160, 96, 'server', 'shop', null, 'pbox err', 52, 60); for (let i = 0; i < 8; i++) s.tok('', 226 + (i % 2) * 24, 60 + (i / 2 | 0) * 27, 'ready', 9); s.wire('M282 50V150', 'pipe'); [0, 1].forEach(i => s.tok('', 304, 84 + i * 28, 'run', 9)); s.node(356, 96, 'server', 'shop', null, 'pbox ok', 56, 60); s.t(100, 172, 'everybody gets errors', 'lb'); s.t(300, 172, 'most wait, some buy', 'lb'); s.t(200, 226, 'waiting is honest, an error page is not', 'nm sm');
  } };
DG.stock = { h: 250, alt: 'Three ways to take the last phone',
  draw(s) {
    [['read, then write', 'sells twice', 'err', 'never'], ['UPDATE with a condition', 'correct, one lock for all', 'ok', 'up to some thousand a second'], ['script in Redis', 'correct, in memory', 'on', 'far more, for one phone model']].forEach(([a, b, c, d], i) => { const y = 10 + i * 68; s.box(8, y, 384, 58, null, null, 'pbox ' + c); s.t(22, y + 24, a, 'nm sm', 'start'); s.t(22, y + 44, b, 'lb', 'start'); s.t(378, y + 44, d, 'lb', 'end'); }); s.t(200, 234, 'numbers 2 and 3 work together', 'nm sm');
  } };
DG.hold = { h: 246, alt: 'State diagram of a hold: held, sold, expired',
  draw(s) {
    const B = { held: s.box(24, 84, 104, 48, 'held', null, 'pbox warn', { c: 1 }), sold: s.box(272, 28, 104, 48, 'sold', null, 'pbox ok', { c: 1 }), exp: s.box(272, 140, 104, 48, 'expired', null, 'pbox', { c: 1 }) }; s.arrow('M132 98L266 58'); s.arrow('M132 118L266 158'); s.arrow('M324 136V82', 'ar dash'); s.t(192, 62, 'paid', 'lb'); s.t(192, 162, '10 minutes', 'lb'); s.t(334, 112, 'late, one free', 'lb', 'end').v.x = 314; s.t(200, 226, 'paid but none free: send the money back', 'nm sm');
  } };
DG.truth = { h: 230, alt: 'Two kinds of mistakes and which one is acceptable',
  draw(s) {
    [['said yes, no phone there', ['angry customer', 'cancelled order', 'bad news about us'], 'err', 100], ['said no, one was there', ['sold a minute later', 'to the next person', ''], 'ok', 300]].forEach(([t, L, c, x]) => { s.box(x - 94, 12, 188, 138, null, null, 'pbox ' + c); s.t(x, 38, t, 'nm sm'); L.forEach((l, i) => s.t(x, 72 + i * 26, l, 'lb')); }); s.t(200, 182, 'choose the design', 'nm sm'); s.t(200, 204, 'in which only the right one can happen', 'nm sm');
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
