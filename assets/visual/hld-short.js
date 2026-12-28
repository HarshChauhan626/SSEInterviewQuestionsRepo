{
const GUIDE = {"key":"guide-hld-url-shortener"};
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
  h: 384, alt: 'A click on a short link looks for the long address in memory, then in Redis, then in the database',
  params: [{ k: 'x', label: 'What happens?', opts: ['first click', 'second click', 'it goes viral', 'a wrong code'], def: 'first click' }],
  build(s) {
    const x = s.p.x, U = s.node(52, 70, 'smartphone', 'phone', null, 'chip', 80, 66), R = s.node(200, 70, 'server', 'redirect', null, 'mbox', 92, 66), M = s.box(286, 24, 106, 92, 'own memory', null, 'lane'), C = s.node(122, 206, 'zap', 'Redis', null, 'chan', 92, 66), D = s.node(278, 206, 'database', 'database', null, 'chan', 100, 66), mt = s.t(339, 78, 'empty', 'lb'), ct = s.t(122, 262, 'empty', 'lb'), dt = s.t(278, 262, 'k3Qz8Pa', 'lb'), msg = s.t(200, 306, '', 'nm sm'), foot = s.t(200, 362, '', 'big');
    LINK(s, U, R, 'dash'); LINK(s, R, M, 'dash'); LINK(s, R, C, 'dash'); LINK(s, R, D, 'dash');
    const hit = 'https://shop.in';
    if (x === 'second click') { s.txt(ct, 'k3Qz8Pa', 0); }
    if (x === 'it goes viral') { s.txt(ct, 'k3Qz8Pa', 0); s.txt(mt, 'k3Qz8Pa', 0); }
    s.step(x === 'a wrong code' ? 'Somebody tries a code that was never given out.' : 'Somebody taps a short link. The phone only knows seven characters. It asks us for the real address.', null, () => { GO(s, U, R, x === 'a wrong code' ? 'aaaaaaa' : 'k3Qz8Pa', 'val', .6, .1); s.cls(R, 'mbox on', .6); s.w(1); });
    if (x === 'first click' || x === 'a wrong code') {
      s.step('The server looks in its own memory. Nothing there. It asks Redis. Nothing there either.', null, () => { GO(s, R, M, '?', 'ready', .4, .1); s.shake(M, .5); GO(s, R, C, '?', 'ready', .5, .9); s.shake(C, 1.4); s.w(1.9); });
      if (x === 'a wrong code') {
        s.step('So the database must answer. It does not know the code: 404.', null, () => { GO(s, R, D, '?', 'ready', .5, .1); s.shake(D, .6); GO(s, D, R, 'none', 'err', .5, 1); GO(s, R, U, '404', 'err', .5, 1.6); s.w(2.2); });
        s.step('Remember the “no” as well, for one minute. Otherwise a program that tries wrong codes reaches the database each time.', null, () => { GO(s, R, C, 'none', 'err', .5, .1); s.txt(ct, 'aaaaaaa: none', .6); s.txt(mt, 'aaaaaaa: none', .7); s.txt(foot, 'a stored no is also an answer', .8); s.w(1.2); }); return;
      }
      s.step('So this one time, the database answers. It is the slowest of the three, but it always knows.', null, () => { GO(s, R, D, '?', 'ready', .5, .1); s.cls(D, 'chan on', .5); GO(s, D, R, hit, 'done', .6, .8); s.w(1.8); });
      s.step('The person is sent on at once. On the way, the address is written into both fast places.', null, () => { s.cls(D, 'chan', .1); GO(s, R, U, '302', 'done', .5, .1); GO(s, R, C, 'keep', 'ready', .5, .4); s.txt(ct, 'k3Qz8Pa', .9); s.txt(mt, 'k3Qz8Pa', 1); s.txt(foot, 'slow once, then fast', 1); s.w(1.4); });
      return;
    }
    if (x === 'second click') {
      s.step('Another server gets this click. Its own memory is empty, but Redis is shared by all servers, and it knows the code.', null, () => { GO(s, R, M, '?', 'ready', .4, .1); s.shake(M, .5); GO(s, R, C, '?', 'ready', .5, .9); s.cls(C, 'chan ok', 1.4); GO(s, C, R, hit, 'done', .6, 1.5); s.w(2.2); });
      s.step('The database has not noticed anything. Most clicks end here or earlier.', null, () => { GO(s, R, U, '302', 'done', .5, .1); s.txt(mt, 'k3Qz8Pa', .3); s.txt(foot, 'the database sleeps', .6); s.w(1.1); });
      return;
    }
    s.step('A film star shares the link. A hundred thousand people tap in the same second.', null, () => { for (let i = 0; i < 7; i++) GO(s, U, R, '', 'val', .4, .1 + i * .15); s.txt(msg, '100,000 clicks a second', .2); s.w(1.6); });
    s.step('They all want the same code. One Redis machine would be busy with one key. But each server keeps it in its own memory for five seconds.', null, () => { GO(s, R, M, '?', 'ready', .4, .1); s.cls(M, 'lane on', .5); for (let i = 0; i < 6; i++) GO(s, R, U, '', 'done', .4, .7 + i * .15); s.w(2); });
    s.step('So each server asks Redis once in five seconds, not thousands of times. More servers can stand next to each other.', null, () => { GO(s, R, C, '1', 'ready', .5, .1); GO(s, C, R, hit, 'done', .5, .7); s.txt(msg, 'Redis: 1 question per server in 5 s', .7); s.txt(foot, 'the hottest link is the easiest', .9); s.w(1.4); });
  }
};

