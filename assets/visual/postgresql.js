{
const GUIDE = {"key":"guide-postgres-masterclass"};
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
/* helpers */
const J = '`rooms_left`';
/* ---- hero: the New Year rush ---- */
SC.rush = {
  h: 372, alt: 'Many guests book the last rooms at the same moment, first without and then with a safe update',
  params: [{ k: 'n', label: 'Guests', opts: [2, 5, 10], def: 5 }, { k: 'r', label: 'Rooms left', opts: [1, 2, 3], def: 1 }],
  build(s) {
    const { n: N, r: R } = s.p, dx = Math.min(38, 340 / N), gx = i => 200 - (N - 1) * dx / 2 + i * dx, ok = Math.min(N, R);
    s.t(8, 20, 'guests', 'lb', 'start'); const row = s.box(110, 116, 180, 84, null, null, 'pbox'); s.icon(134, 140, 'database', 22); s.t(152, 145, 'rooms_left', 'mono', 'start'); const val = s.t(200, 186, R, 'huge');
    s.box(6, 244, 218, 92, 'Booked', null, 'donebox'); s.box(232, 244, 162, 92, 'Sold out', null, 'parkbox'); const nb = s.t(214, 264, '0', 'val', 'end'), foot = s.t(200, 360, '', 'big');
    const g = Array.from({ length: N }, (_, i) => s.tok(i + 1, gx(i), 46, 'ready', 14)), bp = i => [30 + (i % 5) * 42, 286 + Math.floor(i / 5) * 32], op = i => [252 + (i % 5) * 31, 286 + Math.floor(i / 5) * 32];
    s.step(`31 December, 11:58 pm. ${N} guests press Book on the same hotel. ${R === 1 ? 'One room is' : R + ' rooms are'} left.`, null, () => { s.hide(g); g.forEach((o, i) => { s.fade(o, 1, .15, i * .06); }); s.pop(val, .6); s.w(1.1); });
    s.step('The first version of the code reads the counter, then writes it. Everyone reads at the same moment, so everyone sees a free room.', null, () => { g.forEach((o, i) => { s.pkt([200, 130], [gx(i), 74], R, 'val', .6, i * .05); s.cls(o, 'run', .7 + i * .05); }); s.txt(foot, `everyone read: ${R}`, .8); s.w(1.5); });
    s.step(`Everyone books, and everyone writes ${R} minus 1. ${N} bookings exist for ${R} room${R > 1 ? 's' : ''}, and the counter still looks normal.`, null, () => {
      g.forEach((o, i) => { s.mv(o, ...bp(i), .5, i * .09); s.cls(o, i < R ? 'done' : 'err', .5 + i * .09); s.txt(nb, i + 1, .5 + i * .09); }); s.txt(val, R - 1, .5); s.cls(row, 'pbox err', .6); s.txt(foot, N > R ? `${N - R} guest${N - R > 1 ? 's' : ''} without a room` : 'lucky this time', .7 + N * .09); s.w(1.1 + N * .09);
    });
    s.step('Rewind. Now one single statement checks and subtracts. The row is locked, so guests go through one at a time.', 'UPDATE inventory', () => {
      g.forEach((o, i) => { s.mv(o, gx(i), 46, .5); s.cls(o, 'ready'); }); s.txt(nb, 0, .2); s.txt(val, R, .3); s.cls(row, 'pbox on', .4); s.txt(foot, '', .1); const d = N > 5 ? .42 : .62; let left = R, b = 0, x = 0;
      g.forEach((o, i) => { const t = .7 + i * d; s.mv(o, 200, 96, d * .4, t); s.cls(o, 'run', t + d * .3); if (left > 0) { left--; s.txt(val, left, t + d * .5); s.mv(o, ...bp(b++), d * .55, t + d * .55); s.cls(o, 'done', t + d); s.txt(nb, b, t + d); } else { s.mv(o, ...op(x++), d * .55, t + d * .55); s.cls(o, 'idle', t + d); } });
      s.cls(row, 'pbox', .8 + N * d); s.w(1.1 + N * d);
    });
    s.step(`Exactly ${ok} booked. ${N > R ? 'The others get an honest "sold out". ' : ''}Same table, same traffic. Only the SQL changed.`, null, () => { s.txt(foot, `${ok} booked, 0 angry calls`); s.pop(foot); s.w(.6); });
  }
};

SC.pages = {
  h: 352, alt: 'A table file made of 8 kB pages, one page opened to show slots and rows',
  build(s) {
    s.t(46, 22, 'table file', 'nm sm'); const pg = [0, 1, 2, 3].map(i => s.box(12, 34 + i * 48, 68, 40, i < 3 ? 'page ' + i : '56,650', null, 'chip', { c: 1, r: 8 })); s.t(46, 246, '443 MB', 'lb');
    const big = s.box(116, 34, 276, 204, null, null, 'pbox'); const pt = s.t(384, 22, 'page 0, always 8 kB', 'nm sm', 'end'); const hd = s.box(124, 42, 60, 30, 'header', null, 'chip', { c: 1, r: 6 }), z = s.arrow('M82 54H112'), free = s.t(254, 98, 'free space', 'lb');
    const sl = [1, 2, 3].map(i => s.item(i, 164 + i * 40, 57, 'ready', 32)), rows = [['id 1', 'confirmed'], ['id 2', 'confirmed'], ['id 3', 'pending']].map(([a, b], i) => { const r = s.box(136, 196 - i * 38, 240, 32, null, null, 'mbox', { r: 8 }); s.t(-108, 5, a, 'mono', 'start', r.g); s.t(108, 5, b, 'lb', 'end', r.g); return r; });
    const mem = s.box(12, 270, 380, 40, null, null, 'chan'); s.t(24, 295, 'memory (shared_buffers)', 'nm sm', 'start'); const foot = s.t(200, 338, '', 'big'); s.hide([pt, big, hd, z, free, ...sl, ...rows]);
    s.step('A table is one long file, cut into pages of 8 kB. Our 5 million bookings fill 56,651 of them.', 'pages', () => { pg.forEach((p, i) => s.pop(p, i * .15)); s.w(.9); });
    s.step('Open one page. At the top sits a header and a list of small slots. The rows themselves go in from the bottom.', 'SELECT ctid', () => { s.cls(pg[0], 'chip on'); s.show([pt, z, big, hd, free], .1); [0, 1, 2].forEach(i => { s.show(sl[i], .5 + i * .35); s.show(rows[i], .6 + i * .35); s.pop(rows[i], .6 + i * .35, 1.05); }); s.w(1.8); });
    s.step('Every row therefore has an address: page number, slot number. PostgreSQL calls it `ctid`. An index stores exactly this address.', "ctid = '(0,2)'", () => { s.cls(sl[1], 'val'); s.pop(sl[1]); s.cls(rows[1], 'mbox on', .4); s.pop(rows[1], .4, 1.05); s.txt(foot, 'ctid (0,2) = page 0, slot 2', .5); s.w(1); });
    s.step('To read one row, PostgreSQL loads the whole page into memory. So the cost of a query is the number of pages it touches, not rows.', 'pages', () => { const c = s.box(222, 100, 64, 28, 'page 0', null, 'chan on', { c: 1, r: 6, par: s.top }); s.hide(c); s.show(c, 0, .1); s.mv(c, 338, 290, .8, .1); s.cls(mem, 'chan on', .8); s.txt(foot, 'cost = pages touched', .8); s.pop(foot, .8); s.w(1.2); });
    s.step('The next query that needs any row from page 0 finds it in memory. This is why a small, dense table is a fast table.', null, () => { s.cls(rows[0], 'mbox ok', .2); s.cls(rows[2], 'mbox ok', .4); s.txt(foot, '88 bookings per page', .4); s.w(.9); });
  }
};

SC.mvcc = {
  h: 356, alt: 'An update writes a second version of the row while an older transaction still reads the first',
  build(s) {
    const heap = s.box(96, 96, 208, 150, 'room 1 on disk', null, 'pbox'); const ver = (y, p, a) => { const b = s.box(108, y, 184, 48, null, null, 'mbox'); b.p = s.t(-80, -2, p, 'val', 'start', b.g); b.a = s.t(-80, 15, a, 'lb', 'start', b.g); return b; };
    const v1 = ver(130, '₹4,000', 'born in tx 741'), v2 = ver(186, '₹4,500', 'born in tx 742'); s.hide(v2);
    const sup = s.node(46, 60, 'user', 'support', null, 'chan', 76, 62), me = s.node(354, 60, 'wrench', 'Meera', null, 'mbox', 76, 62), gu = s.node(354, 278, 'smartphone', 'guest', null, 'chan', 76, 62), foot = s.t(180, 336, '', 'big'); s.hide(gu);
    const w1 = s.wire('M46 92V154H104'), w2 = s.wire('M354 92V210H296'), w3 = s.wire('M316 278H270V238'); s.hide([w1, w2, w3]);
    s.step('A room costs ₹4,000. This row version was written by transaction number 741.', 'SELECT ctid, xmin, price FROM room', () => { s.pop(v1, .2, 1.06); s.w(.8); });
    s.step('A support agent opens a report. Her transaction gets a snapshot: "show me the world as it is right now".', null, () => { s.cls(sup, 'chan on'); s.show(w1, .3); s.cls(w1, 'on', .3); s.txt(sup.t, '₹4,000', .8); s.w(1); });
    s.step('Meera raises the price. The old row is not touched. PostgreSQL writes a second version and marks the first as replaced by 742.', 'UPDATE room', () => { s.cls(me, 'mbox on'); s.show(w2, .2); s.cls(w2, 'on', .2); s.show(v2, .6); s.pop(v2, .6, 1.06); s.txt(v1.a, 'born 741, replaced by 742', 1); s.cls(v1, 'mbox warn', 1); s.w(1.3); });
    s.step('Support still reads ₹4,000, because in her snapshot 742 has not happened yet. Nobody waits for anybody.', null, () => { s.cls(w2, ''); s.pkt([200, 154], [46, 76], '4,000', 'hot', .7, .1); s.pop(sup, .8, 1.06); s.txt(foot, 'readers never block writers', .5); s.w(1.1); });
    s.step('A guest who arrives after the commit gets a newer snapshot, and sees ₹4,500. Two truths, both correct for their moment.', '<- a new address', () => { s.show([gu, w3], 0); s.cls(w3, 'on', .2); s.cls(gu, 'chan on', .3); s.pkt([270, 210], [354, 270], '4,500', 'val', .6, .4); s.txt(gu.t, '₹4,500', 1); s.w(1.2); });
    s.step('Support closes the report. Now no snapshot needs the first version any more. It is a dead row, waiting to be cleaned up.', 'backend_xmin', () => { s.cls(w1, ''); s.fade(w1, 0, .3); s.cls(sup, 'chan'); s.txt(sup.t, 'done'); s.cls(v1, 'mbox err', .4); s.fade(v1, .5, .3, .4); s.txt(foot, 'dead row: a job for vacuum', .5); s.w(.9); });
  }
};

SC.wal = {
  h: 372, alt: 'A commit writes the log to disk, the server crashes, and the log rebuilds the table',
  build(s) {
    s.box(96, 14, 296, 108, 'Memory', null, 'chan'); s.box(96, 142, 296, 170, 'Disk', null, 'chip'); const app = s.node(44, 68, 'server', 'app', null, 'mbox', 74, 64);
    const page = s.box(258, 44, 118, 62, 'table page', 'clean', 'pbox', { c: 1 }), buf = s.box(110, 44, 118, 62, 'log buffer', 'empty', 'pbox', { c: 1 });
    s.t(108, 188, 'WAL', 'nm sm', 'start'); s.slots(166, 184, 6, 38, 32, 28); const file = s.box(108, 226, 270, 66, 'table file', 'without booking 42', 'pbox', { c: 1 }), foot = s.t(200, 346, '', 'big'), logs = [0, 1, 2].map(i => s.item('L' + (i + 1), 166 + i * 38, 184, i < 2 ? 'done' : 'val', 30)); s.hide(logs[2]);
    s.step('A guest books. PostgreSQL changes the page in memory only. The page is now "dirty": newer than the file on disk.', 'INSERT INTO bookings', () => { s.flow([[44, 68], [258, 30], [317, 74]], 'book', 'ready', .4); s.txt(page.s, 'dirty: +42', .9); s.cls(page, 'pbox warn', .9); s.pop(page, .9, 1.06); s.w(1.2); });
    s.step('It also writes a short note about the change: the write-ahead log, or WAL. On COMMIT that note must reach the disk.', 'COMMIT;', () => { s.txt(buf.s, 'L3: add 42'); s.cls(buf, 'pbox on'); s.mv(logs[2], 170, 90, .01); s.show(logs[2], .5, .1); s.mv(logs[2], 242, 184, .7, .5); s.w(1.3); });
    s.step('Only then does the app hear "committed". Adding a line to the end of a log is quick. Finding the right place in a big file is not.', 'COMMIT;', () => { s.pkt([166, 60], [50, 60], 'ok', 'done', .6, .1); s.cls(app, 'mbox ok', .8); s.txt(buf.s, 'empty', .2); s.cls(buf, 'pbox', .2); s.txt(foot, 'promise kept by the log, not the table', .8); s.w(1.1); });
    s.step('Now the power fails. Memory is gone, and the table file never got booking 42.', null, () => { s.cls([page, buf], 'pbox err'); s.shake(page); s.shake(buf); s.fade([page, buf], .15, .4, .5); s.cls(app, 'mbox'); s.txt(foot, 'crash', .2); s.pop(file, 1, 1.04); s.w(1.3); });
    s.step('On restart PostgreSQL reads the log from the last checkpoint and repeats every change. Booking 42 is back.', 'pg_current_wal_lsn', () => { s.fade([page, buf], 1, .3); s.cls([page, buf], 'pbox', .1); s.txt(page.s, 'loading'); logs.forEach((l, i) => { s.pop(l, .4 + i * .35); }); s.flow([[242, 184], [317, 74]], 'L3', 'val', .6, 1.3); s.txt(page.s, '+42', 1.9); s.cls(page, 'pbox on', 1.9); s.txt(foot, 'recovered from the log', 1.9); s.w(2.2); });
    s.step('Every few minutes a checkpoint writes dirty pages to the table file. After that, the older log is no longer needed for a crash.', null, () => { s.flow([[317, 90], [317, 250]], '+42', 'val', .7, .1); s.txt(file.s, 'with booking 42', .9); s.cls(file, 'pbox ok', .9); s.cls(page, 'pbox', .9); s.fade(logs, .3, .4, 1); s.txt(foot, 'checkpoint', .9); s.w(1.5); });
  }
};

SC.vacuum = {
  h: 330, alt: 'Pages fill with dead rows, vacuum frees the space and new rows reuse it',
  build(s) {
    const X = i => 10 + i * 96, G = [0, 1, 2, 3].map(i => { const b = s.box(X(i), 44, 90, 124, null, null, 'chip', { r: 8 }), t = s.t(X(i) + 45, 36, 'page ' + i, 'lb'), g = s.grid(X(i) + 8, 52, 4, 3, 22, { gap: 4 }); return { b, t, g }; }), c = (p, k) => G[p].g.cell(Math.floor(k / 3), k % 3), foot = s.t(200, 310, '', 'big'), size = s.t(392, 20, '2 pages', 'val', 'end');
    s.t(8, 20, 'inventory table', 'nm sm', 'start'); const all = (p, cls, v, at = 0) => { for (let k = 0; k < 12; k++) { s.cls(c(p, k), cls, at + k * .03); s.fade(c(p, k), v, .15, at + k * .03); } };
    const lg = [['live', 'done', 20], ['dead', 'block', 100], ['reused', 'run', 184]].map(([t, k, x]) => { s.item('', x, 196, k, 16); return s.t(x + 14, 201, t, 'lb', 'start'); });
    const tx = s.box(10, 222, 184, 54, 'open transaction', 'started 2 hours ago', 'parkbox', { c: 1 }), vac = s.node(334, 248, 'refresh-cw', 'vacuum', null, 'mbox', 104, 58); [2, 3].forEach(i => s.hide([G[i].b, G[i].t, ...G[i].g.bg])); s.hide([tx, vac]);
    s.step('Room counters for tonight: 24 live rows in two pages. Every booking updates one of them.', 'n_dead_tup', () => { all(0, 'done', 1); all(1, 'done', 1, .2); s.w(.9); });
    s.step('After every row was updated once, 24 new versions sit in two new pages. The old 24 are dead, but they still take up space.', 'n_dead_tup', () => { [2, 3].forEach(i => { s.show([G[i].b, G[i].t, ...G[i].g.bg], .1); all(i, 'done', 1, .4); }); all(0, 'block', .75, .5); all(1, 'block', .75, .5); s.txt(size, '4 pages', .5); s.txt(foot, 'half of this table is garbage', .8); s.w(1.3); });
    s.step('Vacuum wants to clean up. But somebody left a transaction open two hours ago, and its snapshot might still need those rows.', null, () => { s.show([vac, tx], .1); s.cls(vac, 'mbox err', .7); s.shake(vac, .7); s.txt(foot, 'vacuum runs, but removes nothing', .8); s.w(1.3); });
    s.step('The transaction ends. Vacuum removes the dead rows and writes down that this space is free.', 'autovacuum_vacuum_scale_factor', () => { s.fade(tx, 0, .3); s.cls(vac, 'mbox on', .4); [0, 1].forEach(p => { for (let k = 0; k < 12; k++) s.fade(c(p, k), 0, .15, .5 + p * .3 + k * .03); }); s.txt(foot, 'free space, same file size', 1.2); s.w(1.5); });
    s.step('The file does not get smaller. But the next updates fill the empty places, so it also stops growing.', 'fillfactor', () => { for (let k = 0; k < 9; k++) { s.cls(c(0, k), 'run', k * .08); s.fade(c(0, k), 1, .15, k * .08); s.cls(c(2, k), 'block', k * .08 + .1); s.fade(c(2, k), .75, .1, k * .08 + .1); } s.txt(foot, 'healthy: garbage in, space reused', .8); s.w(1.2); });
  }
};

SC.schema = {
  h: 384, alt: 'One wide table splits into users, hotels and bookings connected by ids',
  build(s) {
    const wide = s.box(8, 34, 384, 128, null, null, 'pbox'); const T = s.t(8, 22, 'one big sheet', 'nm sm', 'start'), cx = [60, 172, 284, 356], hd = ['guest', 'hotel', 'city', 'price'].map((t, i) => s.t(cx[i], 54, t, 'lb')), D = [['Asha', 'Palm', 'Goa', '4000'], ['Kabir', 'Palm', 'Goa', '4200'], ['Asha', 'Fort', 'Delhi', '3000']];
    const it = D.map((r, i) => r.map((v, k) => s.item(v, cx[k], 78 + i * 32, k === 0 ? 'ready' : k === 3 ? 'idle' : 'vio', k === 3 ? 50 : 72)));
    const U = s.box(8, 196, 116, 104, 'users', null, 'chan'), H = s.box(276, 196, 116, 104, 'hotels', null, 'mbox'), B = s.box(138, 52, 124, 132, 'bookings', null, 'pbox on'); s.hide([U, H, B]); const foot = s.t(200, 366, '', 'big');
    s.step('Version one: a single wide table. Easy to start with, and every hotel name is typed again for every booking.', null, () => { it.flat().forEach((o, i) => s.pop(o, i * .04)); s.w(.9); });
    s.step('Palm is renamed to Palm Bay. The script misses one row. Now the database holds two answers to one question.', null, () => { s.txt(it[0][1], 'Palm Bay', .3); s.cls(it[0][1], 'val', .3); s.pop(it[0][1], .3); s.cls(it[1][1], 'err', .8); s.shake(it[1][1], .8); s.txt(foot, 'which name is right?', .9); s.w(1.3); });
    s.step('So each fact gets exactly one home. People go to `users`, hotels go to `hotels`.', ['CREATE TABLE hotels', 'CREATE TABLE users'], () => {
      s.fade([wide, T, ...hd], 0, .3); s.txt(foot, 'one fact, one place', .5); s.show([U, H], .2); s.txt(it[1][1], 'Palm Bay', .3);
      s.cls(it[1][1], 'vio', .3); s.cls(it[0][1], 'vio', .3); s.mv(it[0][0], 66, 240, .6, .3); s.mv(it[2][0], 66, 240, .6, .3); s.fade(it[2][0], 0, .1, .8); s.mv(it[1][0], 66, 272, .6, .3); s.mv(it[0][1], 334, 240, .6, .3); s.mv(it[1][1], 334, 240, .6, .3); s.fade(it[1][1], 0, .1, .8); s.mv(it[2][1], 334, 272, .6, .3); it.forEach(r => s.fade([r[2], r[3]], 0, .3, .1)); s.w(1.2);
    });
    const ids = [['u1', 'h1'], ['u2', 'h1'], ['u1', 'h2']].map(([a, b], i) => { const o = [s.item(a, 160, 96 + i * 30, 'ready', 32), s.item(b, 196, 96 + i * 30, 'vio', 32)]; s.hide(o); return o; }), l1 = s.wire('M138 130H66V192', 'ready'), l2 = s.wire('M262 130H334V192', 'vio'); s.hide([l1, l2]);
    s.step('A booking then only stores ids. The foreign key makes sure that the guest and the hotel really exist.', 'REFERENCES users', () => { s.show(B, .1); ids.forEach((o, i) => s.show(o, .4 + i * .15)); s.show([l1, l2], .9); s.txt(foot, 'rename once, correct everywhere', 1); s.w(1.3); });
    const pr = ['4000', '4200', '3000'].map((v, i) => s.item(v, 236, 96 + i * 30, 'val', 42)); s.hide(pr);
    s.step('One thing is copied on purpose: the price paid. A booking is history, and tomorrow’s price list must not change yesterday’s bill.', 'snapshot on purpose', () => { pr.forEach((o, i) => { s.show(o, i * .15); s.pop(o, i * .15); }); s.txt(foot, 'copy history, never copy truth', .5); s.w(1); });
  }
};

SC.keys = {
  h: 372, alt: 'Random ids land on many index pages, ordered ids always on the last one',
  build(s) {
    const lane = (y, t, sub) => { s.t(8, y - 34, t, 'nm sm', 'start'); s.t(392, y - 34, sub, 'lb', 'end'); return [0, 1, 2, 3, 4, 5].map(i => ({ b: s.box(8 + i * 65, y - 22, 59, 44, null, null, 'chip', { r: 8 }), f: s.bar(15 + i * 65, y + 8, 0, 7, 'ready', 45) })); };
    const A = lane(62, 'uuid v4: random', 'index pages, left to right'), Bb = lane(184, 'uuid v7 or bigint: ordered', ''), foot = s.t(200, 350, '', 'big'), P = i => 37 + i * 65;
    s.step('An index is always sorted. A new key has to go to its place in that order. Each box is one index page, the bar shows how full it is.', 'PRIMARY KEY', () => { A.forEach((p, i) => { s.wd(p.f, 32, .4, i * .06); }); Bb.forEach((p, i) => { if (i < 4) s.wd(p.f, 44, .4, i * .06); }); s.w(1); });
    s.step('Random keys land anywhere. Every insert touches a different page, so all of them have to stay in memory.', 'uuidv4()', () => { [3, 0, 5, 2, 4, 1].forEach((p, i) => { s.pkt([P(p), 20], [P(p), 62], 'k', 'hot', .35, i * .25); s.cls(A[p].b, 'chip warn', i * .25 + .35); s.wd(A[p].f, 44, .2, i * .25 + .35); }); s.txt(foot, '6 inserts, 6 pages', 1.5); s.w(2.1); });
    s.step('When a full page gets one more key, it splits into two half-empty pages. The index becomes larger than it has to be.', null, () => { s.shake(A[2].b, .1); s.cls(A[2].b, 'chip err', .1); s.wd(A[2].f, 23, .3, .6); s.wd(A[3].f, 23, .3, .6); s.cls(A[3].b, 'chip err', .6); s.txt(foot, 'page split', .4); s.w(1.1); });
    s.step('Ordered keys always go to the last page. It fills up, a new one is opened, and old pages are left alone.', 'uuidv7()', () => { [0, 1, 2].forEach(i => { s.pkt([P(4), 142], [P(4), 184], 'k', 'val', .35, i * .28); s.wd(Bb[4].f, 15 * (i + 1), .2, i * .28 + .35); }); s.cls(Bb[4].b, 'chip on', .3); s.txt(foot, 'one warm page', .6); s.w(1.5); });
    const R = [['v4', 100, '10.0 s', '76 MB', 'hot'], ['v7', 50, '5.0 s', '60 MB', 'ready'], ['bigint', 29, '2.9 s', '43 MB', 'run']].map(([n, w, t, m, c], i) => { const y = 250 + i * 26, o = [s.t(62, y + 5, n, 'mono', 'end'), s.bar(72, y - 5, 0, 11, c), s.t(262, y + 5, t, 'val', 'end'), s.t(392, y + 5, 'index ' + m, 'lb', 'end')]; o[1].full = w * 1.35; s.hide([o[0], o[2], o[3]]); return o; });
    s.step('Measured with 2 million inserts: random ids took twice as long as uuid v7, and over three times as long as bigint.', 'pg_size_pretty', () => { R.forEach((o, i) => { s.show([o[0], o[2], o[3]], i * .3); s.wd(o[1], o[1].full, .5, i * .3); }); s.txt(foot, 'our test machine, all in memory', .3); s.w(1.4); });
  }
};

SC.btree = {
  h: 372, alt: 'A full scan reads every page, a tree search follows three pages and then fetches the rows',
  build(s) {
    const g = s.grid(12, 30, 5, 14, 23, { gap: 4 }), t0 = s.t(8, 20, 'bookings: every square is a part of the table', 'lb', 'start'), foot = s.t(200, 352, '', 'big'), cnt = s.t(392, 200, '', 'val', 'end');
    const hit = [9, 23, 30, 47, 61], all = [...g.bg, ...g.cells, t0];
    const n = (x, y, w, t, c = 'chan') => { const b = s.box(x - w / 2, y - 16, w, 32, null, null, c, { r: 8 }); s.t(0, 4.5, t, 'mono', 'middle', b.g); return b; }, R = n(200, 40, 210, '1 | 70000 | 140000'), I = [n(66, 116, 116, '1..69999'), n(200, 116, 124, '70000..'), n(334, 116, 116, '140000..')], L = [n(66, 192, 116, '4241 4242'), n(200, 192, 116, '4260 4273')], w = [s.wire('M150 56L66 100'), s.wire('M200 56V100'), s.wire('M250 56L334 100'), s.wire('M66 132V176'), s.wire('M80 132L190 176')], H = [0, 1, 2, 3, 4].map(i => s.box(28 + i * 72, 268, 58, 36, 'page', null, 'chip', { c: 1, r: 8 })), hw = H.map((_, i) => s.wire(`M66 208C66 240 ${57 + i * 72} 236 ${57 + i * 72} 264`)), tree = [R, ...I, ...L, ...w, ...H, ...hw], lab = [s.t(392, 45, 'root', 'lb', 'end'), s.t(392, 80, '', 'lb', 'end'), s.t(270, 197, 'leaf, sorted by date', 'lb', 'start')]; s.hide([...tree, ...lab]);
    s.step('"My trips" for guest 4242. Without an index PostgreSQL knows only one way: open every page and look.', 'reads all 56,651', () => { for (let i = 0; i < 70; i++) { s.cls(g.cells[i], 'block', i * .025); s.fade(g.cells[i], .55, .1, i * .025); } hit.forEach(i => { s.cls(g.cells[i], 'run', i * .025 + .05); s.fade(g.cells[i], 1, .1, i * .025 + .12); }); s.count(cnt, 0, 56651, 1.8, 0, v => Math.round(v).toLocaleString('en-US') + ' pages'); s.txt(foot, '194 ms to find 31 rows', 1.8); s.w(2.1); });
    s.step('Now we build an index: a sorted copy of `user_id` and `created_at`, arranged as a tree of 8 kB pages.', 'CREATE INDEX', () => { s.fade(all, 0, .3); s.txt(cnt, '', .1); s.txt(foot, '', .1); s.show([R, ...I, ...L, ...w, ...lab], .4); s.w(1); });
    s.step('Start at the root. 4242 is smaller than 70000, so go left. One page read, and two thirds of all guests are out of the race.', 'user_id = 4242', () => { s.cls(R, 'chan on'); s.pop(R, 0, 1.05); s.cls(w[0], 'on', .5); s.cls(I[0], 'chan on', .8); s.fade([I[1], I[2], w[1], w[2]], .3, .3, .8); s.txt(foot, '1 page', .3); s.w(1.2); });
    s.step('One more step down, and we are at the leaf page that holds guest 4242. Even with 5 million rows this tree has only three levels.', 'user_id = 4242', () => { s.cls(w[3], 'on', .2); s.cls(L[0], 'chan on', .5); s.pop(L[0], .5, 1.05); s.fade([L[1], w[4]], .3, .3, .5); s.txt(foot, '3 pages', .6); s.w(1); });
    s.step('In the leaf, his bookings already stand newest first. PostgreSQL takes 20 addresses and stops. No sorting.', 'ORDER BY created_at DESC LIMIT 20', () => { s.show(H, 0); hw.forEach((q, i) => { s.show(q, .2 + i * .15); s.cls(q, 'on', .2 + i * .15); s.cls(H[i], 'chip on', .4 + i * .15); }); s.txt(foot, '23 pages, 0.17 ms', 1); s.pop(foot, 1); s.w(1.4); });
    s.step('The price: each insert must now update this tree as well, and the index takes 150 MB. An index is a trade, not a gift.', null, () => { s.pkt([200, 316], [66, 200], 'new', 'hot', .7, .1); s.cls(L[0], 'chan warn', .8); s.txt(foot, 'faster reads, slower writes', .8); s.w(1.1); });
  }
};

SC.composite = {
  h: 384, alt: 'The same nine entries sorted in two ways, with matches scattered on the left and together on the right',
  build(s) {
    const M = ['Jan', 'Feb', 'Mar'], Hh = [12, 77, 90], y = i => 62 + i * 27, mk1 = (x, list) => list.map((o, i) => s.item(o[2], x, y(i), 'ready', 116));
    const A = M.flatMap((m, a) => Hh.map(h => [a, h, `${m} | ${h}`])), B = Hh.flatMap(h => M.map((m, a) => [a, h, `${h} | ${m}`])); s.t(100, 22, '(month, hotel)', 'mono'); s.t(300, 22, '(hotel, month)', 'mono'); s.t(100, 38, 'sorted by month first', 'lb'); s.t(300, 38, 'sorted by hotel first', 'lb');
    const L = mk1(100, A), R = mk1(300, B), foot = s.t(200, 364, '', 'big'), na = s.t(100, 326, '', 'nm sm'), nb = s.t(300, 326, '', 'nm sm');
    const br = (x, a, b, c) => { const w = s.over(s.wire(`M${x + 6} ${y(a) - 11}H${x}V${y(b) + 11}H${x + 6}`, c)); s.hide(w); return w; }, b1 = br(26, 0, 5, 'warn'), b2 = br(226, 3, 4, 'on');
    s.step('Two indexes on the same two columns. The entries are identical. Only the sort order is different, like two phone books.', ['by_time', 'by_hotel'], () => { L.forEach((o, i) => s.pop(o, i * .05)); R.forEach((o, i) => s.pop(o, .3 + i * .05)); s.w(1); });
    s.step('The question: hotel 77, January and February. An index search can only read one unbroken stretch.', 'WHERE hotel_id = 77', () => { s.txt(foot, 'hotel = 77, Jan to Feb'); s.pop(foot); s.w(.7); });
    s.step('Left: the stretch is all of January and February, every hotel included. Six entries read, two were useful.', 'by_time', () => { s.show(b1, 0); [0, 1, 2, 3, 4, 5].forEach(i => s.cls(L[i], 'hot', .1 + i * .12)); [1, 4].forEach(i => { s.cls(L[i], 'val', .9); s.pop(L[i], .9); }); s.txt(na, 'read 6, keep 2', 1); s.w(1.3); });
    s.step('Right: all of hotel 77 stands together, and inside it the months are in order. Two read, two useful.', 'by_hotel', () => { s.show(b2, 0); [3, 4].forEach((k, i) => { s.cls(R[k], 'val', .2 + i * .2); s.pop(R[k], .2 + i * .2); }); s.txt(nb, 'read 2, keep 2', .7); s.w(1); });
    s.step('On 5 million real rows this is 4,769 pages against 5 pages. 44.7 ms against 0.08 ms.', ['4,769 pages', '5 pages'], () => { s.txt(na, '4,769 pages'); s.txt(nb, '5 pages'); s.pop([na, nb]); s.txt(foot, 'about 590 times faster'); s.w(.6); });
    s.step('The rule for the order: first the columns you compare with `=`, then the one you sort by or cut a range from.', 'by_hotel', () => { s.txt(foot, 'equality first, range last'); s.pop(foot); s.cls([L[0], L[2], L[3], L[5]], 'idle'); s.w(.7); });
  }
};

SC.covering = {
  h: 372, alt: 'An index scan that visits table pages, then an index-only scan that does not',
  build(s) {
    s.box(8, 34, 384, 88, 'index on hotel_id', null, 'chan'); s.box(8, 196, 384, 108, 'bookings table', null, 'chip'); const X = i => 46 + i * 77, foot = s.t(200, 352, '', 'big');
    const e = [0, 1, 2, 3, 4].map(i => s.item('77', X(i), 90, 'ready', 62)), p = [3, 0, 4, 1, 2], pg = [0, 1, 2, 3, 4].map(i => s.box(X(i) - 30, 228, 60, 38, 'page', null, 'pbox', { c: 1, r: 8 })), vis = [0, 1, 2, 3, 4].map(i => s.icon(X(i), 286, 'eye', 18)), w = e.map((_, i) => s.wire(`M${X(i)} 104C${X(i)} 160 ${X(p[i])} 170 ${X(p[i])} 224`)); s.hide([...w, ...vis]);
    s.step('A report asks for date and amount of a few hotels. The index finds the entries, neatly next to each other.', 'SELECT created_at', () => { e.forEach((o, i) => { s.cls(o, 'val', i * .12); s.pop(o, i * .12); }); s.w(1); });
    s.step('But date and amount are not in the index. For every entry PostgreSQL must fetch the table page, and those are all over the place.', 'WHERE hotel_id', () => { w.forEach((o, i) => { s.show(o, i * .2, .1); s.cls(o, 'warn', i * .2); s.cls(pg[p[i]], 'pbox warn', i * .2 + .2); }); s.txt(foot, '2,408 pages, 4.0 ms', 1); s.w(1.4); });
    s.step('`INCLUDE` puts copies of both columns into the index leaf. They are not sorted and not searchable, just carried along.', 'INCLUDE (created_at', () => { s.fade(w, 0, .3); s.cls(pg, 'pbox'); e.forEach((o, i) => { s.txt(o, '77 +₹', .2 + i * .1); s.pop(o, .2 + i * .1); }); s.txt(foot, ''); s.w(1); });
    s.step('Now the index alone can answer. One check remains: is the row visible for me? A small map keeps one mark per page for that.', 'VACUUM bookings', () => { s.show(vis, 0); s.cls(vis, ''); s.pop(vis, .3); s.cls(pg, 'pbox ok', .3); s.txt(foot, '35 pages, 0.3 ms', .5); s.pop(foot, .5); s.w(1); });
    s.step('An update clears the mark of that page, so PostgreSQL looks into the table again to be sure. Vacuum sets the mark back.', 'Heap Fetches', () => { [1, 3].forEach((i, k) => { s.fade(vis[i], .15, .2, .2 + k * .2); s.cls(pg[i], 'pbox warn', .2 + k * .2); const q = p.indexOf(i); s.fade(w[q], 1, .2, .5 + k * .2); }); s.txt(foot, 'vacuum also makes reads fast', .7); s.w(1.2); });
  }
};

SC.planner = {
  h: 356, alt: 'Three ways to read a table compared for a chosen share of rows',
  params: [{ k: 'p', label: 'Share of rows wanted, %', opts: [.01, 1, 60], def: 1 }],
  build(s) {
    const D = { .01: { r: '513', t: [.39, .37, 219], b: 0, c: [549, 546, 119177] }, 1: { r: '49,987', t: [54, 61, 229], b: 1, c: [38661, 36129, 119177] }, 60: { r: '3,002,196', t: [3369, 638, 527], b: 2, c: [119229, 121786, 119177] } }[s.p.p], N = ['index scan', 'bitmap scan', 'full scan'], S = ['entry by entry, jump to the row', 'collect addresses, then page by page', 'read everything in order'], y = i => 104 + i * 68, wd = v => Math.max(6, Math.log10(v * 10) / 4.6 * 270);
    const st = s.node(58, 44, 'chart-line', 'statistics', null, 'chan', 96, 62), pl = s.node(206, 44, 'brain', 'planner', null, 'mbox', 96, 62), foot = s.t(200, 336, '', 'big'), est = s.t(392, 40, '', 'val', 'end'); s.wire('M106 44H158'); const el = s.t(392, 58, '', 'lb', 'end');
    const R = N.map((n, i) => { const b = s.box(8, y(i) - 14, 384, 60, null, null, 'pbox', { r: 10 }); return { b, n: s.t(20, y(i) + 6, n, 'nm sm', 'start'), d: s.t(20, y(i) + 24, S[i], 'lb', 'start'), bar: s.bar(20, y(i) + 32, 0, 7, i === D.b ? 'run' : 'mut'), v: s.t(380, y(i) + 6, '', 'mono', 'end') }; });
    s.step('You never tell PostgreSQL how to read. You ask, and the planner looks for the cheapest way.', 'EXPLAIN', () => { s.pop(pl, .1, 1.08); R.forEach((r, i) => s.pop(r.b, .3 + i * .1, 1.02)); s.w(.9); });
    s.step(`First it needs a guess: how many rows will match? The statistics say about ${s.p.p}% of the table.`, 'pg_stats', () => { s.pkt([58, 44], [206, 44], s.p.p + '%', 'ready', .6, .1); s.txt(est, D.r + ' rows', .8); s.txt(el, 'expected', .8); s.pop(est, .8); s.w(1.1); });
    s.step('Then it puts a price on every way. The unit is not time, it is a point score, mostly for pages read.', null, () => { R.forEach((r, i) => { s.txt(r.v, 'cost ' + D.c[i].toLocaleString('en-US'), .15 + i * .3); s.pop(r.v, .15 + i * .3); }); s.w(1.2); });
    s.step(['The plain index scan and the bitmap scan cost nearly the same here. It takes the index scan. Few rows, few jumps.', 'The bitmap scan wins: first collect all addresses, sort them by page, then read each page only once.', 'The full scan wins. The index would send us to nearly every page anyway, many times over.'][D.b], null, () => { s.cls(R[D.b].b, 'pbox on'); s.pop(R[D.b].b, 0, 1.03); s.txt(foot, 'chosen: ' + N[D.b], .2); s.w(.7); });
    s.step(['Measured: well under a millisecond with the index, 219 ms without. Now try 60%.', 'Measured: the choice was good. Index and bitmap are close, the full scan needs four times as long.', 'Measured: forcing the index would take 3.4 seconds instead of 0.5. "Not using my index" is often the right decision.'][D.b], null, () => { R.forEach((r, i) => { const t = D.t[i]; s.txt(r.v, (t < 1 ? t : Math.round(t)).toLocaleString('en-US') + ' ms', .1 + i * .2); s.wd(r.bar, wd(t), .6, .1 + i * .2); }); s.txt(foot, 'measured time (bars: log scale)', .3); s.w(1.2); });
  }
};

SC.joins = {
  h: 372, alt: 'Nested loop, hash join and merge join on the same small lists',
  build(s) {
    const y = i => 74 + i * 42, bl = ['h3', 'h1', 'h4', 'h1', 'h2'], hl_ = ['h1', 'h2', 'h3', 'h4'], ttl = s.t(200, 24, 'three ways to match two lists', 'nm'), foot = s.t(200, 352, '', 'big'); s.t(60, 48, 'bookings', 'lb'); const hT = s.t(340, 48, 'hotels', 'lb');
    const B = bl.map((h, i) => s.item(h, 60, y(i), 'ready', 44)), H = hl_.map((h, i) => s.item(h, 340, y(i) + 21, 'vio', 44)), ln = (i, k) => { const w = s.wire(`M84 ${y(i)}L316 ${y(k) + 21}`, 'on'); s.hide(w); return w; };
    const probes = bl.map((h, i) => ln(i, hl_.indexOf(h))), hb = s.box(292, 58, 100, 214, 'hash table', null, 'room'); s.hide(hb);
    s.step('Every booking needs the name of its hotel. How do you match the two lists?', 'JOIN hotels', () => { B.forEach((o, i) => s.pop(o, i * .06)); H.forEach((o, i) => s.pop(o, .3 + i * .06)); s.w(.9); });
    s.step('Nested loop: take one booking, look its hotel up in the index, take the next. Perfect when there are only a few bookings.', 'few outer rows', () => { s.txt(ttl, 'nested loop'); [0, 1, 2].forEach(i => { s.cls(B[i], 'val', i * .5); s.show(probes[i], .1 + i * .5, .1); s.pop(H[hl_.indexOf(bl[i])], .25 + i * .5); s.fade(probes[i], .25, .2, .5 + i * .5); }); s.txt(foot, '31 bookings, 31 lookups: 4 ms', 1); s.w(2); });
    s.step('With 4.5 million bookings that would be 4.5 million lookups. This is how a wrong row estimate turns a fast query into a slow one.', 'nested', () => { s.cls(B, 'hot'); s.fade(probes, .8, .2); s.cls(probes, 'bad'); B.forEach((o, i) => s.shake(o, .1 + i * .05)); s.txt(foot, 'too many trips', .3); s.w(.8); });
    s.step('Hash join: first put the smaller list into a hash table in memory. This is the build step.', 'hash join', () => { s.txt(ttl, 'hash join'); s.fade(probes, 0, .2); s.cls(B, 'ready'); s.show(hb, .1); s.txt(hT, '', .1);[2, 0, 3, 1].forEach((slot, i) => { s.mv(H[i], 342, 104 + slot * 42, .5, .3 + i * .15); }); s.txt(foot, 'build: hotels into memory', .4); s.w(1.4); });
    s.step('Then read the big list once, and look into the hash table for each row. No index needed. If it does not fit into `work_mem`, it spills to disk.', 'work_mem', () => { bl.forEach((h, i) => { s.pkt([84, y(i)], [318, 104 + [2, 0, 3, 1][hl_.indexOf(h)] * 42], h, 'val', .45, i * .22); s.cls(B[i], 'done', .45 + i * .22); }); s.txt(foot, '4.5 million bookings: 1.3 s', 1); s.w(1.9); });
    s.step('Merge join: when both lists are already sorted, walk down both at once like a zip. Good for two huge sorted inputs.', null, () => { s.txt(ttl, 'merge join'); s.fade(hb, 0, .2); s.txt(hT, 'hotels', .2); H.forEach((o, i) => { s.mv(o, 340, y(i) + 21, .4); s.cls(o, 'vio'); });[3, 0, 4, 1, 2].forEach((k, i) => { s.mv(B[i], 60, y(k), .4); }); s.cls(B, 'ready'); const ord = [1, 3, 4, 0, 2]; ord.forEach((b, i) => { const k = hl_.indexOf(bl[b]), w = s.wire(`M84 ${y(i)}L316 ${y(k) + 21}`, 'on'); s.hide(w); s.show(w, .7 + i * .25, .1); s.cls(B[b], 'done', .8 + i * .25); }); s.txt(foot, 'both sorted: one pass', .8); s.w(2.1); });
  }
};

SC.gin = {
  h: 368, alt: 'Hotels with amenities turned into a list of hotels per amenity',
  build(s) {
    const rows = [['1', ['wifi', 'pool']], ['2', ['wifi']], ['3', ['pool', 'pets']], ['4', ['wifi', 'pets']], ['5', ['wifi', 'pool', 'pets']]], y = i => 58 + i * 40, K = ['pets', 'pool', 'wifi'], C = { wifi: 'ready', pool: 'vio', pets: 'hot' }; s.t(86, 28, 'hotels', 'nm sm'); s.t(300, 28, 'GIN index', 'nm sm');
    const A = rows.map(([h, w], i) => { const t = s.tok(h, 24, y(i), 'idle', 14); return { t, w: w.map((x, k) => s.item(x, 66 + k * 46, y(i), C[x], 42)) }; }), ky = K.map((k, i) => { const b = s.box(210, 44 + i * 66, 182, 56, null, null, 'chan'); const c = s.item(k, 238, 72 + i * 66, C[k], 44); s.hide([b, c]); return { b, c }; }), foot = s.t(200, 348, '', 'big');
    const list = {}; K.forEach((k, i) => { list[k] = rows.filter(r => r[1].includes(k)).map((r, n) => { const o = s.tok(r[0], 282 + n * 30, 72 + i * 66, 'idle', 12); s.hide(o); return o; }); }); const res = s.t(300, 270, '', 'nm');
    s.step('Every hotel has a JSON field with its amenities. A normal index sorts whole values. It cannot look inside.', 'amenities', () => { A.forEach((r, i) => s.pop(r.w, i * .1, 1.1)); s.w(.9); });
    s.step('GIN turns the picture around, like the index at the back of a book. For every word it keeps a list of places.', 'USING gin', () => { ky.forEach((k, i) => s.show([k.b, k.c], i * .15)); let t = .5; K.forEach(k => { rows.forEach((r, ri) => { const p = r[1].indexOf(k); if (p >= 0) { s.pop(A[ri].w[p], t, 1.12); const o = list[k][rows.filter(q => q[1].includes(k)).indexOf(r)]; s.show(o, t + .1, .1); t += .16; } }); }); s.w(t + .3); });
    s.step('Search for pool and pets. Open two lists, and keep only the hotels that are in both.', 'amenities @>', () => { s.fade([ky[2].b, ky[2].c, ...list.wifi], .25, .3); s.cls([ky[0].b, ky[1].b], 'chan on', .2);[...list.pets, ...list.pool].forEach(o => { if ('35'.includes(o.v.t)) { s.cls(o, 'run', .6); s.pop(o, .6); } }); s.txt(res, 'hotels 3 and 5', .9); s.cls([A[2].t, A[4].t], 'run', 1); s.w(1.3); });
    s.step('On 20,000 hotels: 3.0 ms with a full scan, 0.6 ms with an index of only 168 kB. The gap grows with the table.', 'jsonb_path_ops', () => { s.txt(foot, '3.0 ms to 0.6 ms'); s.pop(foot); s.w(.6); });
    s.step('The other side: one changed hotel can touch many lists, so writes are slower. Do not put GIN on a field that changes all the time.', null, () => { s.txt(A[1].w[0], 'spa'); s.cls(A[1].w[0], 'val'); s.pop(A[1].w[0]); s.txt(res, ''); s.fade([ky[2].b, ky[2].c, ...list.wifi], 1, .2, .3); s.cls(ky[2].b, 'chan warn', .4); s.cls(list.wifi[1], 'err', .4); s.txt(foot, 'cheap to read, costly to write', .4); s.w(1); });
  }
};

SC.isolation = {
  h: 372, alt: 'Two transactions on a time line at three isolation levels',
  build(s) {
    const ttl = s.t(200, 24, 'read committed (the default)', 'nm'); const lane = (y, n, c) => { const b = s.box(8, y, 384, 74, null, null, 'lane', { r: 10 }), t = s.t(18, y + 20, n, 'nm sm', 'start'); return { b, t, y: y + 48 }; }, A = lane(44, 'report', 'chan'), B = lane(192, 'booking', 'mbox'); const row = s.box(130, 134, 140, 42, null, null, 'pbox on', { r: 10 }), rv = s.t(200, 160, 'rooms_left = 3', 'mono'), foot = s.t(200, 330, '', 'big'), foot2 = s.t(200, 352, '', 'lb');
    const ev = (l, x, t, c, w = 70) => { const o = s.item(t, x, l.y, c, w); s.hide(o); return o; };
    const a1 = ev(A, 110, 'read: 3', 'ready'), a2 = ev(A, 316, 'read: 2', 'hot'), b1 = ev(B, 200, '3 to 2', 'val'), b2 = ev(B, 284, 'commit', 'done');
    s.step('A long report reads the number of free rooms twice. In between, a booking changes it.', null, () => { s.show(a1, .1); s.pkt([200, 150], [110, 92], '3', 'ready', .5, .1); s.show(b1, .8); s.txt(rv, 'rooms_left = 2', 1); s.pop(row, 1, 1.05); s.show(b2, 1.2); s.w(1.5); });
    s.step('Read committed takes a new snapshot for every statement. The second read sees 2. The report contradicts itself.', null, () => { s.show(a2, .5); s.pkt([200, 150], [316, 92], '2', 'hot', .5, 0); s.pop(a2, .7); s.txt(foot, 'new snapshot per statement', .6); s.w(1.1); });
    s.step('Repeatable read takes one snapshot for the whole transaction. The second read says 3 again, although the table holds 2.', 'REPEATABLE READ', () => { s.txt(ttl, 'repeatable read'); s.txt(a2, 'read: 3', .4); s.cls(a2, 'ready', .4); s.pop(a2, .4); s.txt(foot, 'one snapshot per transaction', .4); s.w(.9); });
    s.step('If such a transaction tries to change a row that somebody else changed in the meantime, it is refused. The app has to run it again.', 'may fail with 40001', () => { s.txt(a2, 'update', .1); s.cls(a2, 'err', .5); s.shake(a2, .5); s.txt(foot, 'could not serialize access', .5); s.txt(foot2, 'SQLSTATE 40001: retry the whole transaction', .5); s.w(1); });
    const d1 = ev(A, 110, 'count: 2', 'ready', 78), d2 = ev(A, 290, 'A goes home', 'hot', 104), e1 = ev(B, 110, 'count: 2', 'ready', 78), e2 = ev(B, 290, 'B goes home', 'hot', 104);
    s.step('One trap is left. Rule: one doctor must stay on call. Both check "are there two of us?", both see 2, both go home. Different rows, no conflict.', null, () => { s.txt(ttl, 'repeatable read: write skew'); s.fade([a1, a2, b1, b2], 0, .2); s.txt(foot2, ''); s.txt(A.t, 'doctor A', .1); s.txt(B.t, 'doctor B', .1); s.txt(rv, 'on call: 2', .1); s.show([d1, e1], .4); s.show([d2, e2], 1); s.txt(rv, 'on call: 0', 1.3); s.cls(row, 'pbox err', 1.3); s.txt(foot, 'nobody is on call', 1.3); s.w(1.6); });
    s.step('Serializable watches who read what. It lets one of them commit and cancels the other, as if they had gone one after the other.', 'SERIALIZABLE', () => { s.txt(ttl, 'serializable'); s.cls(d2, 'done', .3); s.cls(e2, 'err', .6); s.shake(e2, .6); s.txt(e2, 'cancelled', .6); s.txt(rv, 'on call: 1', .8); s.cls(row, 'pbox on', .8); s.txt(foot, 'correct, if you retry on 40001', .8); s.w(1.2); });
  }
};

SC.doublebook = {
  h: 366, alt: 'Stays of room 101 on a calendar; overlapping dates are refused',
  build(s) {
    const X = d => 34 + (d - 24) * 55.4; for (let d = 24; d <= 30; d++) { s.wire(`M${X(d)} 44V232`, 'dash'); s.t(X(d), 36, d + ' Dec', 'lb'); } s.t(8, 16, 'room 101', 'nm sm', 'start');
    const bar = (a, b, y, n, c) => { const o = s.box(X(a) + 3, y, X(b) - X(a) - 6, 40, null, null, c, { r: 8 }); o.n = s.t(0, 5, n, 'nm sm', 'middle', o.g); return o; }, asha = bar(24, 27, 58, 'Asha', 'donebox'), kab = bar(27, 29, 58, 'Kabir', 'donebox'), ravi = bar(26, 28, 116, 'Ravi', 'chan'), zoya = bar(26, 29, 174, 'Zoya', 'mbox'); s.hide([asha, kab, ravi, zoya]);
    const gate = s.box(40, 248, 320, 46, 'exclusion constraint', 'same room AND dates overlap? refuse', 'pbox', { c: 1 }), foot = s.t(200, 340, '', 'big');
    s.step('Now with dates. Asha books room 101 from the 24th to the 27th. She leaves on the 27th.', "'[2026-12-24,2026-12-27)', 'Asha'", () => { s.show(asha, .1); s.pop(asha, .1, 1.06); s.w(.8); });
    s.step('Kabir arrives on the 27th. No conflict: `[24,27)` includes the first day and leaves out the last one.', "'[2026-12-27,2026-12-29)', 'Kabir'", () => { s.show(kab, .1); s.pop(kab, .1, 1.06); s.cls(gate, 'pbox ok', .4); s.txt(foot, 'check-out day = next check-in day', .5); s.w(.9); });
    s.step('Ravi wants the 26th to the 28th. A plain unique key would not notice: his dates are different values. But the ranges overlap.', 'EXCLUDE USING gist', () => { s.cls(gate, 'pbox'); s.show(ravi, 0); s.cls([asha, kab], 'donebox warn', .6); s.txt(foot, 'overlaps with two stays', .6); s.w(1); });
    s.step('The constraint refuses the insert. No `if` in the code, no lock to remember. A second service with a bug cannot get around it either.', 'EXCLUDE USING gist', () => { s.cls(gate, 'pbox err', .1); s.cls(ravi, 'chan err', .2); s.shake(ravi, .2); s.cls([asha, kab], 'donebox', .5); s.txt(foot, 'conflicting key value violates ...', .3); s.fade(ravi, 0, .4, 1.1); s.w(1.6); });
    s.step('Now two overlapping requests for free dates, at the same instant. The second waits until the first is decided. Commit: refused. Rollback: it may go in.', null, () => { s.cls(gate, 'pbox warn'); s.show([ravi, zoya], .1); s.cls(ravi, 'chan', .05); s.cls([asha, kab], 'donebox', .05); s.fade([asha, kab], 0, .3, .05); s.cls(zoya, 'mbox warn', .7); s.txt(foot, 'Ravi first, Zoya waits', .5); s.cls(ravi, 'donebox ok', 1.6); s.cls(zoya, 'mbox err', 1.9); s.shake(zoya, 1.9); s.txt(foot, 'Ravi in, Zoya refused', 1.9); s.w(2.4); });
    s.step('Cancelled stays are left out by the `WHERE` part, so a cancellation frees the dates by itself.', "status <> 'cancelled'", () => { s.cls(ravi, 'chan'); s.txt(ravi.n, 'cancelled'); s.fade(ravi, .3, .3, .2); s.cls(zoya, 'donebox ok', .7); s.pop(zoya, .7, 1.05); s.cls(gate, 'pbox ok', .7); s.txt(foot, 'dates are free again', .7); s.w(1.1); });
  }
};

SC.deadlock = {
  h: 356, alt: 'Two transactions lock two wallets in opposite order and wait for each other',
  build(s) {
    const T1 = s.node(60, 120, 'server', 'tx 1', 'A to B', 'mbox', 92, 78), T2 = s.node(340, 120, 'server', 'tx 2', 'B to A', 'mbox', 92, 78), A = s.node(200, 56, 'landmark', 'wallet A', null, 'chip', 96, 66), B = s.node(200, 190, 'landmark', 'wallet B', null, 'chip', 96, 66), foot = s.t(200, 330, '', 'big'), clk = s.t(200, 128, '', 'val');
    const w = [s.wire('M106 104L152 66'), s.wire('M294 136L248 180'), s.wire('M106 136L152 180'), s.wire('M294 104L248 66')]; const od = s.box(90, 248, 220, 40, 'always lock A before B', null, 'donebox', { c: 1 }); s.hide([...w, od]);
    s.step('Two transfers run at the same time. The first moves money from A to B, the second from B to A.', null, () => { s.pop(T1, .1, 1.06); s.pop(T2, .3, 1.06); s.w(.8); });
    s.step('Transaction 1 updates A and holds its lock. Transaction 2 updates B and holds that one. So far everything is fine.', null, () => { s.show([w[0], w[1]], .1); s.cls([w[0], w[1]], 'on', .1); s.cls(A, 'chip on', .3); s.cls(B, 'chip on', .3); s.w(.8); });
    s.step('Now 1 needs B, and 2 needs A. Each waits for the other. Neither will ever let go, because locks are held until the end of the transaction.', null, () => { s.show(w[2], .1); s.cls(w[2], 'bad', .1); s.cls(T1, 'mbox warn', .3); s.show(w[3], .7); s.cls(w[3], 'bad', .7); s.cls(T2, 'mbox warn', .9); s.txt(foot, 'a circle of waiting', 1); s.w(1.3); });
    s.step('After one second PostgreSQL looks for circles. It finds this one and cancels one transaction with error 40P01.', '40P01', () => { s.count(clk, 0, 1, .9, 0, v => v.toFixed(1) + ' s'); s.cls(T2, 'mbox err', 1.1); s.shake(T2, 1.1); s.fade([w[1], w[3]], 0, .2, 1.3); s.cls(w[2], 'on', 1.4); s.cls(T1, 'mbox ok', 1.6); s.txt(foot, 'deadlock detected: tx 2 cancelled', 1.1); s.w(2); });
    s.step('The cancelled one did nothing wrong. The code waits a moment, a random one, and simply runs it again.', 'time.Sleep', () => { s.fade([w[0], w[2]], 0, .2); s.txt(clk, ''); s.cls([A, B], 'chip'); s.cls(T1, 'mbox'); s.txt(T1.s, 'done'); s.cls(T2, 'mbox on', .4); s.show([w[3], w[1]], .6); s.cls([w[3], w[1]], 'on', .6); s.cls(T2, 'mbox ok', 1.2); s.txt(T2.s, 'done', 1.2); s.txt(foot, 'retry, up to 5 times', .5); s.w(1.5); });
    s.step('Better: avoid the circle. If everybody locks rows in the same order, the second one waits at the first lock and no circle can form.', 'ORDER BY id FOR UPDATE', () => { s.show(od, .1); s.pop(od, .1, 1.05); s.fade([w[3], w[1]], 0, .2); s.cls([T1, T2], 'mbox'); s.txt(T1.s, 'A to B'); s.txt(T2.s, 'B to A'); s.show([w[0], w[3]], .5); s.cls(w[0], 'on', .5); s.cls(w[3], 'warn', .5); s.txt(foot, 'same order, no deadlock', .6); s.w(1); });
  }
};

SC.queue = {
  h: 372, alt: 'Workers take jobs from a table, with and without skipping locked rows',
  params: [{ k: 'w', label: 'Workers', opts: [1, 2, 4], def: 2 }],
  build(s) {
    const W = s.p.w, N = 8, jx = i => 36 + i * 47, wx = k => 200 + (k - (W - 1) / 2) * 94; s.box(6, 34, 388, 62, null, null, 'chan'); s.t(8, 24, 'jobs table, oldest first', 'nm sm', 'start'); s.box(6, 268, 388, 56, 'done', null, 'donebox');
    const j = Array.from({ length: N }, (_, i) => s.item('j' + (i + 1), jx(i), 66, 'ready', 36)), wk = Array.from({ length: W }, (_, k) => s.node(wx(k), 192, 'settings', 'worker ' + (k + 1), null, 'mbox', 86, 62)), foot = s.t(200, 354, '', 'big'), dx = i => 92 + i * 42;
    s.step('E-mails, invoices, webhooks: small jobs, stored as rows. Each worker asks for the oldest job that is ready.', 'ORDER BY run_at', () => { wk.forEach((o, k) => s.pop(o, k * .12, 1.06)); j.forEach((o, i) => s.pop(o, i * .05)); s.w(.9); });
    s.step(W === 1 ? 'With only one worker there is no fight about a job. Try 2 or 4 workers to see the problem.' : 'With a plain `FOR UPDATE` all of them want the same oldest row. One gets the lock, the others stand still behind it.', null, () => { const ws = wk.map((_, k) => { const w = s.wire(`M${wx(k)} 160L${jx(0)} 80`, k ? 'bad' : 'on'); s.hide(w); s.show(w, .1 + k * .15); return w; }); s.cls(j[0], 'val', .2); wk.forEach((o, k) => s.cls(o, k ? 'mbox warn' : 'mbox on', .3 + k * .15)); s.txt(foot, W === 1 ? 'one worker, one job' : `${W} workers, speed of one`, .8); s.fade(ws, 0, .2, 1.5); s.w(1.8); });
    let end = 0;
    s.step(W === 1 ? 'The worker takes one job after another.' : '`SKIP LOCKED` says: if a row is taken, do not wait, take the next free one. Now everybody works on a different job.', 'SKIP LOCKED', () => {
      s.txt(foot, ''); s.cls(j[0], 'ready'); let next = 0, dn = 0; const ev = [], M = 7, take = (k, t) => { if (next >= M) { s.cls(wk[k], 'mbox', t); return; } const i = next++, d = .55 + (i * 3 % 4) * .12; s.cls(j[i], 'val', t); s.cls(wk[k], 'mbox on', t); s.mv(j[i], wx(k), 236, .3, t); ev.push({ t: t + .3 + d, k, i }); };
      wk.forEach((_, k) => take(k, .1 + k * .12)); while (ev.length) { ev.sort((a, b) => a.t - b.t); const { t, k, i } = ev.shift(); s.cls(j[i], 'done', t); s.mv(j[i], dx(dn++), 298, .3, t); end = Math.max(end, t + .3); take(k, t + .1); } s.txt(foot, 'no waiting, no double work', .9); s.w(end + .1);
    });
    s.step('A worker dies in the middle of a job. Its row says "running until 10:05". When that time is over, the job goes back to ready.', 'locked_until', () => { s.cls(j[7], 'val'); s.mv(j[7], wx(0), 236, .4); s.cls(wk[0], 'mbox on', .3); s.cls(wk[0], 'mbox err', .9); s.shake(wk[0], .9); s.mv(j[7], jx(7), 66, .5, 1.6); s.cls(j[7], 'ready', 2); s.txt(foot, 'time is up: back in the queue', 1.7); s.w(2.3); });
    s.step('So a job may run twice. That is normal for every queue, Kafka included. The job itself must be safe to repeat.', null, () => { s.cls(j[7], 'hot'); s.pop(j[7], .1); s.txt(foot, 'at least once: make it idempotent'); s.pop(foot); s.w(.7); });
  }
};

SC.pooling = {
  h: 384, alt: 'Many app requests share a few database connections through PgBouncer',
  params: [{ k: 'c', label: 'Requests', opts: [6, 12, 20], def: 12 }, { k: 'd', label: 'Database connections', opts: [2, 4, 8], def: 4 }],
  build(s) {
    const { c: N, d: D } = s.p, qx = i => 27 + (i % 10) * 38.4, qy = i => 50 + Math.floor(i / 10) * 30, cx = k => 200 + (k - (D - 1) / 2) * (D > 4 ? 46 : 74); s.box(6, 12, 388, 88, 'app requests', null, 'chan'); const nq = s.t(384, 32, '', 'val', 'end');
    const pb = s.box(110, 116, 180, 40, 'PgBouncer', null, 'mbox', { c: 1 }), db = s.box(6, 176, 388, 82, 'PostgreSQL: one process per connection', null, 'chip'), sl = Array.from({ length: D }, (_, k) => { const b = s.box(cx(k) - 17, 210, 34, 34, null, null, 'pbox', { r: 17 }); return b; }), wi = sl.map((_, k) => s.wire(`M200 156C200 176 ${cx(k)} 170 ${cx(k)} 210`)); s.box(6, 270, 388, 84, 'answered', null, 'donebox'); const nd = s.t(384, 290, '0', 'val', 'end'), foot = s.t(200, 372, '', 'big');
    const r = Array.from({ length: N }, (_, i) => s.tok(i + 1, qx(i), qy(i), 'ready', 12)); s.hide(r); let end = 0;
    s.step('In PostgreSQL every connection is a whole process with its own memory. So connections are few and precious.', 'MaxConns = 10', () => { sl.forEach((b, k) => s.pop(b, k * .1)); s.txt(foot, `${D} connections`, .3); s.w(.9); });
    s.step(`${N} requests come in. Directly, they would need ${N} connections. PgBouncer stands in between and keeps only ${D} open.`, null, () => { s.txt(foot, ''); r.forEach((o, i) => { s.fade(o, 1, .12, i * .04); s.txt(nq, i + 1, i * .04); }); s.pop(pb, .8, 1.06); s.w(1.2); });
    s.step('Transaction mode: a request borrows a connection for one transaction, and gives it back at `COMMIT`. The next one is already waiting.', null, () => {
      let next = 0, dn = 0, left = N; const ev = [], take = (k, t) => { if (next >= N) return; const i = next++, d = .45 + (i * 7 % 5) * .1; s.txt(nq, --left, t); s.via(r[i], [[200, 136], [cx(k), 227]], .18, t); s.cls(r[i], 'run', t + .25); s.cls(sl[k], 'pbox on', t + .3); s.cls(wi[k], 'on', t + .15); s.cls(wi[k], '', t + .45); ev.push({ t: t + .36 + d, k, i }); };
      sl.forEach((_, k) => take(k, k * .14)); while (ev.length) { ev.sort((a, b) => a.t - b.t); const { t, k, i } = ev.shift(); s.mv(r[i], qx(dn), qy(dn) + 258, .3, t); s.cls(r[i], 'done', t); s.txt(nd, ++dn, t + .25); s.cls(sl[k], 'pbox', t); end = Math.max(end, t + .3); take(k, t + .05); } s.w(end + .1);
    });
    s.step(D === 8 ? 'More connections finish this small batch sooner. But a real server has a fixed number of cores, and beyond that they only fight for them.' : `All ${N} answered with ${D} connections. Waiting a moment at the door is cheaper than crowding the kitchen.`, null, () => { s.txt(foot, `${N} requests, ${D} connections`); s.pop(foot); s.w(.6); });
    s.step('Measured with 350 clients on 2 cores: 10,206 queries per second direct, 19,909 through a pool of 8.', null, () => { s.txt(foot, 'almost twice as fast, with 8 instead of 350'); s.pop(sl, .2); s.w(.8); });
  }
};

SC.partition = {
  h: 372, alt: 'A bookings table split by month; a query reads one part, an old part is dropped',
  build(s) {
    const M = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], X = i => 8 + i * 65, P = M.map((m, i) => { const b = s.box(X(i), 122, 59, 112, null, null, 'chip', { r: 8 }), t = s.t(0, -38, m, 'nm sm', 'middle', b.g), f = s.over(s.bar(X(i) + 10, 180, 39, 8, 'mut')); const g = [0, 1, 2].map(k => { const o = s.bar(X(i) + 10, 172 + k * 18, i === 5 ? 20 : 39, 9, 'mut'); return o; }); f.v.o = 0; return { b, t, g }; });
    const top = s.box(110, 14, 180, 44, 'bookings', 'partitioned by month', 'pbox', { c: 1 }), w = M.map((_, i) => s.wire(`M200 58C200 92 ${X(i) + 29} 88 ${X(i) + 29} 122`)), foot = s.t(200, 336, '', 'big'), sub = s.t(200, 270, '', 'mono'), f2 = s.t(200, 358, '', 'lb');
    s.step('To your code, `bookings` is still one table. Underneath it is one smaller table per month.', 'PARTITION BY RANGE', () => { w.forEach((o, i) => s.cls(o, 'ready', i * .08)); P.forEach((p, i) => s.pop(p.b, i * .08, 1.05)); s.w(.9); });
    s.step('A new booking is sent to the right part by its date. Only the December indexes are touched, and they fit into memory.', '2026_12', () => { s.cls(w, ''); [0, .5, 1].forEach((t, k) => { s.pkt([200, 40], [X(5) + 29, 130], '24 Dec', 'val', .45, t); s.wd(P[5].g[k], 32, .2, t + .5); s.cls(P[5].g[k], 'run', t + .5); }); s.cls(P[5].b, 'chip on', .4); s.txt(foot, 'writes stay in one small part', .8); s.w(1.8); });
    s.step('A question with a date range opens only the parts that can match. The others are not even looked at. This is called pruning.', "created_at >= '2026-12-01'", () => { s.txt(sub, "WHERE created_at >= '2026-12-01'"); P.forEach((p, i) => { if (i < 5) s.fade([p.b, ...p.g], .25, .3, .2); }); s.cls(w[5], 'on', .3); s.txt(foot, '1 of 6 parts is read', .5); s.w(1); });
    s.step('Forget the date, and every part has to be searched. With 24 parts, a tiny index lookup became 101 page reads instead of 13.', null, () => { s.txt(sub, 'WHERE hotel_id = 77'); P.forEach((p, i) => { s.fade([p.b, ...p.g], 1, .2, i * .08); s.cls(p.b, 'chip warn', i * .08); s.cls(w[i], 'warn', i * .08); }); s.txt(foot, 'no key in the query, no gain', .5); s.w(1.1); });
    s.step('The best part is the goodbye. Deleting one old month row by row: 1,018 ms, 455 MB of log, and work for vacuum.', null, () => { s.cls(w, ''); P.forEach(p => s.cls(p.b, 'chip')); s.txt(sub, 'DELETE ... 212,571 rows'); P[0].g.forEach((g, k) => { s.cls(g, 'err', .2 + k * .3); s.wd(g, 0, .4, .4 + k * .4); }); s.txt(foot, '1,018 ms and 455 MB of log', 1); s.w(1.8); });
    s.step('Dropping the partition: 13 milliseconds. PostgreSQL just throws the file away.', 'DROP TABLE', () => { s.txt(sub, 'DROP TABLE bookings_2026_07'); s.mv(P[0].b, null, 300, .5, .1); s.fade([P[0].b, w[0]], 0, .4, .2); s.txt(foot, '13 ms and 0.1 MB of log', .4); s.pop(foot, .4); s.txt(f2, 'measured on 5 million bookings, 24 partitions', .4); s.w(.9); });
  }
};

