{
const GUIDE = {"key":"guide-lld-elevator"};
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
/* One shaft: floors 0..top, a car that can move */
const shaft = (s, x, top, y0, h, name) => { const Y = f => y0 - f * h; s.box(x - 21, Y(top) - h / 2 - 2, 42, (top + 1) * h + 4, null, null, 'chan'); if (name) s.t(x, Y(top) - h / 2 - 12, name, 'nm sm'); return { x, Y, car: null, put(f, c = 'run', t = '') { return this.car = s.item(t, x, Y(f), c, 32); } }; };
const floors = (s, x, top, y0, h) => { for (let f = 0; f <= top; f++) s.t(x, y0 - f * h + 4, f, 'lb', 'end'); };
/* The same rules as the Go code, to work out the ticks */
const lift = { mk: (f, d, ins = [], calls = []) => ({ f, d, o: 0, ins: new Set(ins), calls: new Set(calls) }), ahead: (c, d) => [...c.ins, ...[...c.calls].map(q => +q.slice(1))].some(g => (g - c.f) * d > 0), want: (c, d) => c.ins.has(c.f) || c.calls.has((d > 0 ? 'u' : 'd') + c.f),
  step(c) { if (c.o) { c.o--; return; } const all = [...c.ins, ...[...c.calls].map(q => +q.slice(1))]; if (!all.length) c.d = 0; else if (!c.d) { const n = all.reduce((a, b) => Math.abs(b - c.f) < Math.abs(a - c.f) ? b : a); c.d = n === c.f ? (c.calls.has('d' + c.f) ? -1 : 1) : Math.sign(n - c.f); } else if (!this.want(c, c.d) && !this.ahead(c, c.d)) c.d = -c.d; if (this.want(c, c.d)) { c.ins.delete(c.f); let k = c.d; if (!c.calls.has((k > 0 ? 'u' : 'd') + c.f) && !this.ahead(c, k) && c.calls.has((k > 0 ? 'd' : 'u') + c.f)) k = c.d = -k; c.calls.delete((k > 0 ? 'u' : 'd') + c.f); c.o = 3; return; } c.f += c.d; },
  path(c, call) { c = { ...c, ins: new Set(c.ins), calls: new Set(c.calls) }; if (call) c.calls.add(call); const P = [{ f: c.f, o: c.o }]; for (let i = 0; i < 60 && (call ? c.calls.has(call) : c.ins.size + c.calls.size); i++) { this.step(c); P.push({ f: c.f, o: c.o }); } return P; } };

SC.play = {
  h: 400, alt: 'Two cars in a building. One of them is chosen for a call on floor 5',
  params: [{ k: 'go', label: 'Car A is going', opts: ['up to 9', 'down to 0'], def: 'up to 9' }, { k: 'how', label: 'Choose the car', opts: ['nearest', 'first there'], def: 'nearest' }],
  build(s) {
    const up = s.p.go === 'up to 9', near = s.p.how === 'nearest', y0 = 352, h = 32; floors(s, 26, 9, y0, h); const A = shaft(s, 62, 9, y0, h, 'A'), B = shaft(s, 118, 9, y0, h, 'B'), ca = lift.mk(6, up ? 1 : -1, [up ? 9 : 0]), cb = lift.mk(1, 0), pa = lift.path(ca, 'd5'), pb = lift.path(cb, 'd5'), wa = pa.length - 1, wb = pb.length - 1, a = A.put(6, 'run', up ? '↑' : '↓'), b = B.put(1, 'idle', '–');
    const man = s.item('↓', 164, A.Y(5), 'hot', 30), box = [['A', 'is on floor 6'], ['B', 'is on floor 1']].map(([n, t], i) => s.box(204, 60 + i * 84, 188, 70, 'car ' + n, t, 'pbox')), foot = s.t(298, 330, '', 'big'), sub = s.t(298, 262, '', 'mono'), clk = s.t(298, 296, '', 'huge'); s.hide(man);
    const pickA = near ? true : wa <= wb, P = pickA ? pa : pb, car = pickA ? a : b, S = pickA ? A : B, w = P.length - 1;
    s.step(`Car A is on floor 6 and goes ${s.p.go}. Car B stands on floor 1 and has nothing to do.`, null, () => { s.pop(a); s.pop(b, .2); s.w(.7); });
    s.step('Somebody on floor 5 presses “down”. Which car should come?', null, () => { s.fade(man, 1, .2); s.pop(man, .2); s.w(.7); });
    s.step(near ? `The simple rule: take the nearest. A is one floor away, B is four floors away. So A it is.` : `The better rule: ask each car how long it would really take. A needs ${wa} ticks, B needs ${wb}.`, null, () => { if (near) { s.txt(box[0].s, '1 floor away', .1); s.txt(box[1].s, '4 floors away', .3); } else { s.txt(box[0].s, `there in ${wa} ticks`, .1); s.txt(box[1].s, `there in ${wb} ticks`, .3); } s.cls(box[pickA ? 0 : 1], 'pbox on', .7); s.pop(box[pickA ? 0 : 1], .7); s.w(1.2); });
    s.step(pickA && up ? 'But A first goes up to 9, opens the doors there, and only then comes back.' : pickA ? 'A passes floor 5 on its way down. It only has to stop.' : 'B starts at once and goes straight to floor 5. A keeps going up and is not disturbed.', null, () => { const dt = .16; let last = P[0].f, open = 0; P.forEach((q, i) => { if (!i) return; if (q.f !== last) { s.mv(car, S.x, S.Y(q.f), dt, (i - 1) * dt, linear); last = q.f; } if (q.o === 3) { s.cls(car, 'done', i * dt); open = 1; } else if (open && q.o === 0) { s.cls(car, 'run', i * dt); open = 0; } }); if (!pickA) { s.cls(b, 'run', 0); const oth = lift.path(ca); let l = 6; oth.slice(0, w + 1).forEach((q, i) => { if (i && q.f !== l) { s.mv(a, A.x, A.Y(q.f), dt, (i - 1) * dt, linear); l = q.f; } }); } s.count(clk, 0, w, w * dt, 0, v => Math.round(v)); s.txt(sub, 'ticks of waiting'); s.fade(man, 0, .2, w * dt); s.w(w * dt + .4); });
    s.step(near && up ? `${w} ticks. B would have needed ${wb}. The nearest car is not always the first one.` : `${w} ticks. ${near ? 'Here the nearest car was also the first. Now let A go up and look again.' : up ? 'The nearest car would have needed ' + wa + '.' : 'Now the nearest car is also the first.'}`, null, () => { s.txt(foot, near && up ? 'near, but going away' : 'the first one there'); s.pop(foot); s.w(.7); });
  }
};

SC.clock = {
  h: 344, alt: 'A car that sleeps between floors cannot be tested quickly, a car that is moved step by step can',
  build(s) {
    const lab = s.t(8, 28, '', 'nm', 'start'), y0 = 270, h = 40; floors(s, 28, 4, y0, h); const S = shaft(s, 66, 4, y0, h), c = S.put(0, 'run'), L = [0, 1, 2, 3].map(i => s.t(128, 84 + i * 26, '', 'mono', 'start')), clk = s.t(330, 236, '', 'huge'), sub = s.t(330, 262, '', 'lb'), foot = s.t(200, 326, '', 'big'), code = s.box(114, 56, 278, 122, null, null, 'chip'); L.forEach(l => s.over(l));
    s.step('A lift needs seconds for each floor. The first idea is a goroutine per lift that sleeps between the floors.', null, () => { s.txt(lab, 'with sleep'); s.txt(L[0], 'for car.floor < 4 {', .2); s.txt(L[1], '  time.Sleep(2 * sec)', .3); s.txt(L[2], '  car.floor++', .4); s.txt(L[3], '}', .5); s.w(.9); });
    s.step('It works. But a test for one trip takes eight seconds, and nobody can say what happens between two floors.', null, () => { [1, 2, 3, 4].forEach(f => s.mv(c, S.x, S.Y(f), .25, f * .35 - .2)); s.count(clk, 0, 8, 1.4, .1, v => v.toFixed(0) + ' s'); s.txt(sub, 'for one test'); s.cls(code, 'chip err', 1.2); s.txt(foot, 'slow, and hard to look inside', 1.4); s.w(1.8); });
    s.step('Turn it around. The car does nothing by itself. `Step` moves it on by one tick: one floor, or one moment of open doors.', 'func (c *Car) Step()', () => { s.txt(lab, 'with steps'); s.cls(code, 'chip'); s.mv(c, S.x, S.Y(0), .3); s.txt(foot, ''); s.txt(clk, ''); s.txt(sub, ''); s.txt(L[0], 'car.Step()   // floor 1', .3); s.txt(L[1], 'car.Step()   // floor 2', .5); s.txt(L[2], 'car.Step()   // floor 3', .7); s.txt(L[3], 'car.Step()   // floor 4', .9); [1, 2, 3, 4].forEach(f => s.mv(c, S.x, S.Y(f), .15, .15 + f * .2)); s.w(1.3); });
    s.step('Now a test calls Step a thousand times in less than a millisecond. And the same code can look into the future, which we will need soon.', null, () => { s.cls(code, 'chip ok'); s.txt(clk, '0 s', .1); s.txt(sub, 'no waiting', .1); s.txt(foot, 'logic without time', .3); s.pop(foot, .3); s.w(.8); });
    s.step('Real time exists in one place only: a loop with a ticker that calls Step for all cars.', null, () => { s.txt(L[0], 'case <-ticker.C:', .1); s.txt(L[1], '  building.Step()', .2); s.txt(L[2], ''); s.txt(L[3], ''); s.txt(foot, 'time at the edge, logic inside', .3); s.w(.8); });
  }
};

SC.look = {
  h: 392, alt: 'Serving buttons in the order they were pressed goes up and down, keeping the direction is shorter',
  build(s) {
    const lab = s.t(8, 24, '', 'nm', 'start'), y0 = 350, h = 34; floors(s, 28, 8, y0, h); const S = shaft(s, 66, 8, y0, h), c = S.put(0, 'run'), W = [7, 2, 5].map(f => s.item(f, 110, S.Y(f), 'ready', 28)), way = s.t(290, 210, '', 'huge'), wl = s.t(290, 236, '', 'lb'), foot = s.t(260, 350, '', 'big'), ord = s.t(290, 76, '', 'mono'), P = [];
    const go = (L, at) => { let f = 0, t = at, sum = 0; L.forEach(g => { const d = Math.abs(g - f); s.mv(c, S.x, S.Y(g), d * .13, t, linear); const i = [7, 2, 5].indexOf(g); s.cls(W[i], 'done', t + d * .13); s.pop(W[i], t + d * .13); s.count(way, sum, sum + d, d * .13, t, v => Math.round(v)); sum += d; f = g; t += d * .13 + .35; }); s.txt(wl, 'floors travelled'); return t; };
    s.step('Three people get in on the ground floor. They press 7, then 2, then 5.', null, () => { W.forEach((o, i) => { s.show(o, .1 + i * .3, .1); s.pop(o, .2 + i * .3); }); s.txt(ord, 'pressed: 7, 2, 5', .9); s.w(1.2); });
    s.step('First come, first served: up to 7, down to 2, up again to 5. Fair, but everybody travels past his floor.', null, () => { s.txt(lab, 'in the order of the buttons'); const t = go([7, 2, 5], .1); s.txt(foot, 'three turns, much driving', t); s.w(t + .3); });
    s.step('Better: remember the floors, not the order. Go on in one direction as long as there is a stop ahead.', ['return c.Dir', 'c.ahead(c.Dir)'], () => { s.txt(lab, 'in the order of the way'); s.txt(foot, ''); s.txt(way, ''); s.txt(wl, ''); s.cls(W, 'ready'); s.mv(c, S.x, S.Y(0), .3); s.txt(ord, 'stops: {2, 5, 7}', .2); s.w(.7); });
    s.step('2, 5, 7. Less than half the way, and nobody has to turn around.', null, () => { const t = go([2, 5, 7], .1); s.txt(foot, '7 floors instead of 15', t); s.pop(foot, t); s.w(t + .3); });
    s.step('Only when nothing is ahead does the car turn. If there is no work at all, it stands still.', 'return -c.Dir', () => { s.cls(c, 'idle', .2); s.txt(foot, 'turn at the last stop'); s.w(.6); });
  }
};

SC.buttons = {
  h: 392, alt: 'A car going up does not stop for somebody who wants to go down',
  build(s) {
    const lab = s.t(8, 24, '', 'nm', 'start'), y0 = 350, h = 34; floors(s, 28, 8, y0, h); const S = shaft(s, 66, 8, y0, h), c = S.put(0, 'run', '↑'), m = s.item('↓', 112, S.Y(3), 'hot', 30), goal = s.item('8', 112, S.Y(8), 'ready', 30), T = [0, 1, 2].map(i => s.t(150, 110 + i * 28, '', 'mono', 'start')), foot = s.t(262, 350, '', 'big');
    s.step('The car goes up to 8. On floor 3, meera wants to go down. The car comes past her floor. Should it stop?', null, () => { s.pop(goal); s.pop(m, .3); s.w(.8); });
    s.step('If it stops, she gets in and rides up to 8 first. The people in the car lose time, and she gains nothing.', null, () => { s.txt(lab, 'stop for everyone'); s.mv(c, S.x, S.Y(3), .5, .1); s.cls(c, 'err', .6); s.fade(m, 0, .2, .7); s.txt(T[0], 'stop at 3, open, close', .7); s.mv(c, S.x, S.Y(8), .6, 1.2); s.cls(c, 'run', 1.2); s.txt(T[1], 'up to 8, open, close', 1.8); s.txt(T[2], 'down, past 3 again', 2.1); s.txt(foot, 'one stop for nothing', 2.1); s.w(2.5); });
    s.step('That is why there are two buttons on each floor. A call is a floor and a direction.', 'here := Call{', () => { s.txt(lab, 'stop only for our way'); T.forEach(t => s.txt(t, '')); s.txt(foot, ''); s.mv(c, S.x, S.Y(0), .3); s.fade(m, 1, .2, .3); s.pop(m, .4); s.txt(T[0], 'Call{3, Down}', .4); s.w(.9); });
    s.step('On the way up, the car skips her call. It does not forget it.', 'c.calls[Call{c.Floor, d}]', () => { s.mv(c, S.x, S.Y(8), .9, .1); s.cls(goal, 'done', 1); s.txt(T[0], 'Down at 3, we go up: skip', .4); s.txt(T[1], '8: open', 1); s.w(1.4); });
    s.step('At the top nothing is ahead, so the car turns. Now the direction fits, and it stops for her.', null, () => { s.txt(c, '↓'); s.mv(c, S.x, S.Y(3), .7, .3); s.cls(c, 'done', 1); s.cls(m, 'done', 1); s.txt(T[2], '3: open, down fits', 1); s.txt(foot, 'one stop less for everyone', 1.1); s.w(1.5); });
    s.step('One special case. If the highest stop is a down call, the car must still go up to it, although the direction does not fit. It turns there.', null, () => { s.txt(T[0], 'highest stop'); s.txt(T[1], '= turning point'); s.txt(T[2], ''); s.txt(foot, 'the last stop takes both'); s.w(.7); });
  }
};

SC.door = {
  h: 366, alt: 'Three states of a car: stands still, moves, doors open. Moving with open doors is not possible',
  build(s) {
    const N = [['stands still', 'Dir = 0', 8], ['moves', 'one floor', 139], ['doors open', 'Open = 3', 270]].map(([a, b, x]) => s.box(x, 70, 122, 62, a, b, 'pbox', { c: 1 })), e1 = s.arrow('M131 92H136'), e2 = s.arrow('M262 92H267'), e3 = s.arrow('M331 134C331 190 210 190 202 136'), e4 = s.arrow('M318 68C300 26 90 26 70 66'), l3 = s.t(266, 192, 'more work', 'lb'), l4 = s.t(196, 28, 'nothing to do', 'lb'), T = s.t(200, 240, '', 'huge'), sub = s.t(200, 268, '', 'lb'), foot = s.t(200, 346, '', 'big'); let on = -1;
    const to = (i, at = 0) => { if (on >= 0) s.cls(N[on], 'pbox', at); s.cls(N[i], 'pbox on', at); s.pop(N[i], at); on = i; };
    s.step('At any moment a car does exactly one of three things. Write them down before you write code.', null, () => { N.forEach((n, i) => s.pop(n, i * .2)); s.w(.9); });
    s.step('Somebody presses a button. The car moves, one floor with each tick, until it is where it is wanted.', 'c.Floor += int(c.Dir)', () => { to(0); to(1, .5); s.count(T, 0, 3, .9, .7, v => 'floor ' + Math.round(v)); s.w(1.8); });
    s.step('Here it stops and opens the doors. A number says how many ticks are left.', 'c.Open = openTicks', () => { to(2, .1); s.txt(T, 'open: 3', .1); s.txt(sub, 'ticks until they are closed', .1); s.w(.8); });
    s.step('As long as this number is above zero, `Step` only counts down. There is no way from here to “move”. That is the safety rule, in one line.', 'if c.Open > 0', () => { s.count(T, 3, 1, 1, .1, v => 'open: ' + Math.round(v)); s.txt(foot, 'open doors: nothing else happens', .4); s.w(1.4); });
    s.step('A foot in the door sets the number back to 3. After that it goes on as before.', 'func (c *Car) Reopen', () => { s.txt(T, 'open: 3', .1); s.pop(N[2], .1); s.txt(foot, 'three more ticks', .2); s.count(T, 3, 0, 1.2, .5, v => 'open: ' + Math.round(v)); s.w(1.9); });
    s.step('The doors are closed. If there is more to do, the car moves on. If not, it stands still and waits.', null, () => { to(0, .1); s.txt(T, ''); s.txt(sub, ''); s.txt(foot, 'and from the beginning'); s.w(.6); });
  }
};

SC.dispatch = {
  h: 400, alt: 'Each car answers how long it would need by simulating a copy of itself',
  build(s) {
    const y0 = 330, h = 28; floors(s, 26, 9, y0, h); const X = [58, 108, 158], S = X.map((x, i) => shaft(s, x, 9, y0, h, 'ABC'[i])), C = [S[0].put(6, 'run', '↑'), S[1].put(8, 'run', '↓'), S[2].put(1, 'idle', '–')], W = [lift.path(lift.mk(6, 1, [9]), 'd4').length - 1, lift.path(lift.mk(8, -1, [7, 6]), 'd4').length - 1, lift.path(lift.mk(1, 0), 'd4').length - 1], m = s.item('↓', 200, S[0].Y(4), 'hot', 28), R = ['A', 'B', 'C'].map((n, i) => s.box(232, 58 + i * 62, 160, 52, 'car ' + n, ['up to 9', 'down, stops at 7, 6', 'free'][i], 'pbox')), v = R.map((_, i) => s.t(382, 80 + i * 62, '', 'val', 'end')), ghost = C.map((c, i) => s.item('', S[i].x, S[i].Y([6, 8, 1][i]), 'vio', 26)), foot = s.t(200, 382, '', 'big'), sub = s.t(312, 268, '', 'lb'); s.hide(ghost); s.hide(m);
    s.step('Three cars. Someone on floor 4 wants to go down. Which car is there first?', null, () => { s.show(m, .1); s.pop(m, .2); R.forEach((r, i) => s.pop(r, .3 + i * .15)); s.w(1); });
    s.step('Distance alone is not the answer. A is near but goes away. B comes this way but has two stops before.', null, () => { s.shake(R[0], .2); s.txt(sub, 'A: 2 floors, B: 4, C: 3'); s.txt(foot, 'distance forgets stops and direction', .3); s.w(.9); });
    s.step('Our car is only data, and `Step` is only a function. So make a copy, give it the call, and let it run until the doors open.', ['copy := *c', 'copy.Step()'], () => { s.txt(foot, ''); s.txt(sub, 'copies run ahead'); s.show(ghost, .1); [[9, 4], [7, 4], [4]].forEach((L, i) => { let t = .4, f = [6, 8, 1][i]; L.forEach(g => { const d = Math.abs(g - f) * .13; s.mv(ghost[i], S[i].x, S[i].Y(g), d, t, linear); t += d + .15; f = g; }); }); s.w(2.1); });
    s.step(`Count the steps. A needs ${W[0]}, B needs ${W[1]}, C needs ${W[2]}. The real cars have not moved.`, 'return n', () => { W.forEach((w, i) => { s.txt(v[i], w, .1 + i * .25); s.pop(v[i], .1 + i * .25); }); s.fade(ghost, 0, .3, .9); s.txt(sub, 'ticks', .3); s.w(1.3); });
    s.step('The smallest number wins. The call belongs to this car now, and nobody else will come for it.', null, () => { const b = W.indexOf(Math.min(...W)); s.cls(R[b], 'pbox ok'); s.pop(R[b]); s.cls(C[b], 'run', .2); s.mv(C[b], S[b].x, S[b].Y(4), .5, .3); s.cls(C[b], 'done', .9); s.cls(m, 'done', .9); s.txt(foot, 'ask the car, do not guess', .5); s.w(1.3); });
  }
};

SC.broken = {
  h: 380, alt: 'A car stops working and its calls are given to the others',
  build(s) {
    const y0 = 320, h = 30; floors(s, 26, 8, y0, h); const S = [58, 112].map((x, i) => shaft(s, x, 8, y0, h, 'AB'[i])), a = S[0].put(3, 'run', '↑'), b = S[1].put(0, 'idle', '–'), K = [5, 7].map(f => s.item('↓', 154, S[0].Y(f), 'hot', 28)), own = K.map((k, i) => s.t(176, S[0].Y([5, 7][i]) + 5, 'A comes', 'lb', 'start')), J = s.box(250, 60, 142, 70, 'car A', 'calls: 5, 7', 'pbox', { c: 1 }), Q = s.box(250, 150, 142, 70, 'car B', 'no calls', 'pbox', { c: 1 }), foot = s.t(200, 362, '', 'big');
    s.step('Car A has two calls: floor 5 and floor 7. The people there see “A” on the display and wait.', null, () => { K.forEach((k, i) => s.pop(k, i * .2)); s.pop(J, .4); s.w(.9); });
    s.step('Between two floors, car A stops working. If nothing else happens, these two wait for ever.', null, () => { s.cls(a, 'err', .2); s.shake(a, .3); s.cls(J, 'pbox err', .3); s.txt(foot, 'waiting for a car that never comes', .5); s.w(1); });
    s.step('So the building takes the calls back and gives them out again, with the same function as the first time.', 'b.assign(call)', () => { s.txt(foot, ''); s.txt(J.s, 'out of order', .2); s.txt(Q.s, 'calls: 5, 7', .5); s.cls(Q, 'pbox on', .5); s.pop(Q, .5); own.forEach((o, i) => s.txt(o, 'B comes', .5 + i * .15)); s.w(1.1); });
    s.step('Car B goes up to 7, turns, and stops at 5 on the way down. Only the display changed for the people.', null, () => { s.cls(b, 'run'); s.mv(b, S[1].x, S[1].Y(7), .8, .1); s.cls(K[1], 'done', .9); s.mv(b, S[1].x, S[1].Y(5), .3, 1.3); s.cls(K[0], 'done', 1.6); s.txt(foot, 'late, but not forgotten', 1.7); s.w(2.1); });
    s.step('The buttons inside car A are different. They cannot be moved, because these people are in the car. That is a case for the alarm, not for an algorithm.', null, () => { s.pop(a); s.txt(J.s, 'call for help', .2); s.txt(foot, 'say this difference aloud', .3); s.w(.8); });
  }
};

DG.bigpicture = { h: 420, alt: 'The 45 minutes of the interview: ask, model, write, extend, close',
  draw(s) {
    s.wire('M40 34V392', 'pipe'); [['0', 'Ask', 'cars, buttons, what is good?', 'message-square', ''], ['5', 'Model', 'car, call, one step at a time', 'boxes', ''], ['12', 'Write', 'one car: direction, stops, doors', 'code', ' on'], ['28', 'Extend', 'choose between cars, a broken car', 'layers', ''], ['42', 'Close', 'say what you would do next', 'circle-check', '']].forEach(([m, a, b, i, c], k) => { const y = 44 + k * 82; s.tok(m, 40, y, k === 2 ? 'run' : 'ready', 20); s.box(80, y - 30, 312, 60, null, null, 'pbox' + c); s.icon(108, y, i, 24); s.t(136, y - 4, a, 'nm', 'start'); s.t(136, y + 15, b, 'lb', 'start'); });
  } };

DG.clock = { h: 232, alt: 'Real time and goroutines are outside, the logic inside knows only steps',
  draw(s) {
    s.box(8, 12, 384, 160, 'outside: time and people', null, 'pbox'); s.t(24, 74, 'ticker', 'lb', 'start'); s.t(24, 104, 'buttons', 'lb', 'start'); s.t(24, 134, 'lock', 'lb', 'start'); s.arrow('M84 100H146', 'ar on'); s.box(152, 50, 226, 106, 'inside: Car', null, 'pbox on'); s.t(265, 106, 'no lock, no clock', 'nm sm'); s.t(265, 130, 'same input, same result', 'lb'); s.t(200, 198, 'the inside can be tested', 'nm sm'); s.t(200, 218, 'like a sum', 'nm sm');
  } };

DG.look = { h: 252, alt: 'Three ways to choose the next stop and what goes wrong',
  draw(s) {
    [['first come, first served', 'up and down all the time', 'circle-x', 'pbox err'], ['always the nearest stop', 'floor 9 may wait for ever', 'triangle-alert', 'pbox warn'], ['keep the direction', 'short way, and nobody is forgotten', 'circle-check', 'pbox ok']].forEach(([a, b, i, c], k) => { const y = 12 + k * 62; s.box(8, y, 384, 54, null, null, c); s.icon(36, y + 27, i, 24); s.t(66, y + 24, a, 'nm sm', 'start'); s.t(66, y + 42, b, 'lb', 'start'); }); s.t(200, 220, 'disks used the same idea,', 'nm sm'); s.t(200, 240, 'it is called LOOK', 'nm sm');
  } };

DG.buttons = { h: 230, alt: 'Buttons on the floor say a direction, buttons in the car say a floor',
  draw(s) {
    [['on the floor', ['a floor and a direction', 'any car may come', 'Call{3, Down}'], 'pbox', 100], ['in the car', ['only a floor', 'this car must go there', 'inside[8]'], 'pbox on', 300]].forEach(([t, L, c, x]) => { s.t(x, 26, t, 'nm sm'); s.box(x - 94, 40, 188, 108, null, null, c); L.forEach((l, i) => s.t(x, 72 + i * 28, l, i === 2 ? 'mono' : 'lb')); }); s.t(200, 184, 'two kinds of buttons,', 'nm sm'); s.t(200, 204, 'so two sets in the car', 'nm sm');
  } };

DG.door = { h: 236, alt: 'What each tick does, in this order',
  draw(s) {
    [['doors open?', 'count down, finished', 'pbox warn'], ['wanted here?', 'open the doors, finished', 'pbox ok'], ['otherwise', 'one floor in our direction', 'pbox on']].forEach(([a, b, c], i) => { const y = 12 + i * 60; s.tok(i + 1, 28, y + 26, 'ready', 14); s.box(56, y, 336, 52, null, null, c); s.t(72, y + 31, a, 'nm sm', 'start'); s.t(378, y + 31, b, 'lb', 'end'); }); s.t(200, 214, 'the first line that fits is the whole tick', 'nm sm');
  } };

DG.dispatch = { h: 250, alt: 'Average waiting time for three ways to choose a car',
  draw(s) {
    s.t(8, 26, 'average wait, in ticks', 'nm sm', 'start'); [['the nearest car', 12.1, 'hot'], ['one after the other', 9.8, 'ready'], ['the first one there', 6.7, 'done']].forEach(([t, v, c], i) => { const y = 46 + i * 48; s.t(8, y + 15, t, 'lb', 'start'); s.bar(138, y, v * 15, 20, c, 190); s.t(392, y + 15, v.toFixed(1), 'mono', 'end'); }); s.t(200, 204, 'measured with this code: 3 cars, 21 floors,', 'lb'); s.t(200, 222, '13,616 random people, 40 percent start on floor 0', 'lb'); s.t(200, 242, '1 tick = 1 floor', 'lb');
  } };

DG.broken = { h: 232, alt: 'What happens to calls and to buttons when a car stops',
  draw(s) {
    s.box(8, 30, 118, 120, 'car A', null, 'pbox err'); s.item('calls', 67, 92, 'hot', 70); s.item('buttons', 67, 126, 'ready', 70); s.arrow('M106 92H226', 'ar on'); s.box(232, 58, 160, 52, 'other cars', 'assign, once more', 'pbox ok', { c: 1 }); s.arrow('M106 126H226', 'ar warn'); s.t(236, 131, 'alarm, a person', 'nm sm', 'start'); s.t(200, 184, 'waiting people can be moved to another car,', 'nm sm'); s.t(200, 204, 'people inside cannot', 'nm sm');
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