SC.code = {
  h: 366, alt: 'The number 1,000,000 is divided by 62 again and again. Each rest becomes one character',
  build(s) {
    const n = s.t(200, 52, '1,000,000', 'huge'), sub = s.t(200, 78, 'a number from a counter', 'lb'), rows = [['1,000,000', '16,129', 2, '2'], ['16,129', '260', 9, '9'], ['260', '4', 12, 'c'], ['4', '0', 4, '4']], R = rows.map(([a, b, r], i) => { const y = 116 + i * 34; return s.hide([s.t(20, y, `${a} ÷ 62`, 'mono', 'start'), s.t(196, y, `= ${b}`, 'mono', 'start'), s.t(330, y, `rest ${r}`, 'mono', 'end')]); }), T = rows.map(([, , , c], i) => s.hide(s.item(c, 368, 111 + i * 34, 'val', 30))), sl = s.slots(83, 288, 7, 39, 32, 32), Z = [0, 1, 2].map(i => s.hide(s.item('0', 83 + i * 39, 288, 'idle', 30))), foot = s.t(200, 346, '', 'big');
    s.step('Every new link gets the next number. Now the number must become short text.', null, () => { s.pop(n, .2); s.w(.7); });
    s.step('We have 62 characters: ten digits, 26 small and 26 capital letters. Divide by 62. The rest is a number from 0 to 61, so it is one character.', 'ABC[n % 62]', () => { s.show(R[0], .1); s.show(T[0], .7); s.pop(T[0], .8); s.w(1.2); });
    s.step('Go on with what is left, until nothing is left. Rest 9 is the character 9, rest 12 is the letter c.', 'n = Math.floor(n / 62)', () => { [1, 2, 3].forEach(i => { s.show(R[i], .1 + (i - 1) * .5); s.show(T[i], .4 + (i - 1) * .5); }); s.w(1.8); });
    s.step('Read the characters from the last to the first: 4c92. Seven digits have become four characters.', null, () => { [3, 2, 1, 0].forEach((i, k) => s.mv(T[i], 200 + k * 39, 288, .5, .1 + k * .2)); s.w(1.4); });
    s.step('Zeros in front make all codes equally long: seven characters. That is enough for 3.5 trillion links.', 'padStart(7', () => { s.show(Z, .1); s.txt(foot, '62 × 62 × … seven times', .5); s.pop(foot, .6); s.w(1.1); });
  }
};