SC.replicas = {
  h: 376, alt: 'A write goes to the primary, a read from a late replica returns the old value, then the read waits for the right position',
  build(s) {
    const app = s.node(200, 44, 'server', 'app', null, 'mbox', 84, 62), pr = s.node(84, 158, 'database', 'primary', 'Hotel 1', 'pbox', 116, 84), rp = s.node(316, 158, 'database', 'replica', 'Hotel 1', 'chan', 116, 84); const ww = s.wire('M170 75L108 114'), wr = s.wire('M230 75L292 114'), st = s.wire('M142 158H258', 'pipe'); const foot = s.t(200, 352, '', 'big'); s.t(200, 144, 'WAL', 'lb');
    s.t(8, 248, 'log', 'lb', 'start'); const bp = s.bar(60, 240, 200, 9, 'run', 332), br = s.bar(60, 270, 200, 9, 'ready', 332); s.t(52, 249, '', 'lb', 'end'); const lp = s.t(8, 249, '', 'lb', 'start'); s.t(8, 279, 'replica', 'lb', 'start'); const mk1 = s.wire('M312 230V288', 'warn'), ml = s.t(312, 306, 'position 9D30', 'mono'); s.hide([mk1, ml]);
    s.step('One primary takes all writes. It streams its log to a replica, which repeats every change. Reads can go to the replica.', 'pg_stat_replication', () => { [0, .4, .8].forEach(t => s.pkt([148, 158], [252, 158], '', 'val', .4, t)); s.cls(st, 'pipe'); s.pop(rp, .9, 1.05); s.w(1.5); });
    s.step('A manager renames her hotel. The primary commits and answers "saved". The log entry is on its way to the replica.', 'UPDATE hotels', () => { s.cls(ww, 'on'); s.pkt([170, 75], [108, 130], 'rename', 'val', .5, .1); s.txt(pr.s, 'Hotel One', .7); s.cls(pr, 'pbox ok', .7); s.wd(bp, 252, .3, .7); s.pkt([108, 114], [180, 70], 'saved', 'done', .4, 1); s.w(1.7); });
    s.step('The page reloads and reads from the replica, a few milliseconds too early. She sees the old name and calls support.', null, () => { s.cls(ww, ''); s.cls(wr, 'on'); s.pkt([292, 126], [230, 72], 'Hotel 1', 'hot', .6, .3); s.cls(rp, 'chan warn', .3); s.shake(app, 1); s.txt(foot, '"your site lost my change"', 1); s.w(1.4); });
    s.step('Fix: remember the log position of your own write. PostgreSQL calls it LSN. Keep it in the session or in a cookie.', 'pg_current_wal_insert_lsn', () => { s.cls(wr, ''); s.show([mk1, ml], .1); s.pkt([108, 126], [190, 62], '9D30', 'val', .6, .2); s.txt(app.t, 'app: 9D30', .9); s.pop(app, .9, 1.05); s.txt(foot, 'the position is a receipt', .6); s.w(1.2); });
    s.step('The next read carries that position. The replica waits until it has replayed that far, and only then answers.', 'WAIT FOR LSN', () => { s.cls(wr, 'on'); s.pkt([230, 72], [292, 126], 'wait 9D30', 'ready', .5, .1); [0, 1, 2].forEach(i => s.pkt([148, 158], [252, 158], '', 'val', .3, .4 + i * .25)); s.wd(br, 252, .7, .6); s.txt(rp.s, 'Hotel One', 1.3); s.cls(rp, 'chan ok', 1.3); s.pkt([292, 126], [230, 72], 'Hotel One', 'done', .5, 1.5); s.txt(foot, 'read your own writes', 1.5); s.w(2.2); });
    s.step('If it takes too long, fall back to the primary. And everybody else keeps reading from the replica without waiting at all.', 'TIMEOUT', () => { s.fade([mk1, ml], 0, .2); s.txt(foot, 'only the writer waits'); s.pop(foot); s.w(.7); });
  }
};

