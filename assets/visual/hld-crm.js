{
const GUIDE = {"key":"guide-hld-crm"};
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
  h: 392, alt: 'Two companies use the same CRM. Requests pass the API, which checks who is asking, then reach one database',
  params: [{ k: 'x', label: 'What happens?', opts: ['a new contact', 'a curious rival', 'a late ticket', 'a huge import'], def: 'a new contact' }],
  build(s) {
    const x = s.p.x, U = s.node(48, 62, 'user', 'Meera', 'company A', 'chip', 82, 78), V = s.node(48, 160, 'user', 'Kabir', 'company B', 'chip', 82, 78), A = s.node(162, 111, 'shield-check', 'API', 'who is it?', 'mbox', 88, 78), D = s.box(252, 16, 140, 196, 'one database', null, 'chan'), R = [['A Asha', 'ready'], ['B Tara', 'vio'], ['A Ravi', 'ready'], ['B John', 'vio']].map(([t, c], i) => s.item(t, 322, 62 + i * 32, c, 112)), N = [['search', 'search'], ['mail', 'mail'], ['chart-line', 'reports']].map(([i, t], k) => s.node(88 + k * 112, 290, i, t, null, 'pbox', 96, 60)), foot = s.t(200, 374, '', 'big');
    LINK(s, U, A); LINK(s, V, A); LINK(s, A, { cx: 322, cy: 111, w: 140, h: 196 }); [88, 200, 312].forEach(q => s.wire(`M322 214V236H${q}V258`, 'ar dash'));
    s.step('Many companies use the same system. Blue rows belong to company A, violet rows to company B.', null, () => { R.forEach((r, i) => s.pop(r, i * .1)); s.w(.8); });
    if (x === 'a new contact') {
      s.step('Meera saves a new contact. The API knows who she is and which company she works for.', null, () => { GO(s, U, A, 'Nina', 'val', .6, .1); s.cls(A, 'mbox on', .7); s.pop(A, .7); s.w(1.1); });
      const n = s.item('A Nina', 322, 190, 'val', 112); s.hide(n);
      s.step('The row is written with the company in it. The answer goes back at once, and Meera keeps working.', null, () => { s.pkt([206, 111], [252, 111], 'A Nina', 'val', .4, .1); s.show(n, .5); s.pop(n, .6); s.pkt([116, 100], [90, 70], 'saved', 'done', .5, 1); s.w(1.7); });
      s.step('Search, mail and reports learn about it a moment later, from a list of changes. If one of them is slow, Meera does not notice.', null, () => { N.forEach((b, i) => { s.cls(b, 'pbox on', .2 + i * .3); s.pop(b, .2 + i * .3); }); s.cls(n, 'ready', .3); s.txt(foot, 'save first, tell the others later', .8); s.w(1.3); });
    } else if (x === 'a curious rival') {
      s.step('Kabir works for company B. He changes the number in the address bar and asks for Asha, who belongs to company A.', null, () => { GO(s, V, A, 'Asha?', 'vio', .6, .1); s.pop(R[0], .8); s.w(1.2); });
      s.step('The API is not asked to be careful. The database itself only shows rows of company B to this connection.', null, () => { s.cls(A, 'mbox on', .1); s.cls([R[0], R[2]], 'idle', .3); s.fade([R[0], R[2]], .35, .3, .3); s.w(.9); });
      s.step('So the answer is “not found”. It does not say “forbidden”, because that would tell him that the row exists.', null, () => { s.pkt([130, 130], [92, 150], '404', 'err', .5, .1); s.cls(V, 'chip err', .6); s.shake(V, .7); s.txt(foot, 'not found, for him', .7); s.w(1.3); });
    } else if (x === 'a late ticket') {
      const T = s.bar(24, 236, 0, 12, 'ready', 180), l = s.t(24, 228, 'ticket 7: answer within 4 hours', 'lb', 'start');
      s.step('A customer of company A has a problem. The contract says: first answer within four working hours.', null, () => { s.pop(l); s.wd(T, 60, .6, .2); s.w(.9); });
      s.step('Three hours pass. The bar turns orange, and Meera gets a reminder.', null, () => { s.cls(T, 'hot', .5); s.wd(T, 135, .7, .1); GO(s, A, U, 'hurry', 'hot', .5, .8); s.w(1.5); });
      s.step('At four hours the ticket goes to her manager by itself. Nobody has to look at a list.', null, () => { s.wd(T, 180, .5, .1); s.cls(T, 'err', .6); s.cls(N[1], 'pbox warn', .7); s.pop(N[1], .7); s.txt(foot, 'the clock is part of the ticket', .8); s.w(1.3); });
    } else {
      const q = Array.from({ length: 7 }, (_, i) => s.tok('B', 66 + i * 34, 236, 'vio', 12)); s.hide(q);
      s.step('Kabir uploads a file with 200,000 contacts. The API answers “thank you, job 9”, and does not make him wait.', null, () => { GO(s, V, A, 'file', 'vio', .6, .1); s.pkt([130, 130], [92, 150], 'job 9', 'done', .4, .9); s.w(1.5); });
      s.step('The file is cut into small parts that wait in a line. Workers write them, a thousand rows at a time.', null, () => { q.forEach((t, i) => s.show(t, .1 + i * .08)); s.fade(q.slice(0, 2), 0, .3, 1); s.pop(D, 1.1); s.w(1.5); });
      const a = s.tok('A', 304, 236, 'ready', 12); s.hide(a);
      s.step('Meera’s small job arrives last, but company A has its own turn. It is next, not number eight.', null, () => { s.show(a, .1); s.via(a, [[304, 262], [100, 262], [100, 236]], .3, .5); s.fade(q[2], 0, .1, 1.1); s.cls(a, 'run', 1.5); s.txt(foot, 'one company cannot block the others', 1.5); s.w(1.9); });
    }
  }
};