SC.block = {
  h: 376, alt: 'Three servers each take a block of a thousand numbers from one row in the database and then work alone',
  build(s) {
    const X = [72, 200, 328], D = s.box(116, 18, 168, 66, null, null, 'chan'), dt = s.t(200, 40, 'next number', 'lb'), n = s.t(200, 70, '1', 'nm'), S = X.map((x, i) => s.node(x, 168, 'server', 'server ' + 'ABC'[i], null, 'mbox', 98, 66)), bl = X.map(x => s.t(x, 224, '', 'mono')), tr = X.map(x => s.bar(x - 50, 238, 0, 12, 'done', 100)), use = X.map(x => s.t(x, 272, '', 'lb')), msg = s.t(200, 306, '', 'nm sm'), foot = s.t(200, 356, '', 'big'); S.forEach(o => LINK(s, D, o, 'dash'));
    s.step('Three servers make short links at the same time. If each counts for itself, all of them begin with 1, and two links get the same code.', null, () => { s.pop(S, .2); X.forEach((_, i) => s.txt(use[i], 'link 1', .4)); s.txt(foot, 'three times the same code', .6); s.w(1.1); });
    s.step('If they ask the database for every single link, the numbers are right. But each link waits for the same row.', null, () => { use.forEach(o => s.txt(o, '', .1)); s.txt(foot, '', .1); S.forEach((o, i) => { GO(s, o, D, '+1', 'val', .4, .1 + i * .35); s.txt(n, i + 2, .5 + i * .35); }); s.w(1.5); });
    s.step('So a server takes a thousand numbers at once. It is one UPDATE. The row is locked for a moment, so nobody can get the same block.', 'SET next_no = next_no + 1000', () => { s.txt(n, '1', .05); S.forEach((o, i) => { GO(s, o, D, '+1000', 'val', .4, .1 + i * .5); s.txt(n, (i + 1) + ',001', .5 + i * .5); s.txt(bl[i], ['1–1000', '1001–2000', '2001–3000'][i], .7 + i * .5); }); s.w(2); });
    s.step('Now each server counts alone in its memory. No waiting, no questions. The database sees one call for a thousand links.', null, () => { tr.forEach((b, i) => s.wd(b, [60, 35, 80][i], .9, .1 + i * .1)); [600, 350, 800].forEach((v, i) => s.txt(use[i], v + ' used', .9)); s.w(1.3); });
    s.step('Server B crashes. Its last 650 numbers are lost. That does not matter: there are trillions. It starts again and takes a new block.', null, () => { s.cls(S[1], 'mbox err', .1); s.shake(S[1], .2); s.txt(msg, '1351–2000 are never used', .5); s.cls(S[1], 'mbox ok', 1.1); GO(s, S[1], D, '+1000', 'val', .4, 1.2); s.txt(n, '4,001', 1.6); s.txt(bl[1], '3001–4000', 1.8); s.wd(tr[1], 0, .2, 1.8); s.txt(use[1], '0 used', 1.8); s.txt(foot, 'gaps are cheap, doubles are not', 1.9); s.w(2.3); });
  }
};

SC.guess = {
  h: 372, alt: 'Neighbouring numbers give neighbouring codes. After mixing with a secret key they look unrelated',
  build(s) {
    const rows = [['1000', '00000g8', 'JEfbFep'], ['1001', '00000g9', 'Cp3rytF'], ['1002', '00000ga', 'fFHCrOa']], N = rows.map(([a], i) => s.item(a, 58, 60 + i * 50, 'ready', 64)), M = s.node(182, 110, 'shuffle', 'mix', null, 'mbox', 78, 70), K = s.tok('key', 182, 34, 'vio', 18), O = rows.map(([, b], i) => s.item(b, 324, 60 + i * 50, 'idle', 104)), th = s.node(200, 246, 'bot', 'somebody else', null, 'chip', 118, 66), msg = s.t(200, 304, '', 'nm sm'), foot = s.t(200, 352, '', 'big'); s.hide([M, K]); s.hide(O);
    const w = rows.map((_, i) => s.wire(`M92 ${60 + i * 50}H268`, 'dash'));
    s.step('Three links in a row have the numbers 1000, 1001 and 1002. Their codes are neighbours too.', null, () => { s.show(O, .3); s.pop(O, .4); s.w(1); });
    s.step('So somebody sees 00000g8, tries 00000g9 and opens a link that was meant for another person. A small program reads them all.', null, () => { s.cls(th, 'chip err', .1); [1, 2].forEach((i, k) => { s.cls(O[i], 'err', .3 + k * .4); s.pop(O[i], .35 + k * .4); }); s.txt(foot, 'count up, read everything', .6); s.w(1.4); });
    s.step('So the number is mixed first, with a key that only we know. Two halves are stirred into each other, four times.', 'for (let round', () => { s.txt(foot, '', .1); s.cls(th, 'chip', .1); s.cls(O, 'idle', .1); s.fade(w, 0, .2, .1); s.show([M, K], .3); s.pop(M, .4); N.forEach((o, i) => s.pkt([92, 60 + i * 50], [146, 110], '', 'ready', .4, .6 + i * .2)); s.w(1.8); });
    s.step('Now three neighbours look like strangers. And no two numbers can give the same code, because every step can be undone.', 'left ^ noise', () => { rows.forEach(([, , c], i) => { s.pkt([222, 110], [270, 60 + i * 50], '', 'val', .4, .1 + i * .2); s.cls(O[i], 'val', .5 + i * .2); s.txt(O[i], c, .5 + i * .2); }); s.w(1.4); });
    s.step('Guessing is now a lottery. With 600 million links, only one try in about 5,900 finds one. And we limit wrong tries for each address.', null, () => { s.cls(th, 'chip warn', .1); s.shake(th, .3); s.txt(msg, '1 hit in about 5,900 tries', .3); s.txt(foot, 'hard to guess, but not secret', .7); s.w(1.1); });
  }
};

