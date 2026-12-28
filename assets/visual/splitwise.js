{
const GUIDE = {"key":"guide-lld-expense-splitting"};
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
/* Rows of people. A bar to the right gets money, a bar to the left owes it. */
const people = (s, names, y0, dy, scale, opt = {}) => {
  const X = opt.x || 214, R = {}; s.wire(`M${X} ${y0 - 18}V${y0 + dy * (names.length - 1) + 18}`, 'dash');
  names.forEach((n, i) => { const y = y0 + i * dy; s.t(8, y + 5, n, 'nm sm', 'start'); R[n] = { v: 0, y, pos: s.bar(X, y - 8, 0, 16, 'done'), neg: s.bar(X, y - 8, 0, 16, 'hot'), t: s.t(112, y + 5, '0', 'mono', 'end') }; });
  R.add = (n, d, at = 0, dur = .5) => { const r = R[n], a = r.v, b = r.v = a + d, p = v => Math.max(v, 0) * scale, m = v => Math.max(-v, 0) * scale; if (p(a) !== p(b)) s.wd(r.pos, p(b), dur, at); if (m(a) !== m(b)) { s.wd(r.neg, m(b), dur, at); s.mv(r.neg, X - m(b), null, dur, at, linear); } s.count(r.t, a, b, dur, at, v => (v = Math.round(v)) > 0 ? '+' + v : v < 0 ? '-' + -v : '0'); };
  return R;
};

SC.play = {
  h: 400, alt: 'Four friends share three bills and settle up at the end',
  params: [{ k: 'dinner', label: 'Dinner is paid by', opts: ['ravi', 'kabir'], def: 'ravi' }, { k: 'end', label: 'Pay back', opts: ['simplified', 'bill by bill'], def: 'simplified' }],
  build(s) {
    const N = ['asha', 'ravi', 'meera', 'kabir'], simple = s.p.end === 'simplified', R = people(s, N, 34, 40, .026), B = [['hotel', 8000, 'asha', N], ['dinner', 2400, s.p.dinner, N], ['taxi', 600, 'meera', ['meera', 'kabir']]];
    const c = B.map(([n, a], i) => s.box(8 + i * 131, 196, 122, 58, n, String(a), 'pbox', { c: 1 })), who = B.map((_, i) => s.t(69 + i * 131, 274, '', 'lb')), foot = s.t(200, 384, '', 'nm sm');
    const bill = ([n, a, p, L], i) => { s.cls(c[i], 'pbox on'); s.pop(c[i]); s.txt(who[i], p + ' paid', .1); R.add(p, a, .3); L.forEach((q, k) => R.add(q, -a / L.length, 1.2 + (q === p ? .1 : k * .05))); s.cls(c[i], 'pbox', 2); s.w(2.1); };
    s.step('Four friends are on a trip. A bar to the right means: this person gets money. To the left: this person owes money.', null, () => { c.forEach((q, i) => s.pop(q, i * .15)); s.w(.7); });
    s.step('asha pays the hotel for everyone. First she gets the full amount. Then each share is taken off, hers too.', null, () => bill(B[0], 0));
    s.step(`${s.p.dinner} pays the dinner for all four. The same two moves again.`, null, () => bill(B[1], 1));
    s.step('meera pays the taxi, which only she and kabir used. The others do not move.', null, () => bill(B[2], 2));
    let pays = [];
    if (simple) { const o = N.map(n => [n, R[n].v]); for (;;) { const g = o.reduce((a, b) => b[1] > a[1] ? b : a), l = o.reduce((a, b) => b[1] < a[1] ? b : a); if (g[1] <= 0) break; const m = Math.min(g[1], -l[1]); pays.push([l[0], g[0], m]); g[1] -= m; l[1] += m; } } else B.forEach(([, a, p, L]) => L.forEach(q => q !== p && pays.push([q, p, a / L.length])));
    s.step(simple ? `Now they settle. The one who owes most pays the one who gets most. After ${pays.length} payments everyone is at zero.` : `Now they pay back bill by bill. Everyone ends at zero, but it takes ${pays.length} payments.`, null, () => { const d = simple ? 1 : .65; pays.forEach(([f, t, m], i) => { const col = simple ? 200 : i % 2 ? 300 : 100, y = 306 + (simple ? i : i >> 1) * 20, l = s.t(col, y, `${f} → ${t}  ${m}`, 'mono'); s.hide(l); s.show(l, i * d, .15); R.add(f, m, i * d + .1, d * .7); R.add(t, -m, i * d + .1, d * .7); }); s.txt(foot, `${pays.length} payments`, pays.length * d); s.pop(foot, pays.length * d); s.w(pays.length * d + .4); });
  }
};

SC.split = {
  h: 356, alt: 'Three rules cut the same bill in different ways, and each gives one share per person',
  build(s) {
    const N = ['asha', 'ravi', 'meera'], X = [80, 200, 320], base = 270, bill = s.item('1000', 200, 30, 'ready', 60), T = ['Equal', 'Percent', 'Exact'].map((n, i) => s.box(8 + i * 131, 58, 122, 40, n, null, 'pbox', { c: 1 })), col = X.map(x => s.col(x, base, 54, 0, 'run')), v = X.map(x => s.t(x, base - 10, '', 'mono')), note = X.map(x => s.t(x, 312, '', 'lb')), foot = s.t(200, 340, '', 'big'); s.wire(`M20 ${base}H380`); X.forEach((x, i) => s.t(x, 292, N[i], 'nm sm'));
    const go = (k, L, W, sum, c = 'run') => { T.forEach((t, i) => s.cls(t, i === k ? 'pbox on' : 'pbox')); s.pop(T[k]); L.forEach((a, i) => { s.cls(col[i], c, .2); s.ht(col[i], a * .22, .5, .2 + i * .1); s.mv(v[i], null, base - 10 - a * .22, .5, .2 + i * .1); s.txt(v[i], W[i][0], .3); s.txt(note[i], W[i][1], .3); }); s.txt(foot, sum, .9); s.w(1.2); };
    s.step('A bill of 1000 for three people. There are several ways to cut it, and more will come.', null, () => { s.pop(bill); T.forEach((t, i) => s.pop(t, .3 + i * .15)); s.w(1); });
    s.step('Equal: the same weight for everyone. Percent and equal can use one function, because both are only weights.', ['type Equal', 'byWeight(amount, weights)'], () => go(0, [334, 333, 333], [['333.34', 'weight 1'], ['333.33', 'weight 1'], ['333.33', 'weight 1']], 'together 1000.00'));
    s.step('Percent: the weights are given. Now the shares differ.', ['type Percent', 'byWeight(amount, p)'], () => go(1, [500, 300, 200], [['500', '50 %'], ['300', '30 %'], ['200', '20 %']], 'together 1000'));
    s.step('Exact: the amounts are given. Nothing to calculate, but something to check.', null, () => go(2, [600, 150, 250], [['600', 'given'], ['150', 'given'], ['250', 'given']], 'together 1000'));
    s.step('Somebody types 50, 30 and 10 percent. A tenth of the bill belongs to nobody, so the rule says no.', ['sum != 100', 'ErrShares'], () => { go(1, [500, 300, 100], [['500', '50 %'], ['300', '30 %'], ['100', '10 %']], 'only 90 %: refused', 'err'); s.shake(bill, 1.1); s.w(.4); });
    s.step('All rules have the same shape: an amount goes in, one share per person comes out. The group never needs to know which rule it was.', 'type Rule interface', () => { T.forEach(t => s.cls(t, 'pbox ok')); [500, 300, 200].forEach((a, i) => { s.cls(col[i], 'done'); s.ht(col[i], a * .22, .4); s.mv(v[i], null, base - 10 - a * .22, .4); s.txt(v[i], a); s.txt(note[i], ''); }); s.txt(foot, 'amount → share per person'); s.pop(foot, .3); s.w(.9); });
  }
};

SC.cent = {
  h: 340, alt: 'One hundred rupees for three people: rounding down leaves one paisa, which goes to one person',
  build(s) {
    const N = ['asha', 'ravi', 'meera'], X = [80, 200, 320], top = s.t(200, 40, '100.00 / 3', 'huge'), sub = s.t(200, 70, '', 'lb'), b = X.map((x, i) => s.box(x - 56, 110, 112, 74, N[i], null, 'pbox', { c: 1 })), v = X.map(x => s.t(x, 172, '', 'mono')), sum = s.t(200, 224, '', 'nm'), foot = s.t(200, 320, '', 'big'), coin = s.tok('1', 200, 262, 'run', 14), coin2 = s.tok('1', 236, 262, 'run', 14); s.hide([coin, coin2]);
    const set = (L, at = .2) => v.forEach((q, i) => s.txt(q, L[i], at + i * .1));
    s.step('Three people share 100 rupees. The calculator says 33.3333 and does not stop.', null, () => { s.pop(top); set(['33.33…', '33.33…', '33.33…']); s.w(.7); });
    s.step('Numbers with a decimal point are not exact in a computer. Add up enough of them, and the group no longer comes to zero.', null, () => { s.txt(top, '0.1 + 0.2'); s.txt(sub, '= 0.30000000000000004'); s.cls(b, 'pbox err', .4); s.txt(foot, 'never use float64 for money', .4); s.pop(foot, .4); s.w(.8); });
    s.step('So count in paise, with whole numbers. 10000 paise for three, rounded down: 3333 each.', 'amount * w / total', () => { s.cls(b, 'pbox'); s.txt(foot, ''); s.txt(top, '10000 / 3'); s.txt(sub, 'paise'); set([3333, 3333, 3333]); s.txt(sum, 'together 9999', .6); s.w(1); });
    s.step('One paisa is left. It must go to someone, otherwise the money does not add up.', 'left -= shares[person]', () => { s.fade(coin, 1, .2); s.pop(coin, .3); s.txt(foot, 'whose is it?', .3); s.w(.8); });
    s.step('All three lost the same by rounding, so the name decides. asha pays 3334. Always the same rule, so always the same result.', 'shares[parts[i].person]++', () => { s.mv(coin, X[0], 206, .5); s.fade(coin, 0, .15, .5); s.txt(v[0], 3334, .5); s.cls(b[0], 'pbox on', .5); s.txt(sum, 'together 10000', .6); s.txt(foot, 'adds up, exactly', .6); s.w(.9); });
    s.step('With 50, 30 and 20 percent of 99999, two paise are left. They go to those who lost most: meera lost 0.8, ravi 0.7, asha only 0.5.', ['amount * w % total', 'slices.SortFunc'], () => { s.txt(top, '99999'); s.txt(sub, '50 %, 30 %, 20 %'); s.cls(b[0], 'pbox'); set([49999, 29999, 19999], .1); s.txt(sum, 'together 99997', .4); s.txt(foot, 'the largest loss first', .4); s.mv(coin, 200, 262, .05, .5); s.fade([coin, coin2], 1, .2, .7); s.mv(coin2, X[2], 206, .5, 1.3); s.fade(coin2, 0, .15, 1.8); s.txt(v[2], 20000, 1.8); s.cls(b[2], 'pbox on', 1.8); s.mv(coin, X[1], 206, .5, 1.5); s.fade(coin, 0, .15, 2); s.txt(v[1], 30000, 2); s.cls(b[1], 'pbox on', 2); s.txt(sum, 'together 99999', 2.1); s.w(2.4); });
  }
};

SC.net = {
  h: 372, alt: 'Seven debts between pairs become one number for each person',
  build(s) {
    const P = { asha: [70, 74], ravi: [330, 74], meera: [70, 250], kabir: [330, 250] }, foot = s.t(200, 354, '', 'big'), nd = {}, vt = {}, sum = s.t(200, 322, '', 'mono');
    const L = [['M288 60H114', '2000', 200, 50], ['M62 220V106', '2000', 34, 168], ['M306 222L106 98', '2000', 226, 158], ['M112 84H286', '600', 176, 102], ['M100 222L298 104', '600', 122, 194], ['M338 220V106', '600', 362, 168], ['M288 254H114', '300', 200, 246]], W = L.map(([d, n, x, y], i) => ({ w: s.arrow(d, i < 3 ? 'ar warn' : i < 6 ? 'ar ready' : 'ar vio'), t: s.t(x, y, n, 'lb') })); s.hide(W.flatMap(q => [q.w, q.t]));
    Object.entries(P).forEach(([n, [x, y]]) => { nd[n] = s.box(x - 40, y - 28, 80, 56, n, null, 'pbox', { c: 1 }); vt[n] = s.t(x, y + 18, '', 'mono'); }); const show = (i, at) => s.fade([W[i].w, W[i].t], 1, .2, at);
    s.step('The first idea: write down who owes whom. After the hotel, three people owe asha 2000 each.', null, () => { [0, 1, 2].forEach((i, k) => show(i, k * .2)); s.w(.9); });
    s.step('After the dinner everyone owes ravi 600. ravi owes asha, and asha owes ravi.', null, () => { [3, 4, 5].forEach((i, k) => show(i, k * .2)); s.w(.9); });
    s.step('The taxi adds one more. Three bills, four people, seven debts. With thirty people nobody can read this.', null, () => { show(6, 0); s.txt(foot, '7 debts for 3 bills', .2); s.pop(foot, .2); s.w(.8); });
    s.step('Now the better question: how much does each person get or owe in total? What he paid, minus his shares.', ['+= sign * e.Amount', '-= sign * share'], () => { s.fade(W.flatMap(q => [q.w, q.t]), .12, .3); s.txt(foot, ''); [['asha', '+5400'], ['ravi', '-200'], ['meera', '-2300'], ['kabir', '-2900']].forEach(([n, v], i) => { s.txt(vt[n], v, .3 + i * .25); s.cls(nd[n], i ? 'pbox warn' : 'pbox ok', .3 + i * .25); s.pop(nd[n], .3 + i * .25); }); s.w(1.5); });
    s.step('One number per person is enough. And there is a gift: all of them together are zero, after every bill. That is your best test.', 'balance  map[string]int64', () => { s.fade(W.flatMap(q => [q.w, q.t]), 0, .3); s.txt(sum, '5400 - 200 - 2300 - 2900 = 0', .3); s.txt(foot, 'money is moved, never made', .4); s.pop(foot, .4); s.w(1); });
  }
};

SC.retry = {
  h: 330, alt: 'The phone sends the same expense twice. With an ID chosen by the phone it counts once',
  build(s) {
    const ph = s.node(56, 86, 'smartphone', 'phone', 'dinner 2400', 'pbox', 100, 84), sv = s.node(344, 86, 'server', 'server', '', 'chan', 100, 84), id = s.t(56, 152, '', 'mono'), bal = s.t(344, 152, '', 'mono'), list = [0, 1].map(i => s.box(244, 172 + i * 44, 148, 36, '', null, 'chip', { c: 1 })), foot = s.t(200, 312, '', 'big'), cut = s.icon(200, 100, 'circle-x', 26); s.hide([...list, cut]);
    const send = (l, at = 0) => s.flow([[112, 72], [288, 72]], l, 'ready', .6, at), back = (l, at, x = 112) => s.flow([[288, 102], [x, 102]], l, 'done', .5, at);
    s.step('ravi adds the dinner. The server stores it, and his balance goes up.', null, () => { send('Add'); s.fade(list[0], 1, .2, .6); s.txt(list[0].t, 'dinner 2400', .6); s.txt(bal, 'ravi +1800', .8); s.pop(sv, .8); s.w(1.2); });
    s.step('But the answer gets lost in a tunnel. The phone does not know whether it worked, so it sends again.', null, () => { back('ok', 0, 206); s.fade(cut, 1, .15, .5); s.shake(ph, .8); s.w(1.2); });
    s.step('For the server this is a new expense. Now the dinner counts twice, and everyone owes too much.', null, () => { s.fade(cut, 0, .1); send('Add'); s.fade(list[1], 1, .2, .6); s.txt(list[1].t, 'dinner 2400', .6); s.cls(list[1], 'chip err', .7); s.txt(bal, 'ravi +3600', .7); s.cls(sv, 'chan err', .7); s.txt(foot, 'one dinner, two entries', .7); s.pop(foot, .7); s.w(1.1); });
    s.step('The cure: the phone makes up an ID before the first try, and sends the same ID every time.', 'so a retry is safe', () => { s.fade(list, 0, .2); s.cls(list[1], 'chip', .3); s.cls(sv, 'chan'); s.txt(bal, 'ravi 0'); s.txt(foot, ''); s.txt(id, 'id 7f3a', .2); s.pop(id, .2); send('Add 7f3a', .5); s.fade(list[0], 1, .2, 1.1); s.txt(list[0].t, '7f3a dinner', 1.1); s.txt(bal, 'ravi +1800', 1.2); s.w(1.6); });
    s.step('The second try finds the ID in the list. Nothing changes, and the phone gets the first answer again.', ['g.expenses[e.ID]; ok', 'return old, nil'], () => { send('Add 7f3a'); s.cls(list[0], 'chip on', .7); s.pop(list[0], .7); back('ok', 1); s.cls(ph, 'pbox ok', 1.5); s.txt(foot, 'two tries, one entry', 1.4); s.pop(foot, 1.4); s.w(1.9); });
  }
};

SC.undo = {
  h: 330, alt: 'A wrong expense is taken back by applying it the other way round',
  build(s) {
    const R = people(s, ['meera', 'kabir'], 36, 44, .03), E = [0, 1].map(i => s.box(30, 128 + i * 56, 340, 46, '', '', 'pbox')), mk = [0, 1].map(i => s.t(356, 156 + i * 56, '', 'lb', 'end')), foot = s.t(200, 312, '', 'big'), sign = s.t(200, 268, '', 'mono'); s.hide(E);
    s.step('meera wants to enter the taxi: 600, shared with kabir. She types one zero too many.', null, () => { s.show(E[0]); s.txt(E[0].t, 'taxi 6000'); s.txt(E[0].s, 'meera 3000, kabir 3000'); R.add('meera', 3000, .3); R.add('kabir', -3000, .3); s.cls(E[0], 'pbox err', .9); s.txt(mk[0], 'typing error', .9); s.w(1.3); });
    s.step('Do not repair the balances by hand. The expense still knows who paid and what everyone’s share was.', 'e, ok := g.expenses[id]', () => { s.pop(E[0]); s.txt(foot, 'the entry knows everything', .2); s.w(.7); });
    s.step('So apply it once more, with the sign turned around. The balances are exactly where they were.', 'g.apply(e, -1)', () => { s.txt(sign, 'sign = -1'); R.add('meera', -3000, .3); R.add('kabir', 3000, .3); s.cls(E[0], 'pbox', .8); s.fade(E[0], .45, .3, .8); s.txt(mk[0], 'removed', .8); s.txt(foot, 'plus and minus give zero', .8); s.w(1.3); });
    s.step('Changing an expense is just: take the old one back, add the new one.', null, () => { s.txt(sign, 'sign = +1'); s.show(E[1]); s.txt(E[1].t, 'taxi 600'); s.txt(E[1].s, 'meera 300, kabir 300'); R.add('meera', 300, .4); R.add('kabir', -300, .4); s.cls(E[1], 'pbox ok', .9); s.txt(foot, 'edit = remove + add', .5); s.w(1.2); });
    s.step('The old entry stays known as removed. If a late retry of it arrives, it is not added again.', 'g.removed[id] = true', () => { s.fade(E[0], .8, .2); s.pop(E[0], .2); s.txt(sign, ''); s.txt(foot, 'removed, but not forgotten'); s.w(.8); });
  }
};

SC.simplify = {
  h: 368, alt: 'The one who owes most pays the one who gets most until everyone is at zero',
  build(s) {
    const R = people(s, ['asha', 'ravi', 'meera', 'kabir'], 44, 42, .026), foot = s.t(200, 350, '', 'big'), L = [0, 1, 2].map(i => s.t(200, 236 + i * 26, '', 'mono')); s.t(214, 16, 'owes  |  gets', 'lb');
    const V = { asha: 5400, ravi: -200, meera: -2300, kabir: -2900 }, pay = (i, f, m, at) => { s.txt(L[i], `${f} → asha  ${m}`, at); R.add(f, m, at + .1, .7); R.add('asha', -m, at + .1, .7); };
    s.step('These are the balances after the trip. It does not matter any more which bill they came from.', null, () => { Object.keys(V).forEach((n, i) => R.add(n, V[n], i * .1)); s.w(1); });
    s.step('Take the two largest: kabir owes most, asha gets most. kabir pays the smaller of the two numbers.', ['biggestFirst(owes)', 'min(g.open, o.open)'], () => { pay(0, 'kabir', 2900, .3); s.txt(foot, 'kabir is finished', 1.1); s.w(1.5); });
    s.step('Now kabir is at zero and never comes back. Sort again. meera owes most now.', 'owes = owes[1:]', () => { pay(1, 'meera', 2300, .2); s.txt(foot, 'meera is finished', 1); s.w(1.4); });
    s.step('ravi pays the rest. The last payment always finishes two people, because everything adds up to zero.', 'len(gets) > 0', () => { pay(2, 'ravi', 200, .2); s.txt(foot, 'ravi and asha are finished', 1); s.w(1.4); });
    s.step('Every payment finishes at least one person, and the last one two. So n people need at most n - 1 payments: here 3 instead of 7.', null, () => { s.txt(foot, '4 people, 3 payments'); s.pop(foot); L.forEach((l, i) => s.pop(l, .2 + i * .15)); s.w(.9); });
  }
};

SC.fewest = {
  h: 384, alt: 'The greedy way needs four payments. Two groups that add up to zero need only three',
  build(s) {
    const V = [['asha', '+500'], ['ravi', '+400'], ['meera', '-400'], ['kabir', '-300'], ['zoya', '-200']], b1 = s.box(8, 110, 150, 96, null, null, 'chan'), b2 = s.box(166, 110, 226, 96, null, null, 'chan'), y0 = 66, x0 = i => 42 + i * 79, o = V.map(([n, v], i) => s.box(x0(i) - 35, y0 - 28, 70, 56, n, v, v[0] === '+' ? 'pbox ok' : 'pbox warn', { c: 1 })), foot = s.t(200, 364, '', 'big'), lab = s.t(200, 24, '', 'nm sm'), L = [0, 1, 2, 3].map(i => s.t(200, 236 + i * 25, '', 'mono')), z1 = s.t(83, 194, '400 - 400 = 0', 'lb'), z2 = s.t(279, 194, '500 - 300 - 200 = 0', 'lb'); s.hide([b1, b2, z1, z2]);
    s.step('Five people. Is the simple way always the best way? This is a question for the last ten minutes.', null, () => { o.forEach((q, i) => s.pop(q, i * .12)); s.w(.8); });
    s.step('The simple way: the largest pays the largest. It ends with four payments. That is n - 1.', null, () => { s.txt(lab, 'largest with largest'); ['meera → asha 400', 'kabir → ravi 300', 'zoya → asha 100', 'zoya → ravi 100'].forEach((t, i) => { s.txt(L[i], t, i * .35); }); s.txt(foot, '4 payments', 1.4); s.pop(foot, 1.4); s.w(1.7); });
    s.step('Look again. ravi gets 400 and meera owes 400. These two can settle alone, with one payment.', 'sum[mask] == 0', () => { L.forEach(l => s.txt(l, '')); s.txt(foot, ''); s.txt(lab, 'look for groups that add up to zero'); s.show([b1], .2); s.mv(o[1], 46, 152, .5, .3); s.mv(o[2], 120, 152, .5, .4); s.show(z1, .9); s.txt(L[0], 'meera → ravi 400', 1); s.w(1.3); });
    s.step('The other three also add up to zero. Three people need two payments.', 'sets[mask]++', () => { s.show([b2], .1); s.mv(o[0], 206, 152, .5, .2); s.mv(o[3], 279, 152, .5, .3); s.mv(o[4], 352, 152, .5, .4); s.show(z2, .9); s.txt(L[1], 'kabir → asha 300', 1); s.txt(L[2], 'zoya → asha 200', 1.2); s.txt(foot, '3 payments', 1.3); s.pop(foot, 1.3); s.w(1.7); });
    s.step('Each extra group saves one payment. But to find the most groups you must try all subsets: 32 for 5 people, over a billion for 30.', ['1<<n', 'return n - sets'], () => { s.pop([b1, b2]); s.txt(foot, '5 people - 2 groups = 3 payments'); s.w(.7); });
  }
};

DG.bigpicture = { h: 420, alt: 'The 45 minutes of the interview: ask, model, write, extend, close',
  draw(s) {
    s.wire('M40 34V392', 'pipe'); [['0', 'Ask', 'which splits, one currency, groups', 'message-square', ''], ['5', 'Model', 'expense, rule, one number per person', 'boxes', ''], ['13', 'Write', 'split without losing a paisa, add', 'code', ' on'], ['28', 'Extend', 'fewer payments, undo, retries', 'layers', ''], ['42', 'Close', 'say what you would do next', 'circle-check', '']].forEach(([m, a, b, i, c], k) => { const y = 44 + k * 82; s.tok(m, 40, y, k === 2 ? 'run' : 'ready', 20); s.box(80, y - 30, 312, 60, null, null, 'pbox' + c); s.icon(108, y, i, 24); s.t(136, y - 4, a, 'nm', 'start'); s.t(136, y + 15, b, 'lb', 'start'); });
  } };

DG.split = { h: 240, alt: 'The bill does not know the rule. Three rules fit behind one interface',
  draw(s) {
    s.box(8, 72, 110, 64, 'Group', 'adds and counts', 'pbox', { c: 1 }); s.box(150, 72, 90, 64, 'Rule', 'Shares()', 'pbox on', { c: 1 }); s.arrow('M120 104H146', 'ar on'); [['Equal', 'who?'], ['Percent', '50, 30, 20'], ['Exact', '600, 150, 250'], ['next year', 'by nights']].forEach(([a, b], i) => { const y = 10 + i * 48; s.box(276, y, 116, 42, null, null, i === 3 ? 'pbox warn' : 'chan'); s.t(334, y + 18, a, 'nm sm'); s.t(334, y + 34, b, 'lb'); s.wire(`M242 104L274 ${y + 21}`); }); s.t(200, 226, 'a new rule changes nothing on the left', 'nm sm');
  } };

DG.cent = { h: 232, alt: 'Three ways to round 100 rupees for three people',
  draw(s) {
    [['round down for all', '33.33 + 33.33 + 33.33', '99.99', 'pbox err'], ['round up for all', '33.34 + 33.34 + 33.34', '100.02', 'pbox err'], ['give out what is left', '33.34 + 33.33 + 33.33', '100.00', 'pbox ok']].forEach(([a, b, c, k], i) => { const y = 12 + i * 60; s.box(8, y, 384, 52, null, null, k); s.t(22, y + 22, a, 'nm sm', 'start'); s.t(22, y + 40, b, 'lb', 'start'); s.t(378, y + 32, c, 'mono', 'end'); }); s.t(200, 216, 'only one of them is the bill', 'nm sm');
  } };

DG.net = { h: 256, alt: 'A table of all pairs grows quickly, a list of balances does not',
  draw(s) {
    s.t(100, 24, 'who owes whom', 'nm sm'); s.t(300, 24, 'one number each', 'nm sm'); s.box(8, 38, 184, 136, null, null, 'pbox err'); s.box(208, 38, 184, 136, null, null, 'pbox ok'); for (let r = 0; r < 4; r++) { for (let c = 0; c < 4; c++) s.item(r === c ? '' : '?', 46 + c * 36, 58 + r * 32, r === c ? 'idle' : 'hot', 28); s.item(['+5400', '-200', '-2300', '-2900'][r], 300, 58 + r * 32, r ? 'hot' : 'done', 66); } s.t(100, 200, '30 people: 435 pairs', 'lb'); s.t(300, 200, '30 people: 30 numbers', 'lb'); s.t(200, 238, 'the numbers always add up to zero', 'nm sm');
  } };

DG.retry = { h: 226, alt: 'If the server chooses the ID each try is new. If the phone chooses it, both tries are the same',
  draw(s) {
    [['the server chooses the ID', ['try 1 → 41', 'try 2 → 42'], 'two entries', 'pbox err', 100], ['the phone chooses it', ['try 1: 7f3a', 'try 2: 7f3a'], 'one entry', 'pbox ok', 300]].forEach(([t, L, f, c, x]) => { s.t(x, 26, t, 'nm sm'); s.box(x - 92, 40, 184, 110, null, null, c); L.forEach((l, i) => s.t(x, 74 + i * 28, l, 'mono')); s.t(x, 138, f, 'lb'); }); s.t(200, 184, 'the same idea protects payments,', 'nm sm'); s.t(200, 204, 'orders and messages', 'nm sm');
  } };

DG.undo = { h: 246, alt: 'The list of entries is the truth, the balances are only the sum',
  draw(s) {
    s.box(8, 34, 220, 150, 'the list', null, 'pbox on'); [['+ hotel 8000', 'mono'], ['+ taxi 6000', 'mono'], ['- taxi 6000', 'mono'], ['+ taxi 600', 'mono']].forEach(([t, c], i) => s.t(24, 84 + i * 26, t, c, 'start')); s.arrow('M232 108H272', 'ar on'); s.t(252, 96, 'sum', 'lb'); s.box(276, 64, 116, 88, null, null, 'chan'); s.t(334, 94, 'balances', 'nm'); s.t(334, 126, 'can always be', 'lb'); s.t(334, 142, 'counted again', 'lb'); s.t(200, 214, 'a shopkeeper crosses out and writes a new line,', 'nm sm'); s.t(200, 234, 'he never uses a rubber', 'nm sm');
  } };

DG.simplify = { h: 246, alt: 'Seven payments before, three after, and everyone ends with the same money',
  draw(s) {
    const pts = (x, y) => ({ a: [x - 56, y - 42], r: [x + 56, y - 42], m: [x - 56, y + 42], k: [x + 56, y + 42] }), node = (p, k, c) => s.tok(k, p[0], p[1], c, 16), join = (p, q, c, o = 0) => { const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l; s.arrow(`M${p[0] + ux * 19 - uy * o} ${p[1] + uy * 19 + ux * o}L${q[0] - ux * 22 - uy * o} ${q[1] - uy * 22 + ux * o}`, c); };
    const A = pts(100, 100), B = pts(300, 100); s.t(100, 24, 'bill by bill: 7', 'nm sm'); s.t(300, 24, 'simplified: 3', 'nm sm'); [['r', 'a', 5], ['m', 'a', 0], ['k', 'a', 0], ['a', 'r', 5], ['m', 'r', 0], ['k', 'r', 0], ['k', 'm', 0]].forEach(([p, q, o]) => join(A[p], A[q], 'ar warn', o)); [['r', 'a'], ['m', 'a'], ['k', 'a']].forEach(([p, q]) => join(B[p], B[q], 'ar on')); [A, B].forEach(P => ['a', 'r', 'm', 'k'].forEach(k => node(P[k], k, k === 'a' ? 'done' : 'hot'))); s.t(200, 204, 'the same money for everyone at the end', 'nm sm'); s.t(200, 230, 'a asha, r ravi, m meera, k kabir', 'lb');
  } };

DG.fewest = { h: 244, alt: 'How good the simple way is compared with the best way',
  draw(s) {
    s.t(8, 26, '3,000 random groups, payments in total', 'nm sm', 'start'); [['largest with largest', 10284, 'run'], ['the best possible', 10057, 'done']].forEach(([t, v, c], i) => { const y = 56 + i * 58; s.t(8, y, t, 'lb', 'start'); s.bar(8, y + 10, v * .031, 20, c, 330); s.t(392, y + 25, v.toLocaleString('en'), 'mono', 'end'); }); s.t(200, 184, 'the simple way missed the best in 220 of 3,000', 'nm sm'); s.t(200, 206, 'and it is only about 2 percent longer', 'nm sm'); s.t(200, 230, 'random numbers, groups of up to 8 people', 'lb');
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