SC.tenancy = {
  h: 366, alt: 'One table for all companies. A forgotten filter leaks rows until the database adds the filter itself',
  build(s) {
    const q = s.t(200, 32, '', 'mono'), H = ['company', 'customer', 'deal'].map((t, i) => s.t([28, 130, 270][i], 62, t, 'lb', 'start')), D = [['A', 'Asha', '40,000'], ['B', 'Tara', '95,000'], ['A', 'Ravi', '12,000'], ['B', 'John', '70,000'], ['A', 'Nina', '31,000']], B = D.map((_, i) => s.box(8, 72 + i * 42, 384, 36, null, null, 'lane')), T = D.map((r, i) => [s.tok(r[0], 44, 90 + i * 42, r[0] === 'A' ? 'ready' : 'vio', 12), s.t(130, 95 + i * 42, r[1], 'nm sm', 'start'), s.t(270, 95 + i * 42, r[2], 'mono', 'start')]), msg = s.t(200, 312, '', 'nm sm'), foot = s.t(200, 346, '', 'big');
    const own = (c, at) => D.forEach((r, i) => r[0] !== 'A' && s.cls(B[i], c, at)), mine = (c, at) => D.forEach((r, i) => r[0] === 'A' && s.cls(B[i], c, at));
    s.step('Two companies share one table. The first column says who owns the row.', null, () => { T.forEach((t, i) => s.pop(t[0], .1 + i * .1)); s.w(.9); });
    s.step('Meera works for company A. The query filters by company, so she gets three rows. All good.', null, () => { s.txt(q, "SELECT … WHERE company = A", .1); mine('lane on', .4); s.txt(msg, '3 rows for Meera', .6); s.w(1); });
    s.step('A year and 400 queries later, somebody writes a new report and forgets the filter. No test fails.', null, () => { s.txt(q, 'SELECT …', .1); own('lane err', .5); s.txt(msg, '5 rows for Meera', .5); s.w(1); });
    s.step('Now Meera reads the deals of her competitor. For a CRM, this is the worst bug there is.', null, () => { s.shake(B[1], .1); s.shake(B[3], .2); s.txt(foot, 'one forgotten line, one lawsuit', .3); s.w(.8); });
    s.step('So the rule moves into the database. Each request says once which company it is for. After that, the rows of others do not exist.', 'SET LOCAL app.tenant', () => { s.txt(q, 'SET app.tenant = A;  SELECT …', .1); own('lane', .4); [1, 3].forEach(i => s.fade([B[i], ...T[i]], .16, .4, .4)); s.txt(msg, '3 rows again', .8); s.txt(foot, 'forgetting is no longer possible', .9); s.w(1.3); });
    s.step('If the setting is missing altogether, the query fails. An error in the log is much better than a leak.', "current_setting('app.tenant')", () => { s.txt(q, 'SELECT …', .1); mine('lane', .3); [0, 2, 4].forEach(i => s.fade([B[i], ...T[i]], .16, .3, .3)); s.txt(msg, 'error: no company given', .5); s.txt(foot, 'when in doubt, show nothing', .6); s.w(1); });
  }
};