SC.fast = {
  h: 378, alt: 'A thousand people ask for a link that has just left the memory. One question goes to the database, the others wait for it',
  build(s) {
    const P = Array.from({ length: 6 }, (_, i) => s.tok('', 34 + (i % 2) * 34, 62 + (i / 2 | 0) * 38, 'ready', 13)), pl = s.t(50, 30, '1,000 people', 'lb'), R = s.box(112, 40, 126, 132, 'redirect', null, 'mbox'), mm = s.t(175, 86, 'memory: empty', 'lb'), q = s.box(122, 104, 106, 52, null, null, 'parkbox'), qt = s.t(175, 135, 'nobody asks', 'lb'), D = s.node(336, 106, 'database', 'database', null, 'chan', 96, 70), cnt = s.t(336, 166, 'reads: 0', 'mono'), msg = s.t(200, 226, '', 'nm sm'), bars = [['memory', 'under 0.001 ms', 6, 'done'], ['Redis', 'about 0.5 ms', 60, 'ready'], ['database', 'some ms', 190, 'hot']].map(([a, b, w, c], i) => { const y = 252 + i * 24; return s.hide([s.t(84, y + 10, a, 'lb', 'end'), s.bar(94, y, w, 12, c), s.t(392, y + 10, b, 'lb', 'end')]); }), foot = s.t(200, 358, '', 'big');
    s.step('A famous link has just left the memory. At this moment a thousand people ask for it.', null, () => { P.forEach((p, i) => s.pop(p, i * .07)); s.w(.9); });
    s.step('The simple way: each of them finds nothing and asks the database. A thousand equal questions in one moment.', null, () => { for (let i = 0; i < 6; i++) s.pkt([242, 106], [286, 106], '', 'err', .35, .1 + i * .14); s.count(cnt, 0, 1000, .9, .2, v => 'reads: ' + Math.round(v)); s.cls(D, 'chan err', .8); s.shake(D, .9); s.w(1.4); });
    s.step('Better: the first one leaves a note, “I am asking for this one”. Only this one goes.', 'if (!asking.has(code))', () => { s.cls(D, 'chan', .1); s.txt(cnt, 'reads: 0', .1); s.txt(qt, 'k3Qz8Pa: asking', .3); s.cls(q, 'parkbox on', .3); s.cls(P[0], 'run', .3); s.pkt([242, 106], [286, 106], '1', 'val', .5, .6); s.txt(cnt, 'reads: 1', 1.1); s.w(1.5); });
    s.step('All others see the note and wait for the same answer. It comes once, and everybody gets it.', 'return asking.get(code)', () => { s.cls(P.slice(1), 'block', .1); s.pkt([286, 106], [242, 106], 'url', 'done', .5, .5); s.txt(mm, 'memory: k3Qz8Pa', 1); s.txt(qt, 'nobody asks', 1); s.cls(q, 'parkbox', 1); s.cls(P, 'done', 1.1); s.txt(msg, '1,000 people, 1 read', 1.2); s.w(1.6); });
    s.step('From now on the memory answers. Each place is much slower than the one before, so most clicks should end at the top.', 'memory.set(code, link, 5)', () => { bars.forEach((b, i) => s.show(b, .1 + i * .25)); s.txt(foot, 'three places, slowest last', .9); s.w(1.3); });
  }
};

