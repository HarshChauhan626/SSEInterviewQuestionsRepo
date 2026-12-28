{
const GUIDE = {"key":"guide-k8s-masterclass-2"};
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
/* Book 2, scenes: the journey, EKS and the VPC */
const PB = (s, x, y, t, sub, cls = 'donebox ok', w = 108, h = 50, r = 12) => s.box(x - w / 2, y - h / 2, w, h, t, sub, cls, { c: 1, r });
const FOOT = (s, y) => { const a = s.t(200, y, '', 'big'), b = s.t(200, y + 24, '', 'lb'); return (x, z, at = .2) => { s.txt(a, x, at); s.txt(b, z || '', at); }; };

SC.journey = {
  h: 376, alt: 'A request travels from the browser through DNS and the ALB to a pod, a second pod and a database', params: [{ k: 'r', label: 'Request number', opts: [1, 2], def: 1 }],
  build(s) {
    const cold = s.p.r === 1; s.box(104, 10, 288, 266, 'your VPC', null, 'lane'); s.wire('M44 98V146', 'dash');
    const br = s.node(46, 64, 'monitor', 'browser', null, 'chip', 78, 66), r53 = s.node(46, 180, 'book-open', 'Route 53', null, 'chan', 78, 66);
    const w1 = s.over(s.wire('M85 74H122')), w2 = s.over(s.wire('M198 78H226')), w3 = s.over(s.wire('M276 104V202')), w4 = s.over(s.wire('M326 228H334'));
    const alb = s.node(160, 78, 'split', 'ALB', null, 'mbox', 76, 66), p1 = PB(s, 276, 78, 'portal pod', '10.0.1.23', 'donebox ok', 100), p2 = PB(s, 276, 228, 'search pod', '10.0.2.7', 'donebox ok', 100), db = s.node(362, 228, 'database', 'data', null, 'chan', 56, 60), dns = PB(s, 162, 170, 'CoreDNS', null, 'chan', 92, 36); const nm = s.t(286, 156, 'http://search', 'lb', 'start');
    const tr = s.t(384, 32, 'trips: 0', 'val', 'end'), st = FOOT(s, 316); let n = 0; const trip = at => s.txt(tr, 'trips: ' + (++n), at);
    s.step(cold ? 'You open www.shop.example. The browser first asks DNS for the address. Route 53 answers with the IPs of the load balancer.' : 'Second click. The browser still remembers the address, so there is no DNS question.', null, () => { if (cold) { s.flow([[46, 90], [46, 156]], 'where?', 'ready', .6, .2); s.flow([[46, 156], [46, 90]], 'IPs', 'ready', .6, 1); trip(1.6); st('1. name to address', 'DNS never touches your cluster', .3); s.w(1.8); } else { s.fade(r53, .2, .3, .2); st('address is in the cache', 'no trip needed', .3); s.w(.8); } });
    s.step(cold ? 'Next they open a connection and agree on encryption. The ALB shows the certificate. From here on it can read the request.' : 'The connection to the ALB is still open as well. No new handshake. This is why keep-alive matters so much.', null, () => { if (cold) { s.flow([[74, 74], [140, 74]], 'TCP', 'ready', .5, .1); trip(.7); s.flow([[74, 74], [140, 74]], 'TLS', 'ready', .5, 1); trip(1.6); s.cls(w1, 'on', 1.7); s.pop(alb, 1.7); st('2. connect and encrypt', 'TLS ends at the ALB', .3); s.w(2); } else { s.cls(w1, 'on', .2); s.pop(alb, .4); st('the line is still open', 'saves DNS, TCP and TLS', .3); s.w(.8); } });
    s.step('Now the request itself. The ALB compares host and path with its rules and picks a healthy pod. It sends straight to the pod IP.', null, () => { s.flow([[60, 74], [160, 74], [262, 74]], 'GET /', 'val', .6, .1); s.cls(alb, 'mbox on', .6); s.cls(alb, 'mbox', 1.4); s.cls(w2, 'on', .7); s.cls(p1, 'donebox on', 1.3); st('3. rule, then pod', 'no Service IP involved here', .4); s.w(1.8); });
    s.step('The portal needs data from another service and calls `http://search`. CoreDNS gives the Service IP, and the kernel turns it into a pod IP.', null, () => { s.flow([[246, 96], [172, 164]], 'search?', 'ready', .5, .1); s.flow([[172, 164], [246, 96]], '10.100.4.9', 'ready', .5, .8); s.flow([[276, 98], [276, 214]], 'GET', 'val', .7, 1.6); s.cls(w3, 'on', 1.6); s.cls(p2, 'donebox on', 2.3); st('4. service to service', 'here the ClusterIP is used', .3); s.w(2.5); });
    s.step('The search pod asks the database or a cache. All of this stays inside your VPC.', null, () => { s.cls(w4, 'on', .1); s.flow([[290, 228], [356, 228]], 'read', 'val', .5, .1); s.pop(db, .6); s.flow([[356, 228], [290, 228]], 'rows', 'done', .5, .8); st('5. get the data', '', .2); s.w(1.5); });
    s.step(`The answer takes the same way back. ${cold ? 'Four trips over the internet, three of them only preparation. Now set the request number to 2.' : 'One trip over the internet instead of four. Everything else was already open.'}`, null, () => { s.flow([[276, 214], [276, 92], [160, 74], [60, 74]], '200', 'done', .5, .1); trip(1.5); st(cold ? 'first request: 4 trips' : 'second request: 1 trip', 'browser to ALB, with TLS 1.3', 1.4); s.pop(tr, 1.6); s.w(2); });
  }
};

SC.ekssplit = {
  h: 366, alt: 'AWS runs the control plane, you run the nodes, network cards connect both',
  build(s) {
    const up = s.box(8, 8, 384, 116, 'AWS account: control plane', null, 'lane'), dn = s.box(8, 150, 302, 146, null, null, 'lane'), vt = s.t(298, 170, 'your VPC', 'nm', 'end'); const A = [0, 1].map(i => PB(s, 66 + i * 98, 82, 'API server', 'zone ' + 'ab'[i], 'mbox', 92, 50, 8)), E = [0, 1, 2].map(i => PB(s, 252 + i * 50, 82, 'etcd', 'abc'[i], 'chan', 46, 50, 8));
    const eni = [66, 150].map(x => PB(s, x, 200, 'ENI', '10.0.' + (x > 100 ? 2 : 1) + '.4', 'chan', 76, 44, 8)); s.hide(eni); const w = [66, 150].map(x => s.over(s.wire(`M${x} 107V178`, 'on'))); s.hide(w); const N = [0, 1].map(i => PB(s, 248, 202 + i * 54, 'node ' + (i + 1), 'kubelet, pods', 'donebox ok', 104, 46, 8)); const lap = s.node(354, 226, 'terminal', 'laptop', null, 'chip', 72, 66), st = FOOT(s, 328); s.hide(lap);
    s.step('With EKS, AWS runs the control plane: at least two API servers and three etcd copies, spread over zones. You never see these machines.', null, () => { A.forEach((a, i) => s.pop(a, i * .15)); E.forEach((a, i) => s.pop(a, .4 + i * .15)); st('AWS: decides and remembers', 'patched, backed up and scaled for you'); s.w(1.1); });
    s.step('Your side is the VPC with the worker nodes. They are EC2 machines, and they appear on your bill.', null, () => { N.forEach((a, i) => s.pop(a, i * .2)); st('you: machines and apps', ''); s.w(.8); });
    s.step('The two sides live in different accounts. To join them, EKS places network cards, called ENIs, in your subnets.', 'subnetIds', () => { s.show(eni, .2); s.show(w, .5); s.pop(eni, .4); st('a bridge into your VPC', 'they need free IPs too', .4); s.w(1); });
    s.step('The kubelet calls the API server through this bridge. The traffic stays private and never crosses the internet.', 'endpointPrivateAccess', () => { s.flow([[230, 200], [150, 196], [150, 88]], 'status', 'val', .6, .2); s.flow([[150, 88], [150, 196], [230, 200]], 'run pod', 'ready', .6, 1.5); st('private endpoint', 'nodes only need this one', .4); s.w(2.9); });
    s.step('Your laptop can use a public endpoint, but only from allowed addresses. Many companies switch it off and go through a VPN.', 'publicAccessCidrs', () => { s.show(lap); s.pop(lap, .2); s.flow([[354, 210], [354, 137], [66, 137], [66, 88]], 'get pods', 'val', .5, .4); st('who may knock?', 'then IAM and RBAC decide what you may do', .4); s.w(2.1); });
  }
};

SC.vpc = {
  h: 402, alt: 'A VPC with public, private and data subnets in two zones',
  build(s) {
    const X = [10, 204], cx = [103, 297]; const igw = PB(s, 200, 26, 'internet gateway', null, 'chip', 170, 34, 8);
    const rows = [['public subnet', '/24', 52, 78, 'chan'], ['private subnet: nodes and pods', '/20', 136, 98, 'mbox'], ['data subnet', '/24', 240, 80, 'chip']], R = rows.map(([t, m, y, h, c]) => X.map(x => s.box(x, y, 186, h, null, null, c, { r: 10 }))); rows.forEach(([t, m, y], i) => X.forEach((x, k) => s.t(x + 10, y + 18, (i === 1 ? 'private subnet' : t) + ' ' + 'ab'[k] + ', ' + m, 'lb', 'start')));
    const alb = cx.map(x => PB(s, x - 44, 100, 'ALB', null, 'pbox on', 78, 36, 8)), nat = cx.map(x => PB(s, x + 44, 100, 'NAT', null, 'parkbox warn', 78, 36, 8)), pod = cx.map((x, i) => PB(s, x, 190, 'pods', '10.0.' + (i ? 32 : 16) + '.x', 'donebox ok', 130, 50, 8)), rds = PB(s, cx[0], 288, 'RDS primary', null, 'chan', 130, 38, 8), rd2 = PB(s, cx[1], 288, 'RDS standby', null, 'chan', 130, 38, 8), st = FOOT(s, 354);
    s.step('A VPC is your private network. It is cut into subnets, and each subnet lives in exactly one zone. Two or three zones, so one may fail.', null, () => { R.flat().forEach((r, i) => s.pop(r, i * .1, 1.03)); st('one VPC, many rooms', 'here 10.0.0.0/16'); s.w(1); });
    s.step('What makes a subnet public? Only its route table: it has a route to the internet gateway. Load balancers belong here, not your nodes.', 'role/elb', () => { s.cls(R[0], 'chan on'); s.flow([[200, 26], [59, 100]], 'user', 'val', .7, .3); s.pop(alb, 1); st('public = route to the gateway', '', .3); s.w(1.4); });
    s.step('From the ALB the request goes to a pod in a private subnet. Nobody on the internet can reach that pod directly.', 'internal-elb', () => { s.cls(R[0], 'chan'); s.cls(R[1], 'mbox on'); s.flow([[59, 100], [103, 190]], 'req', 'val', .6, .2); st('pods stay in private rooms', '', .3); s.w(1.1); });
    s.step('The pod calls the database. Addresses inside the VPC are always reachable by route. The security group decides whether the door opens.', null, () => { s.cls(R[1], 'mbox'); s.cls(R[2], 'chip on'); s.flow([[103, 196], [103, 288]], 'sql', 'val', .6, .2); s.pop(rds, .8); st('route: always there. Door: security group', 'timeout? check the security group', .3); s.w(1.2); });
    s.step('The pod needs an outside API, for example a payment gateway. It goes out through the NAT gateway. Outside sees the NAT address, not the pod.', null, () => { s.cls(R[2], 'chip'); s.flow([[103, 184], [147, 100], [200, 30]], 'out', 'ready', .6, .2); s.cls(nat[0], 'parkbox on', .8); s.cls(nat[0], 'parkbox warn', 1.6); st('NAT: out yes, in no', 'you pay for every gigabyte', .3); s.w(1.7); });
    s.step('Zone a fails. ALB, pods and the standby database in zone b take over. That works only if you really run pods in both zones.', null, () => { s.fade([R[0][0], R[1][0], R[2][0], alb[0], nat[0], pod[0], rds], .2, .4, .2); s.txt(rd2.t, 'RDS primary', .9); s.pop([rd2, alb[1], pod[1]], .9); s.flow([[200, 26], [253, 100], [297, 190], [297, 288]], 'req', 'val', .5, 1); st('one zone down, still open', 'one NAT per zone, too', .5); s.w(2.7); });
  }
};

SC.vpccni = {
  h: 372, alt: 'An EC2 instance with three network cards whose address slots are used by pods', params: [{ k: 'm', label: 'Addresses per slot', opts: [1, 16], def: 1 }],
  build(s) {
    const big = s.p.m === 16, Y = [70, 134, 198], X = i => 70 + i * 34; s.t(10, 28, 'one m5.large node', 'nm', 'start'); const cnt = s.t(390, 28, 'pods: 0', 'val', 'end');
    const card = Y.map((y, k) => s.box(8, y - 25, 384, 50, null, null, 'lane', { r: 10 })), lb = Y.map((y, k) => s.t(16, y + 5, 'card ' + (k + 1), 'lb', 'start')), S = Y.map(y => s.slots(X(0), y, 10, 34, 29, 30)), own = Y.map(y => s.item('own', X(0), y, 'idle', 29)); s.hide([...card.slice(1), ...lb.slice(1), ...S.slice(1).flat(), ...own]);
    const cell = (k, i) => s.item(big ? '×16' : 'pod', X(i), Y[k], 'val', 30), P = Y.map((_, k) => Array.from({ length: 9 }, (_, i) => cell(k, i + 1))); s.hide(P.flat()); const ex = s.item(big ? 'no /28 block free' : 'pod 30: Pending', 200, 242, 'hot', big ? 150 : 134); s.hide(ex); const st = FOOT(s, 284), f3 = s.t(200, 346, '', 'mono');
    s.step('An EC2 machine has a fixed number of network cards (ENIs) and address slots. An m5.large may have 3 cards with 10 slots each.', null, () => { s.show([...card.slice(1), ...lb.slice(1), ...S.slice(1).flat()], .4); st('3 cards × 10 slots', 'the limit comes from the instance type', .4); s.w(1); });
    s.step('The first slot on each card is the address of the card itself. That leaves 9 per card.', null, () => { own.forEach((o, i) => { s.show(o, .1 + i * .2); s.pop(o, .2 + i * .2); }); st('9 left per card', '', .3); s.w(1); });
    s.step(big ? 'With prefix delegation a slot holds not one address but a block of 16. That is a /28 prefix.' : 'Every pod takes one slot and gets a real address of your VPC, just like an EC2 machine.', big ? 'ENABLE_PREFIX_DELEGATION' : 'warm-pool', () => { P[0].forEach((p, i) => s.show(p, .1 + i * .1, .15)); s.txt(cnt, big ? 'addresses: 144' : 'pods: 9', 1); st(big ? '9 × 16 = 144 on one card' : 'pod IP = VPC IP', big ? 'needs Nitro machines and /28 blocks free' : 'no second network on top', .4); s.w(1.3); });
    s.step('A small program on the node, ipamd, keeps spare addresses ready so that new pods start fast. By default it always keeps one whole card in reserve.', 'WARM_ENI_TARGET', () => { s.cls(card[1], 'lane on', .2); S[1].slice(1).forEach((o, i) => s.pop(o, .3 + i * .05, 1.1)); st('spare IPs are taken from the subnet', 'even if no pod uses them', .3); s.w(1.1); });
    s.step(big ? 'In theory 432 pods. In practice AWS advises at most 110 on a machine of this size. Now CPU and memory are the limit, not addresses.' : 'The maximum: 3 × 9 = 27, plus 2 pods that use the network of the node itself. So 29.', 'max-pods', () => { s.cls(card[1], 'lane'); [1, 2].forEach(k => P[k].forEach((p, i) => s.show(p, .1 + (k - 1) * .5 + i * .05, .12))); s.txt(cnt, big ? 'pods: 110' : 'pods: 29', 1.2); s.txt(f3, big ? '3 × 9 × 16 = 432, cap 110' : '3 × (10 - 1) + 2 = 29', 1.2); st(big ? 'the bottleneck moves' : 'full at 29 pods', '', 1.2); s.pop(cnt, 1.3); s.w(1.7); });
    s.step(big ? 'The catch: the 16 addresses must lie side by side. In a subnet full of holes this fails, although enough single addresses are free.' : 'Pod number 30 stays Pending with "Too many pods", even if half the CPU is free. Small pods hit this limit long before the CPU.', null, () => { s.show(ex, .1); s.shake(ex, .5); st(big ? 'reserve a range for prefixes' : 'Too many pods', big ? 'subnet CIDR reservation' : 'try 16 addresses per slot above', .2); s.w(.9); });
  }
};

SC.ipfull = {
  h: 366, alt: 'A subnet runs out of addresses as nodes join, a second range fixes it',
  build(s) {
    s.t(12, 28, 'subnet 10.0.1.0/24', 'nm', 'start'); const fr = s.t(388, 28, '251 free', 'val', 'end'), tank = s.box(8, 42, 384, 84, null, null, 'chip'), X = i => 39 + (i % 6) * 64.4, Y = i => 64 + Math.floor(i / 6) * 38, N = Array.from({ length: 12 }, (_, i) => s.item('20 IPs', X(i), Y(i), 'ready', 58)); s.hide(N);
    const t2 = s.t(12, 160, 'second range 100.64.0.0/16', 'nm', 'start'), f2 = s.t(388, 160, '65,536', 'val', 'end'), k2 = s.box(8, 174, 384, 50, null, null, 'donebox ok'), np = PB(s, 200, 262, 'new pod', 'ContainerCreating', 'parkbox warn', 170, 48); s.hide([t2, f2, k2, np]); const st = FOOT(s, 318), Q = Array.from({ length: 6 }, (_, i) => s.item('pods', 39 + i * 64.4, 199, 'val', 58)); s.hide(Q);
    s.step('A /24 subnet has 256 addresses. AWS keeps 5 for itself, so 251 are left. That sounds like a lot.', null, () => { s.pop(tank, .1, 1.03); st('251 addresses', ''); s.w(.6); });
    s.step('But one busy m5.large takes about 20: one card in use, one in reserve. Twelve nodes, and the subnet is nearly empty.', 'WARM_ENI_TARGET', () => { N.forEach((n, i) => { s.show(n, .1 + i * .12, .12); s.txt(fr, 251 - 20 * (i + 1) + ' free', .2 + i * .12); }); st('12 nodes × 20 = 240', '11 addresses left', 1.5); s.w(1.9); });
    s.step('Now a release starts extra pods, the ALB grows and Lambda wants addresses too. A new pod hangs, because nobody can give it an IP.', null, () => { s.txt(fr, '0 free', .3); s.cls(tank, 'chip err', .3); s.show(np, .4); s.shake(np, .9); st('failed to assign an IP address', 'plenty of CPU, no address', .6); s.w(1.4); });
    s.step('The usual fix: attach a second address range only for pods. 100.64.0.0/10 is popular, because offices and other VPCs rarely use it.', 'ENIConfig', () => { s.show([t2, f2, k2], .2); s.pop(k2, .4, 1.04); st('pods move to their own range', 'called custom networking', .4); s.w(1); });
    s.step('Pods now get addresses there. The scarce old range is only for nodes, load balancers and databases.', 'ENIConfig', () => { N.forEach((n, i) => s.fade(n, i < 3 ? 1 : 0, .3, .1 + i * .04)); s.txt(fr, '191 free', .6); s.cls(tank, 'chip', .5); Q.forEach((q, i) => s.show(q, .4 + i * .12)); s.cls(np, 'donebox ok', 1.1); s.txt(np.s, '100.64.3.9', 1.1); s.pop(np, 1.1); st('room for years', 'other ways: smaller reserve, prefixes, IPv6', 1.1); s.w(1.6); });
  }
};

SC.podpath = {
  h: 372, alt: 'Packets between pods on the same node, on another node, and from a machine outside the cluster',
  build(s) {
    s.box(8, 8, 184, 126, 'node 1, zone a', null, 'lane'); s.box(208, 8, 184, 126, 'node 2, zone b', null, 'lane'); const a = PB(s, 56, 82, 'pod A', '10.0.1.23', 'mbox', 84), b = PB(s, 146, 82, 'pod B', '10.0.1.24', 'donebox ok', 84), c = PB(s, 300, 82, 'pod C', '10.0.2.7', 'donebox ok', 100), r = PB(s, 200, 190, 'VPC router', 'knows which card has which IP', 'chan', 226, 50), ec = s.node(66, 266, 'server', 'EC2 or Lambda', 'not in the cluster', 'chip', 124, 82); s.hide(ec); s.wire('M110 134V165', ''); s.wire('M300 134V165', ''); const sg = PB(s, 334, 250, 'security group', 'of the nodes', 'parkbox', 118, 48); s.hide(sg); const st = FOOT(s, 330);
    s.step('Pod A calls pod B on the same machine. The packet never leaves the node. The Linux kernel hands it over.', null, () => { s.flow([[70, 82], [136, 82]], '.1.24', 'val', .7, .2); st('same node: shortest way', '', .3); s.w(1.2); });
    s.step('Pod A calls pod C on another machine. The packet leaves with the real pod addresses. The VPC knows on which network card 10.0.2.7 sits.', null, () => { s.flow([[56, 92], [56, 180], [300, 180], [300, 96]], '.2.7', 'val', .6, .2); s.pop(r, .9, 1.06); st('no tunnel, no translation', 'the VPC itself is the pod network', .5); s.w(2.2); });
    s.step('This has a surprising result. A machine outside the cluster, in the same VPC, can call the pod IP directly too.', null, () => { s.show(ec); s.pop(ec, .2); s.flow([[66, 250], [66, 196], [300, 180], [300, 96]], '.2.7', 'val', .6, .6); st('any machine in the VPC can call a pod', 'also from peered VPCs', .6); s.w(2.6); });
    s.step('But only if the security group lets it in. By default all pods on a node share the group of that node. A blocked call is a timeout.', null, () => { s.show(sg); s.cls(sg, 'parkbox err', .4); s.flow([[66, 250], [66, 196], [240, 190]], '.2.7', 'err', .6, .4); s.shake(sg, 1.6); st('timeout = ask the security group', 'it can also be set per pod', .6); s.w(2.1); });
    s.step('For real use, do not save the pod IP. It is gone after the next release. Put an internal load balancer in front and call its name.', 'internal', () => { s.cls(sg, 'parkbox ok', .2); s.txt(r.t, 'internal NLB or ALB', .3); s.txt(r.s, 'search.internal.example', .3); s.cls(r, 'chan on', .3); s.flow([[66, 250], [66, 196], [200, 190], [300, 96]], 'search', 'val', .5, .5); st('a name for callers outside', 'or VPC Lattice, across accounts', .4); s.w(2.2); });
  }
};

SC.egress = {
  h: 392, alt: 'Four ways out of a pod: inside the VPC, gateway endpoint, interface endpoint and NAT',
  build(s) {
    const Y = [46, 122, 198, 274], D = [['database', 'RDS, Redis, MSK', 'same VPC'], ['boxes', 'S3, DynamoDB', 'AWS service'], ['key-round', 'Secrets, ECR', 'AWS service'], ['globe', 'payment API', 'internet']], M = [['route in VPC', 'security group'], ['gateway endpoint', 'free of charge'], ['interface endpoint', 'per hour and GB'], ['NAT gateway', 'per hour and GB']], C = ['chan', 'donebox ok', 'mbox', 'parkbox warn']; const pod = s.node(42, 160, 'box', 'pod', '10.0.1.23', 'mbox', 74, 82);
    const w = Y.map(y => [s.wire(`M79 160L122 ${y}`), s.wire(`M266 ${y}H284`)]), m = M.map(([a, b], i) => PB(s, 194, Y[i], a, b, C[i], 144, 52, 10)), d = D.map(([ic, a, b], i) => PB(s, 338, Y[i], a.length > 13 ? a.split(', ')[0] + ', ' + a.split(', ')[2] : a, b, 'chip', 108, 52, 10)); const st = FOOT(s, 344), go = (i, l, at) => { s.flow([[52, 160], [190, Y[i]], [336, Y[i]]], l, 'val', .6, at); s.cls(w[i], 'on', at); s.pop(m[i], at + .55, 1.06); }, only = i => { m.forEach((x, k) => s.fade([x, d[k], ...w[k]], k === i ? 1 : .25, .2)); };
    s.step('RDS, ElastiCache and MSK have addresses in your VPC. The pod calls them directly. The database security group must allow the nodes.', null, () => { only(0); go(0, 'sql', .2); st('inside the VPC: direct', 'the calling IP is the pod IP', .3); s.w(1.6); });
    s.step('S3 and DynamoDB live outside your VPC. A gateway endpoint is a free route to them. Without it you pay NAT for every gigabyte.', 'vpce-s3', () => { only(1); go(1, 'get', .2); st('switch this on first', 'costs nothing, saves a lot', .3); s.w(1.6); });
    s.step('Other AWS services, such as Secrets Manager, ECR or STS, get an interface endpoint: a network card with a private address.', 'vpce-secrets', () => { only(2); go(2, 'secret', .2); st('private door to AWS', 'needed if nodes have no internet', .3); s.w(1.6); });
    s.step('Everything else goes through NAT. First the node replaces the pod address with its own, then the NAT gateway uses its public one.', null, () => { only(3); go(3, 'pay', .2); s.txt(pod.s, '.1.23 to .1.5', .4); st('NAT: two address changes', 'partners allow-list the NAT IP', .3); s.w(1.6); });
    s.step('One look at the bill explains many designs: logs and images through NAT are a classic money leak. Check NAT traffic before you buy bigger nodes.', null, () => { m.forEach((x, k) => s.fade([x, d[k], ...w[k]], 1, .2)); s.txt(pod.s, '10.0.1.23'); s.cls(m[3], 'parkbox err', .3); s.pop(m[3], .3); st('the most expensive way is the default', '', .3); s.w(.9); });
  }
};

SC.podid = {
  h: 356, alt: 'A pod gets short-lived AWS credentials through the Pod Identity agent',
  build(s) {
    s.box(8, 8, 240, 250, 'node', null, 'lane'); const a = PB(s, 86, 74, 'search pod', 'SA: search', 'donebox ok', 124), b = PB(s, 86, 216, 'blog pod', 'SA: blog', 'pbox', 124), ag = PB(s, 172, 146, 'Pod Identity agent', '169.254.170.23', 'mbox', 144, 48), nr = s.item('node role: all rights', 154, 32, 'hot', 178); const eks = s.node(326, 146, 'key-round', 'EKS and IAM', null, 'chan', 104, 66), db = s.node(326, 50, 'database', 'DynamoDB', null, 'chip', 104, 66), st = FOOT(s, 296); s.hide(ag);
    s.step('Pods must prove to AWS who they are. The bad way: give all rights to the node. Then every pod on it has them, the blog too.', null, () => { s.pop(nr, .1); s.flow([[86, 216], [326, 60]], 'delete!', 'err', 1, .4); s.cls(db, 'chip err', 1.4); s.shake(db, 1.4); st('one hacked pod owns everything', '', .5); s.w(1.8); });
    s.step('Better: a role per app. You tell EKS once: the ServiceAccount search may use the role search-reader.', ['serviceAccountName', 'create-pod-identity-association'], () => { s.fade(nr, 0, .2); s.cls(db, 'chip', .2); s.show(ag, .3); s.pop([a, eks], .5); st('ServiceAccount = name badge of the pod', '', .3); s.w(1); });
    s.step('The AWS SDK in the pod asks the agent on its own node. The agent shows the badge to EKS and brings back short-lived keys.', null, () => { s.flow([[96, 90], [160, 140]], 'keys?', 'ready', .5, .1); s.flow([[190, 146], [310, 146]], 'badge', 'ready', .5, .7); s.flow([[310, 146], [190, 146]], 'keys', 'val', .5, 1.4); s.flow([[160, 140], [96, 90]], 'keys', 'val', .5, 2); st('no key in any file', 'they are renewed automatically', .5); s.w(2.7); });
    s.step('With these keys the pod calls DynamoDB, and gets exactly what the role allows. Your code does not change at all.', null, () => { s.flow([[100, 70], [326, 50]], 'read', 'val', .8, .2); s.cls(db, 'chip ok', 1); st('least privilege, per pod', '', .4); s.w(1.3); });
    s.step('The blog pod has no such link, so its call is refused. If somebody breaks in there, your data stays closed.', null, () => { s.flow([[100, 212], [326, 60]], 'read', 'err', .8, .2); s.shake(b, 1.1); s.cls(b, 'pbox err', 1.1); st('AccessDenied', 'also block pods from the node metadata', .9); s.w(1.5); });
  }
};

/* Book 2, scenes: load balancers and scaling */
SC.albtarget = {
  h: 372, alt: 'Instance targets take a detour through a node port, IP targets go straight to the pod',
  build(s) {
    const alb = s.node(50, 134, 'split', 'ALB', null, 'pbox on', 76, 68); [44, 164].forEach((y, i) => s.box(134, y - 34, 258, 104, 'node ' + (i + 1) + ', zone ' + 'ab'[i], null, 'lane')); const K = [70, 190].map(y => PB(s, 196, y, 'kube-proxy', ':31080', 'mbox', 104, 46, 8)), P = [70, 190].map((y, i) => PB(s, 330, y, 'pod ' + 'AB'[i], '10.0.' + (i + 1) + '.9', 'donebox ok', 96, 46, 8)); const hop = s.t(390, 290, '', 'val', 'end'), st = FOOT(s, 322), hc = s.t(10, 290, '', 'lb', 'start');
    s.step('Target type instance, the default of the controller. The ALB knows only machines, not pods. It sends to a port on some node.', 'target-type', () => { s.flow([[64, 134], [180, 70]], 'req', 'val', .7, .3); s.pop(K[0], 1); s.txt(hop, 'hops: 1', 1); st('the ALB sees machines', '', .3); s.w(1.4); });
    s.step('On the node, kube-proxy picks any pod in the cluster. Bad luck: it is on the other node, perhaps in another zone. One more hop, and extra cost.', null, () => { s.flow([[196, 74], [196, 180], [330, 190]], 'req', 'hot', .6, .2); s.cls(P[1], 'donebox on', 1.4); s.txt(hop, 'hops: 2', 1.4); st('a detour through the wrong node', '', .4); s.w(1.7); });
    s.step('The health check has the same problem. It tests the node port, so it says little about one single pod.', null, () => { s.cls(P[1], 'donebox ok'); s.txt(hop, ''); s.cls(P[0], 'donebox err', .2); s.txt(hc, 'health of node 1: ok', .5); s.pop(hc, .5); st('pod A is broken, node 1 looks fine', '', .4); s.w(1); });
    s.step('Target type ip. On EKS the pod has a real VPC address, so the ALB can talk to it directly. No node port, no kube-proxy.', 'target-type: ip', () => { s.cls(P[0], 'donebox ok'); s.txt(hc, ''); s.fade(K, .12, .3); s.flow([[64, 134], [320, 70]], 'req', 'val', .7, .4); s.flow([[64, 134], [320, 190]], 'req', 'val', .7, .8); s.txt(hop, 'hops: 1', 1.2); st('straight to the pod', 'use this one', .5); s.w(1.8); });
    s.step('Now the ALB checks every pod by itself, spreads the load fairly, and session cookies can work. Only a little care is needed at release time.', 'healthcheck-path', () => { s.txt(hc, 'health: pod A ok, pod B ok', .2); s.pop(P, .3); st('the ALB sees pods', 'see the topic "Releases behind an ALB"'.replace(/"/g, ''), .3); s.w(.9); });
  }
};

SC.albctl = {
  h: 372, alt: 'The controller reads Ingress objects and builds one shared ALB',
  build(s) {
    const g = s.box(8, 8, 186, 262, 'in the cluster', null, 'lane'), i1 = PB(s, 70, 68, 'Ingress', '/api/search', 'chan', 108, 48, 8), i2 = PB(s, 70, 126, 'Ingress', '/api/pay', 'chan', 108, 48, 8), ct = s.node(100, 208, 'settings', 'LB controller', null, 'mbox', 150, 70); s.hide(i2); s.box(206, 8, 186, 262, 'in AWS', null, 'lane'); const alb = PB(s, 299, 62, 'ALB', 'https :443', 'pbox on', 150, 46, 8), r1 = PB(s, 299, 118, 'rule 1: /api/search', null, 'chan', 164, 32, 8), r2 = PB(s, 299, 156, 'rule 2: /api/pay', null, 'chan', 164, 32, 8), tg = PB(s, 299, 220, 'target group', '10.0.1.9, 10.0.2.9', 'donebox ok', 164, 54, 8); s.hide([alb, r1, r2, tg]); const st = FOOT(s, 308);
    s.step('You write an Ingress. Alone it does nothing. The AWS Load Balancer Controller, a pod in your cluster, is watching for it.', 'kind: Ingress', () => { s.pop(i1, .1); s.flow([[70, 80], [96, 190]], 'new', 'ready', .6, .3); s.pop(ct, 1); st('a controller again', 'wish, reality, fix the gap', .4); s.w(1.3); });
    s.step('It calls the AWS API and builds a real load balancer: listener, rule and target group. This takes a few minutes the first time.', 'ingressClassName: alb', () => { s.flow([[150, 208], [299, 62]], 'create', 'vio', .7, .1); [alb, r1, tg].forEach((o, i) => { s.show(o, .8 + i * .3); s.pop(o, .9 + i * .3); }); st('YAML becomes an ALB', 'the controller needs IAM rights for this', .8); s.w(1.9); });
    s.step('The target group holds pod addresses. A new pod is ready: the controller adds it. A pod goes: the controller takes it out.', 'target-type: ip', () => { s.flow([[150, 208], [290, 222]], '+ .3.9', 'val', .7, .2); s.txt(tg.s, '.1.9, .2.9, .3.9', .9); s.pop(tg, .9); st('the list follows the pods', 'every change is an AWS API call', .4); s.w(1.4); });
    s.step('A second team adds its own Ingress. With the same `group.name` it shares the ALB: one more rule, not one more bill.', 'group.name', () => { s.show(i2, .1); s.pop(i2, .2); s.flow([[70, 138], [96, 190]], 'new', 'ready', .5, .4); s.show(r2, 1.1); s.pop(r2, 1.2); st('one ALB for many teams', 'group.order decides whose rule comes first', .5); s.w(1.6); });
    s.step('Shared means shared: anyone allowed to write an Ingress in this group can add rules to your ALB. Group only teams that trust each other.', null, () => { s.cls(r2, 'chan warn', .2); s.shake(r2, .2); st('separate ALB for payment and login', 'a small price for a clear border', .3); s.w(.8); });
  }
};

SC.zerodown = {
  h: 366, alt: 'Kubernetes and the ALB disagree about which pod is ready during a release',
  build(s) {
    s.t(120, 26, '', 'nm'); s.t(208, 26, 'Kubernetes says', 'nm sm'); s.t(332, 26, 'the ALB says', 'nm sm'); const Y = [74, 158]; const O = PB(s, 62, Y[0], 'old pod', 'v1', 'donebox ok', 104), N = PB(s, 62, Y[1], 'new pod', 'v2', 'parkbox warn', 104); s.hide(N); const k = Y.map((y, i) => PB(s, 208, y, i ? '' : 'ready', null, i ? 'pbox' : 'donebox ok', 116, 44, 8)), l = Y.map((y, i) => PB(s, 332, y, i ? '' : 'healthy', null, i ? 'pbox' : 'donebox ok', 116, 44, 8)); s.hide([k[1], l[1]]); const res = PB(s, 200, 230, 'users: 200 OK', null, 'donebox ok', 200, 40, 8), st = FOOT(s, 296), set = (o, t, c, at) => { s.txt(o.t, t, at); s.cls(o, c, at); };
    s.step('Two systems keep their own list. Kubernetes checks readiness, and the ALB does its own health checks. Most of the time they agree.', null, () => { s.pop(k[0], .2); s.pop(l[0], .5); st('two lists, two clocks', '', .3); s.w(.9); });
    s.step('A release. The new pod passes its readiness probe after 3 seconds. The ALB is slower: it has to register the pod and test it first.', null, () => { s.show([N, k[1], l[1]], .1); set(k[1], 'starting', 'parkbox warn', .1); set(l[1], 'unknown', 'pbox', .1); set(k[1], 'ready', 'donebox ok', .9); s.cls(N, 'donebox ok', .9); set(l[1], 'initial', 'parkbox warn', 1.1); st('ready here, unknown there', '', .9); s.w(1.5); });
    s.step('Kubernetes thinks all is well and removes the old pod. For a few seconds the ALB has no healthy pod at all. Users see 503.', null, () => { set(k[0], 'gone', 'pbox err', .3); s.fade(O, .2, .3, .3); set(l[0], 'draining', 'pbox err', .6); set(res, 'users: 503', 'pbox err', .8); s.shake(res, .8); st('a gap between the two lists', 'only when all pods change fast', .8); s.w(1.3); });
    s.step('The fix is one label on the namespace: a readiness gate. Now the pod counts as ready only when the ALB calls it healthy, too.', 'pod-readiness-gate-inject', () => { set(k[0], 'ready', 'donebox ok', .1); s.show(O, .1); set(l[0], 'healthy', 'donebox ok', .1); set(res, 'users: 200 OK', 'donebox ok', .1); set(k[1], 'waits for ALB', 'parkbox warn', .2); s.pop(k[1], .3); st('Kubernetes waits for the ALB', '', .3); s.w(1.1); });
    s.step('The ALB says healthy. Only then does the new pod become ready, and only then the old one may go.', null, () => { set(l[1], 'healthy', 'donebox ok', .3); s.pop(l[1], .3); set(k[1], 'ready', 'donebox ok', .9); s.pop(k[1], .9); set(k[0], 'stopping', 'parkbox warn', 1.5); set(l[0], 'draining', 'parkbox warn', 1.7); st('first in, then out', '', .9); s.w(2); });
    s.step('The old pod drains: no new requests, but open ones may finish. The ALB allows 300 seconds by default. Your app must live long enough for its part.', ['deregistration_delay', 'terminationGracePeriodSeconds'], () => { set(k[0], 'gone', 'pbox', 1); set(l[0], 'removed', 'pbox', .8); s.fade(O, .2, .3, 1); s.pop(res, .4); st('30 to 60 s is enough for most APIs', 'keep it long for WebSockets', .4); s.w(1.4); });
  }
};

SC.nodescale = {
  h: 366, alt: 'More load leads to more pods, pending pods lead to a new node, less load removes it',
  build(s) {
    const nodes = [70, 200, 330].map((x, i) => s.box(x - 58, 84, 116, 132, 'node ' + (i + 1), null, 'lane')); s.hide(nodes[2]); const slot = [0, 1].flatMap(n => [0, 1].map(k => [70 + n * 130, 136 + k * 48])), P = slot.map(([x, y], i) => PB(s, x, y, 'pod', '40%', 'donebox ok', 96, 42, 8)); s.hide(P[3]); const N = [[200, 184], [330, 136], [330, 184]], Q = [0, 1].map(i => PB(s, 140 + i * 120, 42, 'pod', 'Pending', 'parkbox warn', 100, 44, 8)); s.hide(Q); const kp = s.t(330, 76, '', 'lb'), st = FOOT(s, 262), tm = s.t(200, 320, '', 'mono');
    s.step('Two nodes, three pods, normal load. There is room for one more pod.', null, () => { P.slice(0, 3).forEach((p, i) => s.pop(p, i * .12)); st('calm', '', .2); s.w(.7); });
    s.step('Traffic jumps. The HPA wants 6 pods instead of 3. One still fits. Two find no place and wait as Pending.', null, () => { P.slice(0, 3).forEach(p => { s.txt(p.s, '80%', .1); s.cls(p, 'donebox warn', .1); }); s.show(P[3], .7); s.txt(P[3].s, 'new', .7); s.pop(P[3], .8); s.show(Q, 1); s.pop(Q, 1.1); st('the HPA adds pods, not machines', '', .7); s.txt(tm, 'seconds', .7); s.w(1.5); });
    s.step('Pending pods are the signal for Karpenter. It looks at what they need and buys a machine that fits, often at the best price.', 'requirements:', () => { s.txt(kp, 'Karpenter: ordering', .1); s.show(nodes[2], .5); s.cls(nodes[2], 'lane warn', .5); s.pop(nodes[2], .7, 1.05); st('no fixed node group needed', 'it chooses type, zone and Spot', .4); s.txt(tm, 'then about a minute, an example', .5); s.w(1.2); });
    s.step('The machine joins the cluster. The two pods move in, pull the image and take over their share.', null, () => { s.cls(nodes[2], 'lane'); s.txt(kp, ''); Q.forEach((q, i) => { s.mv(q, 330, 136 + i * 48, .6, .1 + i * .2); s.cls(q, 'donebox ok', .9 + i * .2); s.txt(q.s, '40%', .9 + i * .2); }); P.forEach(p => { s.txt(p.s, '40%', 1); s.cls(p, 'donebox ok', 1); }); st('load shared again', '', .9); s.w(1.5); });
    s.step('The rush is over. The HPA removes three pods. Now the machines are half empty, and half empty machines cost full price.', null, () => { s.fade([P[1], P[3], Q[1]], 0, .3, .4); s.txt(tm, 'after 5 minutes of calm', .4); st('3 pods on 3 machines', '', .5); s.w(1); });
    s.step('Karpenter tidies up: it moves the last pod over and returns the machine. This is called consolidation. A disruption budget keeps it polite.', 'consolidationPolicy', () => { s.mv(Q[0], 70, 184, .8, .3); s.fade(nodes[2], 0, .4, 1.1); s.txt(tm, ''); st('fewer machines, same work', 'so your pods must handle being moved', .5); s.w(1.7); });
  }
};

SC.keda = {
  h: 372, alt: 'Consumers scale with Kafka lag, up to the number of partitions', params: [{ k: 'p', label: 'Partitions of the topic', opts: [3, 6], def: 6 }],
  build(s) {
    const P = s.p.p, Y = i => 58 + i * (P === 3 ? 62 : 31), h = P === 3 ? 34 : 22; s.t(10, 26, 'topic: bookings', 'nm', 'start'); const lag = s.t(390, 26, 'lag 0', 'val', 'end'), per = 900 / P;
    const L = Array.from({ length: P }, (_, i) => { s.t(14, Y(i) + 5, 'P' + i, 'mono', 'start'); return s.bar(42, Y(i) - h / 2, 4, h, 'ready', 190); }), C = Array.from({ length: 9 }, (_, i) => { const o = s.tok('C' + (i + 1), i < P ? 306 : 246 + (i - P) * 34, i < P ? Y(i) : 252, i < P ? 'run' : 'idle', P === 3 ? 16 : 13); return o; }), W = L.map((_, i) => s.wire(`M236 ${Y(i)}H290`, 'on')); s.hide([...C.slice(1), ...W.slice(1)]); const W1 = L.slice(1).map((_, i) => s.wire(`M236 ${Y(i + 1)}L292 ${Y(0) + 6}`, '')); const fm = s.t(200, 284, '', 'mono'), st = FOOT(s, 318);
    s.step(`A Kafka topic with ${P} partitions, and one consumer pod that reads them all. In quiet times that is enough.`, 'topic: bookings', () => { s.pop(C[0], .2); st('one pod reads everything', '', .2); s.w(.7); });
    s.step('A burst of 900 messages. CPU of the pod is not even high, because it mostly waits for the database. A CPU-based autoscaler would sleep.', null, () => { L.forEach((b, i) => { s.wd(b, 4 + 180, 1, .1); s.cls(b, 'hot', .6); }); s.count(lag, 0, 900, 1, .1, v => 'lag ' + Math.round(v)); st('lag = messages not yet read', 'the honest number for consumers', .5); s.w(1.4); });
    s.step(`KEDA looks at the lag. The rule says 100 per pod, so 900 would need 9 pods. But a partition has only one reader per group, so ${P} is the maximum.`, 'lagThreshold', () => { s.txt(fm, `900 / 100 = 9, partitions = ${P}`, .3); s.pop(fm, .3); st(`so it starts ${P}, not 9`, 'more pods than partitions sit idle', .8); s.w(1.2); });
    s.step(`Now every partition has its own pod, and the backlog melts ${P} times as fast.`, null, () => { s.fade(W1, 0, .2); C.slice(1, P).forEach((c, i) => { s.show(c, .2 + i * .1); s.pop(c, .3 + i * .1); }); s.show(W.slice(1), .5); L.forEach(b => { s.wd(b, 4, 1.6, .9); s.cls(b, 'ready', 2.3); }); s.count(lag, 900, 0, 1.6, .9, v => 'lag ' + Math.round(v)); st(P + ' pods, ' + P + ' partitions', 'the order inside a partition is kept', .8); s.w(2.6); });
    s.step('All read. KEDA goes back to one pod, or even to zero. Each change makes the group share the partitions again, so do not scale too nervously.', 'cooldownPeriod', () => { s.fade([...C.slice(1, P), ...W.slice(1)], 0, .4, .3); s.fade(W1, 1, .3, .7); s.txt(fm, ''); st('choose partitions for the future', 'they are your upper limit', .4); s.w(1.2); });
  }
};

SC.grpclb = {
  h: 366, alt: 'All requests of one long connection land on one pod until the client balances by itself',
  build(s) {
    const Y = [66, 142, 218], cl = s.node(52, 142, 'server', 'client pod', 'gRPC', 'mbox', 92, 82), sv = PB(s, 180, 142, 'Service', 'ClusterIP', 'chan', 92, 48), P = Y.map((y, i) => PB(s, 318, y - 6, 'pod ' + (i + 1), '0 req/s', 'donebox ok', 116, 46, 8)), B = Y.map(y => s.bar(262, y + 22, 0, 8, 'run', 112)); const w0 = s.wire('M98 142H134'), w = Y.map(y => s.wire(`M226 142L260 ${y - 6}`, '')); s.hide(P[2]); s.hide([w[2], B[2]]); const st = FOOT(s, 288), load = (v, at) => v.forEach((x, i) => { s.txt(P[i].s, x + ' req/s', at + .4); s.wd(B[i], x / 900 * 112, .7, at); s.cls(B[i], x > 600 ? 'err' : 'run', at + .3); s.cls(P[i], x > 600 ? 'donebox err' : 'donebox ok', at + .4); });
    s.step('A gRPC client opens one connection and keeps it. The Service picks a pod when the connection starts, and only then.', null, () => { s.flow([[70, 142], [180, 142], [300, 60]], 'connect', 'ready', .5, .2); s.cls(w0, 'on', .6); s.cls(w[0], 'on', 1.1); st('one connection, one pod', 'the same with WebSockets and HTTP/2', .5); s.w(1.5); });
    s.step('900 requests per second run through this one line. Pod 1 is burning, pod 2 has nothing to do.', null, () => { load([900, 0, 0], .2); for (let i = 0; i < 3; i++) s.flow([[70, 142], [180, 142], [300, 60]], 'req', 'val', .35, .2 + i * .3); st('900 : 0', '', .6); s.w(1.7); });
    s.step('The autoscaler adds a pod. It does not help at all: the old connection stays where it is.', null, () => { s.show([P[2], w[2], B[2]], .1); s.pop(P[2], .3); st('more pods, same problem', 'a favourite interview question', .4); s.w(.9); });
    s.step('Fix 1: a headless Service and a client that knows gRPC balancing. It gets all pod addresses and takes turns.', ['round_robin', 'dns:///'], () => { s.txt(sv.s, 'headless', .1); s.cls(sv, 'chan on', .1); s.cls(w, 'on', .4); load([300, 300, 300], .5); [60, 136, 212].forEach((y, i) => s.flow([[98, 142], [300, y]], 'req', 'val', .5, .4 + i * .25)); st('300 : 300 : 300', 'the client balances each request', .8); s.w(1.6); });
    s.step('Fix 2: put something in between that understands requests, such as a mesh proxy or an ALB. Then the app stays simple.', null, () => { s.txt(sv.t, 'proxy', .2); s.txt(sv.s, 'layer 7', .2); s.pop(sv, .2); [60, 136, 212].forEach((y, i) => s.flow([[98, 142], [180, 142], [300, y]], 'req', 'val', .4, .3 + i * .25)); st('layer 4 counts lines, layer 7 counts requests', '', .4); s.w(1.8); });
  }
};

SC.hashring = {
  h: 382, alt: 'Keys and pods on a ring, a pod joins and only some keys move', params: [{ k: 'v', label: 'Points per pod', opts: [1, 4], def: 4 }],
  build(s) {
    const V = s.p.v, cx = 132, cy = 150, R = 108, p = (d, r = R) => [cx + r * Math.sin(d * Math.PI / 180), cy - r * Math.cos(d * Math.PI / 180)], pos = V === 1 ? { A: [20], B: [120], C: [150], D: [255] } : { A: [20, 130, 215, 320], B: [75, 160, 250, 350], C: [45, 105, 190, 285], D: [62, 146, 232, 303] }, col = { A: 'run', B: 'ready', C: 'vio', D: 'done' };
    s.wire(`M${cx} ${cy - R}A${R} ${R} 0 1 1 ${cx - .1} ${cy - R}`, 'pipe'); const T = {}; for (const n in pos) T[n] = pos[n].map(d => s.tok(n, ...p(d), col[n], V === 1 ? 15 : 9.5)); s.hide(T.D);
    const K = [10, 33, 52, 66, 90, 118, 139, 172, 205, 240, 268, 335], own = (d, L) => { let b = null, bd = 999; for (const n of L) for (const q of pos[n]) { const x = (q - d + 360) % 360; if (x < bd) { bd = x; b = n; } } return b; }, ks = K.map(d => { const o = s.tok('', ...p(d, R - 30), 'idle', 6.5); return o; });
    const row = ['A', 'B', 'C', 'D'].map((n, i) => { const y = 62 + i * 46; return { n, t: s.t(272, y + 5, 'pod ' + n, 'nm sm', 'start'), b: s.bar(322, y - 7, 0, 14, ({ A: '', B: 'ready', C: 'vio', D: 'done' })[n]), c: s.t(392, y + 5, '', 'mono', 'end') }; }); s.hide([row[3].t, row[3].b, row[3].c]); const st = FOOT(s, 318), mid = s.t(cx, cy + 5, '', 'mono');
    const show = (L, at) => { const m = {}; K.forEach((d, i) => { const n = own(d, L); m[n] = (m[n] || 0) + 1; s.cls(ks[i], col[n], at + i * .04); }); row.forEach(r => { const c = m[r.n] || 0; s.wd(r.b, Math.min(48, c * 6), .5, at + .3); s.txt(r.c, c, at + .5); }); return K.map(d => own(d, L)); }; let a, b;
    s.step(`Each pod is a cache shard. Its name is hashed to ${V === 1 ? 'one point' : V + ' points'} on a ring. Twelve user keys are hashed onto the same ring.`, null, () => { ['A', 'B', 'C'].forEach((n, i) => T[n].forEach(o => s.pop(o, .1 + i * .25))); st('names and keys on one circle', 'positions are an example', .3); s.w(1.1); });
    s.step('A key belongs to the next pod clockwise. The same user always lands on the same pod, and its cache is warm.', null, () => { a = show(['A', 'B', 'C'], .2); st(V === 1 ? 'unfair: look at the bars' : 'nicely shared', V === 1 ? 'one point per pod is not enough' : 'many small stretches per pod', .8); s.w(1.5); });
    s.step('Traffic grows and pod D joins. Watch the dots: only the keys just before a D point change their colour.', 'minimumRingSize', () => { s.show(T.D, .1); s.pop(T.D, .3); s.show([row[3].t, row[3].b, row[3].c], .2); b = show(['A', 'B', 'C', 'D'], .8); const mv = b.filter((x, i) => x !== a[i]).length; ks.forEach((k, i) => { if (b[i] !== a[i]) s.pop(k, 1.5, 1.6); }); st(`${mv} of 12 keys moved`, 'all the others keep a warm cache', 1.5); s.w(2); });
    s.step('Compare the simple way: hash of the key modulo number of pods. From 3 to 4 pods, 9 of 12 keys move. The database gets all those misses at once.', null, () => { s.txt(mid, 'hash % 4', .1); ks.forEach((k, i) => { if (i % 3 !== i % 4) { s.cls(k, 'err', .3 + i * .04); s.shake(k, .4 + i * .04); } }); st('9 of 12 would move', 'a cache avalanche', .8); s.w(1.5); });
    s.step('Pod B crashes. Its keys go to the next pod on the ring, and nobody else is touched. With a mesh this is a few lines of settings.', 'consistentHash', () => { s.txt(mid, ''); T.B.forEach(o => s.fade(o, .12, .3, .2)); const c = show(['A', 'C', 'D'], .5), mv = c.filter((x, i) => x !== b[i]).length; s.fade([row[1].t, row[1].b], .3, .3, .5); st(`only B's ${mv} keys moved`, 'soft affinity: good for caches, not for truth', 1); s.w(1.7); });
  }
};

/* Book 2, scenes: sidecar, mesh, GitOps */
SC.sidecar = {
  h: 366, alt: 'A helper container beside the app in the roles of sidecar, ambassador and adapter',
  build(s) {
    s.box(92, 20, 216, 210, 'pod', null, 'room'); const app = PB(s, 200, 90, 'your app', 'only business code', 'mbox', 172, 56), jobs = [['logs', 128], ['retries', 200], ['metrics', 272]].map(([t, x]) => s.item(t, x, 134, 'hot', 66)), sc = PB(s, 200, 188, 'helper', 'second container', 'chan', 172, 52); s.hide(sc); const L = s.node(42, 188, 'cloud', 'S3', null, 'chip', 68, 62), R = s.node(358, 188, 'globe', 'partner', null, 'chip', 72, 62), M = s.node(358, 74, 'chart-line', 'Prometheus', null, 'chip', 78, 62); s.hide([L, R, M]); const st = FOOT(s, 276);
    s.step('Every service needs the same extras: ship logs, retry calls, show metrics, encrypt. Built into each app, you write it again in Go, C# and Node.', null, () => { jobs.forEach((j, i) => s.pop(j, .2 + i * .2)); st('three languages, three times the work', '', .5); s.w(1); });
    s.step('The idea: move the extras into a second container in the same pod. It shares network and disk with the app, and starts and stops with it.', ['initContainers:', 'restartPolicy: Always'], () => { s.show(sc, .2); jobs.forEach((j, i) => { s.mv(j, 200, 184, .6, .3 + i * .1); s.fade(j, 0, .2, .8 + i * .1); }); s.pop(sc, 1.1); st('the app gets simple again', '', .8); s.w(1.5); });
    s.step('Role 1, the sidecar: it helps from the side. The app writes a log file or to stdout, the helper ships it away.', 'mountPath', () => { s.txt(sc.t, 'log shipper', .1); s.txt(sc.s, 'role: sidecar', .1); s.show(L, .2); s.flow([[200, 100], [200, 180], [56, 188]], 'log', 'ready', .6, .4); st('sidecar: adds something', 'your Lambda log layer is a cousin of this', .4); s.w(1.8); });
    s.step('Role 2, the ambassador: it speaks to the outside for the app. The app calls localhost, the helper does encryption, retries and keys.', null, () => { s.fade(L, .15, .2); s.txt(sc.t, 'proxy', .1); s.txt(sc.s, 'role: ambassador', .1); s.show(R, .2); s.flow([[200, 100], [200, 180], [346, 188]], 'call', 'val', .6, .4); st('ambassador: speaks for you', 'a service mesh works like this', .4); s.w(1.8); });
    s.step('Role 3, the adapter: it translates. An old app shows numbers in its own format, the helper turns them into Prometheus format.', null, () => { s.fade(R, .15, .2); s.txt(sc.t, 'exporter', .1); s.txt(sc.s, 'role: adapter', .1); s.show(M, .2); s.flow([[200, 100], [200, 180], [350, 84]], '42', 'done', .6, .4); st('adapter: translates', 'handy for old .NET services', .4); s.w(1.8); });
    s.step('It is not free. 200 pods with a 100 MB helper are 20 GB of memory. So for logs, one agent per node is often the better choice.', null, () => { s.cls(sc, 'chan warn', .1); s.pop(sc, .1); st('200 × 100 MB = 20 GB', 'DaemonSet: one helper per node', .2); s.w(.8); });
  }
};

SC.mesh = {
  h: 384, alt: 'Two services talk through proxies that encrypt and split traffic under one control plane',
  build(s) {
    const cp = PB(s, 200, 36, 'control plane (Istio)', 'rules and certificates', 'mbox', 220, 50), b1 = s.box(8, 90, 160, 168, 'orders pod', null, 'lane'), b2 = s.box(232, 90, 160, 168, 'payments', null, 'lane'); const a1 = PB(s, 88, 146, 'app', null, 'donebox ok', 124, 38, 8), x1 = PB(s, 88, 218, 'proxy', 'Envoy', 'chan', 124, 46, 8), x2 = PB(s, 312, 218, 'proxy', 'Envoy', 'chan', 124, 46, 8), v1 = PB(s, 280, 146, 'v1', null, 'donebox ok', 56, 38, 8), v2 = PB(s, 344, 146, 'v2', null, 'donebox on', 56, 38, 8); s.hide([x1, x2, cp, v2]); const w = s.over(s.wire('M150 218H250', 'on')), cw = [s.over(s.wire('M130 61L14 100V218H26', 'dash')), s.over(s.wire('M270 61L386 100V218H374', 'dash'))]; s.hide([w, ...cw]); const z = PB(s, 200, 236, 'node proxy (ztunnel)', 'one per node', 'chan on', 330, 40, 8); s.hide(z); const st = FOOT(s, 306), lk = s.icon(200, 200, 'lock', 20); s.hide(lk);
    s.step('orders calls payments directly. The call is plain text. If you want encryption, retries and rules, each app has to do it by itself.', null, () => { s.flow([[96, 146], [280, 146]], 'pay', 'hot', .9, .2); st('plain text, no rules', '', .3); s.w(1.4); });
    s.step('A mesh puts a small proxy next to every app. All traffic goes through it, and the app does not notice.', 'istio-injection', () => { s.show([x1, x2], .2); s.pop([x1, x2], .4); s.show(cp, .7); s.show(cw, .9); s.flow([[180, 44], [96, 200]], 'cert', 'ready', .6, 1); s.flow([[220, 44], [304, 200]], 'cert', 'ready', .6, 1); st('data plane below, control plane above', 'the proxy carries, the plane decides', .6); s.w(1.9); });
    s.step('Now the proxies talk to each other. Both show a certificate, so the line is encrypted and each side knows who the other is. That is mTLS.', 'mode: STRICT', () => { s.show([w, lk], .3); s.pop(lk, .5); s.flow([[88, 150], [88, 214], [312, 214], [280, 150]], 'pay', 'val', .5, .5); st('mTLS: both show their badge', 'without one line of app code', .5); s.w(2.2); });
    s.step('Rules live in one place. Send 10 percent of the calls to version 2, exactly 10, no matter how many pods run.', 'weight: 10', () => { s.show(v2, .1); s.pop(v2, .2); for (let i = 0; i < 5; i++) s.flow([[88, 214], [312, 214], [i === 3 ? 344 : 280, 150]], i === 3 ? 'v2' : 'v1', i === 3 ? 'val' : 'ready', .4, .3 + i * .3); st('split by percent, not by pods', 'also timeouts, retries, access rules', .5); s.w(2.6); });
    s.step('The price: one proxy per pod, more memory, a bit more delay. The newer ambient mode has no sidecars, but one shared proxy per node.', null, () => { s.fade([x1, x2, w, lk, ...cw], 0, .3, .2); s.show(z, .5); s.pop(z, .7, 1.04); s.flow([[88, 150], [88, 232], [312, 232], [280, 150]], 'pay', 'val', .45, .9); st('ambient: the mesh without sidecars', 'layer 7 rules need an extra proxy', .5); s.w(2.6); });
  }
};

SC.breaker = {
  h: 366, alt: 'Retries multiply through three layers, a circuit breaker stops sending to the failing pod',
  build(s) {
    const X = [44, 148, 252], nm = ['gateway', 'portal', 'search'], A = X.map((x, i) => PB(s, x, 76, nm[i], '1 call', 'mbox', 84, 52)), D = PB(s, 356, 76, 'pricing', '1 call', 'donebox ok', 76, 52); [86, 190, 294].forEach(x => s.wire(`M${x} 76H${x + (x > 280 ? 24 : 20)}`)); const pods = [120, 200, 280].map((x, i) => PB(s, x, 196, 'pricing ' + (i + 1), 'ok', 'donebox ok', 74, 50, 8)); const px = s.t(200, 156, '', 'lb'); s.hide(pods); const st = FOOT(s, 276), tm = s.t(200, 250, '', 'mono');
    s.step('One click goes through four services. The last one, pricing, gets slow and starts to fail.', null, () => { s.flow([[44, 76], [148, 76], [252, 76], [350, 76]], '1', 'val', .4, .2); s.cls(D, 'donebox err', 1.4); s.shake(D, 1.4); st('one weak spot at the end', '', .5); s.w(1.8); });
    s.step('Every layer tries three times, with the best intentions. 3 × 3 × 3 means 27 calls for one click, exactly when pricing needs rest.', 'attempts:', () => { [['3 calls', 1], ['9 calls', 2]].forEach(([t, i]) => { s.txt(A[i].s, t, .3 + i * .5); s.cls(A[i], 'mbox warn', .3 + i * .5); s.pop(A[i], .3 + i * .5); }); s.txt(D.s, '27 calls', 1.9); s.pop(D, 1.9, 1.3); st('a retry storm', 'your own services attack each other', 1.9); s.w(2.4); });
    s.step('Rule 1: retry in one layer only, few times, with growing random waits, and only if repeating is safe. Never repeat a payment without an idempotency key.', 'retryOn', () => { ['1 call', '1 call', '1 call'].forEach((t, i) => { s.txt(A[i].s, t, .1); s.cls(A[i], 'mbox', .1); }); s.txt(D.s, '3 calls', .3); s.cls(D, 'donebox warn', .3); s.pop(A[2], .5); st('retry once, close to the problem', 'backoff plus jitter', .3); s.w(1); });
    s.step('Rule 2: look closer. Only pod 2 of pricing is broken. The proxy counts: five errors in a row, and it takes this pod out for 30 seconds.', ['consecutive5xxErrors', 'baseEjectionTime'], () => { s.show(pods, .1); s.txt(px, 'the pods behind pricing', .1); for (let i = 1; i <= 5; i++) s.txt(pods[1].s, 'error ' + i, .4 + i * .2); s.cls(pods[1], 'donebox warn', .6); s.cls(pods[1], 'donebox err', 1.6); s.txt(pods[1].s, 'out, 30 s', 1.7); s.shake(pods[1], 1.7); st('outlier detection', 'a circuit breaker for each pod', .6); s.w(2.2); });
    s.step('Now requests go only to the good pods, and the user notices nothing. After the break pod 2 gets another chance.', null, () => { [120, 280, 120].forEach((x, i) => s.flow([[356, 96], [x, 180]], 'req', 'val', .5, .1 + i * .3)); s.txt(D.s, '1 call', .5); s.cls(D, 'donebox ok', .5); s.txt(tm, 'after 30 s', 1.4); s.cls(pods[1], 'donebox ok', 1.7); s.txt(pods[1].s, 'ok', 1.7); s.pop(pods[1], 1.7); st('fail fast, heal quietly', '', .6); s.w(2.1); });
  }
};

SC.argocd = {
  h: 384, alt: 'Git holds the wish, Argo CD compares it with the cluster and corrects it',
  build(s) {
    const ci = s.node(52, 58, 'workflow', 'CI build', null, 'chip', 88, 66), git = s.node(200, 58, 'git-branch', 'Git config', 'search: 1.4', 'chan', 116, 82), ecr = s.node(346, 58, 'container', 'ECR', null, 'chip', 84, 66), argo = s.node(200, 184, 'refresh-cw', 'Argo CD', 'Synced', 'mbox', 116, 82), cl = s.node(346, 184, 'boxes', 'cluster', 'search: 1.4', 'donebox ok', 92, 82), you = s.node(52, 184, 'user', 'you', null, 'chip', 80, 66); s.wire('M96 58H142'); s.wire('M200 99V143'); s.wire('M258 184H300'); s.hide(you); const st = FOOT(s, 270), res = s.t(200, 330, '', 'mono');
    s.step('Git holds the wish: which version runs where. Argo CD runs in the cluster, reads Git and compares it with reality. Both say 1.4: Synced.', 'repoURL', () => { s.flow([[200, 80], [200, 170]], '1.4', 'ready', .6, .2); s.flow([[340, 184], [214, 184]], '1.4', 'done', .6, .2); s.pop(argo, 1); st('wish = reality', 'the Kubernetes idea, one level higher', .4); s.w(1.4); });
    s.step('You merge a pull request. CI tests, builds image 1.5 and pushes it to ECR. Then it changes one line in the config repo. CI never touches the cluster.', null, () => { s.flow([[60, 40], [200, 14], [346, 40]], '1.5', 'val', .5, .2); s.flow([[70, 62], [190, 62]], '1.5', 'val', .6, 1.4); s.txt(git.s, 'search: 1.5', 2); s.cls(git, 'chan on', 2); s.pop(git, 2); st('the release is a commit', 'no cluster password in the pipeline', 1); s.w(2.4); });
    s.step('Argo CD looks at Git about every 3 minutes, or at once if Git sends a webhook. It sees the difference: OutOfSync. Then it applies the change.', 'automated:', () => { s.flow([[200, 80], [200, 170]], '1.5', 'val', .6, .1); s.txt(argo.s, 'OutOfSync', .7); s.cls(argo, 'mbox warn', .7); s.pop(argo, .7); s.flow([[214, 184], [330, 184]], 'apply', 'val', .6, 1.3); s.txt(cl.s, 'search: 1.5', 1.9); s.pop(cl, 1.9); s.txt(argo.s, 'Synced', 2.3); s.cls(argo, 'mbox ok', 2.3); s.cls(git, 'chan', .5); st('pull, not push', 'the cluster fetches its own state', .6); s.w(2.6); });
    s.step('Somebody changes the cluster by hand at night. Argo CD notices the drift and, with self-heal on, puts it back to what Git says.', 'selfHeal', () => { s.show(you, .1); s.flow([[52, 200], [52, 246], [346, 246], [346, 200]], 'kubectl', 'err', .4, .3); s.txt(cl.s, 'search: test', 1.5); s.cls(cl, 'donebox err', 1.5); s.txt(argo.s, 'OutOfSync', 1.7); s.cls(argo, 'mbox warn', 1.7); s.flow([[214, 184], [330, 184]], '1.5', 'val', .5, 2); s.txt(cl.s, 'search: 1.5', 2.5); s.cls(cl, 'donebox ok', 2.5); s.txt(argo.s, 'Synced', 2.7); s.cls(argo, 'mbox ok', 2.7); st('drift is repaired', 'Git is the only truth', 1.7); s.w(3); });
    s.step('Version 1.5 is bad? Revert the commit. The history shows who changed what and when. `kubectl rollout undo` would be undone by self-heal.', 'targetRevision', () => { s.txt(res, 'git revert', .1); s.txt(git.s, 'search: 1.4', .3); s.cls(git, 'chan on', .3); s.pop(git, .3); s.flow([[200, 80], [200, 170]], '1.4', 'val', .5, .7); s.flow([[214, 184], [330, 184]], '1.4', 'val', .5, 1.4); s.txt(cl.s, 'search: 1.4', 1.9); s.pop(cl, 1.9); st('rollback = revert the commit', '', .5); s.w(2.3); });
  }
};

SC.canary = {
  h: 372, alt: 'Traffic moves to the new version step by step, and back if the errors rise', params: [{ k: 'e', label: 'Errors in the new version, %', opts: [0, 8], def: 0 }],
  build(s) {
    const bad = s.p.e > 0; const rt = PB(s, 60, 120, 'weights', 'ALB or mesh', 'mbox', 98, 56), a = PB(s, 330, 66, 'old: v1', '95% of users', 'donebox ok', 120, 56), b = PB(s, 330, 174, 'new: v2', 'not used', 'pbox', 120, 56); const wa = s.wire('M109 112L270 66', 'ready'), wb = s.wire('M109 128L270 174', 'dash'); s.txt(a.s, '100% of users', 0); const st = FOOT(s, 296); s.t(12, 240, 'share of v2', 'lb', 'start'); const br = s.bar(92, 230, 0, 14, 'run', 296), er = s.t(388, 264, '', 'mono', 'end');
    const go = (p, at) => { s.wd(br, 296 * p / 100, .5, at); s.txt(a.s, (100 - p) + '% of users', at + .3); s.txt(b.s, p + '% of users', at + .3); }, send = (n, k, at) => { for (let i = 0; i < n; i++) { const v = i % n < k; s.flow([[74, 120], v ? [316, 174] : [316, 66]], v ? 'v2' : 'v1', v ? 'val' : 'ready', .6, at + i * .22); } };
    s.step('Version 2 starts next to version 1 with zero traffic. Nobody is affected yet, and you can test it in peace.', null, () => { s.cls(b, 'donebox ok', .3); s.pop(b, .3); send(3, 0, .3); st('deployed is not released', '', .4); s.w(1.6); });
    s.step('5 percent of the traffic goes to v2. Not 5 percent of the pods: the load balancer or the mesh divides requests by weight.', 'setWeight: 5\n', () => { go(5, .1); s.cls(wb, 'on', .2); send(5, 1, .4); st('a small, real test', '', .4); s.w(2.1); });
    s.step(bad ? 'Now wait and measure. The error rate of v2 is 8 percent, the old version has 0.2. The rule says: stop above 1 percent.' : 'Now wait and measure: errors and latency of v2 against v1. Both look the same.', 'analysis:', () => { s.txt(er, bad ? 'v1 0.2%  v2 8%' : 'v1 0.2%  v2 0.2%', .2); s.pop(er, .3); if (bad) { s.cls(b, 'donebox err', .6); s.shake(b, .6); } st(bad ? 'v2 is worse: stop' : 'no difference: go on', 'compare with the old one at the same time', .5); s.w(1.2); });
    if (bad) { s.step('Back to zero, automatically and in seconds. One in twenty users was affected for a short time, not all of them.', null, () => { go(0, .1); s.cls(wb, 'dash', .3); send(4, 0, .5); st('abort: weight back to 0', 'the old pods never went away', .3); s.w(1.9); }); }
    else { s.step('25, then 50 percent. After each step comes a pause with a check. A machine can do the whole thing without you.', 'setWeight: 25', () => { go(25, .1); send(4, 1, .3); go(50, 1.6); send(4, 2, 1.8); st('step, pause, check', 'Argo Rollouts does this', .4); s.w(3.2); }); s.step('100 percent. Version 1 stays for a little while, just in case. Then it is removed.', 'setWeight: 100', () => { go(100, .1); s.cls(wa, 'dash', .5); s.cls(a, 'pbox', .6); send(3, 3, .5); st('done', 'a rewrite in another language follows the same pattern', .5); s.w(1.8); }); }
  }
};

/* Book 2, still diagrams */
const ar = (s, d, c) => s.arrow(d, c || 'ar');
DG.bigpicture = { h: 470, alt: 'Map of book 2: Git and Argo CD on the left, the VPC with ALB, pods and data in the middle, AWS services on the right',
  draw(s) {
    s.node(48, 40, 'users', 'users', null, 'chip', 74, 62); s.node(150, 40, 'book-open', 'Route 53', null, 'chan', 84, 62); ar(s, 'M86 40H104', 'ar on'); s.box(8, 88, 384, 250, null, null, 'lane'); s.t(20, 110, 'your VPC', 'nm', 'start'); s.t(380, 110, 'Part 1', 'val', 'end'); ar(s, 'M150 72V126', 'ar on');
    PB(s, 150, 150, 'ALB', 'public subnet', 'mbox on', 130, 46, 8); s.t(230, 154, 'Part 2', 'val', 'start'); ar(s, 'M150 174V194', 'ar on'); s.box(20, 198, 260, 82, null, null, 'room'); s.t(32, 218, 'EKS nodes, private subnet', 'lb', 'start');[64, 150, 236].forEach((x, i) => PB(s, x, 250, 'pod', i === 1 ? '+ proxy' : null, 'donebox ok', 76, 44, 8)); s.t(290, 226, 'Part 3', 'val', 'start'); s.t(290, 244, 'scaling', 'lb', 'start'); s.t(290, 268, 'Part 4', 'val', 'start'); s.t(290, 286, 'mesh', 'lb', 'start'); PB(s, 150, 312, 'RDS, Redis, MSK', null, 'chan', 180, 32, 8); ar(s, 'M150 274V292');
    s.node(64, 390, 'git-branch', 'Git', null, 'chan', 90, 62); s.node(200, 390, 'refresh-cw', 'Argo CD', null, 'mbox', 100, 62); ar(s, 'M110 390H145'); ar(s, 'M200 358V342'); s.t(200, 440, 'Part 5', 'val'); s.node(336, 390, 'cloud', 'S3, DynamoDB', null, 'chip', 112, 62); ar(s, 'M336 358V342'); s.t(336, 440, 'over endpoints', 'lb'); s.t(200, 463, 'follow the yellow line: that is one request', 'nm sm');
  } };
DG.ekssplit = { h: 288, alt: 'Who is responsible for what with different ways to run nodes',
  draw(s) {
    s.t(152, 22, 'managed', 'nm sm'); s.t(152, 38, 'node group', 'nm sm'); s.t(250, 22, 'Auto', 'nm sm'); s.t(250, 38, 'Mode', 'nm sm'); s.t(344, 30, 'Fargate', 'nm sm');[['control plane', 'AAA'], ['machines', 'yAA'], ['patches', 'yAA'], ['scaling nodes', 'yAA'], ['your app', 'yyy']].forEach(([t, v], i) => { const y = 66 + i * 40; s.t(10, y + 5, t, 'nm sm', 'start');[152, 250, 344].forEach((x, k) => PB(s, x, y, v[k] === 'A' ? 'AWS' : 'you', null, v[k] === 'A' ? 'donebox ok' : 'parkbox warn', 82, 32, 8)); }); s.t(200, 276, 'less work for you, less freedom, a higher price', 'nm sm');
  } };
DG.vpc = { h: 300, alt: 'Route tables decide: the public one has a way out, the private one goes through NAT',
  draw(s) {
    [['public subnet', [['10.0.0.0/16', 'stay inside'], ['everything else', 'internet gateway']], 14, 'chan on'], ['private subnet', [['10.0.0.0/16', 'stay inside'], ['everything else', 'NAT gateway']], 134, 'mbox']].forEach(([t, r, y, c]) => { s.box(8, y, 384, 106, null, null, c); s.t(22, y + 24, t + ': route table', 'nm', 'start'); r.forEach(([a, b], i) => { const Y = y + 52 + i * 32; s.t(22, Y + 5, a, 'mono', 'start'); ar(s, `M170 ${Y}H214`); s.t(228, Y + 5, b, 'nm sm', 'start'); }); }); s.t(200, 266, 'the last line is the only difference', 'nm sm'); s.t(200, 288, 'route = is there a way? security group = may I pass?', 'lb');
  } };
DG.vpccni = { h: 262, alt: 'Overlay networks wrap packets, the VPC CNI does not',
  draw(s) {
    s.t(12, 26, 'overlay: other clusters', 'nm', 'start'); PB(s, 50, 72, 'pod', '192.168.1.4', 'mbox', 90, 46, 8); s.box(120, 44, 160, 56, null, null, 'parkbox warn'); PB(s, 200, 76, 'packet', null, 'chan', 100, 26, 6); s.t(200, 58, 'envelope: node to node', 'lb'); PB(s, 350, 72, 'pod', '192.168.2.9', 'mbox', 90, 46, 8); ar(s, 'M95 72H116'); ar(s, 'M280 72H300'); s.wire('M10 116H390', 'dash');
    s.t(12, 144, 'Amazon VPC CNI', 'nm', 'start'); PB(s, 50, 190, 'pod', '10.0.1.23', 'donebox ok', 90, 46, 8); PB(s, 200, 190, 'packet', null, 'chan on', 100, 32, 6); PB(s, 350, 190, 'pod', '10.0.2.7', 'donebox ok', 90, 46, 8); ar(s, 'M95 190H146', 'ar on'); ar(s, 'M250 190H301', 'ar on'); s.t(200, 236, 'no envelope: AWS tools can see and reach the pods', 'nm sm'); s.t(200, 256, 'the price: every pod uses up a VPC address', 'lb');
  } };
DG.ipfull = { h: 280, alt: 'Four fixes for running out of addresses',
  draw(s) {
    [['1', 'smaller reserve', 'WARM_IP_TARGET', 'quick, do it today'], ['2', 'blocks of 16', 'prefix delegation', 'more pods per node'], ['3', 'second range', '100.64.0.0/10', 'the usual fix'], ['4', 'IPv6 cluster', 'never runs out', 'only for new clusters']].forEach(([n, a, b, c], i) => { const y = 32 + i * 56; s.box(8, y - 24, 384, 50, null, null, i === 2 ? 'pbox on' : 'pbox', { r: 10 }); s.tok(n, 34, y + 1, 'run', 14); s.t(60, y - 1, a, 'nm sm', 'start'); s.t(60, y + 16, b, 'lb', 'start'); s.t(380, y + 6, c, 'nm sm', 'end'); }); s.t(200, 264, 'plan it on day one: a subnet cannot grow later', 'nm sm');
  } };
DG.podpath = { h: 270, alt: 'Which caller can use which address',
  draw(s) {
    s.t(188, 24, 'ClusterIP', 'nm sm'); s.t(272, 24, 'pod IP', 'nm sm'); s.t(354, 24, 'internal LB', 'nm sm');[['another pod', 'yes', 'yes', 'yes'], ['EC2, Lambda in VPC', 'no', 'yes', 'yes'], ['VPN, peered VPC', 'no', 'yes', 'yes'], ['the internet', 'no', 'no', 'no']].forEach(([t, ...v], i) => { const y = 58 + i * 44; s.t(10, y + 5, t, 'nm sm', 'start'); v.forEach((q, k) => PB(s, [188, 272, 354][k], y, q, null, q === 'yes' ? 'donebox ok' : 'pbox err', 68, 32, 8)); }); s.t(200, 242, 'the ClusterIP exists only inside the cluster', 'nm sm'); s.t(200, 262, 'yes = with a route and a matching security group', 'lb');
  } };
DG.egress = { h: 274, alt: 'Decision path for outgoing traffic',
  draw(s) {
    [['is it inside my VPC?', 'call it directly'], ['is it S3 or DynamoDB?', 'gateway endpoint'], ['another AWS service?', 'interface endpoint'], ['none of these?', 'NAT gateway']].forEach(([q, a], i) => { const y = 32 + i * 56; PB(s, 108, y, q, null, 'chan', 194, 38, 8); ar(s, `M206 ${y}H244`, 'ar on'); s.t(224, y - 8, 'yes', 'lb'); PB(s, 318, y, a, null, i === 3 ? 'parkbox warn' : 'donebox ok', 144, 38, 8); if (i < 3) { ar(s, `M108 ${y + 20}V${y + 34}`); s.t(122, y + 31, 'no', 'lb', 'start'); } }); s.t(200, 252, 'from cheap to expensive', 'nm sm');
  } };
DG.podid = { h: 292, alt: 'IRSA and Pod Identity side by side',
  draw(s) {
    s.t(100, 22, 'IRSA (2019)', 'nm'); s.t(300, 22, 'Pod Identity (2023)', 'nm'); [[12, ['OIDC provider', 'one per cluster'], ['trust policy', 'names the cluster'], ['annotation', 'on the ServiceAccount'], 'mbox'], [212, ['agent add-on', 'on every node'], ['trust policy', 'same everywhere'], ['association', 'one EKS API call'], 'donebox ok']].forEach(([x, a, b, c, k]) => { s.box(x, 34, 176, 186, null, null, 'lane');[a, b, c].forEach(([t, u], i) => PB(s, x + 88, 68 + i * 60, t, u, k, 156, 50, 8)); }); s.t(200, 246, 'both end the same way: short-lived keys for one pod', 'nm sm'); s.t(200, 268, 'new work: Pod Identity. Fargate: IRSA', 'lb');
  } };
DG.albtarget = { h: 250, alt: 'ALB, NLB and VPC Lattice compared',
  draw(s) {
    [['ALB', 'layer 7: HTTP, gRPC', 'websites and APIs', 'split'], ['NLB', 'layer 4: TCP, UDP', 'fixed IPs, huge load', 'zap'], ['VPC Lattice', 'layer 7, service to service', 'across VPCs, accounts', 'network']].forEach(([a, b, c, i], n) => { const y = 10 + n * 68; s.box(8, y, 384, 60, null, null, n ? 'pbox' : 'pbox on'); s.icon(34, y + 30, i, 26); s.t(62, y + 26, a, 'nm', 'start'); s.t(62, y + 46, b, 'lb', 'start'); s.t(380, y + 36, c, 'nm sm', 'end'); }); s.t(200, 236, 'for all three: target type ip', 'nm sm');
  } };
DG.albctl = { h: 262, alt: 'Words in Kubernetes and their counterparts in AWS',
  draw(s) {
    s.t(100, 22, 'you write', 'nm'); s.t(300, 22, 'AWS gets', 'nm');[['Ingress', 'ALB and listener'], ['rule: host, path', 'listener rule'], ['Service', 'target group'], ['ready pod', 'target: IP and port'], ['Service: LoadBalancer', 'NLB']].forEach(([a, b], i) => { const y = 52 + i * 38; PB(s, 100, y, a, null, 'chan', 176, 32, 8); ar(s, `M190 ${y}H208`, 'ar on'); PB(s, 300, y, b, null, 'mbox', 176, 32, 8); }); s.t(200, 250, 'the controller is the translator', 'nm sm');
  } };
DG.zerodown = { h: 306, alt: 'The timing rule for shutdown behind an ALB',
  draw(s) {
    s.t(10, 26, 'who must be longer than whom', 'nm', 'start');[['longest normal request: 5 s', 60, 'ready'], ['preStop pause: 15 s', 130, 'vio'], ['deregistration delay: 30 s', 210, 'hot'], ['grace period: 60 s', 330, 'done']].forEach(([t, w, c], i) => { const y = 48 + i * 48; s.t(12, y + 10, t, 'nm sm', 'start'); s.bar(12, y + 18, w, 14, c); }); s.t(200, 260, 'each bar must fit into the next one', 'nm sm'); s.t(200, 282, 'and the ALB idle timeout (60 s) must be', 'lb'); s.t(200, 298, 'shorter than the keep-alive of your app', 'lb');
  } };
DG.nodescale = { h: 270, alt: 'The chain from traffic to machines, and how long each link takes',
  draw(s) {
    [['chart-line', 'load rises', 'at once'], ['gauge', 'HPA sees it', '15 to 60 s'], ['server', 'new machine', '30 to 90 s'], ['container', 'image pulled', '5 to 60 s'], ['circle-check', 'app is ready', '2 to 60 s']].forEach(([i, a, b], k) => { const y = 28 + k * 42; s.icon(28, y, i, 22); s.t(52, y + 5, a, 'nm sm', 'start'); s.bar(160, y - 6, [6, 60, 90, 60, 60][k], 12, k === 2 ? 'hot' : 'ready'); s.t(390, y + 5, b, 'mono', 'end'); if (k < 4) s.wire(`M28 ${y + 13}V${y + 29}`); }); s.t(200, 240, 'rough figures: together often one to three minutes', 'nm sm'); s.t(200, 260, 'so keep a reserve, small images and a fast start', 'lb');
  } };
DG.keda = { h: 256, alt: 'Which signal to scale on, by type of work',
  draw(s) {
    [['cpu', 'calculates a lot', 'CPU'], ['globe', 'API, mostly waiting', 'requests per second'], ['plug', 'WebSocket server', 'open connections'], ['inbox', 'Kafka or SQS consumer', 'lag or queue length'], ['clock', 'known rush at 9 a.m.', 'schedule']].forEach(([i, a, b], k) => { const y = 28 + k * 42; s.icon(26, y, i === 'plug' ? 'repeat' : i, 22); s.t(48, y + 5, a, 'lb', 'start'); PB(s, 316, y, b, null, 'chan', 152, 32, 8); ar(s, `M216 ${y}H236`); }); s.t(200, 246, 'scale on what makes your users wait', 'nm sm');
  } };
DG.grpclb = { h: 252, alt: 'A shared taxi booked for the day compared with single rides',
  draw(s) {
    s.box(8, 10, 384, 92, 'layer 4: counts connections', 'one taxi, booked for the whole day', 'parkbox warn'); [0, 1, 2, 3, 4].forEach(i => s.tok('', 190 + i * 22, 78, 'run', 8)); ar(s, 'M290 78H322', 'ar on'); s.item('pod 1', 352, 78, 'err', 54); s.box(8, 112, 384, 92, 'layer 7: counts requests', 'every ride gets the next free taxi', 'donebox ok');['pod 1', 'pod 2', 'pod 3'].forEach((t, i) => { s.tok('', 214 + i * 66, 164, 'run', 7); s.item(t, 214 + i * 66, 186, 'done', 58); }); s.t(200, 230, 'long connections need layer 7 or a smart client', 'nm sm');
  } };
DG.hashring = { h: 280, alt: 'Where consistent hashing appears, and three ways to send a user to the same pod',
  draw(s) {
    [['cookie (sticky session)', 'ALB', 'simple, but uneven load', 'chan'], ['client IP', 'Service', 'bad: many users share one IP', 'parkbox warn'], ['hash of user ID', 'mesh, Envoy', 'good for caches', 'donebox ok']].forEach(([a, b, c, k], i) => { const y = 10 + i * 62; s.box(8, y, 384, 54, null, null, k); s.t(22, y + 24, a, 'nm sm', 'start'); s.t(22, y + 42, c, 'lb', 'start'); s.t(380, y + 33, b, 'nm sm', 'end'); }); s.t(200, 218, 'the same idea sits inside', 'lb'); s.t(200, 238, 'DynamoDB, Cassandra, CDNs, Redis clients', 'nm sm'); s.t(200, 266, 'best of all: keep no state in the pod', 'nm sm');
  } };
DG.sidecar = { h: 256, alt: 'Library, sidecar or node agent: where should a shared feature live',
  draw(s) {
    [['library', 'inside the app', 'fast, but once per language', 'code', 'mbox'], ['sidecar', 'one per pod', 'any language, costs memory', 'container', 'chan on'], ['node agent', 'one per node', 'cheap, less separation', 'server', 'chip']].forEach(([a, b, c, i, k], n) => { const y = 10 + n * 70; s.box(8, y, 384, 60, null, null, k); s.icon(34, y + 30, i, 26); s.t(62, y + 26, a, 'nm', 'start'); s.t(62, y + 46, b, 'lb', 'start'); s.t(382, y + 36, c, 'lb', 'end'); }); s.t(200, 240, 'start with the library, move out when it hurts', 'nm sm');
  } };
DG.mesh = { h: 282, alt: 'When you need a mesh and when you do not',
  draw(s) {
    s.t(100, 22, 'you can wait', 'nm'); s.t(300, 22, 'time for a mesh', 'nm'); s.box(12, 34, 176, 158, null, null, 'chip'); s.box(212, 34, 176, 158, null, null, 'pbox on');['fewer than 10 services', 'one language', 'one team', 'TLS at the ALB is enough'].forEach((t, i) => s.t(100, 64 + i * 34, t, 'lb'));['encryption is required', 'many languages', 'canary by percent', 'who calls whom?'].forEach((t, i) => s.t(300, 64 + i * 34, t, 'lb')); s.t(200, 222, 'choices: Istio, Linkerd, Cilium, VPC Lattice', 'nm sm'); s.t(200, 244, 'AWS App Mesh ended on 30 September 2026', 'lb'); s.t(200, 272, 'a mesh solves problems and brings its own', 'nm sm');
  } };
DG.breaker = { h: 268, alt: 'The three states of a circuit breaker',
  draw(s) {
    PB(s, 74, 60, 'closed', 'all calls pass', 'donebox ok', 124, 58); PB(s, 326, 60, 'open', 'refuse at once', 'pbox err', 124, 58); PB(s, 200, 186, 'half open', 'let a few through', 'parkbox warn', 140, 58); ar(s, 'M138 50H260', 'ar'); s.t(200, 40, 'too many errors', 'lb'); ar(s, 'M318 90L262 154'); s.t(282, 116, 'after a pause', 'lb', 'end'); s.t(324, 144, 'fails again', 'lb', 'start'); ar(s, 'M140 154L86 92', 'ar on'); s.t(94, 134, 'works again', 'lb', 'end'); s.arrow('M270 176L338 94', 'ar warn'); s.t(200, 246, 'like the fuse at home: better dark than on fire', 'nm sm');
  } };
DG.argocd = { h: 276, alt: 'Push and pull deployment compared',
  draw(s) {
    s.t(12, 24, 'push: the pipeline enters the cluster', 'nm', 'start'); PB(s, 70, 68, 'pipeline', 'holds the keys', 'parkbox warn', 116, 50); ar(s, 'M130 68H262', 'ar warn'); s.t(196, 58, 'kubectl apply', 'lb'); PB(s, 326, 68, 'cluster', null, 'chip', 116, 50); s.wire('M10 112H390', 'dash'); s.t(12, 142, 'pull (GitOps): the cluster fetches', 'nm', 'start'); PB(s, 70, 188, 'Git', 'the only truth', 'chan', 116, 50); s.box(214, 158, 174, 62, null, null, 'chip'); PB(s, 262, 188, 'Argo CD', null, 'mbox on', 84, 38, 8); PB(s, 350, 188, 'app', null, 'donebox ok', 56, 38, 8); ar(s, 'M216 188H132', 'ar on'); s.t(172, 178, 'reads', 'lb'); s.t(200, 246, 'no outside key to your cluster, and a full history', 'nm sm'); s.t(200, 266, 'manual changes do not survive', 'lb');
  } };
DG.canary = { h: 262, alt: 'What tells you to go on and what tells you to stop',
  draw(s) {
    s.box(8, 10, 186, 176, 'watch', 'v2 against v1, same time', 'chan'); s.box(206, 10, 186, 176, 'decide before', 'not during', 'mbox');['error rate', 'p99 latency', 'business: bookings per min', 'CPU and memory'].forEach((t, i) => s.t(22, 74 + i * 28, t, i === 2 ? 'lb' : 'nm sm', 'start'));['stop above 1% errors', 'stop if p99 is 20% worse', 'at least 500 requests', 'who may override?'].forEach((t, i) => s.t(220, 74 + i * 28, t, 'lb', 'start')); s.t(200, 214, 'a canary without numbers is only a slow release', 'nm sm'); s.t(200, 238, 'the limits are examples: choose your own', 'lb');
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
