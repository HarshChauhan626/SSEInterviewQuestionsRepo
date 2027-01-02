{
const GUIDE = {"key":"guide-puzzles"};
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
/* ---------- helpers for the puzzle scenes ---------- */
const P = (id, h, alt, build) => SC[id] = { h, alt, build };
const note = (s, y = s.H - 16) => { const o = s.t(200, y, '', 'big'); return (v, at = 0) => s.txt(o, v, at); };
const lines = (s, y, n, dy = 24, cls = 'mono') => { const L = Array.from({ length: n }, (_, i) => s.t(200, y + i * dy, '', cls)); return (i, v, at = .1) => s.txt(L[i], v, at); };
const row = (s, list, y, cls = 'idle', w = 30, gap = 6) => { const W = list.length * (w + gap) - gap; return list.map((t, i) => s.item(t, 200 - W / 2 + w / 2 + i * (w + gap), y, cls, w)); };
/* balance scale: set(left, right, tilt) where tilt is -1 left heavier, 1 right heavier, 0 level */
const scale = (s, y) => {
  s.wire(`M200 ${y + 14}V${y + 74}M160 ${y + 74}H240`, 'pipe'); const L = s.box(20, y, 150, 34, null, null, 'chan'), R = s.box(230, y, 150, 34, null, null, 'chan');
  const l = s.t(95, y + 22, '', 'mono'), r = s.t(305, y + 22, '', 'mono'), say = s.t(200, y + 96, '', 'lb');
  return (a, b, tilt, at = 0) => { s.txt(l, a, at); s.txt(r, b, at); s.mv(L, null, y + 17 - 14 * tilt, .5, at + .2); s.mv(R, null, y + 17 + 14 * tilt, .5, at + .2); s.mv(l, null, y + 22 - 14 * tilt, .5, at + .2); s.mv(r, null, y + 22 + 14 * tilt, .5, at + .2); s.txt(say, tilt < 0 ? 'left side goes down' : tilt > 0 ? 'right side goes down' : a ? 'level' : '', at + .2); };
};
/* river: things start on the left bank. cross(names) takes the farmer and those things to the other side */
const river = (s, things, y = 40) => {
  s.box(6, y - 14, 112, 232, null, null, 'pbox'); s.box(282, y - 14, 112, 232, null, null, 'pbox'); s.box(124, y - 14, 152, 232, null, null, 'chan');
  s.t(62, y + 4, 'this bank', 'lb'); s.t(338, y + 4, 'other bank', 'lb');
  const slot = i => y + 36 + i * 34, boat = s.item('farmer', 152, y + 200, 'run', 58), at = {}, it = {};
  things.forEach((n, i) => { it[n] = s.item(n, 62, slot(i), 'ready', 86); at[n] = 0; }); let side = 0;
  return (cargo, t = 0) => { const from = side ? 248 : 152, to = side ? 152 : 248; cargo.forEach((n, k) => s.mv(it[n], from, y + 166 - k * 32, .35, t)); s.mv(boat, to, null, .6, t + .4); cargo.forEach((n, k) => s.mv(it[n], to, y + 166 - k * 32, .6, t + .4)); side ^= 1; cargo.forEach(n => s.mv(it[n], side ? 338 : 62, slot(things.indexOf(n)), .35, t + 1.05)); };
};
/* two jugs */
const jugs = (s) => {
  const J = [[110, 3], [270, 5]].map(([x, cap]) => { s.box(x - 35, 250 - cap * 36 - 4, 70, cap * 36 + 8, null, null, 'chan'); s.t(x, 276, cap + ' litre jug', 'lb'); const w = s.col(x, 250, 60, 0, 'ready'), n = s.t(x, 296, '0 L', 'mono'); return { w, n }; });
  return (a, b, t = 0) => [a, b].forEach((v, i) => { s.ht(J[i].w, v * 36, .6, t); s.txt(J[i].n, v + ' L', t + .4); });
};
/* ---------- hero ---------- */
P('hero', 300, 'Think first, then watch the idea unfold', s => {
  const C = row(s, ['?', '?', '?', '?', '?', '?'], 110, 'idle', 44, 10), say = note(s, 220);
  s.step('Every puzzle starts with a question. Give yourself a few minutes before you press Next.', null, () => { C.forEach((c, i) => s.pop(c, i * .12)); say('try it yourself first'); s.w(1); });
  s.step('Then step through the idea, one move at a time.', null, () => { 'THINK!'.split('').forEach((l, i) => { s.txt(C[i], l, i * .18); s.cls(C[i], 'run', i * .18); }); say('then check', .6); s.w(1.4); });
});

/* ---------- weighing and encoding ---------- */
P('eggs', 400, 'Two eggs and a hundred floors, with shrinking jumps', s => {
  const y = f => 360 - f * 3.2, say = note(s, 390); s.box(40, y(100), 60, 320, null, null, 'chan'); [0, 50, 100].forEach(f => s.t(28, y(f) + 4, f, 'lb', 'end'));
  const egg = s.tok('1', 70, y(0), 'tk', 12), marks = [14, 27, 39, 50, 60, 69, 77, 84, 90, 95, 99, 100], M = marks.map((f, i) => s.item(f, i > 7 && i % 2 ? 162 : 128, y(f), 'ready', 30)); s.hide(M); const T = lines(s, 110, 6, 26); const R = [0,1,2,3,4,5].map(i => s.t(275, 110 + i * 26, '', 'mono')), r = (i, v, a = .1) => s.txt(R[i], v, a);
  s.step('One egg only: you must go up floor by floor, up to 100 drops. The second egg buys you the right to jump.', null, () => { for (let f = 1; f <= 6; f++) s.mv(egg, null, y(f), .15, f * .18); r(0, 'one egg: 100 drops'); s.w(1.4); });
  s.step('With equal jumps of 10, a late break costs more: the jumps used plus the 9 floors between them. Make each jump one shorter than the last.', null, () => { s.mv(egg, null, y(0), .3); r(0, 'jump x, then x-1,'); r(1, 'then x-2, ...', .3); s.w(1); });
  s.step('The jumps must still reach 100: x(x+1)/2 ≥ 100, so the smallest x is 14.', null, () => { r(0, 'x(x+1)/2 ≥ 100'); r(1, 'x = 14'); r(2, '13·14/2 = 91, too low', .4); s.w(.8); });
  s.step('Drop the first egg at 14, 27, 39, 50, 60, 69, 77, 84, 90, 95, 99, 100.', null, () => { marks.forEach((f, i) => { s.show(M[i], i * .15); }); s.mv(egg, null, y(14), .4); s.mv(egg, null, y(27), .4, .7); s.w(2); });
  s.step('Say it breaks at 27. Now walk the second egg from 15 up to 26, one floor at a time.', null, () => { s.cls(egg, 'err'); s.cls(M[1], 'err'); s.txt(egg, '2', .5); s.cls(egg, 'run', .5); s.mv(egg, null, y(15), .3, .5); s.mv(egg, null, y(26), 1.4, .9, linear); r(0, '2 drops: egg one'); r(1, '12 drops: egg two'); r(2, '14 in total'); s.w(2.4); });
  s.step('Wherever it breaks, the total never goes over 14. That is the answer.', null, () => { say('14 drops in the worst case'); s.w(.8); });
});
P('bottles', 372, 'Each rat stands for one binary digit of the bottle number', s => {
  const R = row(s, [10, 9, 8, 7, 6, 5, 4, 3, 2, 1], 70, 'idle', 32, 6), bit = row(s, Array(10).fill(' '), 130, 'idle', 32, 6), v = row(s, [512,256,128,64,32,16,8,4,2,1], 178, 'idle', 34, 4), say = note(s, 340), sum = s.t(200, 240, '', 'huge'), sub = s.t(200, 268, '', 'lb'); s.t(200, 40, 'rat number', 'lb'); s.hide(bit); s.hide(v);
  s.step('1000 bottles, one is poisoned. You have 10 rats and one round of 24 hours. One rat per bottle is impossible.', null, () => { R.forEach((r, i) => s.pop(r, i * .06)); say('10 rats, 1000 bottles'); s.w(1); });
  s.step('Write each bottle number in binary. Ten digits can count to 1023, which is enough.', null, () => { s.show(v); s.txt(sum, '2¹⁰ = 1024', .2); say('one rat = one binary digit', .3); s.w(1); });
  s.step('Rat k drinks a drop from every bottle whose digit k is 1. Take bottle 613: it is 1001100101.', null, () => { s.show(bit); '1001100101'.split('').forEach((d, i) => { s.txt(bit[i], d, i * .08); if (d === '1') s.cls(bit[i], 'hot', i * .08); }); s.txt(sum, 'bottle 613', .2); s.txt(sub, 'rats 10, 7, 6, 3 and 1 drink it'); s.w(1.4); });
  s.step('A day later exactly those rats are dead. Read dead as 1 and alive as 0.', null, () => { '1001100101'.split('').forEach((d, i) => { if (d === '1') { s.cls(R[i], 'err', i * .1); s.shake(R[i], i * .1); s.cls(v[i], 'hot', i * .1 + .4); } }); s.txt(sub, ''); s.w(1.4); });
  s.step('Add the values under the dead rats: 512 + 64 + 32 + 4 + 1 = 613.', null, () => { s.txt(sum, '= 613'); s.pop(sum); s.txt(sub, 'the poisoned bottle'); say('10 rats can tell 1024 bottles apart'); s.w(1); });
});
P('coins12', 320, 'Twelve coins, three weighings', s => {
  const W = scale(s, 60), C = row(s, [1,2,3,4,5,6,7,8,9,10,11,12], 240, 'ready', 26, 5), say = note(s, 300); const mark = (ids, c, at = 0) => ids.forEach(i => s.cls(C[i - 1], c, at));
  s.step('12 coins, one is fake: heavier or lighter, you do not know which. That is 24 possible answers. Three weighings have 27 outcomes, so it can work.', null, () => { C.forEach((c, i) => s.pop(c, i * .05)); say('24 cases, 27 outcomes'); s.w(1); });
  s.step('Weighing 1: coins 1-4 against 5-8. Here it stays level, so the fake is among 9-12.', null, () => { W('1 2 3 4', '5 6 7 8', 0); mark([1,2,3,4,5,6,7,8], 'done', .8); mark([9,10,11,12], 'hot', .8); say('fake is in 9-12', .8); s.w(1.6); });
  s.step('Weighing 2: 9, 10, 11 against three good coins. The left side goes down: one of 9, 10, 11 is heavier.', null, () => { W('9 10 11', '1 2 3', -1); mark([12], 'done', .8); say('9, 10 or 11, and heavy', .8); s.w(1.6); });
  s.step('Weighing 3: 9 against 10. The right side goes down, so coin 10 is the heavy fake. Level would have meant 11.', null, () => { W('9', '10', 1); mark([9,11], 'done', .8); mark([10], 'err', .8); say('coin 10 is heavy', .8); s.w(1.6); });
  s.step('If weighing 1 tips instead: weigh 1, 2, 5 against 3, 6, 9 (9 is known good). The result leaves at most three cases for the last weighing.', null, () => { W('1 2 5', '3 6 9', 0); mark([1,2,3,4,5,6,7,8], 'ready'); say('level: 4 heavy, 7 or 8 light'); s.w(1.2); });
  s.step('Still tipping the same way: 1 or 2 heavy, or 6 light. Tipping the other way: 3 heavy, or 5 light. One more weighing settles each.', null, () => { W('1', '2', -1); mark([1,2,6], 'hot'); say('e.g. 1 vs 2: the heavier, or 6'); s.w(1); });
});
P('balls9', 320, 'Nine balls, split into three groups', s => {
  const W = scale(s, 60), C = row(s, [1,2,3,4,5,6,7,8,9], 240, 'ready', 30, 6), say = note(s, 300); const m = (ids, c, at = 0) => ids.forEach(i => s.cls(C[i - 1], c, at));
  s.step('9 balls, one is heavier. Two weighings. A scale has three answers: left, right, level.', null, () => { C.forEach((c, i) => s.pop(c, i * .05)); say('3 × 3 = 9'); s.w(1); });
  s.step('So split into three groups, not two. Weigh 1-3 against 4-6. The right goes down.', null, () => { W('1 2 3', '4 5 6', 1); m([1,2,3,7,8,9], 'done', .8); m([4,5,6], 'hot', .8); say('heavy one is in 4, 5, 6', .8); s.w(1.6); });
  s.step('Weigh 4 against 5. The left goes down: ball 4. Level would have meant ball 6.', null, () => { W('4', '5', -1); m([5,6], 'done', .8); m([4], 'err', .8); say('ball 4 is heavy', .8); s.w(1.6); });
});
P('pills', 340, 'Take a different number of pills from each bottle', s => {
  const B = row(s, [1,2,3,4,5,6,7,8,9,10], 70, 'ready', 32, 6), N = row(s, Array(10).fill(' '), 120, 'val', 32, 6), scr = s.t(200, 210, '', 'huge'), sub = s.t(200, 242, '', 'lb'), say = note(s, 310); s.t(200, 40, 'bottle number', 'lb'); s.hide(N);
  s.step('Ten bottles. Pills weigh 10 g, but in one bottle they weigh 11 g. The digital scale may be used once.', null, () => { B.forEach((b, i) => s.pop(b, i * .05)); say('one reading only'); s.w(1); });
  s.step('Make the one number carry the bottle: take 1 pill from bottle 1, 2 from bottle 2, up to 10 from bottle 10.', null, () => { s.show(N); N.forEach((n, i) => s.txt(n, i + 1, i * .12)); say('55 pills on the scale', 1); s.w(1.6); });
  s.step('If all pills were normal, 55 pills would weigh 550 g. The scale shows 553 g.', null, () => { s.txt(scr, '553 g', .2); s.txt(sub, 'expected 550 g'); s.w(1); });
  s.step('3 grams extra means 3 heavy pills, and only bottle 3 gave 3 pills.', null, () => { s.cls(B[2], 'err'); s.pop(B[2]); s.cls(N[2], 'hot'); say('553 − 550 = bottle 3'); s.w(1); });
});
P('horses', 380, 'Twenty five horses, five lanes, seven races', s => {
  const G = s.grid(85, 40, 5, 5, 42, { gap: 5, cls: 'idle' }), lab = [], say = note(s, 350); for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) { const [x, y] = G.at(r, c); lab.push(s.t(x, y + 5, 'ABCDE'[r] + (c + 1), 'nm sm')); } s.t(200, 24, 'each row is one heat, fastest on the left', 'lb');
  const on = (cells, cls, at = 0) => cells.forEach(([r, c]) => { s.cls(G.cell(r, c), cls, at); s.fade(G.cell(r, c), .75, .2, at); });
  s.step('25 horses, 5 lanes, no stopwatch. Find the fastest 3. Start with 5 heats so that every horse runs once.', null, () => { lab.forEach((l, i) => s.pop(l, i * .03)); say('races so far: 5'); s.w(1.2); });
  s.step('Race 6: the five heat winners. Say they finish A, B, C, D, E. A1 is the fastest horse of all.', null, () => { on([[0,0]], 'done'); say('race 6: A1 is first', .3); s.w(1); });
  s.step('Rows D and E are out: their winners were behind three horses. In row C only C1 can still be third. In row B only B1 and B2.', null, () => { const out = []; for (let c = 0; c < 5; c++) out.push([3,c],[4,c]); on(out, 'err'); on([[2,1],[2,2],[2,3],[2,4],[1,2],[1,3],[1,4],[0,3],[0,4]], 'err', .5); s.w(1.4); });
  s.step('Only A2, A3, B1, B2 and C1 can be second or third. That is exactly five horses.', null, () => { on([[0,1],[0,2],[1,0],[1,1],[2,0]], 'hot'); say('5 candidates, 5 lanes', .3); s.w(1); });
  s.step('Race 7: the first two of this race are second and third overall. Seven races in total.', null, () => { say('answer: 7 races'); s.w(1); });
});
/* ---------- crossing and moving ---------- */
const bridgeScene = (id, T, times, alt) => P(id, 340, alt, s => {
  const [a,b,c,d] = times; s.box(6, 40, 104, 200, null, null, 'pbox'); s.box(290, 40, 104, 200, null, null, 'pbox'); s.wire('M110 140H290', 'pipe'); s.t(58, 30, 'start', 'lb'); s.t(342, 30, 'far side', 'lb');
  const M = times.map((t, i) => s.item('ABCD'[i] + ' · ' + t + ' min', 58, 80 + i * 40, 'ready', 82)), lamp = s.tok('✦', 130, 100, 'tk', 11), clk = s.t(200, 288, '0 min', 'huge'), say = note(s, 322); let total = 0;
  const go = (who, dir) => { const x = dir > 0 ? 342 : 58; who.forEach(i => s.mv(M[i], x, null, .9, .1)); s.mv(lamp, dir > 0 ? 270 : 130, null, .9, .1); total += Math.max(...who.map(i => times[i])); s.txt(clk, total + ' min', .9); };
  s.step(`Four people, one torch, a bridge for two. A pair walks at the slower person's speed. A=${a}, B=${b}, C=${c}, D=${d} minutes. How fast can all four cross?`, null, () => { M.forEach((m, i) => s.pop(m, i * .15)); say('think before you press Next'); s.w(1); });
  s.step(`The obvious plan, A walks everyone over one by one, costs ${b + a + c + a + d} minutes. The trick: the two slowest should share one crossing.`, null, () => { s.txt(clk, (b + a + c + a + d) + ' min?', .2); say('put C and D together', .3); s.w(1); });
  s.step(`A and B cross first (${b}). They leave one fast person on each side.`, null, () => { s.txt(clk, '0 min'); go([0,1], 1); say('A + B cross'); s.w(1.2); });
  s.step(`A brings the torch back (${a}).`, null, () => { go([0], -1); say('A returns'); s.w(1.2); });
  s.step(`C and D cross together (${d}). C's time disappears inside D's.`, null, () => { go([2,3], 1); say('C + D cross'); s.w(1.2); });
  s.step(`B, who waited over there, brings the torch back (${b}).`, null, () => { go([1], -1); say('B returns'); s.w(1.2); });
  s.step(`A and B cross again (${b}). Everyone is over in ${b+a+d+b+b} minutes.`, null, () => { go([0,1], 1); say(`${b} + ${a} + ${d} + ${b} + ${b} = ${b+a+d+b+b}`); s.w(1.2); });
});
bridgeScene('bridge', 'Bridge', [1,2,5,10], 'Four people cross a bridge with one torch');
P('goat', 320, 'Wolf, goat and cabbage cross a river', s => {
  const go = river(s, ['wolf', 'goat', 'cabbage']), say = note(s, 300);
  const st = (cap, cargo, msg) => s.step(cap, null, () => { go(cargo); say(msg, 1); s.w(1.6); });
  s.step('The boat takes you and one thing. Alone together, the wolf eats the goat and the goat eats the cabbage.', null, () => { say('goat is the troublemaker'); s.w(1); });
  st('Take the goat over. Wolf and cabbage are safe together.', ['goat'], '1: goat over');
  st('Go back alone.', [], '2: back alone');
  st('Take the wolf over.', ['wolf'], '3: wolf over');
  st('The key move: bring the goat back. Undoing part of your work is allowed.', ['goat'], '4: goat comes back');
  st('Take the cabbage over. Wolf and cabbage are safe together.', ['cabbage'], '5: cabbage over');
  st('Go back alone.', [], '6: back alone');
  st('Take the goat over. Done in 7 crossings.', ['goat'], '7 crossings, all safe');
});
P('chickens', 320, 'A fox, three chickens and grain, with room for two in the boat', s => {
  const go = river(s, ['fox', 'chicken 1', 'chicken 2', 'chicken 3', 'grain']), say = note(s, 300);
  const st = (cap, cargo, msg) => s.step(cap, null, () => { go(cargo); say(msg, 1); s.w(1.6); });
  s.step('Fox, three chickens, grain. The boat takes you and two things. The fox eats a chicken, a chicken eats grain, when you are away.', null, () => { say('chickens clash with both'); s.w(1); });
  st('Take the fox and the grain, the only two that get along. The chickens are safe with each other.', ['fox','grain'], '1: fox + grain');
  st('Go back alone. Fox and grain can wait.', [], '2: back alone');
  st('Take one chicken over.', ['chicken 1'], '3: one chicken');
  st('Bring the fox and the grain back, leaving the chicken there.', ['fox','grain'], '4: fox + grain back');
  st('Take the other two chickens over.', ['chicken 2','chicken 3'], '5: two chickens');
  st('Go back alone.', [], '6: back alone');
  st('Take the fox and the grain over. Seven crossings.', ['fox','grain'], '7 crossings, all safe');
});
P('jugs', 340, 'Measure four litres with a three litre and a five litre jug', s => {
  const set = jugs(s), say = note(s, 326);
  const st = (cap, a, b, msg) => s.step(cap, null, () => { set(a, b); say(msg, .4); s.w(1); });
  s.step('Two jugs without marks: 3 litres and 5 litres. Measure exactly 4. Since 3 and 5 share no divisor, every whole amount can be made.', null, () => { say('goal: 4 litres in the big jug'); s.w(1); });
  st('Fill the 5.', 0, 5, 'fill 5');
  st('Pour into the 3 until it is full. 2 litres stay behind.', 3, 2, '5 − 3 = 2');
  st('Empty the 3.', 0, 2, 'empty 3');
  st('Move the 2 litres into the 3. It now has room for exactly 1.', 2, 0, '1 litre of room');
  st('Fill the 5 again.', 2, 5, 'fill 5');
  st('Top up the 3. Only 1 litre fits, so 4 stay in the big jug.', 3, 4, '5 − 1 = 4');
});
P('hanoi', 340, 'Move three disks from peg A to peg C', s => {
  const X = [80, 200, 320]; X.forEach((x, i) => { s.wire(`M${x} 100V240`, 'pipe'); s.t(x, 270, 'ABC'[i], 'nm'); }); s.wire('M30 245H370', 'pipe');
  const D = [[1, 44], [2, 70], [3, 96]].map(([n, w], i) => s.item(n, 80, 172 + i * 28, ['ready','run','vio'][i], w)), pegs = [[3,2,1], [], []], cnt = s.t(200, 310, '', 'big'); let m = 0;
  const mv = (a, b, cap) => s.step(cap, null, () => { const n = pegs[a].pop(), d = D[n - 1], y = 228 - pegs[b].length * 28; pegs[b].push(n); s.mv(d, null, 70, .3); s.mv(d, X[b], null, .35, .3); s.mv(d, null, y, .3, .65); s.txt(cnt, 'move ' + (++m), .9); s.w(1.1); });
  s.step('Move the tower to C. One disk at a time, and never a bigger disk on a smaller one.', null, () => { D.forEach((d, i) => s.pop(d, i * .15)); s.w(.8); });
  mv(0, 2, 'To free the big disk, the two above it must first wait on B. Disk 1 goes to C.'); mv(0, 1, 'Disk 2 to B.'); mv(2, 1, 'Disk 1 on top of it. The small tower is parked.'); mv(0, 2, 'Now the big disk moves to C. This is the middle move.'); mv(1, 0, 'Do the small tower again, now from B to C.'); mv(1, 2, 'Disk 2 to C.'); mv(0, 2, 'Disk 1 on top. 7 moves = 2³ − 1. In general T(n) = 2·T(n−1) + 1 = 2ⁿ − 1.');
});
P('camel', 340, 'A camel moves bananas across a thousand mile desert', s => {
  const x = m => 30 + m * .34, say = note(s, 320); s.wire('M30 180H370', 'pipe'); [0, 200, 533, 1000].forEach(m => s.t(x(m), 205, m, 'lb'));
  const camel = s.item('camel', x(0), 150, 'run', 56), pile = s.item('3000', x(0), 100, 'hot', 52), T = lines(s, 244, 2);
  const trip = (from, to, n) => { for (let i = 0; i < n; i++) { s.mv(camel, x(i % 2 ? from : to), null, .45, i * .45); } };
  s.step('3000 bananas, 1000 miles. The camel carries at most 1000 and eats 1 per mile. Walking straight, nothing arrives.', null, () => { s.pop(pile); say('carry the pile in stages'); s.w(1); });
  s.step('With 3000 bananas it needs 3 loads: 3 trips forward, 2 back. Each mile costs 5 bananas. After 200 miles, 1000 are eaten.', null, () => { trip(0, 200, 5); s.mv(pile, x(200), null, .6, 2.2); s.txt(pile, '2000', 2.4); T(0, '5 × 200 = 1000 eaten'); s.w(3); });
  s.step('Now 2 loads are enough: 3 bananas per mile. After 333 more miles, another 1000 are gone.', null, () => { trip(200, 533, 3); s.mv(pile, x(533), null, .6, 1.4); s.txt(pile, '1000', 1.6); T(0, '3 × 333 ≈ 1000 eaten'); s.w(2.2); });
  s.step('One load left and 467 miles to go. It walks once, eating 467.', null, () => { s.mv(camel, x(1000), null, 1, .1); s.mv(pile, x(1000), null, 1, .1); s.txt(pile, '533', 1); T(0, '1000 − 467 = 533'); say('533 bananas arrive', 1); s.w(1.6); });
  s.step('Why those points? Change the number of loads exactly when the pile becomes a whole number of loads: 2000, then 1000.', null, () => { T(1, 'switch at 2000 and at 1000'); s.w(.8); });
});
P('plane', 400, 'Support planes refuel one plane so that it can fly around the world', s => {
  const pt = f => [200 + 130 * Math.sin(f * 2 * Math.PI), 190 - 130 * Math.cos(f * 2 * Math.PI)]; s.wire('M200 60A130 130 0 1 1 199.9 60', 'pipe'); s.t(200, 44, 'base', 'nm sm');
  [1,2,3,4,5,6,7].forEach(k => { const [x,y] = pt(k / 8); s.t(200 + (x - 200) * 1.2, 194 + (y - 190) * 1.18, k + '/8', 'lb'); });
  const A = s.tok('A', 200, 60, 'run', 13), B = s.tok('B', 200, 60, 'ready', 13), C = s.tok('C', 200, 60, 'vio', 13), say = s.t(200, 184, '', 'nm sm'), sub = s.t(200, 206, '', 'lb'), foot = note(s, 380);
  const fly = (o, a, b, at = 0, d = 1) => { for (let i = 1; i <= 8; i++) { const [x,y] = pt(a + (b - a) * i / 8); s.mv(o, x, y, d / 8, at + (i - 1) * d / 8, linear); } };
  const msg = (a, b) => { s.txt(say, a, .2); s.txt(sub, b, .2); };
  s.step('A full tank takes a plane half way round. Planes can pass fuel in the air. One plane must go all the way, and all others must get home.', null, () => { msg('3 planes', 'and 5 tanks in total'); s.w(1); });
  s.step('A, B and C take off. At 1/8, C gives a quarter tank to A and to B, and flies home with its last quarter.', null, () => { [A,B,C].forEach(o => fly(o, 0, 1/8)); fly(C, 1/8, 0, 1.2); msg('at 1/8', 'A full, B full'); s.w(2.4); });
  s.step('At 1/4, B gives A a quarter tank and has half a tank left, exactly enough to get home.', null, () => { fly(A, 1/8, 1/4); fly(B, 1/8, 1/4); fly(B, 1/4, 0, 1.2); msg('at 1/4', 'A is full again'); s.w(2.4); });
  s.step('A flies alone from 1/4 to 3/4. Meanwhile B, refuelled, leaves the base the other way round.', null, () => { fly(A, 1/4, 3/4, 0, 1.8); fly(B, 1, 3/4, .4, 1.4); msg('at 3/4', 'B shares a quarter tank'); s.w(2.2); });
  s.step('C comes out to meet both at 7/8 and shares again. All three land. The mirror image of the outward trip.', null, () => { fly(A, 3/4, 7/8); fly(B, 3/4, 7/8); fly(C, 1, 7/8); [A,B,C].forEach(o => fly(o, 7/8, 1, 1.2)); msg('all home', '3 planes are enough'); foot('answer: 3 planes'); s.w(2.6); });
});
P('elevator', 380, 'A short person can only reach the button for floor seven', s => {
  const y = f => 320 - f * 26, say = note(s, 365); s.box(60, y(10) - 14, 70, 286, null, null, 'chan'); [0, 7, 10].forEach(f => s.t(48, y(f) + 4, f, 'lb', 'end'));
  const me = s.item('you', 95, y(10), 'run', 44); const P7 = [10, 9, 8, 7, 6].map((f, i) => s.item(f, 250, 80 + i * 34, 'idle', 34)), um = s.item('umbrella', 250, 280, 'vio', 78); s.hide(um);
  s.step('You live on floor 10. In the morning you ride down to the ground floor.', null, () => { s.mv(me, null, y(0), 1.2, .2); say('down: no problem'); s.w(1.6); });
  s.step('In the evening you ride only to floor 7 and walk up the last 3. Except on rainy days. Why?', null, () => { s.mv(me, null, y(7), .9, .1); s.mv(me, null, y(10), 1.4, 1.2); say('a lateral thinking question'); s.w(2.6); });
  s.step('You are short. The highest button you can reach is 7.', null, () => { s.mv(me, null, y(0), .4); s.cls(P7[3], 'run', .3); s.pop(P7[3], .3); [0,1,2].forEach(i => s.cls(P7[i], 'err', .5)); say('buttons 8, 9, 10 are too high', .5); s.w(1.2); });
  s.step('On a rainy day you carry an umbrella and press 10 with it.', null, () => { s.show(um, .1); s.mv(um, 322, 80, .6, .3); s.cls(P7[0], 'done', .9); s.mv(me, null, y(10), 1.2, 1.1); say('straight to floor 10', 1.2); s.w(2.4); });
});
/* ---------- time and speed ---------- */
P('clock', 360, 'The angle between the clock hands at twenty seven minutes past three', s => {
  const cx = 200, cy = 140, pt = (a, r) => `${(cx + r * Math.sin(a * Math.PI / 180)).toFixed(1)} ${(cy - r * Math.cos(a * Math.PI / 180)).toFixed(1)}`;
  s.wire(`M${cx} 30A110 110 0 1 1 ${cx - .1} 30`); for (let h = 1; h <= 12; h++) { const [x,y] = pt(h * 30, 94).split(' '); s.t(+x, +y + 4, h, 'lb'); }
  const hh = (a, l, cls) => s.drawable(s.over(s.wire(`M${cx} ${cy}L${pt(a, l)}`, cls)), 0); const h0 = hh(90, 55, 'ready'), m = hh(162, 85, 'on'), h1 = hh(103.5, 55, 'warn'), T = lines(s, 280, 3);
  s.step('What is the angle between the two hands at 3:27? Careful: the hour hand is no longer on the 3.', null, () => { s.draw1(h0); s.w(1); });
  s.step('The minute hand moves 6° every minute. 27 × 6 = 162°.', null, () => { s.draw1(m); T(0, 'minute hand: 162°'); s.w(1.2); });
  s.step('The hour hand moves 30° every hour, which is 0.5° every minute. 90 + 13.5 = 103.5°.', null, () => { s.fade(h0, .25); s.draw1(h1, 1, .8); T(1, 'hour hand: 103.5°'); s.w(1.2); });
  s.step('162 − 103.5 = 58.5°.', null, () => { T(2, 'angle: 58.5°'); s.w(.8); });
});
P('trains', 340, 'A walking man is passed by two trains of equal length', s => {
  s.wire('M10 90H390', 'pipe'); s.wire('M10 190H390', 'pipe'); const a = s.item('train 100 m', 60, 70, 'ready', 100), b = s.item('train 100 m', 340, 170, 'vio', 100), m = s.item('man', 200, 130, 'run', 44), T = lines(s, 232, 4);
  s.step('A 100 m train going your way needs 20 seconds to pass you. An equal train coming towards you needs 5 seconds. How fast is the train?', null, () => { s.pop(m); s.w(1); });
  s.step('Same direction: only the difference of the speeds counts. T − M = 100 / 20 = 5 m/s.', null, () => { s.mv(a, 340, null, 1.8, .1, linear); s.mv(m, 250, null, 1.8, .1, linear); T(0, 'T − M = 5'); s.w(2.2); });
  s.step('Opposite direction: the speeds add up. T + M = 100 / 5 = 20 m/s.', null, () => { s.mv(b, 60, null, .7, .1, linear); T(1, 'T + M = 20'); s.w(1.2); });
  s.step('Add the two lines: 2T = 25. So the train does 12.5 m/s, which is 45 km/h.', null, () => { T(2, 'T = 12.5 m/s = 45 km/h'); T(3, 'M = 7.5 m/s (he is running!)', .4); s.w(1.2); });
});
P('ropes', 340, 'Two ropes that each burn for an hour measure forty five minutes', s => {
  const R = [80, 160].map((y, i) => { s.t(30, y - 22, 'rope ' + (i + 1), 'lb', 'start'); return s.bar(30, y, 340, 16, 'hot'); }), f = [[30, 88], [370, 88], [30, 168], [370, 168]].map(([x, y]) => s.tok('', x, y, 'err', 9)), clk = s.t(200, 250, '0 min', 'huge'), say = note(s, 316); s.hide(f);
  s.step('Each rope burns for exactly 60 minutes, but unevenly: half the length is not half the time. Measure 45 minutes.', null, () => { say('measure time, not length'); s.w(1); });
  s.step('Light rope 1 at both ends and rope 2 at one end, at the same moment.', null, () => { s.show([f[0], f[1], f[2]]); say('three flames'); s.w(1); });
  s.step('Two flames finish rope 1 in 30 minutes, however uneven it is. Rope 2 has 30 minutes of burning left.', null, () => { s.mv(f[0], 200, null, 1.4, 0, linear); s.mv(f[1], 200, null, 1.4, 0, linear); s.wd(R[0], 0, 1.4); s.mv(R[0], 200, null, 1.4, 0, linear); s.wd(R[1], 200, 1.4); s.mv(R[1], 170, null, 1.4, 0, linear); s.mv(f[2], 170, null, 1.4, 0, linear); s.count(clk, 0, 30, 1.4, 0, v => Math.round(v) + ' min'); s.fade([f[0], f[1]], 0, .2, 1.4); say('30 minutes gone', 1.4); s.w(2); });
  s.step('Now light the other end of rope 2. Those 30 minutes burn in half the time: 15.', null, () => { s.show(f[3], .1); s.mv(f[2], 270, null, 1, .3, linear); s.mv(f[3], 270, null, 1, .3, linear); s.wd(R[1], 0, 1, .3); s.mv(R[1], 270, null, 1, .3, linear); s.count(clk, 30, 45, 1, .3, v => Math.round(v) + ' min'); s.fade([f[2], f[3]], 0, .2, 1.3); say('30 + 15 = 45', 1.3); s.w(1.8); });
});
P('calendar', 340, 'Using the doomsday anchor to find the weekday of the first of January 2000', s => {
  const D = ['Sat','Sun','Mon','Tue'].map((d, i) => s.t(68 + i * 88, 70, d, 'nm sm')), N = [1,2,3,4].map((n, i) => s.item('Jan ' + n, 68 + i * 88, 106, 'idle', 70)), T = lines(s, 180, 4, 30), say = note(s, 316);
  s.step('Which weekday was 1 January 2000? The Doomsday method uses dates that share one weekday in any year.', null, () => { N.forEach((n, i) => s.pop(n, i * .1)); s.w(1); });
  s.step('4/4, 6/6, 8/8, 10/10 and 12/12 always fall on the same day. In 2000 that day is Tuesday.', null, () => { T(0, '4/4 6/6 8/8 10/10 12/12'); T(1, '2000: all Tuesdays', .4); s.w(1.2); });
  s.step('In January the anchor is the 3rd, but in a leap year like 2000 it is the 4th.', null, () => { s.cls(N[3], 'run'); s.pop(N[3]); T(2, '4 January 2000 = Tuesday'); s.w(1); });
  s.step('Count back three days: Monday, Sunday, Saturday.', null, () => { [2,1,0].forEach((i, k) => { s.cls(N[i], k === 2 ? 'done' : 'hot', k * .4); s.pop(N[i], k * .4); }); say('1 January 2000 was a Saturday', 1.2); s.w(1.8); });
});