SC.move = {
  h: 372, alt: 'With 301 the browser remembers the target and never asks again. With 302 it asks each time',
  params: [{ k: 'c', label: 'Our answer', opts: ['301', '302'], def: '301' }],
  build(s) {
    const p = s.p.c === '301', B = s.box(12, 28, 120, 128, 'browser', null, 'chip'), note = s.t(72, 84, 'remembers:', 'lb'), nt = s.t(72, 108, 'nothing', 'mono'), W = s.node(224, 72, 'server', 'we', null, 'mbox', 84, 66), T = [s.node(346, 58, 'file-text', 'sale', null, 'pbox', 80, 62), s.node(346, 150, 'file-text', 'sale-2', null, 'pbox', 80, 62)], c = s.t(224, 128, 'clicks: 0', 'mono'), tgt = s.t(224, 150, 'target: sale', 'lb'), msg = s.t(200, 236, '', 'nm sm'), tk = s.hide(s.tok('', 72, 130, 'run', 8)), foot = s.t(200, 350, '', 'big'), day = s.t(200, 272, 'Monday', 'lb');
    const ask = (at, code) => { s.pkt([134, 72], [180, 72], 'k3Qz8Pa', 'val', .5, at); s.pkt([180, 72], [134, 72], code, 'ready', .5, at + .7); };
    s.step('Monday. Somebody clicks for the first time. We answer ' + (p ? '301: “moved for ever”.' : '302: “for now, over there”.'), s.p.c === '301' ? '301 Moved' : '302 Found', () => { ask(.1, s.p.c); s.txt(c, 'clicks: 1', .7); s.cls(T[0], 'pbox on', 1.4); if (p) s.txt(nt, '→ sale', 1.3); s.w(1.7); });
    s.step(p ? 'Tuesday. The same person clicks again. The browser remembers the answer and goes straight there. We hear nothing.' : 'Tuesday. The same person clicks again. The browser asks us again, as it should.', null, () => { s.txt(day, 'Tuesday', .05); if (p) { s.pop(nt, .2); s.show(tk, .2); s.via(tk, [[72, 196], [286, 196], [300, 92]], .35, .4); s.fade(tk, 0, .2, 1.5); s.txt(msg, 'a click that we never count', .9); } else { ask(.2, '302'); s.txt(c, 'clicks: 2', .8); } s.w(1.7); });
    s.step('Wednesday. The shop changes the target of the link to a new page.', null, () => { s.txt(day, 'Wednesday', .05); s.txt(msg, '', .05); s.txt(tgt, 'target: sale-2', .3); s.pop(tgt, .4); s.cls(T[0], 'pbox', .3); s.w(.9); });
    s.step(p ? 'The person clicks once more and lands on the old page. We cannot call back what the browser remembers.' : 'The next click asks us, and lands on the new page. The change works at once.', null, () => { if (p) { s.pop(nt, .1); s.cls(T[0], 'pbox err', .6); s.shake(T[0], .7); s.txt(msg, 'still the old page', .7); } else { s.pkt([134, 72], [180, 72], 'k3Qz8Pa', 'val', .5, .1); s.pkt([180, 72], [134, 72], '302', 'ready', .5, .8); s.txt(c, 'clicks: 3', .7); s.cls(T[1], 'pbox ok', 1.4); s.txt(msg, 'the new page', 1.4); } s.w(1.7); });
    s.step(p ? '301 saves us work, but gives control away. Use it only if the target never changes and nobody counts.' : '302 costs one question for each click. For that we can change, block and count. That is what people pay for.', null, () => { s.txt(foot, p ? 'fast, but out of our hands' : 'one more question, full control', .2); s.pop(foot, .3); s.w(.8); });
  }
};