SC.fields = {
  h: 356, alt: 'New columns for every customer wish leave the table mostly empty. One JSON column with a list of definitions stays tidy',
  build(s) {
    const lab = s.t(12, 28, 'contacts', 'nm', 'start'), g = s.grid(12, 44, 5, 11, 31, { cls: 'ready' }), used = [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [2, 1], [3, 0], [3, 1], [4, 0], [4, 1]], extra = [[0, 2], [0, 3], [1, 5], [2, 4], [3, 7], [3, 8], [4, 10], [1, 6]], msg = s.t(200, 246, '', 'nm sm'), J = ['car: Nexon', 'class: 5B', 'pet: dog', 'size: XL', ''].map((t, i) => { const o = s.item(t, 176, 59.5 + i * 34, 'val', 168); return o; }), def = s.box(12, 262, 376, 44, null, null, 'chan'), dt = s.t(200, 289, 'company 1:  car, “Car model”, text', 'mono'), foot = s.t(200, 338, '', 'big'); s.hide([...g.bg, ...J, def, dt]);
    const col = (c, at) => { for (let r = 0; r < 5; r++) s.show(g.bg[r * 11 + c], at); };
    s.step('Every contact has a name and a phone number. Two columns, all of them full.', null, () => { col(0, 0); col(1, .1); used.forEach(([r, c], i) => g.set(r, c, 1, .2, .2 + i * .04)); s.w(.9); });
    s.step('A car dealer wants “car model”. A school wants “class”. A vet wants “pet”. The first idea: a new column for each wish.', null, () => { for (let c = 2; c < 11; c++) col(c, .1 + (c - 2) * .12); extra.forEach(([r, c], i) => g.set(r, c, 1, .2, .4 + i * .12)); s.w(1.6); });
    s.step('With 5,000 customers that means thousands of columns, nearly all of them empty. PostgreSQL stops at 1,600 columns.', null, () => { s.txt(msg, 'most of this table is nothing', .1); s.txt(foot, 'and every wish needs a release', .5); s.w(.9); });
    s.step('Better: keep the columns that everybody has. Put all the others together into one JSON column.', 'custom', () => { s.txt(msg, ''); s.txt(foot, ''); for (let c = 2; c < 11; c++) for (let r = 0; r < 5; r++) s.fade(g.bg[r * 11 + c], 0, .3); extra.forEach(([r, c]) => s.fade(g.cell(r, c), 0, .3)); s.show(J.slice(0, 4), .4); s.w(1); });
    s.step('A second table says which fields each company has, with a name and a type. The screen is drawn from this list, and wrong values are refused.', 'CREATE TABLE field_defs', () => { s.show([def, dt], .1); s.pop(def, .3); s.txt(foot, 'a new field is a row, not a release', .7); s.w(1.1); });
    s.step('If a company searches by its field all day, that one field gets an index. The other thousands do not.', 'CREATE INDEX car_idx', () => { s.cls(J[0], 'hot', .2); s.pop(J[0], .2); s.txt(msg, 'index on “car”, only for company 1', .3); s.txt(foot, 'fast where it matters', .5); s.w(.9); });
  }
};

SC.access = {
  h: 392, alt: 'A tree of people. Each one sees their own records and everything below them',
  build(s) {
    const P = { head: [200, 44], north: [104, 126], south: [296, 126], meera: [56, 208], ravi: [152, 208], john: [248, 208], tara: [344, 208] }, W = [['head', 'north'], ['head', 'south'], ['north', 'meera'], ['north', 'ravi'], ['south', 'john'], ['south', 'tara']].map(([a, b]) => s.wire(`M${P[a]}L${P[b]}`)), B = {}; for (const k in P) B[k] = s.box(P[k][0] - 42, P[k][1] - 18, 84, 36, k, null, 'pbox', { c: 1 });
    const K = ['meera', 'ravi', 'john', 'tara'], R = K.map((k, i) => [s.tok(i * 2 + 1, P[k][0] - 17, 266, 'idle', 13), s.tok(i * 2 + 2, P[k][0] + 17, 266, 'idle', 13)]), path = s.t(200, 318, '', 'mono'), foot = s.t(200, 368, '', 'big'); s.t(200, 298, 'deals', 'lb');
    s.step('A sales team is a tree. The numbers are deals, and each one belongs to one person.', null, () => { Object.values(B).forEach((b, i) => s.pop(b, i * .07)); s.w(.8); });
    s.step('Meera sees her own deals. That is a simple filter: owner is me.', null, () => { s.cls(B.meera, 'pbox on', .1); s.cls(R[0], 'run', .4); s.pop(R[0], .4); s.w(.9); });
    s.step('Her manager North sees the deals of everybody below: Meera and Ravi. But how does the database know who is below?', null, () => { s.cls(B.meera, 'pbox', .1); s.cls(B.north, 'pbox on', .1); s.cls([W[2], W[3]], 'on', .3); s.cls([...R[0], ...R[1]], 'run', .7); s.w(1.1); });
    s.step('Walking down the tree for each request is slow. So each person stores the whole way from the top, like a folder on a computer.', "'/1/2/5/'", () => { s.txt(path, 'meera = /head/north/meera/', .3); s.pop(path, .3); s.w(.8); });
    s.step('Then “everybody below North” is one question: which ways start like this? An index answers it.', "LIKE '/1/2/%'", () => { s.txt(path, 'starts with /head/north/', .1); s.txt(foot, 'one filter instead of a walk', .5); s.w(.9); });
    s.step('Sometimes Tara helps with one deal of Meera. That is not a place in the tree. It is one extra row: deal 1 is shared with Tara.', null, () => { s.cls([...R[0], ...R[1]], 'idle', .1); s.cls(B.north, 'pbox', .1); s.cls([W[2], W[3]], '', .1); s.cls(B.tara, 'pbox on', .2); s.cls([...R[3]], 'run', .4); s.cls(R[0][0], 'block', .7); s.pop(R[0][0], .7); s.txt(path, 'share: deal 1, tara, may read', .7); s.txt(foot, 'the tree for the rule, rows for exceptions', .9); s.w(1.3); });
  }
};