/* ---------- logic and deduction ---------- */
P('switches', 340, 'Three switches, three bulbs and one visit', s => {
  const S = [90, 200, 310].map((x, i) => s.box(x - 40, 40, 80, 46, 'switch ' + (i + 1), 'off', 'pbox', { c: 1 })), B = [90, 200, 310].map((x, i) => s.tok('ABC'[i], x, 180, 'idle', 30)), L = [90, 200, 310].map(x => s.t(x, 238, '', 'lb')), say = note(s, 310); s.wire('M20 126H380');
  const sw = (i, on, at = 0) => { s.txt(S[i].s, on ? 'ON' : 'off', at); s.cls(S[i], on ? 'pbox on' : 'pbox', at); };
  s.step('Three switches outside, three bulbs inside. You may enter the room only once. A light gives only on or off, that is two answers for three bulbs.', null, () => { say('you need a third signal'); s.w(1); });
  s.step('The third signal is heat. Turn switch 1 on and wait ten minutes.', null, () => { sw(0, true, .1); say('bulb warms up', .5); s.w(1.2); });
  s.step('Turn switch 1 off, turn switch 2 on, and go in.', null, () => { sw(0, false); sw(1, true, .4); s.w(1); });
  s.step('The lit bulb belongs to switch 2.', null, () => { s.cls(B[1], 'tk'); s.pop(B[1]); s.txt(L[1], 'lit → switch 2'); s.w(.9); });
  s.step('Touch the dark ones. The warm one is switch 1, the cold one is switch 3.', null, () => { s.cls(B[0], 'block'); s.pop(B[0]); s.txt(L[0], 'warm → 1'); s.txt(L[2], 'cold → 3', .4); say('all three found in one visit', .6); s.w(1.2); });
});
P('blueeyes', 340, 'Blue eyed islanders work out their own eye colour day by day', s => {
  const E = row(s, ['Ann','Ben','Cat'], 100, 'ready', 70, 30), day = s.t(200, 40, '', 'huge'), T = [0,1,2].map(i => s.t(200, 160 + i * 28, '', 'lb')), say = note(s, 312);
  s.step('Start small: 3 blue-eyed people. Nobody may speak about eyes or see their own. A visitor says: “I see at least one person with blue eyes.”', null, () => { E.forEach((e, i) => s.pop(e, i * .15)); say('everyone saw that already. So what is new?'); s.w(1); });
  s.step('With only 1 blue-eyed person, she would see none and leave on day 1. With 2, each waits one day, then both leave on day 2.', null, () => { s.txt(T[0], '1 person: leaves on day 1', .2); s.txt(T[1], '2 people: both leave on day 2', .6); s.w(1.4); });
  s.step('With 3, Ann thinks: “if my eyes are not blue, Ben and Cat will leave on day 2.”', null, () => { s.txt(T[2], '3 people: ?', .2); s.cls(E[0], 'run'); s.pop(E[0]); say('she waits'); s.w(1); });
  s.step('Day 1 passes. Day 2 passes. Nobody leaves.', null, () => { s.txt(day, 'day 1'); s.txt(day, 'day 2', 1); say('Ben and Cat stayed', 1.2); s.w(2); });
  s.step('So there is a third pair of blue eyes, and it can only be her own. All three leave on day 3.', null, () => { s.txt(day, 'day 3'); s.cls(E, 'done', .4); s.txt(T[2], '3 people: all leave on day 3', .4); s.w(1.2); });
  s.step('The same steps carry on: 100 blue-eyed people leave together on day 100. The visitor gave common knowledge: everyone knows that everyone knows.', null, () => { say('100 people, day 100'); s.w(1); });
});
P('hats', 340, 'Prisoners use parity to name their own hat colour', s => {
  const C = ['B','W','B','B','W'], H = C.map((c, i) => s.item('?', 60 + i * 70, 110, 'idle', 40)), N = C.map((_, i) => s.t(60 + i * 70, 78, 'P' + (5 - i), 'nm sm')), says = C.map((_, i) => s.t(60 + i * 70, 150, '', 'mono')), T = lines(s, 200, 2, 30), say = note(s, 312); s.t(200, 40, 'back of the line  →  front (each sees only those ahead)', 'lb');
  const show = (i, at) => { s.txt(H[i], C[i], at); s.cls(H[i], C[i] === 'B' ? 'vio' : 'run', at); };
  s.step('Each prisoner says “black” or “white”, from the back. A wrong word is fatal. They may agree a plan first. Shown here with 5, it works for 10.', null, () => { H.forEach((h, i) => s.pop(h, i * .1)); say('how many can you save for sure?'); s.w(1); });
  s.step('The plan: the last one says “black” if he sees an odd number of black hats, “white” if even.', null, () => { s.cls(H[0], 'hot'); s.txt(says[0], 'white', .6); T(0, 'P5 sees W B B W: 2 black, even'); say('P5 has a 50% chance', .7); s.w(1.4); });
  s.step('P4 sees B, B, W: still 2 black. The count did not change, so his own hat is not black.', null, () => { show(1, .6); s.txt(says[1], 'white', .6); T(1, 'P4 sees 2, needs even: white'); s.w(1.2); });
  s.step('P3 sees B, W: 1 black. Even is expected, so his own hat must be black.', null, () => { show(2, .6); s.txt(says[2], 'black', .6); T(1, 'P3 sees 1, needs even: black'); s.w(1.2); });
  s.step('He said black, so from now on the count ahead must be odd. P2 sees W: 0, so black. P1 knows the rest is even, so white.', null, () => { show(3, .3); s.txt(says[3], 'black', .3); show(4, 1); s.txt(says[4], 'white', 1); T(1, 'every black call flips the parity'); s.w(1.6); });
  s.step('Everyone ahead of the first speaker is certain to live: 9 of 10, and the tenth has an even chance.', null, () => { say('9 saved for certain'); s.w(1); });
});
P('guards', 340, 'One question to a guard, asked through the other guard', s => {
  const A = s.box(50, 30, 120, 90, 'door A', 'freedom', 'pbox', { c: 1 }), B = s.box(230, 30, 120, 90, 'door B', 'death', 'pbox', { c: 1 }), T = s.item('truth', 110, 160, 'done', 70), L = s.item('liar', 290, 160, 'err', 70), q = s.t(200, 210, '', 'nm sm'), ans = [110, 290].map(x => s.t(x, 250, '', 'mono')), say = note(s, 312);
  s.step('One guard always tells the truth, one always lies. You do not know who is who. One question, to one guard.', null, () => { s.pop(T); s.pop(L, .2); say('“which door?” is useless'); s.w(1); });
  s.step('Ask either one: “Which door would the other guard call the way to freedom?”', null, () => { s.txt(q, 'what would the other one say?'); s.w(.9); });
  s.step('Ask the truthful guard: the liar would say B, and he reports that honestly.', null, () => { s.pop(T); s.txt(ans[0], '“B”', .4); s.w(1); });
  s.step('Ask the liar: the truthful one would say A, and he lies about it.', null, () => { s.pop(L); s.txt(ans[1], '“B”', .4); s.w(1); });
  s.step('Both answers pass through exactly one lie, so both name the wrong door. Take the other one.', null, () => { s.cls(B, 'pbox err'); s.cls(A, 'pbox ok', .4); s.pop(A, .4); say('go through the door he did not name', .5); s.w(1.2); });
});
P('boxes', 340, 'Three wrongly labelled boxes of fruit', s => {
  const X = [80, 200, 320], B = ['“apples”', '“oranges”', '“mixed”'].map((n, i) => s.box(X[i] - 54, 70, 108, 80, n, 'label', 'pbox', { c: 1 })), T = X.map(x => s.t(x, 184, '', 'nm sm')), f = s.item('orange', 320, 110, 'hot', 66), say = note(s, 312); s.hide(f);
  s.step('Apples, oranges, mixed. Every label is wrong. You may take one fruit from one box.', null, () => { B.forEach((b, i) => s.pop(b, i * .15)); say('every label is wrong: use that'); s.w(1); });
  s.step('Draw from the box labelled “mixed”. It cannot be mixed, so one fruit tells you all of it. You get an orange.', null, () => { s.show(f, .1); s.mv(f, 320, 220, .7, .3); s.txt(T[2], 'oranges', 1); s.cls(B[2], 'pbox on', 1); s.w(1.6); });
  s.step('Two boxes are left: apples and mixed. The box labelled “apples” cannot hold apples, so it is the mixed one.', null, () => { s.txt(T[0], 'mixed'); s.cls(B[0], 'pbox ok'); s.w(1); });
  s.step('The last box, labelled “oranges”, holds the apples.', null, () => { s.txt(T[1], 'apples'); s.cls(B[1], 'pbox ok'); s.cls(B[2], 'pbox ok'); say('one fruit, all three solved'); s.w(1); });
});
P('pirates', 340, 'Working backwards from two pirates to five', s => {
  const H = row(s, ['P1','P2','P3','P4','P5'], 60, 'ready', 56, 14), C = [0,1,2,3].map(r => row(s, ['–','–','–','–','–'], 120 + r * 40, 'idle', 56, 14)), say = note(s, 316); C.forEach(s.hide.bind(s));
  const put = (r, v) => v.forEach((x, i) => { s.show(C[r][i], i * .1); s.txt(C[r][i], x, i * .1); s.cls(C[r][i], x === '×' ? 'err' : x > 0 ? 'done' : 'idle', i * .1); });
  s.step('100 coins. P1 proposes first. If at least half of those alive agree, it passes. If not, the proposer goes overboard and the next one proposes. Survival first, then gold, then watching others fall.', null, () => { H.forEach((h, i) => s.pop(h, i * .1)); say('start from the end, not the start'); s.w(1); });
  s.step('Only P4 and P5 left: P4’s own vote is half, so he takes everything.', null, () => { put(0, ['×','×','×',100,0]); s.w(1.2); });
  s.step('Three left: P3 needs one more vote. P5 gets nothing next round, so 1 coin buys him.', null, () => { put(1, ['×','×',99,0,1]); s.w(1.2); });
  s.step('Four left: P2 needs one more vote. P4 gets nothing next round, so 1 coin buys him.', null, () => { put(2, ['×',99,0,1,0]); s.w(1.2); });
  s.step('Five: P1 needs two more votes. P3 and P5 would get 0 in the four-pirate round, so 1 coin each.', null, () => { put(3, [98,0,1,0,1]); say('P1 keeps 98', .6); s.w(1.6); });
});
P('domino', 380, 'Removing two opposite corners leaves unequal colours', s => {
  const G = s.grid(64, 30, 8, 8, 32, { gap: 2, cls: 'idle' }), say = note(s, 362); for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) s.fade(G.cell(r, c), (r + c) % 2 ? .08 : .65, .2, 0);
  s.step('Cut two opposite corners off a chessboard. Can 31 dominoes cover the remaining 62 squares?', null, () => { say('do not try to tile it'); s.w(1); });
  s.step('Opposite corners always have the same colour. Remove them.', null, () => { s.cls(G.cell(0,0), 'err'); s.cls(G.cell(7,7), 'err'); s.fade(G.cell(0,0), 1); s.fade(G.cell(7,7), 1); s.shake(G.cell(0,0), .4); s.fade([G.cell(0,0), G.cell(7,7)], 0, .4, 1); s.w(1.6); });
  s.step('Every domino covers one dark and one light square, wherever you put it.', null, () => { const d = s.item('domino', 64 + 34 + 33, 30 + 3 * 34 + 16, 'run', 66); s.pop(d); s.fade(d, 0, .3, 1.4); s.w(1.8); });
  s.step('Now one colour has 30 squares and the other 32. 31 dominoes would need 31 of each. Impossible.', null, () => { say('30 ≠ 32: impossible'); s.w(1); });
});
P('match', 300, 'Move one matchstick so that the roman numeral equation is true', s => {
  const t = (x, v) => s.t(x, 120, v, 'huge'), a = t(90, 'VI'), eq = t(150, '='), b = t(220, 'VII'), p = t(276, '+'), c = t(320, 'I'), stick = s.item('|', 232, 112, 'hot', 10), sub = s.t(200, 190, '', 'mono'), say = note(s, 270); s.hide(stick);
  s.step('Matchsticks show VI = VII + I. It reads 6 = 8. Move exactly one stick to make it true.', null, () => { s.txt(sub, '6 = 7 + 1   ✗'); say('numbers are made of sticks too'); s.w(1); });
  s.step('Do not only look at the signs. A stick can move from one number to another.', null, () => { s.cls(stick, 'hot'); s.show(stick); s.pop(stick); s.w(.9); });
  s.step('Take one I from VII and put it after the VI on the left.', null, () => { s.txt(sub, ''); s.txt(b, 'VI'); s.mv(stick, 118, 112, .8, .1); s.txt(a, 'VII', .9); s.fade(stick, 0, .2, .9); s.w(1.6); });
  s.step('VII = VI + I. Seven equals seven.', null, () => { s.txt(sub, '7 = 6 + 1   ✓'); say('one stick moved'); s.w(1); });
});
P('sudoku', 360, 'One empty cell has only one possible digit', s => {
  const G = s.grid(110, 40, 3, 3, 56, { gap: 4, cls: 'idle' }), v = [5,3,8, 6,'',1, 9,4,2], L = v.map((x, i) => { const [px, py] = G.at(i / 3 | 0, i % 3); return s.t(px, py + 7, x, 'big'); }), T = lines(s, 252, 2, 28), say = note(s, 340);
  s.step('Sudoku: every row, column and 3 by 3 box holds 1 to 9 once. Which digit fits the empty cell?', null, () => { L.forEach((l, i) => s.pop(l, i * .05)); s.w(1); });
  s.step('The box already has 1, 2, 3, 4, 5, 6, 8 and 9.', null, () => { [1,2,3,4,5,6,8,9].forEach((d, k) => s.pop(L[v.indexOf(d)], k * .15)); T(0, 'used: 1 2 3 4 5 6 8 9'); s.w(1.8); });
  s.step('Only 7 is left. This is a “naked single”.', null, () => { s.txt(L[4], '7'); s.pop(L[4]); s.cls(G.cell(1,1), 'done'); s.fade(G.cell(1,1), 1); say('naked single: 7'); s.w(1); });
  s.step('When no cell has a single choice, look for a digit with one possible place. When that fails too, guess, and go back if you get stuck.', null, () => { T(1, 'hidden single → then backtrack'); s.w(.8); });
});
P('queens', 340, 'Placing four queens row by row and backing up', s => {
  const G = s.grid(104, 30, 4, 4, 46, { gap: 3, cls: 'run' }), Q = [0,1,2,3].map(r => s.tok('Q', 60, G.at(r, 0)[1], 'tk', 15)), say = note(s, 262), sub = s.t(200, 290, '', 'lb'); s.hide(Q);
  const put = (r, c, at = 0) => { s.show(Q[r], at); s.mv(Q[r], G.at(r, c)[0], null, .4, at); };
  s.step('4 queens on a 4 × 4 board, none sharing a row, column or diagonal. One per row, so go row by row.', null, () => { say('try, check, undo'); s.w(1); });
  s.step('Row 1: left corner. Row 2: first safe square is column 3.', null, () => { put(0, 0); put(1, 2, .6); s.w(1.4); });
  s.step('Row 3 now has no safe square. Go back and move row 2 to column 4. Row 3 takes column 2.', null, () => { s.shake(Q[1]); put(1, 3, .6); put(2, 1, 1.2); s.w(2); });
  s.step('Row 4 has no square. Every choice under the corner fails, so row 1 must move.', null, () => { say('dead end: back to row 1'); s.fade(Q.slice(1), 0, .3, .6); put(0, 1, 1.1); s.w(1.8); });
  s.step('Column 2, then 4, then 1, then 3. All four are safe.', null, () => { put(1, 3); put(2, 0, .5); put(3, 2, 1); [[0,1],[1,3],[2,0],[3,2]].forEach(([r,c], k) => s.fade(G.cell(r,c), .5, .3, k * .3 + .4)); say('one of 2 solutions'); s.w(2); });
  s.step('The real question is 8 queens: the same method finds 92 solutions, 12 if turned and mirrored copies count once.', null, () => { s.txt(sub, 'N = 8: 92 solutions (12 distinct)'); s.w(.8); });
});
P('josephus', 380, 'Every second person in a circle is removed', s => {
  const pos = i => [200 + 110 * Math.sin(i / 10 * 2 * Math.PI), 165 - 110 * Math.cos(i / 10 * 2 * Math.PI)], N = Array.from({ length: 10 }, (_, i) => s.tok(i + 1, ...pos(i), 'ready', 19)), say = s.t(200, 170, '', 'huge'), foot = note(s, 360);
  const kill = (ids, gap = .35) => ids.forEach((n, k) => { s.cls(N[n - 1], 'err', k * gap); s.fade(N[n - 1], .25, .3, k * gap); });
  s.step('10 people in a circle. Starting at 1, every second person leaves. Where do you stand to be last?', null, () => { N.forEach((n, i) => s.pop(n, i * .05)); s.w(1); });
  s.step('The first round removes all even numbers.', null, () => { kill([2,4,6,8,10]); s.w(2.2); });
  s.step('Counting goes on: 3 leaves, then 7, then 1, then 9.', null, () => { kill([3,7,1,9], .5); s.w(2.4); });
  s.step('Person 5 is left.', null, () => { s.cls(N[4], 'done'); s.pop(N[4]); s.txt(say, '5'); s.w(.9); });
  s.step('The shortcut: write n as a power of two plus a rest. 10 = 8 + 2. The survivor is 2 × rest + 1 = 5.', null, () => { foot('J(n) = 2·(n − 2ᵐ) + 1'); s.w(1); });
});
/* ---------- probability ---------- */
const doors = (s, names, y = 40) => [80, 200, 320].map((x, i) => s.box(x - 48, y, 96, 110, 'door ' + (i + 1), names?.[i] || '?', 'pbox', { c: 1 }));
P('monty', 340, 'Switching doors wins two times in three', s => {
  const D = doors(s), pick = s.t(80, 178, '', 'nm sm'), say = note(s, 316), lab = [s.t(80, 222, '', 'mono'), s.t(260, 222, '', 'mono')], b1 = s.bar(40, 240, 0, 18, 'hot'), b2 = s.bar(160, 240, 0, 18, 'done');
  s.step('One car, two goats. You pick door 1.', null, () => { s.cls(D[0], 'pbox on'); s.txt(pick, 'your pick'); s.w(.9); });
  s.step('At this moment your door is right 1 time in 3. The car is behind one of the other two doors 2 times in 3.', null, () => { s.txt(lab[0], '1/3'); s.txt(lab[1], '2/3'); s.wd(b1, 80, .6); s.wd(b2, 200, .6); s.w(1.2); });
  s.step('The host knows where the car is and always opens a goat door. He opens door 3.', null, () => { s.txt(D[2].s, 'goat'); s.cls(D[2], 'pbox err'); s.w(1); });
  s.step('He told you nothing about your door, so it stays at 1/3. The whole 2/3 now sits on door 2.', null, () => { s.txt(D[1].s, '2/3', .2); s.txt(D[0].s, '1/3', .2); s.cls(D[1], 'pbox ok', .4); s.pop(D[1], .4); s.w(1.2); });
  s.step('Switch. Out of 300 games you win about 200 by switching and 100 by staying.', null, () => { say('always switch'); s.w(1); });
});
P('birthday', 340, 'The chance of a shared birthday grows quickly', s => {
  const P2 = s.plot(50, 40, 320, 200, n => { let p = 1; for (let i = 0; i < Math.round(n); i++) p *= (365 - i) / 365; return 1 - p; }, { x0: 0, x1: 60, n: 60, hidden: true });
  s.t(210, 270, 'people in the room', 'lb'); s.t(370, 258, '60', 'lb'); s.t(38, 44, '1', 'lb'); s.t(38, 144, '½', 'lb'); const dot = s.tok('', P2.px(0), P2.py(0), 'tk', 7), val = s.t(200, 310, '', 'big');
  const to = (n, txt) => { const [x, y] = P2.at(n); s.mv(dot, x, y, .8); s.draw1(P2.line, n / 60, .8); s.txt(val, txt, .7); };
  s.step('How many people until it is more likely than not that two share a birthday? Most people guess about 180.', null, () => { s.w(1); });
  s.step('Do not compare everyone with you. Compare every pair. 23 people make 253 pairs.', null, () => { to(10, '10 people: 11.7%'); s.w(1.2); });
  s.step('Work out the chance that all are different: 365/365 × 364/365 × 363/365 and so on, then subtract from 1.', null, () => { to(20, '20 people: 41.1%'); s.w(1.2); });
  s.step('At 23 people it passes one half.', null, () => { to(23, '23 people: 50.7%'); s.cls(dot, 'done', .8); s.w(1.2); });
  s.step('At 57 it is about 99%.', null, () => { to(57, '57 people: 99%'); s.w(1.2); });
});
P('prisoners', 340, 'Following the numbers in the boxes forms loops', s => {
  const X = [80, 200, 320], B = ['box 1', 'box 7', 'box 4'].map((n, i) => s.box(X[i] - 46, 80, 92, 70, n, '?', 'pbox', { c: 1 })), me = s.tok('1', 80, 50, 'run', 15), w1 = s.over(s.wire('M128 115H152', 'on')), w2 = s.over(s.wire('M248 115H272', 'on')), w3 = s.over(s.wire('M320 154C320 210 80 210 80 156', 'on')), say = note(s, 312), T = lines(s, 232, 2, 28); [w1,w2,w3].forEach(w => s.drawable(w, 0));
  s.step('100 prisoners, 100 boxes with the numbers shuffled inside. Each may open 50. All must find their own number. Random opening succeeds with (1/2)¹⁰⁰.', null, () => { say('can they do better?'); s.w(1); });
  s.step('Plan: open the box with your own number. Prisoner 1 opens box 1 and finds 7.', null, () => { s.txt(B[0].s, 'has 7', .3); s.cls(B[0], 'pbox on', .3); s.w(1); });
  s.step('Go to box 7. It holds 4.', null, () => { s.draw1(w1); s.mv(me, 200, null, .6, .2); s.txt(B[1].s, 'has 4', .8); s.cls(B[1], 'pbox on', .8); s.w(1.4); });
  s.step('Go to box 4. It holds 1. Found, after 3 boxes.', null, () => { s.draw1(w2); s.mv(me, 320, null, .6, .2); s.txt(B[2].s, 'has 1', .8); s.cls(B[2], 'pbox ok', .8); s.draw1(w3, 1, .8, 1); s.w(2); });
  s.step('The path always closes into a loop that contains your number. So everyone wins exactly when no loop is longer than 50.', null, () => { T(0, 'loop ≤ 50 → everyone wins'); s.w(1); });
  s.step('A random shuffle has no loop longer than 50 about 31% of the time. From almost zero to almost one in three.', null, () => { T(1, '≈ 31.18%'); say('they win or lose together'); s.w(1); });
});
P('boys', 340, 'Four equally likely families, one is ruled out', s => {
  const F = row(s, ['boy boy','boy girl','girl boy','girl girl'], 100, 'ready', 84, 10), P0 = [0,1,2,3].map(i => s.t(59 + i * 94, 140, '1/4', 'mono')), say = note(s, 312), big = s.t(200, 230, '', 'huge');
  s.step('A family has two children. At least one is a boy. What is the chance that both are boys? The quick answer, one half, is wrong.', null, () => { s.w(1); });
  s.step('There are four equally likely families, counting who was born first.', null, () => { F.forEach((f, i) => s.pop(f, i * .15)); s.w(1); });
  s.step('“At least one boy” removes only girl, girl.', null, () => { s.cls(F[3], 'err'); s.fade(F[3], .3); s.txt(P0[3], '×'); s.w(1); });
  s.step('Three remain, and only one of them is two boys.', null, () => { [0,1,2].forEach(i => s.txt(P0[i], '1/3')); s.cls(F[0], 'done', .4); s.txt(big, 'P = 1/3', .5); say('1/3'); s.w(1.2); });
  s.step('If you were told “the older one is a boy”, only two families would remain and the answer would be 1/2. How you learned the fact matters.', null, () => { s.cls(F[2], 'err'); s.fade(F[2], .3); s.txt(big, 'then 1/2'); s.txt(P0[0], '1/2'); s.txt(P0[1], '1/2'); s.txt(P0[2], '×'); say('the condition changes the answer'); s.w(1.2); });
});
P('coinflip', 340, 'The first player wins two times in three', s => {
  const W = 340, x = 30, y = 90, B = [[0, 1/2, 'run'], [1/2, 1/4, 'ready'], [3/4, 1/8, 'run'], [7/8, 1/16, 'ready'], [15/16, 1/32, 'run']].map(([a, w, c]) => s.bar(x + a * W, y, 0, 40, c === 'run' ? 'done' : 'vio')), L = [['1/2', .25], ['1/4', .625], ['1/8', .8125]].map(([t, a]) => s.t(x + a * W, 152, '', 'mono')), T = lines(s, 210, 3, 28), say = note(s, 316);
  s.t(200, 60, 'all games, split by who wins and when', 'lb');
  const grow = (i) => s.wd(B[i], [1/2,1/4,1/8,1/16,1/32][i] * W - 2, .5, .2);
  s.step('Two players take turns. The first head wins. You start. What is your chance?', null, () => { say('more than one half, but how much?'); s.w(1); });
  s.step('Half of all games end on your first flip.', null, () => { grow(0); s.txt(L[0], '1/2', .6); s.w(1); });
  s.step('A quarter go to player 2 on his first flip: you threw tails, he threw heads.', null, () => { grow(1); s.txt(L[1], '1/4', .6); s.w(1); });
  s.step('Then it repeats, each time a quarter of the size: 1/8 for you, 1/16 for him, and so on.', null, () => { grow(2); grow(3); grow(4); s.txt(L[2], '1/8', .6); s.w(1.4); });
  s.step('In every pair of flips you get twice his share. So you win 2/3 and he wins 1/3.', null, () => { T(0, '1/2 + 1/8 + 1/32 + … = 2/3'); say('P(first player) = 2/3', .4); s.w(1.2); });
});
P('ants', 340, 'Three ants on a triangle do not collide only if all turn the same way', s => {
  const C = [[200, 40], [310, 220], [90, 220]]; s.wire('M200 40L310 220H90Z', 'pipe'); const A = C.map((p, i) => s.tok(i + 1, ...p, 'run', 15)), T = lines(s, 262, 2, 28), say = note(s, 326);
  const walk = (dirs) => A.forEach((a, i) => { const t = C[(i + dirs[i] + 3) % 3]; s.mv(a, (C[i][0] + t[0]) / 2, (C[i][1] + t[1]) / 2, .6, .2); s.mv(a, ...t, .6, .8); s.mv(a, ...C[i], .01, 1.9); });
  s.step('Three ants on the corners each pick a direction at random and start walking. What is the chance that none meet?', null, () => { A.forEach((a, i) => s.pop(a, i * .15)); s.w(1); });
  s.step('If one goes the other way round, two ants share an edge head-on.', null, () => { s.mv(A[0], 255, 130, .7, .2); s.mv(A[1], 255, 130, .7, .2); s.cls([A[0], A[1]], 'err', .9); say('collision', .9); s.mv(A[0], ...C[0], .3, 1.6); s.mv(A[1], ...C[1], .3, 1.6); s.cls([A[0], A[1]], 'run', 1.9); s.w(2.2); });
  s.step('If all three turn clockwise, they follow each other safely.', null, () => { say(''); walk([1,1,1]); s.w(2.1); });
  s.step('The same if all turn the other way.', null, () => { walk([-1,-1,-1]); s.w(2.1); });
  s.step('2 safe choices out of 2 × 2 × 2 = 8. The chance is 1/4.', null, () => { T(0, '2 / 8 = 1/4'); say('25% chance of no collision'); s.w(1); });
});
P('jail', 340, 'Two doors lead back to the start, one leads out', s => {
  const D = doors(s, ['3 years', '5 years', 'freedom']), me = s.tok('?', 200, 210, 'run', 15), T = lines(s, 240, 3, 26), say = note(s, 330);
  const tryd = (i, at = 0) => { s.mv(me, [80,200,320][i], 172, .4, at); s.mv(me, 200, 210, .4, at + .6); };
  s.step('Door 1 is a tunnel that brings you back after 3 years. Door 2 after 5 years. Door 3 is freedom. You forget every attempt. Expected years until you are out?', null, () => { D.forEach((d, i) => s.pop(d, i * .15)); s.w(1); });
  s.step('Each time you pick a door at random. After a tunnel you are exactly where you started.', null, () => { tryd(0); tryd(1, 1.1); s.mv(me, 320, 172, .6, 2.2); s.cls(me, 'done', 2.6); s.w(3); });
  s.step('Call the expected time E. Because you return to the same situation, E appears again on the right side.', null, () => { T(0, 'E = ⅓(3+E) + ⅓(5+E) + ⅓·0'); s.w(1.2); });
  s.step('Collect the terms: E = 8/3 + ⅔E.', null, () => { T(1, 'E = 8/3 + ⅔E'); s.w(.9); });
  s.step('So E/3 = 8/3, and E = 8 years.', null, () => { T(2, 'E = 8'); say('8 years on average'); s.w(1); });
});
P('socks', 340, 'The fourth sock always makes a pair', s => {
  const S = row(s, ['?','?','?','?'], 110, 'idle', 56, 16), say = note(s, 312), T = lines(s, 200, 1);
  s.step('10 red, 10 blue and 10 green socks in the dark. How many must you take to be sure of a pair?', null, () => { S.forEach((x, i) => s.pop(x, i * .1)); say('think of the worst luck'); s.w(1); });
  s.step('With the worst luck the first three are all different.', null, () => { [['red','err'],['blue','ready'],['green','done']].forEach(([t, c], i) => { s.txt(S[i], t, i * .35); s.cls(S[i], c, i * .35); s.pop(S[i], i * .35); }); s.w(1.6); });
  s.step('The fourth must repeat one of the three colours.', null, () => { s.txt(S[3], 'red', .2); s.cls(S[3], 'err', .2); s.pop(S[3], .2); s.pop(S[0], .6); say('4 socks', .6); s.w(1.2); });
  s.step('This is the pigeonhole principle: more things than kinds means two of one kind. The number of socks of each colour does not matter.', null, () => { T(0, 'colours + 1'); s.w(.8); });
});
/* ---------- counting and shapes ---------- */
P('seating', 340, 'Count all seatings and subtract those where A and B sit together', s => {
  const S = row(s, ['A','B','C','D','E'], 90, 'ready', 44, 14), T = lines(s, 180, 3, 34, 'mono'), say = note(s, 312);
  s.step('Five people in a row, and A and B must not sit next to each other. How many ways?', null, () => { S.forEach((x, i) => s.pop(x, i * .1)); s.w(1); });
  s.step('Count the opposite, it is easier. First all seatings: 5 × 4 × 3 × 2 × 1 = 120.', null, () => { T(0, 'all: 5! = 120'); s.w(1); });
  s.step('Now glue A and B together. Four things can be arranged in 24 ways.', null, () => { s.cls([S[0], S[1]], 'hot'); s.mv(S[0], S[0].v.x + 6, null, .4); s.mv(S[1], S[1].v.x - 6, null, .4); T(1, 'AB as one: 4! = 24'); s.w(1.2); });
  s.step('Inside the glued block they can be AB or BA, so 48.', null, () => { s.txt(S[0], 'B'); s.txt(S[1], 'A'); T(1, 'together: 24 × 2 = 48'); s.pop([S[0], S[1]]); s.w(1.2); });
  s.step('120 − 48 = 72.', null, () => { T(2, 'apart: 120 − 48 = 72'); say('72 ways'); s.w(1); });
});
P('handshake', 360, 'Each new pair is one handshake', s => {
  const pos = i => [200 + 100 * Math.sin(i / 5 * 2 * Math.PI), 150 - 100 * Math.cos(i / 5 * 2 * Math.PI)], W = []; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) W.push([i, s.drawable(s.wire(`M${pos(i).join(' ')}L${pos(j).join(' ')}`, 'on'), 0)]);
  const N = [0,1,2,3,4].map(i => s.tok(i + 1, ...pos(i), 'ready', 17)), cnt = s.t(200, 290, '0', 'huge'), say = note(s, 340); let n = 0;
  s.step('Everyone in a room shakes hands with everyone else once. How many handshakes? Take 5 people.', null, () => { N.forEach((x, i) => s.pop(x, i * .1)); s.w(1); });
  [['Person 1 shakes 4 hands.', 0], ['Person 2 has 3 new ones.', 1], ['Person 3 has 2.', 2], ['Person 4 has 1. Person 5 has none left.', 3]].forEach(([cap, p]) => s.step(cap, null, () => { W.filter(w => w[0] === p).forEach((w, k) => { s.draw1(w[1], 1, .35, k * .25); s.txt(cnt, ++n, k * .25 + .3); }); s.w(1.4); }));
  s.step('4 + 3 + 2 + 1 = 10. In general each of n people shakes n − 1 hands, and each handshake was counted twice: n(n−1)/2.', null, () => { say('10 people → 45 handshakes'); s.w(1); });
});
P('bulbs', 392, 'Only square numbers are switched an odd number of times', s => {
  const G = s.grid(35, 24, 10, 10, 30, { gap: 3, cls: 'run' }), L = []; for (let i = 0; i < 100; i++) { const [x,y] = G.at(i / 10 | 0, i % 10); L.push(s.t(x, y + 4, i + 1, 'lb')); } const say = s.t(200, 382, '', 'big');
  const on = Array(100).fill(0), pass = (k, at, stag) => { let n = 0; for (let m = k; m <= 100; m += k) { on[m - 1] ^= 1; s.fade(G.cell((m - 1) / 10 | 0, (m - 1) % 10), on[m - 1] ? .55 : 0, .15, at + n++ * stag); } };
  s.step('100 bulbs, all off. Student 1 flips every bulb, student 2 every second one, student 3 every third, up to student 100.', null, () => { s.w(1); });
  s.step('Student 1: all on.', null, () => { pass(1, 0, .008); s.w(1); });
  s.step('Student 2 turns off every second bulb.', null, () => { pass(2, 0, .015); s.w(1); });
  s.step('Student 3 flips every third bulb.', null, () => { pass(3, 0, .02); s.w(1); });
  s.step('And so on to 100. Bulb n is flipped once for each of its divisors.', null, () => { for (let k = 4; k <= 100; k++) pass(k, (k - 4) * .03, 0); s.w(3.2); });
  s.step('Divisors come in pairs, so most bulbs end off. A square number has one divisor paired with itself: 1, 4, 9, 16 … 100 stay on.', null, () => { s.txt(say, '10 bulbs: the squares'); [1,4,9,16,25,36,49,64,81,100].forEach((q, i) => s.pop(L[q - 1], i * .1)); s.w(1.6); });
});
P('coinchange', 340, 'Nine coins are the most that any amount under a dollar needs', s => {
  const C = row(s, ['25','25','25','10','10','1','1','1','1'], 100, 'idle', 34, 7), sum = s.t(200, 200, '0¢', 'huge'), cnt = s.t(200, 232, '', 'lb'), say = note(s, 312); let v = 0;
  s.step('US coins: 25, 10, 5 and 1 cent. What is the largest number of coins that any amount from 1 to 99 cents needs?', null, () => { say('always take the biggest coin that fits'); s.w(1); });
  const add = (from, to, cap) => s.step(cap, null, () => { for (let i = from; i < to; i++) { v += [25,25,25,10,10,1,1,1,1][i]; s.cls(C[i], i < 3 ? 'done' : i < 5 ? 'ready' : 'hot', (i - from) * .25); s.pop(C[i], (i - from) * .25); s.txt(sum, v + '¢', (i - from) * .25); s.txt(cnt, (i + 1) + ' coins', (i - from) * .25); } s.w(1.4); });
  add(0, 3, 'For 99 cents take three quarters.'); add(3, 5, 'Then two dimes. A nickel would not help now.'); add(5, 9, 'Then four pennies. Nine coins.');
  s.step('No amount needs more than 9. To be able to pay every amount from one purse you need 10: 3 quarters, 2 dimes, 1 nickel, 4 pennies.', null, () => { say('worst case: 9 coins'); s.w(1); });
  s.step('Greedy works for these coins, not for all coins. With 1, 3 and 4, greedy pays 6 as 4+1+1, but 3+3 is better. Then you need dynamic programming.', null, () => { s.w(1); });
});
P('cake', 340, 'Three cuts make eight equal pieces if one cut is horizontal', s => {
  s.wire('M110 40A80 80 0 1 1 109.9 40', 'on'); const c1 = s.drawable(s.over(s.wire('M110 30V210', 'warn')), 0), c2 = s.drawable(s.over(s.wire('M20 120H200', 'warn')), 0), c3 = s.drawable(s.over(s.wire('M240 130H385', 'warn')), 0); s.box(250, 90, 120, 80, null, null, 'pbox'); s.t(110, 232, 'from above', 'lb'); s.t(310, 232, 'from the side', 'lb'); const cnt = s.t(200, 278, '1 piece', 'huge'), say = note(s, 320);
  s.step('Cut a round cake into 8 equal pieces with as few straight cuts as possible.', null, () => { s.w(1); });
  s.step('First cut, straight down through the middle.', null, () => { s.draw1(c1); s.txt(cnt, '2 pieces', .6); s.w(1); });
  s.step('Second cut, across it.', null, () => { s.draw1(c2); s.txt(cnt, '4 pieces', .6); s.w(1); });
  s.step('A third cut from above could only make 6 equal pieces. Think in three dimensions: cut horizontally, half way up.', null, () => { s.draw1(c3); s.txt(cnt, '8 pieces', .6); say('3 cuts', .6); s.w(1.4); });
});
P('manhole', 340, 'A square lid can fall through its hole and a round one cannot', s => {
  const hole = s.box(40, 130, 120, 120, null, null, 'lane'), lid = s.box(44, 60, 112, 12, null, null, 'chip'), round = s.tok('', 290, 190, 'tk', 62), say = note(s, 312); s.t(100, 270, 'square hole, side 1', 'lb'); s.t(290, 270, 'round hole', 'lb'); s.wire('M290 128A62 62 0 1 1 289.9 128', 'on'); s.t(100, 40, 'lid seen edge on', 'lb');
  const d = s.drawable(s.over(s.wire('M40 250L160 130', 'warn')), 0);
  s.step('Why are manhole covers round?', null, () => { say('can the lid fall into its own hole?'); s.w(1); });
  s.step('A square hole has a diagonal of about 1.41 times its side.', null, () => { s.draw1(d); say('diagonal 1.41 > side 1', .5); s.w(1.2); });
  s.step('Turn the square lid on its edge, point it along the diagonal, and it drops through.', null, () => { s.mv(lid, 100, 190, .8, .1); s.mv(lid, 100, 262, .5, 1); s.fade(lid, 0, .3, 1.4); say('square: can fall in', 1.4); s.w(2); });
  s.step('A circle is equally wide in every direction, so it can never slip through. The ledge under the rim holds it.', null, () => { s.pop(round); say('round: can never fall in', .3); s.w(1); });
  s.step('Also: no turning to fit it, it can be rolled, and it spreads the load evenly.', null, () => { s.w(.8); });
});
P('rope', 340, 'One extra metre lifts a rope the same height on any sphere', s => {
  s.tok('', 200, 150, 'ready', 80); const ring = s.wire('M200 68A82 82 0 1 1 199.9 68', 'on'), out = s.drawable(s.wire('M200 50A100 100 0 1 1 199.9 50', 'warn'), 0), h = s.t(200, 40, '', 'mono'), T = lines(s, 272, 2, 28), say = note(s, 330);
  s.step('A rope lies tight around the equator, 40,000 km. Add just 1 metre and lift it evenly. How high is the gap?', null, () => { say('a hair? or something bigger?'); s.w(1); });
  s.step('Circle length is 2πR. A longer rope means a larger radius: C + 1 = 2π(R + h).', null, () => { s.draw1(out, 1, .9); T(0, 'C + 1 = 2π(R + h)'); s.w(1.2); });
  s.step('Subtract C = 2πR. The radius of the Earth disappears.', null, () => { T(1, '1 = 2πh'); s.w(1); });
  s.step('h = 1/(2π), about 16 cm. A cat can walk under it. Around a tennis ball the gap is the same 16 cm.', null, () => { s.txt(h, '≈ 16 cm'); s.pop(h); say('16 cm on any sphere'); s.w(1.2); });
});
P('rect', 340, 'A line through both centres halves the shape with a hole', s => {
  s.box(50, 50, 300, 190, null, null, 'pbox on'); s.box(225, 80, 80, 55, null, null, 'lane'); const a = s.tok('', 200, 145, 'tk', 6), b = s.tok('', 265, 107.5, 'err', 6), w = s.drawable(s.over(s.wire('M52.5 232.3L347.5 60', 'warn')), 0), say = note(s, 312), T = lines(s, 270, 1);
  s.step('A rectangle has a smaller rectangle cut out of it, anywhere. Make one straight cut that leaves two equal areas.', null, () => { s.w(1); });
  s.step('Fact: any straight line through the centre of a rectangle halves it. Here is the centre of the big one.', null, () => { s.pop(a); s.w(1); });
  s.step('And here is the centre of the hole.', null, () => { s.pop(b); s.w(1); });
  s.step('Draw the one line through both. It halves the rectangle and halves the hole.', null, () => { s.draw1(w, 1, .9); s.w(1.4); });
  s.step('Half minus half is half: both sides have the same area.', null, () => { T(0, '½ big − ½ hole on each side'); say('yes, one cut is enough'); s.w(1); });
});
P('piano', 340, 'Estimating the number of piano tuners step by step', s => {
  const S = [['people in Chicago', '3,000,000'], ['households (3 each)', '1,000,000'], ['pianos (1 home in 20)', '50,000'], ['tuner: 4 a day, 250 days', '1,000 a year'], ['tuners: 50,000 / 1,000', '≈ 50']].map(([a, b], i) => { const y = 24 + i * 56, x = 30 + i * 8; const bx = s.box(x, y, 340 - i * 16, 46, null, null, 'pbox'); return [bx, s.t(x + 14, y + 28, a, 'nm sm', 'start'), s.t(370 - i * 8, y + 28, b, 'mono', 'end')]; }); S.forEach(s.hide.bind(s));
  const say = note(s, 326), cap = ['Nobody knows the number, so build it from numbers you can guess. Start with the people: about 3 million.', 'Around 3 people per home gives 1 million homes.', 'Say 1 home in 20 has a piano, tuned once a year.', 'A tuner does about 4 a day on 250 working days.', 'Divide. About 50 tuners. Say your assumptions aloud: the method is what is graded, not the digit.'];
  cap.forEach((c, i) => s.step(c, null, () => { s.show(S[i]); s.pop(S[i][0], 0, 1.05); if (i === 4) { s.cls(S[i][0], 'pbox ok'); say('a good estimate: 50 to 100', .4); } s.w(1); }));
});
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