SC.sharding = {
  h: 384, alt: 'Tenants map to twelve logical shards, which move from three to six machines',
  build(s) {
    const lx = i => 27 + (i % 12) * 31.4, foot = s.t(200, 362, '', 'big'); s.t(8, 22, 'tenants (travel agencies)', 'nm sm', 'start'); s.t(8, 104, '12 logical shards: fixed forever', 'nm sm', 'start');
    const T = [['a', 7], ['b', 2], ['c', 10], ['d', 2], ['e', 5]].map(([n, k], i) => ({ o: s.tok(n, 60 + i * 70, 52, 'vio', 15), k })), L = Array.from({ length: 12 }, (_, i) => s.item(i, lx(i), 130, 'ready', 27));
    const mc = (n, k) => { const b = s.box(8 + k * 131, 188 + (n === 6 && k > 2 ? 0 : 0), 122, 126, 'machine ' + (k + 1), null, 'chip'); return b; }, M3 = [0, 1, 2].map(k => mc(3, k)); const M6 = [0, 1, 2, 3, 4, 5].map(k => { const b = s.box(8 + (k % 3) * 131, 176 + Math.floor(k / 3) * 82, 122, 72, 'machine ' + (k + 1), null, k > 2 ? 'chip on' : 'chip'); s.hide(b); return b; });
    s.step('One primary can no longer take all the writes. So the data is split, and `tenant_id` decides: one agency, one place.', 'func shardFor', () => { T.forEach((t, i) => s.pop(t.o, i * .1)); s.w(.8); });
    s.step('A hash turns each tenant into a number. That number picks a logical shard, which is only a small schema, not a machine.', 'Sum32() % logicalShards', () => { T.forEach((t, i) => { s.pkt([60 + i * 70, 52], [lx(t.k), 130], '', 'val', .5, i * .2); s.cls(L[t.k], 'val', .5 + i * .2); s.pop(L[t.k], .5 + i * .2); }); s.txt(foot, 'tenants b and d share shard 2', 1.4); s.w(1.9); });
    s.step('Logical shards are then placed on real machines. Three machines get four shards each.', 'machineOf', () => { s.txt(foot, ''); L.forEach((o, i) => { const k = Math.floor(i / 4), q = i % 4; s.mv(o, 48 + k * 131 + (q % 2) * 42, 242 + Math.floor(q / 2) * 38, .6, i * .05); }); s.w(1.4); });
    s.step('Growth: add three machines. No tenant is hashed again. Whole logical shards move, copied by logical replication while users keep working.', '96 machines', () => { s.fade(M3, 0, .3); s.show(M6, .2); L.forEach((o, i) => { const m = Math.floor(i / 2), moved = m !== Math.floor(i / 4); s.mv(o, 48 + (m % 3) * 131 + (i % 2) * 40, 224 + Math.floor(m / 3) * 82, .7, .4 + i * .05); if (moved) s.cls(o, 'hot', .4); s.cls(o, 'ready', 1.8); }); s.txt(foot, 'the number of shards never changed', 1.4); s.w(2); });
    s.step('A question about one agency goes to one machine: fast, with joins and transactions. A question about all agencies must ask everyone.', null, () => { s.cls(M6[1], 'chip ok', .1); s.cls(L[2], 'val', .1); s.pop(L[2], .1); M6.forEach((m, i) => s.cls(m, 'chip warn', 1 + i * .06)); s.txt(foot, 'good key: most queries need one shard', .3); s.w(1.6); });
  }
};