SC.clicks = {
  h: 372, alt: 'The redirect answers first and drops a click into a log. A counter adds them up and writes few rows',
  build(s) {
    const U = s.node(48, 66, 'smartphone', 'phone', null, 'chip', 76, 66), R = s.node(180, 66, 'server', 'redirect', null, 'mbox', 88, 66), Q = s.box(12, 142, 376, 56, 'log of clicks', null, 'chan'), A = s.node(76, 262, 'sigma', 'counter', null, 'mbox', 88, 66), D = s.node(326, 262, 'database', 'database', null, 'chan', 100, 66), a1 = s.t(200, 246, '', 'mono'), a2 = s.t(200, 268, '', 'mono'), tm = s.t(330, 66, '', 'nm'), foot = s.t(200, 350, '', 'big'), T = Array.from({ length: 8 }, (_, i) => s.hide(s.item('kkZkkkZk'[i], 134 + i * 32, 176, i === 2 || i === 6 ? 'vio' : 'val', 26)));
    s.step('First the person, then the statistics. The redirect goes out at once, and does not wait for any counting.', null, () => { GO(s, U, R, 'k3Qz8Pa', 'val', .5, .1); GO(s, R, U, '302', 'done', .5, .7); s.txt(tm, 'done', 1.2); s.w(1.5); });
    s.step('After that, the server puts a short line into a log: which code, when, which country. It sends many lines together.', null, () => { s.txt(tm, '', .05); T.forEach((t, i) => s.show(t, .2 + i * .1)); s.w(1.3); });
    s.step('A counter reads the log. It does not write a row for each click. It adds up in memory, one sum for each code and minute.', "(code, minute, batch, n)", () => { T.forEach((t, i) => { s.mv(t, 76, 240, .4, .1 + i * .1); s.fade(t, 0, .15, .45 + i * .1); }); s.txt(a1, 'k3Qz8Pa  6', 1.2); s.txt(a2, 'Zt70bWm  2', 1.2); s.w(1.6); });
    s.step('Then it writes the sums. Eight clicks have become two rows. In real life a million clicks become some thousand rows.', null, () => { s.pkt([122, 262], [274, 262], '2 rows', 'done', .6, .1); s.cls(D, 'chan on', .7); s.txt(foot, 'eight clicks, two rows', .7); s.w(1.2); });
    s.step('The counter crashes and does the same bundle again. The bundle has a number, and the database takes each number only once.', 'ON CONFLICT DO NOTHING', () => { s.cls(D, 'chan', .05); s.cls(A, 'mbox err', .1); s.shake(A, .2); s.cls(A, 'mbox', .9); s.pkt([122, 262], [274, 262], 'again', 'err', .6, 1); s.shake(D, 1.6); s.txt(foot, 'twice sent, once counted', 1.6); s.w(2.1); });
  }
};
const SHN = { app: [200, 50, 'smartphone', 'phone'], chk: [56, 158, 'shield-check', 'link check', null, 'pbox', 100], bal: [200, 158, 'split', 'balancer', 'limits'], rds: [344, 158, 'zap', 'Redis', null, 'chan'], mk: [56, 266, 'hash', 'make links', null, 'mbox', 100], red: [200, 266, 'server', 'redirect', 'own memory', 'mbox', 100], log: [344, 266, 'list-ordered', 'click log', null, 'chan'], db: [56, 370, 'database', 'database', 'links, blocks', 'chan', 104], cp: [200, 370, 'database', 'copies', 'reading', 'chan'], st: [344, 370, 'chart-line', 'statistics'] };
SC.grow = GROW('The drawing of the URL shortener grows from three boxes to ten', SHN, [
  { cap: 'Three boxes: a phone, one service, a database. It gives a code and sends people on. For a small company this is enough.', add: ['app', 'red', 'db'], link: [['app', 'red'], ['red', 'db']], go: [['app', 'red', 'k3Qz8Pa'], ['red', 'db', '?', 'ready']], foot: 'it really is a small service' },
  { cap: 'Problem: there are a hundred clicks for each new link. So making links and following links become two services.', add: ['mk'], link: [['app', 'mk'], ['mk', 'db']], go: [['app', 'mk', 'url'], ['mk', 'db', 'code']], foot: 'making may be slow, following may not' },
  { cap: 'Problem: every click reads the same table. Redis and the memory of the server answer nearly all of them.', add: ['rds'], link: [['red', 'rds']], go: [['red', 'rds', '?', 'ready'], ['rds', 'red', 'url', 'done']], foot: 'the database only sees rare links' },
  { cap: 'Problem: one server or one database can fail. A balancer spreads the clicks, and copies of the database can answer reads.', add: ['bal', 'cp'], cut: [['app', 'red'], ['app', 'mk'], ['red', 'db']], link: [['app', 'bal'], ['bal', 'red'], ['bal', 'mk'], ['db', 'cp'], ['red', 'cp']], go: [['app', 'bal', 'k3Qz8Pa'], ['bal', 'red', '']], foot: 'any redirect server can go away' },
  { cap: 'Problem: customers want to know how often people click. Never count while somebody waits. Write into a log and add up later.', add: ['log', 'st'], link: [['red', 'log'], ['log', 'st']], go: [['red', 'log', 'k3Qz8Pa'], ['log', 'st', 'sums', 'done']], foot: 'the redirect only drops a line' },
  { cap: 'Problem: bad people hide bad pages behind short links. Check the address when it is made, and again later.', add: ['chk'], link: [['mk', 'chk']], go: [['mk', 'chk', 'url'], ['chk', 'mk', 'ok', 'done']], foot: 'our name stands on every link' }]);
SC.fails = FAILS('A part of the shortener fails, and following, making and counting links keep working or stop', { red: [60, 50, 'server', 'redirect', null, 'mbox', 100], rds: [204, 50, 'zap', 'Redis', null, 'chan'], log: [344, 50, 'list-ordered', 'click log', null, 'chan'], cp: [60, 164, 'database', 'copy', null, 'chan', 100], mk: [342, 164, 'hash', 'make links', null, 'mbox', 100], db: [204, 164, 'database', 'database', null, 'chan', 100] },
  [['red', 'rds'], ['red', 'cp'], ['mk', 'db'], ['db', 'cp']], ['follow a link', 'make a link', 'see the statistics'], {
  'Redis': [
    { cap: 'Redis is gone. The servers still have the famous links in their own memory. All other clicks go to the copies of the database.', dead: ['rds'], hot: ['cp'], rows: ['slower', 'works', 'works'], foot: 'slower, but right' },
    { cap: 'Can the copies carry that? 3,900 small reads a second are fine if you have planned them. Then “one asks, the others wait” helps a lot.', hot: ['red'], rows: ['slower', 'works', 'works'], foot: 'a cache must be allowed to fail' },
    { cap: 'Redis comes back empty. It fills up by itself, with the links that people really use.', back: ['rds'], go: [['rds', 'red', 'url', 'done']], rows: ['works', 'works', 'works'], foot: 'nobody has to copy anything' }],
  'the database': [
    { cap: 'The main database dies. No new link can be stored, so nobody may get a code. Following links goes on, from Redis and the copies.', dead: ['db'], rows: ['works', 'stops', 'old'], foot: 'the important half goes on' },
    { cap: 'A copy becomes the new main database. Making links works again. The servers still have numbers left in their blocks.', back: ['cp'], hot: ['mk'], rows: ['works', 'works', 'old'], foot: 'take a new block after the change' },
    { cap: 'Why a new block? The copy may have missed the last one that was given out. So jump far ahead with the counter first.', hot: ['cp'], rows: ['works', 'works', 'works'], foot: 'a gap is cheap, a double is not' }],
  'the click log': [
    { cap: 'The log does not answer. The redirect must not wait for it. The server keeps some lines in its memory.', dead: ['log'], rows: ['works', 'works', 'old'], foot: 'people first, statistics second' },
    { cap: 'If it takes too long, the oldest lines are thrown away. Then some clicks are missing. Say this openly to the interviewer.', hot: ['red'], rows: ['works', 'works', 'old'], foot: 'a decision, not an accident' },
    { cap: 'The log is back. The servers send what they still have, and the numbers move again.', back: ['log'], rows: ['works', 'works', 'works'], foot: 'counts may be a little low' }] });