SC.sla = {
  h: 358, alt: 'A four hour clock for a ticket. It stops at night and while the customer is asked',
  build(s) {
    const X0 = 14, K = 372 / 18, x = h => X0 + h * K, day = [s.box(x(0), 60, 9 * K - 3, 58, null, null, 'lane'), s.box(x(9), 60, 9 * K, 58, null, null, 'lane')]; s.t(x(4.4), 48, 'Monday', 'nm sm'); s.t(x(13.5), 48, 'Tuesday', 'nm sm');
    [[0, '9'], [9, '18|9'], [18, '18']].forEach(([h, t]) => s.t(Math.min(382, Math.max(20, x(h))), 136, t.replace('|', '  '), 'lb')); s.t(x(4.5), 136, '13:30', 'lb'); s.t(x(13.5), 136, '13:30', 'lb');
    const a = s.bar(x(8), 80, 0, 18, 'run'), b = s.bar(x(9), 80, 0, 18, 'run'), p = s.bar(x(10.5), 80, 0, 18, 'mut'), c = s.bar(x(14), 80, 0, 18, 'run'), left = s.t(200, 194, '4:00', 'huge'), lt = s.t(200, 216, 'working hours left', 'lb'), due = s.t(200, 254, '', 'nm'), foot = s.t(200, 338, '', 'big'), n = s.t(200, 286, '', 'mono');
    s.step('The contract says: a first solution within four working hours. The office is open from 9 to 18.', null, () => { s.pop(left, .2); s.w(.6); });
    s.step('A ticket arrives on Monday at 17:00. One hour later, the office closes. One hour is used.', null, () => { s.wd(a, K, .6, .2); s.count(left, 240, 180, .6, .2, v => `${v / 60 | 0}:${String(Math.round(v) % 60).padStart(2, '0')}`); s.txt(due, 'due: Tuesday 12:00', .8); s.w(1.1); });
    s.step('The night does not count. On Tuesday at 9:00 the clock runs again. At 10:30 Meera has a question for the customer.', null, () => { s.wd(b, 1.5 * K, .7, .2); s.count(left, 180, 90, .7, .2, v => `${v / 60 | 0}:${String(Math.round(v) % 60).padStart(2, '0')}`); s.w(1.2); });
    s.step('While we wait for the customer, the clock stops. There is no due time now, only the 90 minutes that are left.', "due_at = NULL", () => { s.wd(p, 3.5 * K, .8, .2); s.txt(due, 'due: none, waiting for customer', .2); s.cls(p, 'mut'); s.w(1.1); });
    s.step('At 14:00 the customer answers. New due time: 14:00 plus 90 minutes. It is calculated once and stored.', 'due_at = add_work_minutes', () => { s.txt(due, 'due: Tuesday 15:30', .3); s.pop(due, .3); s.wd(c, .75 * K, .5, .6); s.count(left, 90, 45, .5, .6, v => `0:${String(Math.round(v)).padStart(2, '0')}`); s.w(1.3); });
    s.step('Every minute, one small query asks: which due times have passed? It does not have to look at millions of tickets, only at the front of an index.', 'WHERE due_at < now()', () => { s.wd(c, 1.5 * K, .5, .1); s.count(left, 45, 0, .5, .1, v => `0:${String(Math.round(v)).padStart(2, '0')}`); s.cls(c, 'err', .7); s.txt(n, 'due_at < now()  →  ticket 7', .8); s.txt(foot, 'late: tell the manager', .9); s.w(1.3); });
  }
};