SC.outbox = {
  h: 372, alt: 'Writing to the database and Kafka separately loses an event, an outbox table does not',
  build(s) {
    const app = s.node(56, 110, 'server', 'booking api', null, 'mbox', 96, 66), db = s.box(158, 40, 124, 156, 'PostgreSQL', null, 'chip'), kf = s.node(342, 62, 'list-ordered', 'Kafka', null, 'chan', 92, 66), ml = s.node(342, 250, 'mail', 'e-mail', null, 'pbox', 92, 66); const bk = s.box(168, 74, 104, 46, 'bookings', '0 rows', 'pbox', { r: 8 }), ob = s.box(168, 136, 104, 46, 'outbox', '0 rows', 'pbox on', { r: 8 }), cdc = s.node(220, 268, 'refresh-cw', 'Debezium', 'reads the WAL', 'mbox', 120, 78);
    const w1 = s.wire('M104 100H164'), w2 = s.wire('M56 76C60 16 220 4 296 40'), w3 = s.wire('M342 96V216'), w4 = s.wire('M220 196V228'), w5 = s.wire('M276 230C288 190 300 150 320 98'); s.hide([ob, cdc, w4, w5]); const foot = s.t(200, 352, '', 'big');
    s.step('A booking has to do two things: save a row, and tell Kafka so that the e-mail goes out.', 'BEGIN', () => { s.cls(w1, 'on', .2); s.cls(w2, 'on', .5); s.pop(bk, .3, 1.05); s.pop(kf, .6, 1.05); s.w(1); });
    s.step('The row is committed. Then the pod is killed by a deployment, one millisecond before the message is sent.', null, () => { s.cls(w2, ''); s.pkt([104, 110], [200, 98], 'row', 'val', .5, .1); s.txt(bk.s, '1 row', .7); s.cls(bk, 'pbox ok', .7); s.cls(app, 'mbox err', 1); s.shake(app, 1); s.cls(w2, 'bad', 1.1); s.txt(foot, 'guest is booked, nobody was told', 1.2); s.w(1.6); });
    s.step('Sending first is no better: then a message can exist for a booking that was rolled back. Two systems, no common transaction.', null, () => { s.cls(app, 'mbox'); s.txt(bk.s, 'rolled back', .5); s.cls(bk, 'pbox err', .5); s.pkt([80, 76], [320, 50], 'event', 'hot', .7, 0); s.cls(ml, 'pbox err', 1); s.txt(foot, 'the dual write problem', .8); s.w(1.4); });
    s.step('The way out: write the message into a table, in the same transaction. Now both exist or neither does.', 'BEGIN;', () => { s.fade(w2, 0, .2); s.cls([bk, ml], 'pbox'); s.txt(bk.s, '0 rows'); s.show(ob, .1); s.pkt([104, 110], [200, 98], 'row', 'val', .5, .4); s.pkt([104, 110], [200, 160], 'event', 'val', .5, .4); s.txt(bk.s, '1 row', 1); s.txt(ob.s, '1 row', 1); s.cls(bk, 'pbox ok', 1); s.pop(ob, 1, 1.05); s.txt(foot, 'one commit for both', 1); s.w(1.4); });
    s.step('A separate process reads the outbox from the log and sends it to Kafka. If it crashes, it continues at its last position.', 'Debezium', () => { s.show([cdc, w4, w5], .1); s.cls([w4, w5], 'on', .3); s.flow([[220, 160], [220, 262], [290, 180], [342, 70]], 'event', 'val', .4, .5); s.cls(kf, 'chan ok', 1.8); s.cls(w3, 'on', 1.9); s.pkt([342, 96], [342, 236], 'mail', 'done', .5, 1.9); s.cls(ml, 'pbox ok', 2.4); s.txt(foot, 'never lost', 1.9); s.w(2.6); });
    s.step('After a crash it may send the last message again. So the promise is "at least once", and the consumer has to recognise repeats.', null, () => { s.flow([[220, 262], [290, 180], [342, 70]], 'event', 'hot', .4, .1); s.txt(foot, 'at least once: consumers dedupe by id', .5); s.pop(ml, 1.1, 1.05); s.w(1.4); });
  }
};