SC.same = { h: 356, alt: 'The same person shortens a page twice and gets one code. Another person gets a different code for the same page',
  build(s) {
    const A = s.node(60, 66, 'user', 'Asha', null, 'pbox', 88, 66), B = s.node(60, 192, 'user', 'Ravi', null, 'pbox', 88, 66), T = s.box(172, 24, 220, 210, 'links', null, 'chan'), HD = ['owner', 'page', 'code'].map((c, i) => s.t([188, 250, 330][i], 70, c, 'lb', 'start')), row = (y, a, b) => s.hide([[a, 188], ['shop.in', 250], [b, 330]].map(([c, x]) => s.t(x, y, c, 'mono', 'start'))), r1 = row(104, 'Asha', 'k3Qz'), r2 = row(134, 'Ravi', 'Zt70'), msg = s.t(200, 272, '', 'nm sm'), foot = s.t(200, 336, '', 'big');
    s.step('Asha shortens a page. A row is written, and she gets a code.', 'INSERT INTO links', () => { s.pkt([106, 66], [170, 66], 'shop.in', 'val', .5, .1); s.show(r1, .7); s.w(1.1); });
    s.step('Her connection is slow. She presses again. Without a rule there would be a second code for the same page, and her statistics would be split.', null, () => { s.pkt([106, 66], [170, 66], 'shop.in', 'err', .5, .1); s.shake(T, .7); s.w(1.2); });
    s.step('The unique rule notices it: this person has this page already. No new row. The old code comes back.', 'RETURNING code', () => { s.pop(r1, .2); s.pkt([170, 66], [106, 66], 'k3Qz', 'done', .5, .5); s.cls(A, 'pbox ok', 1); s.w(1.4); });
    s.step('Ravi shortens the same page. He gets his own code. He wants to see his own clicks, and he may change his target later.', null, () => { s.pkt([106, 192], [170, 150], 'shop.in', 'val', .5, .1); s.show(r2, .7); s.pkt([170, 150], [106, 192], 'Zt70', 'done', .5, .9); s.cls(B, 'pbox ok', 1.4); s.w(1.7); });
    s.step('So “the same link twice” is a question to ask: the same for one person, or the same for everybody?', null, () => { s.txt(msg, 'unique: person + page', .1); s.txt(foot, 'one person, one page, one code', .4); s.w(.9); });
  } };

DG.bigpicture = PLAN([['0', 'Ask and count', 'how many links, how many clicks?', 'message-square'], ['8', 'Draw', 'make a link, follow a link', 'boxes'], ['18', 'Go deep', 'the code, the cache, 301 or 302', 'layers'], ['35', 'Harder questions', 'a viral link, bad pages, own names', 'triangle-alert'], ['42', 'Close', 'what can still go wrong', 'circle-check']]);
DG.picture = ARCH(446, 'Phone to balancer, then the redirect service with Redis and copies, or the service that makes links, and a log for the clicks', SHN,
  [['app', 'bal', 1], ['bal', 'red', 2], ['red', 'rds', 3], ['red', 'cp', 4], ['db', 'cp'], ['bal', 'mk', 5], ['mk', 'chk', 6], ['mk', 'db', 7], ['red', 'log', 8], ['log', 'st']], 'following is fast, making is careful');