SC.noisy = {
  h: 330, alt: 'In one line, a small job waits behind a big import. With one line per company, both get their turn',
  build(s) {
    const lab = s.t(12, 30, 'one line for all', 'nm', 'start'), W = s.node(346, 104, 'settings', 'worker', null, 'mbox', 84, 66), B = Array.from({ length: 8 }, (_, i) => s.tok('B', 262 - i * 31, 104, 'vio', 13)), a = s.tok('A', 262 - 8 * 31 + 4, 104, 'ready', 13), n = s.t(200, 272, '', 'nm sm'), foot = s.t(200, 308, '', 'big'), L = [s.box(8, 144, 280, 40, null, null, 'chan'), s.box(8, 194, 280, 40, null, null, 'chan')], T = [s.t(300, 169, 'company A', 'lb', 'start'), s.t(300, 219, 'company B', 'lb', 'start')]; s.hide([...L, ...T]);
    s.step('Company B imports a big file. Eight parts wait for the worker. Then company A wants to send one single e-mail.', null, () => { B.forEach((b, i) => s.pop(b, i * .05)); s.pop(a, .6); s.w(1); });
    s.step('With one line for everybody, A waits until all of B is done. To A, our product looks broken.', null, () => { for (let k = 0; k < 4; k++) { s.mv(B[k], 346, 104, .25, k * .35); s.fade(B[k], 0, .1, k * .35 + .25); B.slice(k + 1).forEach((b, i) => s.mv(b, 262 - i * 31, null, .2, k * .35 + .08)); s.mv(a, 262 - (7 - k) * 31, null, .2, k * .35 + .08); } s.txt(n, 'A waits for 8 parts of B', .4); s.txt(foot, 'who shouts loudest gets everything', .9); s.w(1.7); });
    s.step('Now each company gets its own line.', 'SELECT tenant_id FROM turns', () => { s.txt(lab, 'one line for each'); s.txt(n, ''); s.txt(foot, ''); s.show([...L, ...T], .1); s.mv(a, 262, 164, .5, .3); B.slice(4).forEach((b, i) => s.mv(b, 262 - i * 31, 214, .5, .3)); s.w(1); });
    s.step('The worker takes one part from each line in turn: B, then A, then B again. The rule is: who has waited longest for a turn?', 'ORDER BY last_turn', () => { s.mv(B[5], 262, 214, .2, .3); s.mv(B[6], 231, 214, .2, .3); s.mv(B[7], 200, 214, .2, .3); [[B[4], 0], [a, .6], [B[5], 1.2]].forEach(([o, t]) => { s.mv(o, 346, 104, .4, .1 + t); s.fade(o, 0, .1, .5 + t); }); s.w(2); });
    s.step('A waited for one part instead of eight. And B hardly noticed: one part later in a long import.', null, () => { s.txt(n, 'A waits for 1 part of B', .1); s.txt(foot, 'fair is not the same as first come', .4); s.pop(n, .1); s.w(.8); });
  }
};
const CRMN = { web: [56, 50, 'monitor', 'web, app'], api: [200, 50, 'shield-check', 'API', null, 'mbox'], cache: [344, 50, 'zap', 'cache', null, 'chan'], db: [200, 160, 'database', 'database', 'the truth', 'chan'], file: [56, 160, 'hard-drive', 'files'], q: [344, 160, 'list-ordered', 'jobs', null, 'chan'], log: [200, 270, 'inbox', 'changes', null, 'chan'], wk: [344, 270, 'settings', 'workers', null, 'mbox'], se: [56, 366, 'search', 'search'], rep: [200, 366, 'chart-line', 'reports'], out: [344, 366, 'mail', 'e-mail'] };
SC.grow = GROW('The CRM drawing grows from three boxes to eleven', CRMN, [
  { cap: 'Start with three boxes. 1,400 reads and 140 writes a second: this already works.', add: ['web', 'api', 'db'], link: [['web', 'api'], ['api', 'db']], go: [['web', 'api', 'deal'], ['api', 'db', 'deal']], foot: 'browser, API, one database' },
  { cap: 'Problem: every page needs the field definitions and the roles. They change rarely, so they go into a cache.', add: ['cache'], link: [['api', 'cache']], go: [['cache', 'api', 'fields', 'ready']], foot: 'read all the time, changed rarely' },
  { cap: 'Problem: contracts and pictures are big. The API only gives out a link. The browser sends the file straight to storage.', add: ['file'], link: [['web', 'file']], go: [['web', 'file', 'PDF']], foot: 'big files never pass the API' },
  { cap: 'Problem: an import takes minutes. No web request can wait that long. So it becomes a job, and workers do it.', add: ['q', 'wk', 'out'], link: [['api', 'q'], ['q', 'wk'], ['wk', 'out']], go: [['api', 'q', 'import'], ['q', 'wk', 'part 1']], foot: 'the answer comes at once: “job 9”' },
  { cap: 'Problem: search and reports would slow down saving. So the database passes on its changes, and both read those.', add: ['log', 'se', 'rep'], link: [['db', 'log'], ['log', 'se'], ['log', 'rep']], go: [['db', 'log', 'changed'], ['log', 'rep', 'changed', 'ready']], foot: 'a few seconds behind, and that is fine' }]);