SC.idempotent = {
  h: 360, alt: 'A payment provider sends the same event twice and a late event out of order',
  build(s) {
    const gw = s.node(54, 90, 'credit-card', 'gateway', null, 'chan', 92, 70), api = s.node(200, 90, 'server', 'api', null, 'mbox', 84, 70), ev = s.box(268, 30, 124, 120, 'seen events', null, 'pbox'), bk = s.box(268, 192, 124, 78, 'booking 7', null, 'pbox'), st = s.t(330, 246, 'pending', 'mono'); s.wire('M100 90H158'); s.wire('M242 90H268'); s.wire('M330 150V192'); const foot = s.t(200, 334, '', 'big'), rw = [0, 1].map(i => { const o = s.item(['evt_9', 'evt_8'][i], 330, 78 + i * 34, 'val', 92); s.hide(o); return o; }), an = s.t(54, 150, '', 'val');
    s.step('A payment gateway calls your webhook: event 9, booking 7 is paid.', "'evt_9'", () => { s.flow([[54, 90], [200, 90]], 'evt_9', 'ready', .6, .1); s.pop(api, .7, 1.05); s.w(1); });
    s.step('Insert the event id first. It is the primary key, so this can work only once. In the same transaction the booking is confirmed.', ['INSERT INTO payment_events', "SET status = 'confirmed'"], () => { s.show(rw[0], .1); s.pop(rw[0], .1); s.pkt([330, 90], [330, 220], 'paid', 'val', .5, .5); s.txt(st, 'confirmed', 1.1); s.cls(bk, 'pbox ok', 1.1); s.w(1.4); });
    s.step('Your "200 OK" gets lost on the way. The gateway cannot know that you are done, so it calls again. Every gateway does this.', null, () => { s.pkt([170, 100], [110, 100], '200', 'done', .4, .1); s.cls(gw, 'chan warn', .6); s.txt(an, 'timeout', .6); s.flow([[54, 90], [200, 90]], 'evt_9', 'hot', .6, 1); s.w(1.8); });
    s.step('The insert hits the primary key and does nothing: 0 rows. The code sees that, skips the rest, and answers 200.', 'DO NOTHING', () => { s.cls(rw[0], 'hot', .1); s.shake(rw[0], .1); s.txt(foot, '0 rows inserted: seen before', .3); s.cls(rw[0], 'val', .8); s.pkt([170, 100], [100, 100], '200', 'done', .5, .7); s.cls(gw, 'chan', 1.2); s.txt(an, '', 1.2); s.w(1.5); });
    s.step('Now an old event arrives late: "payment started". It is new, so it is stored. But the booking must not go backwards.', "AND status = 'pending'", () => { s.txt(foot, ''); s.flow([[54, 90], [200, 90]], 'evt_8', 'ready', .5, .1); s.show(rw[1], .8); s.pkt([330, 124], [330, 220], 'started', 'hot', .5, 1); s.shake(bk, 1.6); s.cls(bk, 'pbox ok', 1.6); s.txt(foot, 'state only moves forward', 1.6); s.w(2); });
  }
};