DG.code = { h: 262, alt: 'How many links fit into codes of five to eight characters, at 120 million new links a year',
  draw(s) {
    [['5', '916 million', '7 years', 30, 'err'], ['6', '57 billion', '470 years', 110, 'hot'], ['7', '3.5 trillion', '29,000 years', 200, 'done'], ['11', 'a Snowflake id', 'too long', 300, 'ready']].forEach(([n, a, b, w, c], i) => { const y = 16 + i * 50; s.tok(n, 30, y + 16, c === 'done' ? 'run' : 'ready', 16); s.t(60, y + 10, a, 'nm sm', 'start'); s.t(388, y + 10, b, 'lb', 'end'); s.bar(60, y + 20, w, 9, c, 328); }); s.t(200, 240, 'one more character: 62 times more room', 'nm sm');
  } };
DG.block = { h: 262, alt: 'Three ways to get numbers that are never used twice',
  draw(s) {
    [['one counter for each link', 'right, but every link asks', 'warn', 'simple start'], ['blocks of 1,000', 'right, hardly ever asks', 'ok', 'our choice'], ['time + machine + counter', 'never asks, but 11 characters', 'pbox', 'Snowflake'], ['random, then look', 'may hit a used one: try again', 'pbox', 'also fine']].forEach(([a, b, c, d], i) => { const y = 8 + i * 58; s.box(8, y, 384, 50, null, null, 'pbox ' + (c === 'pbox' ? '' : c)); s.t(22, y + 21, a, 'nm sm', 'start'); s.t(22, y + 39, b, 'lb', 'start'); s.t(378, y + 30, d, 'lb', 'end'); }); s.t(200, 254, 'all can work. Say what each one costs', 'nm sm');
  } };
DG.guess = { h: 244, alt: 'A number is split into two halves. Four rounds stir one half into the other',
  draw(s) {
    s.t(100, 24, 'left half', 'lb'); s.t(300, 24, 'right half', 'lb'); s.item('L', 100, 46, 'ready', 60); s.item('R', 300, 46, 'vio', 60); s.node(200, 104, 'key-round', 'noise', null, 'mbox', 84, 62); s.arrow('M286 62L246 88'); s.arrow('M154 104H112', 'ar on'); s.tok('+', 100, 104, 'run', 11); s.wire('M100 62V90'); s.wire('M100 118L290 164', 'ar'); s.wire('M310 62L330 120L116 164', 'ar'); s.item('R', 100, 176, 'vio', 60); s.item('new', 306, 176, 'val', 64); s.t(200, 226, 'four rounds. With the key you can go back', 'nm sm');
  } };
DG.fast = { h: 268, alt: 'Of a hundred clicks, 60 end in memory, 37 in Redis and 3 in the database. The figures are an example',
  draw(s) {
    [['100 clicks', 'phones', 372, 'chip'], ['60 end here', 'memory of the server', 300, 'pbox ok'], ['37 end here', 'Redis, shared by all', 200, 'chan'], ['3 end here', 'database', 110, 'parkbox']].forEach(([a, b, w, c], i) => { const y = 10 + i * 56; s.box(200 - w / 2, y, w, 46, null, null, c); s.t(200, y + 20, a, 'nm sm'); s.t(200, y + 37, b, 'lb'); }); s.t(200, 254, 'example figures. Few clicks reach the bottom', 'nm sm');
  } };
DG.move = { h: 250, alt: 'Comparison of 301 and 302',
  draw(s) {
    [['301', 'moved for ever', ['browser remembers', 'less work for us', 'change comes too late', 'clicks are missing'], 100, 'warn'], ['302', 'for now', ['browser asks each time', 'one more question', 'change works at once', 'every click counts'], 300, 'ok']].forEach(([n, t, L, x, c]) => { s.box(x - 94, 10, 188, 196, null, null, 'pbox ' + c); s.t(x, 48, n, 'huge'); s.t(x, 72, t, 'lb'); L.forEach((l, i) => s.t(x, 106 + i * 26, l, 'nm sm')); }); s.t(200, 234, 'we sell control, so we choose 302', 'nm sm');
  } };
DG.clicks = { h: 240, alt: 'Two paths after a click: the person at once, the statistics a minute later',
  draw(s) {
    s.node(52, 116, 'server', 'click', null, 'mbox', 80, 66); s.arrow('M96 96L142 62', 'ar on'); s.arrow('M96 136L142 170'); s.box(148, 24, 240, 62, null, null, 'pbox ok'); s.t(268, 50, 'the person: 302', 'nm sm'); s.t(268, 71, 'must be quick, must not fail', 'lb'); s.box(148, 138, 240, 62, null, null, 'chan'); s.t(268, 164, 'the statistics: a line in a log', 'nm sm'); s.t(268, 185, 'a minute later is fine', 'lb'); s.t(200, 226, 'never let the first wait for the second', 'nm sm');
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