SC.fails = FAILS('A part of the CRM fails, and three things people do keep working, get slower or stop', { web: [56, 50, 'monitor', 'web, app'], api: [200, 50, 'shield-check', 'API', null, 'mbox'], cache: [344, 50, 'zap', 'cache', null, 'chan'], q: [56, 164, 'settings', 'workers', null, 'mbox'], db: [200, 164, 'database', 'database', null, 'chan'], cp: [344, 164, 'database', 'its copy', null, 'chan'] },
  [['web', 'api'], ['api', 'cache'], ['api', 'db'], ['db', 'cp'], ['q', 'db'], ['api', 'cp', 'ar dash']], ['open a customer', 'save a change', 'run an import'], {
  'the database': [
    { cap: 'The main database dies. Pages can still be read from the copy. Saving fails, and the import has to wait.', dead: ['db'], go: [['cp', 'api', 'read', 'ready']], rows: ['works', 'stops', 'waits'], foot: 'reading and saving are two questions' },
    { cap: 'After some seconds, the copy takes over as the main database. The browser has kept the form and sends it again, with the same key.', back: ['cp'], go: [['api', 'cp', 'save']], rows: ['works', 'works', 'works'], foot: 'same key: nothing is saved twice' },
    { cap: 'Say the price: the copy may be a moment behind, so the last changes can be lost. To prevent that, each save must wait for the copy.', foot: 'faster, or nothing lost: choose' }],
  'the cache': [
    { cap: 'The cache is gone. Fields and roles now come from the database. Everything still works, only slower.', dead: ['cache'], go: [['db', 'api', 'fields', 'ready']], rows: ['slower', 'slower', 'works'], foot: 'a cache may always be empty' },
    { cap: 'The danger: all servers ask for the same settings at once. So each server asks only once, and keeps the answer in its own memory for some seconds.', hot: ['api'], rows: ['works', 'works', 'works'], foot: 'one question for each server' }],
  'the workers': [
    { cap: 'All workers stop. People who open and save customers notice nothing. Only the import stands still.', dead: ['q'], rows: ['works', 'works', 'waits'], foot: 'slow work runs apart' },
    { cap: 'The jobs are rows in the database, so none is lost. New workers go on. A part that was half done runs again, and its keys prevent doubles.', back: ['q'], go: [['db', 'q', 'part 7', 'ready']], rows: ['works', 'works', 'works'], foot: 'doing it twice must change nothing' }] });
SC.edit = { h: 372, alt: 'Meera and Ravi change the same deal. Without a version one change is lost, with a version the second one is told',
  build(s) {
    const D = s.box(112, 20, 176, 106, 'deal 42', null, 'chan'), st = s.t(126, 78, 'open', 'mono', 'start'), am = s.t(126, 104, '₹ 5 lakh', 'mono', 'start'), v = s.t(274, 100, '6', 'big', 'end'), vl = s.t(274, 70, 'version', 'lb', 'end'), A = s.node(62, 206, 'user', 'Meera', null, 'pbox', 88, 66), B = s.node(338, 206, 'user', 'Ravi', null, 'pbox', 88, 66), a1 = s.t(62, 264, '', 'mono'), a2 = s.t(62, 286, '', 'lb'), b1 = s.t(338, 264, '', 'mono'), b2 = s.t(338, 286, '', 'lb'), foot = s.t(200, 350, '', 'nm'); LINK(s, A, D, 'dash'); LINK(s, B, D, 'dash'); s.hide([v, vl]);
    s.step('Meera and Ravi open the same deal. Both see: open, 5 lakh.', null, () => { GO(s, D, A, 'open', 'ready', .5, .1); GO(s, D, B, 'open', 'ready', .5, .2); [a1, b1].forEach(t => s.txt(t, 'open, 5 lakh', .7)); s.w(1.1); });
    s.step('Meera wins the deal and saves. Ravi only changes the amount, but his form still says “open”. He saves everything he has.', null, () => { s.txt(a1, 'won, 5 lakh', .1); GO(s, A, D, 'won', 'val', .5, .2); s.txt(st, 'won', .7); s.pop(st, .7); s.txt(b1, 'open, 6 lakh', 1); GO(s, B, D, 'open, 6', 'err', .5, 1.2); s.txt(st, 'open', 1.7); s.txt(am, '₹ 6 lakh', 1.7); s.cls(D, 'chan err', 1.7); s.txt(foot, 'Meera’s “won” is lost', 1.8); s.w(2.2); });
    s.step('Now every deal has a version. Both have seen number 6, and they send it along with their change.', 'version = version + 1', () => { s.cls(D, 'chan', .1); s.txt(st, 'open', .1); s.txt(am, '₹ 5 lakh', .1); s.txt(foot, '', .1); s.show([v, vl], .2); s.pop(v, .3); s.txt(a1, 'won', .2); s.txt(b1, '6 lakh', .2); s.txt(a2, 'I have seen 6', .4); s.txt(b2, 'I have seen 6', .4); s.w(1); });
    s.step('Meera is first. The deal is still at 6, so her change is saved. The version becomes 7.', 'AND version = 6', () => { GO(s, A, D, 'won, 6', 'val', .5, .1); s.txt(st, 'won', .6); s.txt(v, '7', .6); s.pop(v, .6); s.cls(A, 'pbox ok', .7); s.w(1.1); });
    s.step('Ravi’s change also says 6, but the deal is at 7. No row fits, nothing is changed, and the answer is 412.', '-- no row changed', () => { GO(s, B, D, '6 lakh, 6', 'err', .5, .1); s.cls(B, 'pbox err', .7); s.shake(B, .7); s.txt(b2, '412: it has changed', .7); s.txt(foot, 'nothing is lost, nothing is overwritten', .8); s.w(1.3); });
    s.step('His screen shows what is new: Meera has won the deal. He keeps his 6 lakh and saves again, now with 7.', null, () => { s.txt(b2, 'I have seen 7', .2); s.cls(B, 'pbox', .2); GO(s, B, D, '6 lakh, 7', 'val', .5, .6); s.txt(am, '₹ 6 lakh', 1.1); s.txt(v, '8', 1.1); s.pop(v, 1.1); s.cls(B, 'pbox ok', 1.2); s.txt(foot, 'won and 6 lakh: both changes are there', 1.2); s.w(1.6); });
  } };