SC.pagination = {
  h: 340, alt: 'OFFSET walks over all skipped rows, a cursor jumps to the right place',
  build(s) {
    const x = i => 20 + i * 18.4, bars = y => Array.from({ length: 20 }, (_, i) => { const b = s.box(x(i) - 7, y - 20, 14, 40, null, null, 'chip', { r: 4 }); return b; }), A = bars(76), B = bars(196), fa = s.t(392, 34, '', 'val', 'end'), fb = s.t(392, 154, '', 'val', 'end'), foot = s.t(200, 312, '', 'big'); s.t(8, 34, 'OFFSET 16 LIMIT 3', 'mono', 'start'); s.t(8, 154, 'WHERE id < last LIMIT 3', 'mono', 'start'); s.t(8, 114, 'newest', 'lb', 'start'); s.t(392, 114, 'oldest', 'lb', 'end');
    const wk = s.tok('', x(0), 76, 'block', 7), jp = s.tok('', x(0), 196, 'run', 7); s.hide([wk, jp]);
    s.step('A list of bookings, newest first. Somebody opens a page far down in the list.', 'LIMIT 20 OFFSET', () => { [16, 17, 18].forEach(i => { s.cls([A[i], B[i]], 'chip on', .2); }); s.w(.7); });
    s.step('`OFFSET` cannot jump. PostgreSQL walks over every skipped row, one by one, and throws it away.', 'OFFSET 1000000', () => { s.show(wk, 0, .1); s.mv(wk, x(18), 76, 2, .1, v => v); for (let i = 0; i < 16; i++) s.cls(A[i], 'chip err', .1 + i * .111); s.count(fa, 0, 19, 2, .1, v => Math.round(v) + ' read'); s.txt(foot, '16 rows read for nothing', 1.9); s.w(2.3); });
    s.step('With a cursor we remember the last id of the page before. The index leads straight to that place.', 'WHERE id < 4000001', () => { s.show(jp, 0, .1); s.via(jp, [[x(8), 150], [x(16), 196]], .3, .1); s.mv(jp, x(18), 196, .4, .8); s.count(fb, 0, 3, .4, .8, v => Math.round(v) + ' read'); s.txt(foot, '3 rows read, 3 rows used', 1.2); s.w(1.4); });
    s.step('On the real table, one million rows down: 101 ms and 15,042 pages, against 0.03 ms and 4 pages.', ['15,042 pages', '4 pages'], () => { s.txt(fa, '101 ms'); s.txt(fb, '0.03 ms'); s.pop([fa, fb]); s.txt(foot, 'same page, same rows'); s.w(.6); });
    s.step('There is a second problem. While the user reads page 1, a new booking comes in. Every row moves one place, and page 2 repeats a row.', null, () => { s.fade(wk, 0, .2); s.cls(A, 'chip'); [0, 1, 2].forEach(i => s.cls(A[i], 'chip on', .2)); const n = s.box(x(0) - 7, 56, 14, 40, null, null, 'chip ok', { r: 4 }); s.hide(n); A.forEach((b, i) => { if (i < 19) s.mv(b, x(i + 1), 76, .5, .8); else s.fade(b, 0, .3, .8); }); s.show(n, 1); s.cls(A[2], 'chip err', 1.5); s.pop(A[2], 1.5); s.txt(foot, 'the last row of page 1 shows up again', 1.5); s.txt(fa, '', .1); s.w(1.9); });
  }
};

SC.migration = {
  h: 372, alt: 'An ALTER TABLE waits for a long query, and all other queries wait behind it',
  build(s) {
    const tb = s.node(330, 90, 'table-2', 'users', null, 'pbox', 100, 78), foot = s.t(200, 350, '', 'big'), clk = s.t(330, 158, '', 'val'); s.box(8, 34, 250, 112, null, null, 'chan'); s.t(18, 54, 'lock queue: first come, first served', 'lb', 'start'); s.wire('M258 90H280'); s.box(8, 200, 384, 108, null, null, 'donebox'); s.t(18, 220, 'answered', 'lb', 'start'); const q = i => 224 - i * 50;
    const rep = s.item('report', 330, 40, 'vio', 66), alt = s.item('ALTER', 0, 90, 'hot', 58), sel = Array.from({ length: 8 }, (_, i) => { const o = s.tok('s' + (i + 1), -20, 90, 'ready', 14); return o; }); s.hide([rep, alt, ...sel]); const dn = i => [40 + i * 45, 262];
    s.step('A report reads `users`. It takes minutes. That does not hurt anybody: reading and reading go together.', null, () => { s.show(rep, .1); s.pop(rep, .1); [0, 1].forEach(i => { s.show(sel[i], .2 + i * .3, .1); s.mv(sel[i], 300, 90, .4, .2 + i * .3); s.cls(sel[i], 'done', .7 + i * .3); s.mv(sel[i], ...dn(i), .4, .7 + i * .3); }); s.w(1.6); });
    s.step('Now a deployment adds a column. That takes a millisecond of work, but it needs the table for itself for that moment. So it waits.', 'ADD COLUMN phone', () => { s.show(alt, .1, .1); s.mv(alt, q(0), 90, .6, .1); s.cls(tb, 'pbox warn', .7); s.txt(foot, 'waits for the report', .7); s.w(1.1); });
    s.step('Here comes the outage: every new query lines up behind the `ALTER`. A lookup by primary key took 3 seconds in our test.', null, () => { [2, 3, 4].forEach((i, k) => { s.show(sel[i], .1 + k * .25, .1); s.mv(sel[i], q(k + 1), 90, .5, .1 + k * .25); s.cls(sel[i], 'err', 1 + k * .1); }); s.count(clk, 0, 3, 1.4, .2, v => v.toFixed(1) + ' s'); s.cls(tb, 'pbox err', .9); s.txt(foot, 'the whole site stands still', 1); s.w(1.8); });
    s.step('With `lock_timeout` the `ALTER` gives up after two seconds and steps out of the line. The queries pass at once.', "lock_timeout = '2s'", () => { s.cls(alt, 'err', .1); s.shake(alt, .1); s.mv(alt, q(0), 172, .4, .6); [2, 3, 4].forEach((i, k) => { s.cls(sel[i], 'ready', .7); s.mv(sel[i], 300, 90, .3, .8 + k * .2); s.cls(sel[i], 'done', 1.1 + k * .2); s.mv(sel[i], ...dn(i), .4, 1.1 + k * .2); }); s.cls(tb, 'pbox', .8); s.txt(clk, '', .6); s.txt(foot, 'the migration fails, the site lives', .9); s.w(2); });
    s.step('The script tries again a little later. The report is finished, the lock is free, and the column is there in a millisecond.', 'ADD COLUMN phone', () => { s.fade(rep, 0, .3); s.cls(alt, 'hot', .4); s.via(alt, [[q(0), 90], [330, 90]], .4, .5); s.cls(tb, 'pbox ok', 1.3); s.fade(alt, 0, .2, 1.4); s.txt(tb.t, '+ phone', 1.4); s.txt(foot, 'short lock, retry, done', 1.4); s.w(1.8); });
  }
};

SC.window = {
  h: 372, alt: 'Five rows collapse into two with GROUP BY, and stay five with a window function',
  build(s) {
    const D = [['Goa', 'Palm', 50], ['Goa', 'Reef', 30], ['Goa', 'Surf', 20], ['Delhi', 'Fort', 40], ['Delhi', 'Lotus', 10]], y = i => 62 + i * 38 + (i > 2 ? 14 : 0), c = i => i < 3 ? 'ready' : 'vio', foot = s.t(200, 350, '', 'big'); ['city', 'hotel', 'amount'].forEach((t, i) => s.t([46, 118, 188][i], 32, t, 'lb')); const h1 = s.t(268, 32, '', 'lb'), h2 = s.t(350, 32, '', 'lb');
    const R = D.map((r, i) => [s.item(r[0], 46, y(i), c(i), 60), s.item(r[1], 118, y(i), 'idle', 64), s.item(r[2], 188, y(i), 'val', 50)]), G = [[300, 100, 'Goa 100', 'ready'], [300, 212, 'Delhi 50', 'vio']].map(([x, yy, t, k]) => { const o = s.item(t, x, yy, k, 96); s.hide(o); return o; }), fr = [s.box(8, 40, 384, 120, null, null, 'room', { r: 10 }), s.box(8, 168, 384, 82, null, null, 'room', { r: 10 })]; s.hide(fr); const tot = D.map((_, i) => { const o = s.t(268, y(i) + 5, i < 3 ? '100' : '50', 'val'); s.hide(o); return o; }), pos = D.map((_, i) => { const o = s.tok([1, 2, 3, 1, 2][i], 350, y(i), 'run', 13); s.hide(o); return o; });
    s.step('Sales of five hotels in two cities.', 'FROM sales', () => { R.forEach((r, i) => s.pop(r, i * .08, 1.08)); s.w(.8); });
    s.step('`GROUP BY` answers "how much per city?". Three rows melt into one. The single hotels are gone.', 'GROUP BY city', () => { D.forEach((r, i) => s.pkt([188, y(i)], [300, i < 3 ? 100 : 212], r[2], 'val', .6, i * .1)); s.show(G, .8); s.pop(G, .8); s.txt(foot, '5 rows in, 2 rows out', .9); s.w(1.3); });
    s.step('A window function asks the same thing but keeps every row. `PARTITION BY` draws a frame around each city.', 'PARTITION BY city', () => { s.fade(G, 0, .2); s.show(fr, .2); s.txt(foot, ''); s.w(.8); });
    s.step('Each row may look at all rows in its frame. So every hotel can stand next to the total of its city.', 'sum(amount) OVER', () => { s.txt(h1, 'city_total'); tot.forEach((o, i) => { s.show(o, .1 + i * .15); s.pop(o, .1 + i * .15); }); s.txt(foot, '5 rows in, 5 rows out', .6); s.w(1.2); });
    s.step('Add `ORDER BY` inside the window, and rows get a position. "Top 3 per city" is now just `WHERE pos <= 3` one level outside.', 'rank()', () => { s.txt(h2, 'pos'); pos.forEach((o, i) => { s.show(o, .1 + i * .15); s.pop(o, .1 + i * .15); }); s.txt(foot, 'top N per group, solved', .8); s.w(1.2); });
  }
};