SC.move = { h: 392, alt: 'A big company moves from the shared database to its own, while people keep working',
  build(s) {
    const S = s.box(8, 122, 184, 134, 'shared', null, 'chan'), O = s.box(208, 122, 184, 134, 'only company 7', null, 'chan'), M = s.box(108, 14, 184, 62, null, null, 'mbox'), mt = s.t(200, 36, 'where is company 7?', 'lb'), mv = s.t(200, 62, 'shared', 'nm'), wl = s.wire('M160 80L112 118', 'ar'), wr = s.wire('M240 80L288 118', 'ar'), P = Array.from({ length: 4 }, (_, i) => s.tok(1, 34 + i * 34, 172, 'ready', 12)), Q = Array.from({ length: 4 }, (_, i) => s.tok(7, 34 + i * 34, 214, 'vio', 12)), C = Array.from({ length: 5 }, (_, i) => s.tok(7, 230 + i * 35, 214, 'vio', 12)), msg = s.t(200, 292, '', 'nm sm'), eq = s.t(200, 322, '', 'mono'), foot = s.t(200, 372, '', 'nm'); s.hide(C); s.hide(O); s.hide(wr); const ex = s.hide(s.tok(7, 170, 214, 'run', 12));
    s.step('Company 7 has grown and wants its own database. A small table says where each company lives. Today: all in the shared one.', null, () => { s.pop(Q, .2); s.pop(mv, .5); s.w(1); });
    s.step('First, make an empty database with the same tables. Then copy the rows of company 7. That can take hours, and nobody waits for it.', "'copying'", () => { s.show(O, .1); C.slice(0, 4).forEach((c, i) => { s.pkt([34 + i * 34, 214], [230 + i * 35, 214], '7', 'val', .5, .5 + i * .25); s.show(c, 1 + i * .25); }); s.txt(msg, 'copy, while people keep working', .3); s.w(2.2); });
    s.step('People keep working, so something new arrives. The changes since the start of the copy are sent after it, until both are equal.', null, () => { s.show(ex, .1); s.pop(ex, .2); s.pkt([170, 214], [370, 214], '7', 'val', .6, .6); s.show(C[4], 1.1); s.txt(msg, 'follow the changes', .1); s.txt(eq, '5 rows = 5 rows', 1.2); s.w(1.6); });
    s.step('Now stop saving for company 7 for some seconds. The last changes arrive. Compare the number of rows and a checksum.', "'locked'", () => { s.cls([...Q, ex], 'block', .1); s.txt(mv, 'locked', .1); s.cls(M, 'mbox warn', .1); s.txt(msg, 'only company 7 waits, some seconds', .2); s.pop(eq, .7); s.w(1.2); });
    s.step('Change one row in the small table. From now on, the API sends company 7 to its own database. Saving works again.', "'db_7'", () => { s.txt(mv, 'its own', .2); s.pop(mv, .2); s.cls(M, 'mbox on', .2); s.show(wr, .3); s.cls(O, 'chan ok', .5); s.pkt([260, 84], [292, 118], '7', 'val', .5, .5); s.txt(msg, 'one row decides', .3); s.w(1.3); });
    s.step('Keep the old rows for some days, but locked. If something is wrong, you still have them. Then delete them.', null, () => { s.cls([...Q, ex], 'idle', .1); s.fade([...Q, ex], .35, .5, .5); s.txt(msg, '', .1); s.txt(eq, '', .1); s.txt(foot, 'every row knows its company, so this is possible', .4); s.w(1.2); });
  } };

DG.bigpicture = PLAN([['0', 'Ask and count', 'who uses it? how many companies?', 'message-square'], ['8', 'Draw', 'calls, tables, boxes', 'boxes'], ['18', 'Go deep', 'keep companies apart, fields, access', 'layers'], ['35', 'Harder questions', 'one huge customer, reports, moving out', 'triangle-alert'], ['42', 'Close', 'what can still go wrong', 'circle-check']]);
DG.picture = ARCH(444, 'Browser to API to database. Changes flow to search, reports and workers', {
  web: [56, 50, 'monitor', 'web, app'], api: [200, 50, 'shield-check', 'API', null, 'mbox'], cache: [344, 50, 'zap', 'cache', null, 'chan'],
  db: [200, 160, 'database', 'database', 'the truth', 'chan'], file: [56, 160, 'hard-drive', 'files'], q: [344, 160, 'list-ordered', 'jobs', null, 'chan'],
  log: [200, 270, 'inbox', 'changes', null, 'chan'], wk: [344, 270, 'settings', 'workers', null, 'mbox'],
  se: [56, 366, 'search', 'search'], rep: [200, 366, 'chart-line', 'reports'], out: [344, 366, 'mail', 'e-mail'] },
  [['web', 'api', 1], ['api', 'cache', 2], ['api', 'db', 3], ['web', 'file', 4], ['api', 'q'], ['q', 'wk', 5], ['db', 'log', 6], ['log', 'se'], ['log', 'rep'], ['wk', 'out']], 'left alone: what users wait for');