SC.islands = {
  h: 360, alt: 'Login days minus their row number give the same date for days in a row',
  build(s) {
    const D = [1, 2, 3, 6, 7, 10], x = d => 28 + (d - 1) * 38, X = i => 60 + i * 58, foot = s.t(200, 338, '', 'big'); s.t(8, 22, 'logins in December', 'nm sm', 'start'); const sl = s.slots(x(1), 60, 10, 38, 30, 30, 'round'); for (let d = 1; d <= 10; d++) s.t(x(d), 94, d, 'lb');
    const T = D.map(d => s.tok(d, x(d), 60, 'ready', 14)), lb = [['day', 134], ['row', 182], ['minus', 230]].map(([t, y]) => { const o = s.t(8, y + 5, t, 'lb', 'start'); s.hide(o); return o; }), rn = D.map((_, i) => { const o = s.t(X(i) + 14, 187, '− ' + (i + 1), 'mono'); s.hide(o); return o; }), rs = D.map((d, i) => { const v = d - i - 1; const o = s.item(v ? 'Dec ' + v : 'Nov 30', X(i) + 14, 230, ['val', 'vio', 'hot'][v === 0 ? 0 : v === 2 ? 1 : 2], 54); s.hide(o); return o; });
    const cp = D.map((d, i) => { const o = s.tok(d, x(d), 60, 'ready', 14); s.hide(o); return o; });
    s.step('A classic question: what is the longest run of days in a row? We can see it. How does SQL see it?', 'FROM logins', () => { T.forEach((o, i) => s.pop(o, i * .1)); s.w(.9); });
    s.step('Put the days in a line and number them: 1, 2, 3, and so on.', 'row_number()', () => { s.show(lb.slice(0, 2), .2); cp.forEach((o, i) => { s.show(o, 0, .1); s.mv(o, X(i) + 14, 134, .5, i * .08); s.show(rn[i], .6 + i * .1); }); s.w(1.4); });
    s.step('Now subtract. As long as the days follow each other, day and number grow together, so the result stays the same.', 'day -', () => { s.show(lb[2], .1); rs.forEach((o, i) => { s.show(o, .15 + i * .18); s.pop(o, .15 + i * .18); }); s.txt(foot, '1−1, 2−2, 3−3: always the same', .8); s.w(1.6); });
    s.step('After a gap the day jumps but the number does not. The result changes. Same result means same island.', 'AS island', () => { cp.forEach((o, i) => s.cls(o, ['run', 'run', 'run', 'vio', 'vio', 'block'][i], i * .08)); T.forEach((o, i) => s.cls(o, ['run', 'run', 'run', 'vio', 'vio', 'block'][i], i * .08)); s.txt(foot, 'three islands'); s.w(.9); });
    const bx = [[X(1) + 14, 170, '3 days'], [X(3) + 43, 112, '2 days'], [X(5) + 14, 54, '1 day']].map(([c, w, t], i) => { const b = s.box(c - w / 2, 260, w, 36, t, null, i ? 'pbox' : 'pbox on', { c: 1, r: 8 }); s.hide(b); return b; });
    s.step('Group by that value and count. The longest island is 1 to 3 December.', 'GROUP BY user_id, island', () => { bx.forEach((b, i) => s.show(b, .1 + i * .2)); s.pop(bx[0], .8, 1.06); s.txt(foot, 'longest streak: 3 days', .8); s.w(1.2); });
  }
};

const L2 = (s, x, y, a, b, an = 'middle') => { s.t(x, y, a, 'lb', an); if (b) s.t(x, y + 16, b, 'lb', an); };

DG.bigpicture = { h: 440, alt: 'Map: app, pooler, PostgreSQL with memory and disk, replicas and Kafka, with the part of the guide that explains each',
  draw(s) {
    s.node(70, 50, 'smartphone', 'guest', null, 'chan', 92, 64); s.node(200, 50, 'server', 'booking api', null, 'mbox', 100, 64); s.arrow('M116 50H146'); s.arrow('M200 82V108'); s.box(122, 112, 156, 42, 'connection pool', 'Part 5', 'mbox', { c: 1 }); s.arrow('M200 154V178');
    s.box(62, 182, 276, 156, 'PostgreSQL primary', null, 'pbox on'); const c = (x, y, t, b) => s.box(x, y, 122, 40, t, b, 'chan', { c: 1, r: 8 }); c(72, 214, 'tables', 'Parts 1 and 2'); c(206, 214, 'indexes, plans', 'Part 3'); c(72, 262, 'locks, versions', 'Part 4'); c(206, 262, 'partitions', 'Part 5'); s.box(72, 308, 256, 24, 'write-ahead log', null, 'chip', { c: 1, r: 8 });
    s.arrow('M120 332V364'); s.arrow('M280 332V364'); s.node(110, 403, 'database', 'replicas', 'Part 5', 'chan', 116, 70); s.node(290, 403, 'list-ordered', 'events, Kafka', 'Part 6', 'chan', 126, 70);
    L2(s, 344, 46, 'Part 7:', 'interview'); s.t(200, 356, 'the log feeds all', 'lb');
  } };

DG.pages = { h: 262, alt: 'A register book with numbered pages and numbered lines, compared to file, page and slot',
  draw(s) {
    s.t(100, 24, 'hotel register', 'nm sm'); s.t(300, 24, 'PostgreSQL', 'nm sm'); [['the book', 'table file'], ['page 212', 'page, 8 kB'], ['line 14 on it', 'slot'], ['"page 212, line 14"', 'ctid (212,14)'], ['page on your desk', 'page in memory']].forEach(([a, b], i) => { const y = 40 + i * 40; s.box(8, y, 180, 32, a, null, 'chip', { c: 1, r: 8 }); s.arrow(`M190 ${y + 16}H208`); s.box(212, y, 180, 32, b, null, i === 3 ? 'chan on' : 'chan', { c: 1, r: 8 }); }); s.t(200, 254, 'you always fetch the whole page', 'nm sm');
  } };

DG.mvcc = { h: 270, alt: 'With locks readers wait for writers, with versions they do not',
  draw(s) {
    s.t(8, 22, 'one copy, protected by locks', 'nm sm', 'start'); s.tok('W', 40, 58, 'run', 16); s.arrow('M60 58H116'); s.box(120, 36, 90, 44, '₹4,500', null, 'pbox warn', { c: 1 }); s.wire('M214 58H286', 'bad'); s.tok('R', 308, 58, 'block', 16); s.t(360, 62, 'waits', 'lb');
    s.t(8, 124, 'many versions (MVCC)', 'nm sm', 'start'); s.tok('W', 40, 196, 'run', 16); s.arrow('M60 196H116', 'ar on'); s.box(120, 174, 90, 44, '₹4,500', 'new', 'pbox on', { c: 1 }); s.box(120, 134, 90, 36, '₹4,000', null, 'pbox', { c: 1 }); s.arrow('M286 152H214'); s.tok('R1', 308, 152, 'done', 16); s.arrow('M286 196H214'); s.tok('R2', 308, 196, 'done', 16); s.t(360, 156, 'older', 'lb'); s.t(360, 200, 'newer', 'lb'); s.t(200, 256, 'the price: old versions must be cleaned up', 'nm sm');
  } };

DG.wal = { h: 268, alt: 'Four settings of commit safety from fast to safe',
  draw(s) {
    s.t(8, 22, 'when does COMMIT say "ok"?', 'nm sm', 'start'); [['off', 'log still in memory', 'may lose the last moment', 'block'], ['on', 'log on this disk', 'the default, no replica needed', 'run'], ['on + sync replica', 'log on two disks', 'survives losing the machine', 'done'], ['remote_apply', 'replica has applied it', 'replica reads are fresh', 'vio']].forEach(([a, b, c, k], i) => { const y = 36 + i * 50; s.box(8, y, 384, 44, null, null, 'pbox', { r: 8 }); s.tok(i + 1, 32, y + 22, k, 13); s.t(54, y + 19, a, 'mono', 'start'); s.t(54, y + 36, b, 'lb', 'start'); s.t(384, y + 36, c, 'lb', 'end'); }); s.arrow('M20 254H380'); s.t(200, 248, 'slower commit, safer data', 'lb');
  } };

DG.vacuum = { h: 284, alt: 'A long transaction blocks cleaning; the threshold formula for a small and a large table',
  draw(s) {
    s.t(8, 22, 'autovacuum starts when dead rows reach', 'nm sm', 'start'); s.box(8, 34, 384, 40, '50 + 20% of the table', null, 'chan', { c: 1 }); [['10 thousand rows', '2,050', 8, 'done'], ['5 million rows', '1,000,050', 38, 'block'], ['500 million rows', '100,000,000', 150, 'err']].forEach(([a, b, w, k], i) => { const y = 104 + i * 38; s.t(8, y, a, 'lb', 'start'); s.bar(130, y - 11, w, 12, k === 'done' ? 'done' : k === 'block' ? 'hot' : 'err'); s.t(136 + w, y, b, 'mono', 'start'); });
    s.box(8, 204, 384, 40, 'hot table? 1% + 1,000', null, 'donebox', { c: 1 }); s.t(200, 270, 'big tables need their own, lower limit', 'nm sm'); s.t(392, 196, 'bars not to scale, cap since version 18', 'lb', 'end');
  } };

DG.schema = { h: 316, alt: 'Entity diagram with users, hotels, room types, inventory, bookings, payments and outbox',
  draw(s) {
    const e = (x, y, w, n, a, c) => { s.box(x, y, w, 24 + a.length * 17, null, null, c, { r: 8 }); s.t(x + 9, y + 18, n, 'nm sm', 'start'); a.forEach((t, i) => s.t(x + 9, y + 35 + i * 17, t, 'lb', 'start')); };
    s.wire('M98 60H134', 'ready'); s.wire('M268 60H290', 'vio'); s.wire('M200 130V196', 'on'); s.wire('M341 80V122', 'vio'); s.wire('M341 160V206', 'vio'); s.wire('M134 128H52V196', 'on');
    e(8, 24, 90, 'users', ['id', 'email'], 'chan'); e(290, 24, 102, 'hotels', ['id', 'city'], 'mbox'); e(290, 122, 102, 'room_types', ['hotel_id'], 'mbox'); e(290, 206, 102, 'inventory', ['room_type_id', 'night', 'rooms_left'], 'mbox'); e(134, 24, 134, 'bookings', ['user_id, hotel_id', 'check_in, check_out', 'amount_paise', 'status', 'created_at'], 'pbox on'); e(150, 196, 104, 'payments', ['booking_id', 'event_id', 'amount'], 'chan'); e(8, 196, 104, 'outbox', ['topic', 'key', 'payload'], 'chip');
    s.t(116, 54, '1:n', 'lb'); s.t(279, 54, 'n:1', 'lb'); s.t(200, 304, 'every arrow is a foreign key, except outbox', 'nm sm');
  } };

DG.keys = { h: 270, alt: 'Table comparing bigint, uuid v7 and uuid v4 as keys',
  draw(s) {
    ['bigint', 'uuid v7', 'uuid v4'].forEach((t, i) => s.box(116 + i * 94, 12, 88, 34, t, null, ['donebox', 'chan', 'parkbox'][i], { c: 1, r: 8 })); [['size', '8 bytes', '16 bytes', '16 bytes'], ['insert order', 'at the end', 'at the end', 'anywhere'], ['made by', 'database', 'any service', 'any service'], ['tells others', 'your volume', 'the time', 'nothing'], ['use for', 'inside', 'public id', 'secrets']].forEach((r, i) => { const y = 72 + i * 36; s.t(8, y, r[0], 'nm sm', 'start'); r.slice(1).forEach((c, k) => s.t(160 + k * 94, y, c, 'lb')); s.wire(`M8 ${y + 12}H392`); }); s.t(200, 262, 'bigint inside, uuid v7 outside: a good pair', 'nm sm');
  } };

DG.btree = { h: 264, alt: 'How many rows a tree with one, two, three and four levels can hold',
  draw(s) {
    s.t(8, 22, 'levels of the tree and rows it can find', 'nm sm', 'start'); [['1', 1, 'about 300'], ['2', 3, 'about 90 thousand'], ['3', 6, 'about 27 million'], ['4', 10, 'about 8 billion']].forEach(([l, n, t], i) => { const y = 56 + i * 46; s.tok(l, 24, y, 'run', 14); for (let k = 0; k < n; k++) s.box(50 + k * 20, y - 10, 16, 20, null, null, 'chan', { r: 4 }); s.t(392, y + 5, t, 'mono', 'end'); }); s.t(200, 236, '1000 times more rows, one or two more page reads', 'nm sm'); s.t(200, 256, 'with about 300 keys per page', 'lb');
  } };

DG.composite = { h: 268, alt: 'Which queries an index on hotel, status and date can serve',
  draw(s) {
    s.t(200, 24, 'index on (hotel_id, status, created_at)', 'mono'); [['hotel_id =', 'yes', 'done', 1], ['hotel_id =, status =', 'yes', 'done', 2], ['hotel_id =, status =, date range', 'best', 'run', 3], ['hotel_id =, date range', 'partly', 'block', 1], ['status =', 'skip scan', 'block', 0], ['date range only', 'mostly no', 'err', 0]].forEach(([q, a, c, n], i) => { const y = 54 + i * 33; s.t(8, y + 5, q, 'mono', 'start'); s.item(a, 338, y, c, 108); }); s.t(200, 258, 'an index is used from the left', 'nm sm');
  } };

DG.covering = { h: 250, alt: 'Three sizes of index for the same table: full, with included columns, partial',
  draw(s) {
    s.t(8, 22, 'three ways to make an index work harder', 'nm sm', 'start'); [['INCLUDE', 'carry extra columns', 'no table visit', 'chan'], ['WHERE status = ...', 'index only some rows', '193 MB to 2.2 MB', 'donebox'], ['(lower(email))', 'index a computed value', 'finds any spelling', 'mbox']].forEach(([a, b, c, k], i) => { const y = 36 + i * 60; s.box(8, y, 384, 50, null, null, k, { r: 10 }); s.t(20, y + 21, a, 'mono', 'start'); s.t(20, y + 39, b, 'lb', 'start'); s.t(380, y + 31, c, 'nm sm', 'end'); }); s.t(200, 238, 'covering, partial, expression', 'nm sm');
  } };

DG.planner = { h: 278, alt: 'Reading an EXPLAIN plan from the innermost node outward',
  draw(s) {
    s.t(8, 22, 'read a plan from the inside out', 'nm sm', 'start'); const b = (x, y, w, a, c, k, n) => { s.box(x, y, w, 46, null, null, k, { r: 8 }); s.t(x + 12, y + 20, a, 'mono', 'start'); s.t(x + 12, y + 37, c, 'lb', 'start'); s.tok(n, x + w - 20, y + 23, 'run', 12); };
    b(8, 34, 384, 'Limit', '20 rows, then stop', 'pbox', 3); b(36, 90, 356, 'Sort', 'by created_at', 'pbox', 2); b(64, 146, 328, 'Seq Scan on bookings', 'rows=25 guessed, 31 found', 'pbox on', 1); s.over(s.wire('M22 80V113H34')); s.over(s.wire('M50 136V169H62'));
    ['guess far from truth? run ANALYZE', 'many rows removed? an index is missing', 'large Buffers? too many pages'].forEach((t, i) => s.t(8, 216 + i * 20, '• ' + t, 'lb', 'start')); 
  } };