DG.tenancy = { h: 300, alt: 'Three ways to keep companies apart: shared tables, own schema, own database',
  draw(s) {
    [['shared tables', 'one more company costs nothing', 'most customers', 'pbox on', .1, .3], ['own schema each', 'changes run once per company', 'rarely worth it', 'pbox', .45, .6], ['own database each', 'strongest wall, most work', 'the few biggest', 'pbox', .95, 1]].forEach(([a, b, d, c, cost, wall], i) => { const y = 10 + i * 82; s.box(8, y, 384, 72, null, null, c); s.t(22, y + 27, a, 'nm sm', 'start'); s.t(22, y + 50, b, 'lb', 'start'); s.t(252, y + 27, d, 'lb', 'start'); s.t(252, y + 50, 'work', 'lb', 'start'); s.bar(290, y + 40, cost * 88, 10, 'hot', 88); }); s.t(200, 282, 'start on top, move single customers down', 'nm sm');
  } };
DG.fields = { h: 260, alt: 'A definition row creates an input field on the screen and a value in the custom column',
  draw(s) {
    s.box(8, 14, 180, 92, 'definition', null, 'chan'); s.t(22, 62, 'key: car_model', 'mono', 'start'); s.t(22, 84, 'type: text', 'mono', 'start'); s.box(212, 14, 180, 92, 'screen', null, 'pbox'); s.t(226, 58, 'Car model', 'lb', 'start'); s.item('Nexon', 268, 80, '', 84); s.box(110, 142, 180, 76, 'contact 81', null, 'pbox on'); s.t(200, 198, 'car_model: Nexon', 'mono'); s.arrow('M190 58H208'); s.arrow('M302 108C300 128 280 132 264 140'); s.t(200, 246, 'one row describes, one value stores', 'nm sm');
  } };
DG.access = { h: 262, alt: 'Four sources of access: owner, manager, share, role',
  draw(s) {
    [['owner', 'it is my deal', 'user'], ['below me', 'I lead this team', 'users'], ['shared', 'somebody added me', 'key-round'], ['role', 'support reads all', 'shield-check']].forEach(([a, b, i], k) => { const x = 8 + (k % 2) * 196, y = 10 + (k / 2 | 0) * 84; s.box(x, y, 188, 74, null, null, k ? 'pbox' : 'pbox on'); s.icon(x + 28, y + 37, i, 24); s.t(x + 54, y + 33, a, 'nm sm', 'start'); s.t(x + 54, y + 53, b, 'lb', 'start'); }); s.t(200, 206, 'one yes is enough', 'nm sm'); s.t(200, 230, 'and all four stay inside one company', 'lb');
  } };
DG.sla = { h: 236, alt: 'States of a ticket. The clock runs in open and stands still in waiting',
  draw(s) {
    const B = [['open', 66, 'pbox on', 'clock runs'], ['waiting', 200, 'pbox', 'clock stands still'], ['solved', 334, 'pbox ok', 'clock ends']]; B.forEach(([n, x, c, t]) => { s.box(x - 50, 58, 100, 48, n, null, c, { c: 1 }); s.t(x, 132, t, 'lb'); }); s.arrow('M118 72H146'); s.arrow('M148 94H120'); s.t(133, 48, 'ask', 'lb'); s.t(133, 118, '', 'lb'); s.arrow('M66 56C90 8 300 8 330 54'); s.t(200, 184, 'store “90 minutes left” while it stands still,', 'nm sm'); s.t(200, 204, 'and “due at 15:30” while it runs', 'nm sm');
  } };
DG.noisy = { h: 262, alt: 'Limits for calls, database time and background jobs, each per company',
  draw(s) {
    [['calls', '100 a second for each company', '429, please slow down', 'gauge'], ['database', 'stop a query after 10 seconds', 'use the reports instead', 'timer'], ['jobs', 'one turn for each company', 'long jobs take longer', 'list-ordered']].forEach(([a, b, c, i], k) => { const y = 10 + k * 72; s.box(8, y, 384, 62, null, null, 'pbox'); s.icon(36, y + 31, i, 24); s.t(64, y + 26, a, 'nm sm', 'start'); s.t(64, y + 46, c, 'lb', 'start'); s.t(378, y + 26, b, 'lb', 'end'); }); s.t(200, 246, 'every limit counts per company', 'nm sm');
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