DG.joins = { h: 246, alt: 'When each join type fits',
  draw(s) {
    [['nested loop', 'few rows left', 'index on the right', 'repeat', 'chan'], ['hash join', 'big and unsorted', 'smaller side in memory', 'hash', 'donebox'], ['merge join', 'both sorted', 'or sorted by an index', 'git-merge', 'mbox']].forEach(([a, b, c, i, k], n) => { const y = 14 + n * 66; s.box(8, y, 384, 56, null, null, k, { r: 10 }); s.icon(36, y + 28, i, 26); s.t(66, y + 33, a, 'nm', 'start'); s.t(380, y + 24, b, 'nm sm', 'end'); s.t(380, y + 43, c, 'lb', 'end'); }); s.t(200, 232, 'the planner chooses, you check its row guess', 'nm sm');
  } };

DG.gin = { h: 268, alt: 'Question types and the index type that fits',
  draw(s) {
    [['equal, range, sort', 'B-tree', 'val'], ['word inside JSON, array, text', 'GIN', 'vio'], ['ranges that overlap, places nearby', 'GiST', 'vio'], ['huge table in date order', 'BRIN', 'ready'], ['similar by meaning', 'pgvector HNSW', 'done']].forEach(([q, a, c], i) => { const y = 36 + i * 44; s.box(8, y - 17, 236, 34, null, null, 'chip', { r: 8 }); s.t(18, y + 5, q, 'lb', 'start'); s.arrow(`M246 ${y}H268`); s.item(a, 332, y, c, 118); }); s.t(200, 256, 'when in doubt: B-tree', 'nm sm');
  } };

DG.isolation = { h: 262, alt: 'Isolation levels and the problems they allow',
  draw(s) {
    ['read committed', 'repeatable read', 'serializable'].forEach((t, i) => s.box(104 + i * 98, 10, 92, 44, t.split(' ')[0], t.split(' ')[1] || 'strictest', ['pbox', 'chan', 'mbox'][i], { c: 1, r: 8 })); [['dirty read', 0, 0, 0], ['re-read differs', 1, 0, 0], ['phantom row', 1, 0, 0], ['write skew', 1, 1, 0], ['needs a retry', 0, 1, 1]].forEach((r, i) => { const y = 82 + i * 34; s.t(8, y + 5, r[0], 'nm sm', 'start'); r.slice(1).forEach((v, k) => s.item(i === 4 ? (v ? 'yes' : 'no') : v ? 'possible' : 'safe', 150 + k * 98, y, i === 4 ? (v ? 'ready' : 'idle') : v ? 'block' : 'done', 78)); }); s.t(200, 254, 'PostgreSQL never shows uncommitted data', 'nm sm');
  } };

DG.doublebook = { h: 288, alt: 'Four ways to protect the last room and when to use each',
  draw(s) {
    [['one atomic UPDATE', 'counters: rooms, seats, stock', 'first choice', 'pbox on'], ['constraint', 'unique, check, overlap', 'rule for ever', 'donebox'], ['SELECT ... FOR UPDATE', 'logic between read and write', 'keep it short', 'chan'], ['version column', 'a user edits for minutes', 'retry on conflict', 'mbox']].forEach(([a, b, c, k], i) => { const y = 10 + i * 62; s.box(8, y, 384, 54, null, null, k, { r: 10 }); s.tok(i + 1, 32, y + 27, ['run', 'done', 'ready', 'vio'][i], 13); s.t(56, y + 23, a, 'nm sm', 'start'); s.t(56, y + 41, b, 'lb', 'start'); s.t(382, y + 32, c, 'lb', 'end'); }); s.t(200, 276, 'prefer the one that cannot be forgotten', 'nm sm');
  } };

DG.deadlock = { h: 234, alt: 'Opposite order gives a circle, the same order gives a line',
  draw(s) {
    s.t(98, 24, 'opposite order', 'nm sm'); s.t(302, 24, 'same order', 'nm sm'); s.tok('1', 40, 76, 'block', 17); s.tok('2', 156, 76, 'block', 17); s.arrow('M52 62C80 36 116 36 142 60', 'ar warn'); s.arrow('M144 92C116 118 80 118 54 94', 'ar warn'); s.t(98, 80, 'waits', 'lb'); s.t(98, 146, 'a circle: nobody moves', 'lb');
    s.tok('1', 244, 76, 'run', 17); s.tok('2', 302, 76, 'ready', 17); s.tok('3', 360, 76, 'ready', 17); s.arrow('M282 76H264'); s.arrow('M340 76H322'); s.t(302, 146, 'a line: everybody moves', 'lb'); s.box(8, 166, 384, 36, 'sort the ids before you lock them', null, 'donebox', { c: 1 }); s.t(200, 224, 'and retry, because it will still happen one day', 'nm sm');
  } };

DG.queue = { h: 250, alt: 'When a table is enough as a queue and when to use Kafka',
  draw(s) {
    const c = (x, t, ic, L, k) => { s.box(x, 12, 188, 194, null, null, k); s.icon(x + 24, 38, ic, 24); s.t(x + 44, 43, t, 'nm', 'start'); L.forEach((l, i) => s.t(x + 14, 76 + i * 25, '• ' + l, 'lb', 'start')); }; c(8, 'jobs table', 'table-2', ['same transaction as data', 'thousands of jobs/s', 'retry and delay are easy', 'look inside with SQL', 'one group of workers'], 'pbox on'); c(204, 'Kafka', 'list-ordered', ['many teams read it', 'very high volume', 'replay old events', 'order per key', 'one more system to run'], 'chan'); s.t(200, 236, 'start with the table, add Kafka for many readers', 'nm sm');
  } };

DG.pooling = { h: 300, alt: 'Pods times pool size compared with the limit of the database, without and with PgBouncer',
  draw(s) {
    s.t(8, 22, 'without a pooler', 'nm sm', 'start'); s.box(8, 34, 150, 52, '40 pods', '10 connections each', 'mbox', { c: 1 }); s.arrow('M160 60H224', 'ar warn'); s.t(192, 50, '400', 'val'); s.node(290, 60, 'database', 'max 100', null, 'pbox err', 120, 58); s.t(200, 112, '"sorry, too many clients already"', 'mono');
    s.t(8, 152, 'with a pooler', 'nm sm', 'start'); s.box(8, 164, 110, 52, '40 pods', '10 each', 'mbox', { c: 1 }); s.arrow('M120 190H148'); s.t(134, 180, '400', 'lb'); s.box(152, 164, 100, 52, 'PgBouncer', '20 slots', 'pbox on', { c: 1 }); s.arrow('M254 190H286', 'ar on'); s.t(270, 180, '20', 'val'); s.node(338, 190, 'database', 'relaxed', null, 'donebox', 100, 58); s.box(8, 236, 384, 34, 'start: connections = cores × 2 + a few', null, 'chan', { c: 1 }); s.t(200, 292, 'autoscaling multiplies pods, not database cores', 'nm sm');
  } };

DG.partition = { h: 276, alt: 'Range, list and hash partitioning with a fitting example each',
  draw(s) {
    [['range', ['Oct', 'Nov', 'Dec'], 'by time: bookings, logs, events', 'old parts are dropped'], ['list', ['IN', 'IE', 'US'], 'by region or big tenant', 'data stays in its group'], ['hash', ['0', '1', '2'], 'by user or tenant id', 'spreads evenly, no dropping']].forEach(([n, p, a, b], i) => { const y = 10 + i * 78; s.box(8, y, 384, 68, null, null, ['pbox on', 'chan', 'mbox'][i], { r: 10 }); s.t(20, y + 40, n, 'nm', 'start'); p.forEach((t, k) => s.item(t, 90 + k * 38, y + 35, ['val', 'ready', 'vio'][i], 34)); s.t(196, y + 30, a, 'lb', 'start'); s.t(196, y + 48, b, 'lb', 'start'); }); s.t(200, 264, 'nine times out of ten it is range by time', 'nm sm');
  } };

DG.replicas = { h: 280, alt: 'Physical copies the whole server, logical sends row changes of chosen tables',
  draw(s) {
    s.t(8, 22, 'physical: copy the log byte by byte', 'nm sm', 'start'); s.node(56, 70, 'database', 'primary', null, 'pbox on', 88, 62); s.arrow('M102 60H196', 'ar on'); s.arrow('M102 82H196', 'ar on'); s.node(244, 70, 'database', 'replica', null, 'chan', 92, 62); L2(s, 344, 62, 'everything,', 'same version'); s.t(344, 94, 'failover, reads', 'lb');
    s.t(8, 140, 'logical: send the row changes', 'nm sm', 'start'); s.node(56, 190, 'database', 'publisher', null, 'pbox on', 88, 62); s.arrow('M102 178H196'); s.arrow('M102 204H196'); s.t(149, 170, 'bookings', 'lb'); s.t(149, 222, 'hotels', 'lb'); s.node(244, 190, 'files', 'anyone', null, 'mbox', 92, 62); L2(s, 344, 182, 'chosen tables,', 'any version'); s.t(344, 214, 'upgrades, Kafka', 'lb'); s.t(200, 266, 'both read the same write-ahead log', 'nm sm');
  } };

DG.sharding = { h: 262, alt: 'Good and bad shard keys',
  draw(s) {
    [['tenant_id', 'one customer in one place', 'done', 'good for B2B'], ['user_id', 'even, all my data together', 'done', 'good for B2C'], ['created_at', 'all new writes in one shard', 'err', 'hot spot'], ['country', 'one is 50 times bigger', 'block', 'uneven'], ['booking id', '"my trips" asks all shards', 'block', 'scattered']].forEach(([a, b, c, d], i) => { const y = 28 + i * 43; s.box(8, y - 18, 384, 37, null, null, 'pbox', { r: 8 }); s.t(18, y + 5, a, 'mono', 'start'); s.t(106, y + 5, b, 'lb', 'start'); s.item(d, 332, y, c, 108); }); s.t(200, 252, 'the key must be in almost every query', 'nm sm');
  } };

DG.ladder = { h: 400, alt: 'Scaling steps from cheap to expensive',
  draw(s) {
    [['fix queries and indexes', 'hours', 'done'], ['pool connections', 'a day', 'done'], ['bigger machine', 'minutes and money', 'done'], ['cache what is read often', 'days', 'ready'], ['read replicas', 'days', 'ready'], ['partition the big tables', 'weeks', 'ready'], ['split off one domain', 'months', 'block'], ['shard', 'many months', 'err']].forEach(([a, b, c], i) => { const w = 384 - i * 14, y = 344 - i * 46; s.box(8, y, w, 38, null, null, 'pbox', { r: 8 }); s.tok(i + 1, 30, y + 19, c, 12); s.t(50, y + 24, a, 'nm sm', 'start'); s.t(w, y + 24, b, 'lb', 'end'); }); 
  } };

DG.outbox = { h: 236, alt: 'Three ways to publish events and their weak point',
  draw(s) {
    [['save, then send', 'crash in between', 'event lost', 'err'], ['send, then save', 'save fails', 'ghost event', 'err'], ['save both in one commit', 'sent by a relay', 'nothing lost', 'run']].forEach(([a, b, c, k], i) => { const y = 38 + i * 60; s.box(8, y - 24, 384, 50, null, null, i === 2 ? 'pbox on' : 'pbox', { r: 10 }); s.t(20, y - 2, a, 'nm sm', 'start'); s.t(20, y + 16, b, 'lb', 'start'); s.item(c, 322, y + 1, k, 118); }); s.t(200, 214, 'the outbox moves the problem into one database,', 'nm sm'); s.t(200, 231, 'where a transaction can solve it', 'nm sm');
  } };

DG.idempotent = { h: 250, alt: 'State machine of a booking with allowed arrows',
  draw(s) {
    const n = (x, y, t, k) => s.box(x - 52, y - 20, 104, 40, t, null, k, { c: 1 }); n(66, 70, 'pending', 'chan'); n(214, 70, 'confirmed', 'donebox'); n(340, 70, 'completed', 'chip'); n(66, 168, 'expired', 'chip'); n(214, 168, 'cancelled', 'parkbox'); s.arrow('M120 70H158', 'ar on'); s.arrow('M268 70H284', 'ar on'); s.arrow('M66 92V144', 'ar'); s.arrow('M214 92V144', 'ar'); s.arrow('M108 92L170 144', 'ar'); s.arrow('M190 48C160 16 110 16 84 46', 'ar bad'); s.t(137, 16, 'never back', 'lb'); s.t(139, 62, 'paid', 'lb'); s.t(200, 226, 'UPDATE ... WHERE status = the state before', 'mono');
  } };

DG.pagination = { h: 214, alt: 'Time per page grows with OFFSET and stays flat with a cursor',
  draw(s) {
    s.plot(48, 26, 330, 130, v => .04 + .9 * v, { cls: 'warn' }); s.plot(48, 26, 330, 130, () => .03, { cls: 'on', axes: false }); s.t(56, 20, 'time per page', 'lb', 'start'); s.t(378, 174, 'how deep in the list', 'lb', 'end'); s.t(262, 62, 'OFFSET', 'nm sm', 'end'); s.t(330, 142, 'cursor', 'nm sm', 'end'); s.t(200, 204, 'a cursor costs the same on every page', 'nm sm');
  } };

DG.migration = { h: 262, alt: 'Expand and contract in five steps',
  draw(s) {
    [['add', 'new column, empty', 'old code still works', 'run'], ['write both', 'old and new', 'deploy the code', 'ready'], ['fill', 'old rows, small batches', 'with pauses', 'ready'], ['read new', 'compare first', 'deploy the code', 'ready'], ['remove', 'drop the old column', 'days later', 'block']].forEach(([a, b, c, k], i) => { const y = 28 + i * 44; s.box(8, y - 18, 384, 37, null, null, 'pbox', { r: 8 }); s.tok(i + 1, 30, y, k, 13); s.t(52, y + 5, a, 'nm sm', 'start'); s.t(140, y + 5, b, 'lb', 'start'); s.t(384, y + 5, c, 'lb', 'end'); }); s.t(200, 252, 'every step can be rolled back on its own', 'nm sm');
  } };

DG.window = { h: 266, alt: 'Order in which a SELECT is processed',
  draw(s) {
    s.t(8, 22, 'the order SQL really runs in', 'nm sm', 'start'); ['FROM, JOIN', 'WHERE', 'GROUP BY', 'HAVING', 'window functions', 'SELECT, DISTINCT', 'ORDER BY', 'LIMIT'].forEach((t, i) => { const c = Math.floor(i / 4), y = 54 + (i % 4) * 44; s.box(8 + c * 196, y - 18, 188, 37, null, null, i === 4 ? 'pbox on' : 'pbox', { r: 8 }); s.tok(i + 1, 30 + c * 196, y, i === 4 ? 'run' : 'ready', 12); s.t(52 + c * 196, y + 5, t, 'nm sm', 'start'); }); s.t(200, 234, 'so WHERE cannot see a window result:', 'nm sm'); s.t(200, 254, 'wrap the query, then filter', 'lb');
  } };

DG.islands = { h: 220, alt: 'The four patterns behind most SQL interview questions',
  draw(s) {
    [['top N per group', 'row_number, then filter', 'val'], ['compare with the row before', 'lag, lead', 'ready'], ['streaks and gaps', 'date minus row_number', 'vio'], ['who is missing?', 'NOT EXISTS', 'hot']].forEach(([a, b, c], i) => { const y = 30 + i * 44; s.box(8, y - 18, 384, 37, null, null, 'pbox', { r: 8 }); s.item('', 26, y, c, 16); s.t(44, y + 5, a, 'nm sm', 'start'); s.t(384, y + 5, b, 'mono', 'end'); }); s.t(200, 208, 'four patterns cover most questions', 'nm sm');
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
