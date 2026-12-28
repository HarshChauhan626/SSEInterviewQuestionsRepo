{
const GUIDE = {"key":"guide-k8s-masterclass-1"};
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
/* Part 1, scenes: the machine and the pod */
/* small box given by its centre */
const PB = (s, x, y, t, sub, cls = 'donebox ok', w = 108, h = 50, r = 12) => s.box(x - w / 2, y - h / 2, w, h, t, sub, cls, { c: 1, r });

/* hero: replicas and self-healing */
SC.survive = {
  h: 344, alt: 'A Service sends requests to several pods, one pod dies and is replaced', params: [{ k: 'n', label: 'Copies (replicas)', opts: [1, 2, 4], def: 2 }],
  build(s) {
    const n = s.p.n, Y = { 1: [170], 2: [128, 212], 4: [70, 137, 204, 271] }[n], nm = ['a', 'b', 'c', 'd'];
    s.wire('M82 170H118'); const wr = Y.map(y => s.wire(`M214 170L274 ${y}`));
    s.node(44, 170, 'users', 'users', null, 'chip', 74, 68); const svc = s.node(166, 170, 'split', 'Service', '10.100.7.3', 'chan', 96, 84);
    const ctl = s.box(14, 10, 200, 46, 'Deployment', `want ${n}, have ${n}`, 'mbox', { c: 1 });
    const P = Y.map((y, i) => PB(s, 330, y, 'pod ' + nm[i], '10.0.1.1' + (i + 1), 'donebox ok', 112)), N = PB(s, 330, Y[0], 'pod x', '10.0.1.57', 'parkbox warn', 112); s.hide(N);
    const foot = s.t(200, 328, '', 'big'); let ok = 0, bad = 0;
    const req = (i, at, fail) => { s.flow([[84, 170], [166, 170], [fail ? 246 : 282, fail ? 170 + (Y[i] - 170) * .5 : Y[i]]], 'req', fail ? 'err' : 'val', .34, at); fail ? bad++ : ok++; s.txt(foot, `answered ${ok}, failed ${bad}`, at + .72); };
    s.step(`You ask for \`replicas: ${n}\`. Kubernetes starts ${n === 1 ? 'one copy' : n + ' copies'}, and a Service puts one fixed address in front.`, 'replicas:', () => { s.pop(ctl); P.forEach((p, i) => s.pop(p, .3 + i * .15)); s.pop(svc, 1); s.w(1.4); });
    s.step('Users only know the Service. It hands each new connection to one of the pods that is ready.', 'port: 80', () => { for (let k = 0; k < 4; k++) req(k % n, k * .55); s.w(2.6); });
    s.step(n === 1 ? 'The only pod crashes. There is nobody left to answer, so every request fails.' : 'One pod crashes. The Service drops it from its list, and the others keep answering.', null, () => { s.cls(P[0], 'donebox err'); s.shake(P[0]); s.txt(P[0].s, 'gone', .2); s.cls(wr[0], 'bad', .2); s.txt(ctl.s, `want ${n}, have ${n - 1}`, .5); for (let k = 0; k < 3; k++) req(n === 1 ? 0 : 1 + k % (n - 1), .6 + k * .55, n === 1); s.w(2.7); });
    s.step(`A controller sees the gap: want ${n}, have ${n - 1}. It creates a replacement straight away. Nobody had to be woken up.`, null, () => { s.cls(ctl, 'mbox on'); s.pop(ctl); s.fade(P[0], 0, .3, .4); s.show(N, .8); s.txt(N.s, 'starting', 0); s.txt(foot, 'comparing wish and reality, all day', .3); s.w(1.4); });
    s.step('The new pod has a new name and a new IP. Once it reports ready, it gets traffic. The Service address never changed.', 'readinessProbe', () => { s.cls(ctl, 'mbox'); s.cls(N, 'donebox ok'); s.txt(N.s, '10.0.1.57'); s.pop(N); s.cls(wr[0], 'on'); s.txt(ctl.s, `want ${n}, have ${n}`); req(0, .6); if (n > 1) req(1, 1.1); s.w(2.1); });
  }
};

SC.controlplane = {
  h: 352, alt: 'A manifest travels through the API server, etcd, controllers, the scheduler and the kubelet',
  build(s) {
    s.wire('M86 58H144'); s.wire('M256 58H314'); s.wire('M160 92L84 146'); s.wire('M200 92V146'); s.wire('M236 92L318 146');
    s.node(46, 58, 'terminal', 'kubectl', null, 'chip', 80, 66); const api = s.node(200, 58, 'server', 'API server', null, 'pbox on', 112, 66), et = s.node(354, 58, 'database', 'etcd', null, 'chan', 80, 66);
    const con = s.node(64, 180, 'settings', 'controllers', null, 'mbox', 112, 66), sch = s.node(196, 180, 'target', 'scheduler', null, 'mbox', 104, 66);
    s.box(264, 148, 128, 156, 'worker node', null, 'lane'); const kl = PB(s, 328, 200, 'kubelet', null, 'mbox', 104, 34), pod = PB(s, 328, 264, 'pod', 'no image yet', 'parkbox', 104, 52); s.hide(pod);
    const foot = s.t(126, 264, '', 'big'), f2 = s.t(126, 286, '', 'lb');
    s.step('You send a YAML file to the API server. It checks who you are, whether you may do this, and whether the file is valid.', 'kubectl apply', () => { s.flow([[60, 58], [176, 58]], 'yaml', 'val', .8, .2); s.pop(api, 1.1); s.txt(foot, 'one front door', 1); s.txt(f2, 'authenticate, authorise, admit', 1); s.w(1.6); });
    s.step('It saves your wish in etcd, the cluster\'s database. At this moment nothing runs yet.', null, () => { s.flow([[226, 58], [340, 58]], 'save', 'ready', .8); s.pop(et, .9); s.txt(foot, 'a wish, nothing runs', .9); s.txt(f2, 'desired state is stored', .9); s.w(1.4); });
    s.step('Controllers watch for changes. One sees the Deployment and writes down three Pod objects. They have no node yet.', 'kind: Deployment', () => { s.flow([[176, 84], [84, 160]], 'new!', 'ready', .7); s.pop(con, .8); s.flow([[84, 160], [176, 84]], '3 pods', 'vio', .7, 1.1); s.txt(foot, '3 pods on paper', 1.8); s.txt(f2, 'node: none', 1.8); s.w(2); });
    s.step('The scheduler looks for pods without a node. It picks a good node and writes that choice back.', null, () => { s.flow([[200, 84], [200, 158]], 'where?', 'ready', .6); s.pop(sch, .7); s.flow([[200, 158], [200, 84]], 'node 2', 'vio', .6, 1); s.txt(foot, 'node: node 2', 1.6); s.txt(f2, 'the scheduler starts nothing', 1.6); s.w(1.8); });
    s.step('The kubelet on that node sees a pod with its name on it. It pulls the image and starts the containers.', 'image:', () => { s.flow([[232, 84], [312, 176]], 'yours', 'ready', .7); s.pop(kl, .8); s.show(pod, 1); s.txt(pod.s, 'pulling image', 1); s.cls(pod, 'donebox ok', 1.9); s.txt(pod.s, 'running', 1.9); s.pop(pod, 1.9); s.txt(foot, 'now it runs', 1.9); s.txt(f2, 'status goes back to the API', 1.9); s.w(2.3); });
    s.step('Look at the arrows: nobody talks to anybody directly. Everyone watches the API server. If one part restarts, it reads the state and carries on.', null, () => { s.pop(api); s.flow([[312, 176], [232, 84]], 'ready', 'done', .7, .2); s.txt(foot, 'all through one place', .4); s.txt(f2, 'watch, compare, act', .4); s.w(1.2); });
  }
};

SC.pod = {
  h: 336, alt: 'Containers join one pod and share its address and disk',
  build(s) {
    s.box(24, 20, 352, 232, null, null, 'room'); s.t(40, 44, 'pod', 'nm', 'start'); const ip = s.t(360, 44, 'IP: none', 'mono', 'end');
    const pa = PB(s, 200, 86, 'pause', 'holds the network', 'chip', 146, 48), app = PB(s, 110, 164, 'your Go API', 'port 8080', 'mbox', 128, 58), sc = PB(s, 290, 164, 'log helper', 'port 9000', 'chan', 128, 58), vol = PB(s, 200, 226, 'shared folder /logs', null, 'lane', 220, 34); s.hide([pa, app, sc, vol]);
    const w = s.over(s.wire('M174 164H226', 'on')), l1 = s.wire('M110 193V209'), l2 = s.wire('M290 193V209'); s.hide([w, l1, l2]); const foot = s.t(200, 284, '', 'big'), f2 = s.t(200, 308, '', 'lb');
    s.step('Every pod starts with a tiny hidden container called pause. It does nothing except hold the pod\'s network open.', null, () => { s.show(pa); s.pop(pa, .2); s.txt(ip, 'IP: 10.0.1.23', .8); s.pop(ip, .8); s.txt(foot, 'one pod, one IP address', .9); s.w(1.3); });
    s.step('Your container joins that network. The address belongs to the pod, not to the container.', 'name: api', () => { s.show(app); s.pop(app, .2); s.txt(foot, '10.0.1.23:8080 reaches your API', .5); s.w(.9); });
    s.step('A second container joins the same network. To the first one it is simply `localhost`.', 'name: log-helper', () => { s.show([sc, w]); s.pop(sc, .2); s.flow([[180, 164], [226, 164]], 'hi', 'val', .7, .6); s.txt(foot, 'localhost:9000 works', .6); s.w(1.5); });
    s.step('The price of sharing: two containers in one pod cannot both listen on port 8080.', 'containerPort: 9000', () => { s.txt(sc.s, 'port 8080 too?'); s.cls(sc, 'chan err'); s.shake(sc, .1); s.txt(foot, 'address already in use', .3); s.w(.9); s.txt(sc.s, 'port 9000', .9); s.cls(sc, 'chan', .9); });
    s.step('They can also share a folder. The API writes a log file, and the helper reads it and ships it away.', 'emptyDir', () => { s.txt(foot, ''); s.show([vol, l1, l2]); s.flow([[110, 190], [110, 226], [290, 226], [290, 190]], 'log', 'ready', .5, .4); s.txt(foot, 'one writes, the other reads', .5); s.w(2.1); });
    s.step('Your API crashes. Only that container restarts. The pause container kept the network open, so the pod keeps its IP.', 'restartPolicy', () => { s.cls(app, 'mbox err'); s.shake(app); s.txt(app.s, 'crashed'); s.cls(app, 'mbox on', 1); s.txt(app.s, 'port 8080', 1); s.pop([app, pa], 1); s.txt(foot, 'container restart: same IP', .4); s.txt(f2, 'a replaced pod gets a new IP', 1); s.w(1.5); });
  }
};

SC.probes = {
  h: 346, alt: 'Startup, readiness and liveness checks on one pod over time',
  build(s) {
    s.wire('M94 62H142'); const tw = s.wire('M258 62H306', 'dash'); s.node(50, 62, 'eye', 'kubelet', null, 'mbox', 84, 68); const app = s.node(200, 62, 'box', 'your app', 'booting', 'parkbox warn', 116, 84), sv = s.node(350, 62, 'split', 'Service', null, 'chan', 84, 68);
    const Y = [150, 196, 242], x = i => 146 + i * 29;[['startup', 'has it booted?'], ['readiness', 'send traffic?'], ['liveness', 'is it stuck?']].forEach(([a, b], i) => { s.t(12, Y[i] - 1, a, 'nm sm', 'start'); s.t(12, Y[i] + 15, b, 'lb', 'start'); s.slots(x(0), Y[i] + 2, 9, 29, 22, 22, 'round'); });
    const foot = s.t(200, 298, '', 'big'), f2 = s.t(200, 322, '', 'lb'), dot = (r, i, good, at) => { const o = s.tok('', x(i), Y[r] + 2, good ? 'done' : 'err', 8); s.hide(o); s.fade(o, 1, .1, at); s.pop(o, at + .1); }, st = (a, b, at) => { s.txt(foot, a, at); s.txt(f2, b, at); };
    s.step('The app needs a few seconds to boot. The startup probe fails at first, and that is fine. The other two probes wait.', 'startupProbe', () => { dot(0, 0, 0, .3); dot(0, 1, 0, .9); dot(0, 2, 1, 1.5); s.txt(app.s, 'booted', 1.6); st('booting is not a failure', 'startup probe gives it time', .4); s.w(1.9); });
    s.step('Now readiness asks: may I send traffic? The app is still opening its database connections, so the answer is no.', 'readinessProbe', () => { dot(1, 2, 0, .3); dot(2, 2, 1, .5); dot(1, 3, 0, .9); dot(2, 3, 1, 1.1); s.txt(app.s, 'warming up'); st('alive, but no traffic yet', 'the Service leaves it out', .4); s.w(1.5); });
    s.step('Readiness passes. The pod joins the Service and requests arrive.', 'path: /ready', () => { dot(1, 4, 1, .2); dot(2, 4, 1, .4); s.cls(app, 'donebox ok', .3); s.txt(app.s, 'ready', .3); s.cls(tw, 'on', .4); s.flow([[334, 62], [230, 62]], 'req', 'val', .7, .6); s.flow([[334, 62], [230, 62]], 'req', 'val', .7, 1.1); st('in the list, serving', '', .4); s.w(2.1); });
    s.step('The database has a short problem. Readiness fails, so traffic stops for a moment. The app is not restarted, and comes back by itself.', null, () => { dot(1, 5, 0, .2); dot(2, 5, 1, .4); s.cls(tw, 'bad', .3); s.cls(app, 'donebox warn', .3); s.txt(app.s, 'not ready', .3); st('out of the list, not killed', 'this is what readiness is for', .4); dot(1, 6, 1, 1.4); dot(2, 6, 1, 1.6); s.cls(tw, 'on', 1.6); s.cls(app, 'donebox ok', 1.6); s.txt(app.s, 'ready', 1.6); s.w(2); });
    s.step('Later the app deadlocks. Liveness fails several times in a row, and the kubelet restarts the container.', 'livenessProbe', () => { dot(2, 7, 0, .2); dot(1, 7, 0, .4); dot(2, 8, 0, .9); dot(1, 8, 0, 1.1); s.cls(app, 'donebox err', .3); s.txt(app.s, 'stuck', .3); s.cls(tw, 'bad', .5); s.shake(app, 1.2); s.txt(app.s, 'restarting', 1.6); s.cls(app, 'parkbox warn', 1.6); st('stuck for good: restart it', '3 failures in a row by default', .5); s.w(2); });
    s.step('The classic mistake: a liveness probe that checks the database. When the database is slow, every pod restarts at once and the outage gets worse.', 'path: /live', () => { s.pop(app); st('liveness: only check yourself', 'readiness: may check what you need', .2); s.w(.8); });
  }
};

SC.scheduler = {
  h: 352, alt: 'The scheduler filters nodes and places pods by their CPU requests',
  build(s) {
    const X = [72, 200, 328], base = 236, u = 32; X.forEach((x, i) => { s.box(x - 54, 90, 108, 152, null, null, 'lane'); s.t(x, 262, 'node ' + (i + 1), 'nm sm'); for (let k = 0; k < 4; k++) { const o = s.slots(x, base - u / 2 - k * u, 1, 0, 92, u - 5); } });
    const blk = (x, lo, n, t, c) => PB(s, x, base - lo * u - n * u / 2, t, null, c, 92, n * u - 5, 8); blk(X[0], 0, 3, '3 asked', 'mbox'); blk(X[1], 0, 1, '1 asked', 'mbox'); const taint = s.t(X[2], 84, 'taint: gpu', 'lb'), use = s.t(X[0], 84, '', 'lb');
    const mk1 = PB(s, 200, 42, 'pod asks 2 CPU', null, 'donebox ok', 150, 40, 8), mk2 = PB(s, 200, 42, 'pod asks 3 CPU', null, 'parkbox warn', 150, 40, 8); s.hide([mk1, mk2]); const small = blk(X[1], 1, 2, '2 asked', 'donebox ok'); s.hide(small);
    const v = X.map(x => s.t(x, 284, '', 'nm sm')), foot = s.t(200, 328, '', 'big');
    s.step('Each node here has 4 CPUs. Boxes show what running pods have asked for. That is called a request.', 'requests:', () => { s.txt(foot, 'four slots = four CPUs', .2); s.w(.8); });
    s.step('A new pod asks for 2 CPUs. Step one is filtering: which nodes are possible at all?', 'cpu: "2"', () => { s.show(mk1); s.pop(mk1, .2); [['1 free: no', 0], ['3 free: yes', 1], ['tainted: no', 2]].forEach(([t, i]) => { s.txt(v[i], t, .6 + i * .4); s.pop(v[i], .6 + i * .4); }); s.txt(foot, 'filter: who can?', .5); s.w(1.8); });
    s.step('Step two is scoring: the best of the remaining nodes wins. Here only node 2 is left, so the pod goes there.', null, () => { s.mv(mk1, X[1], 144, .7, .2); s.fade(mk1, 0, .15, .9); s.show(small, .9, .15); s.pop(small, 1.05); s.txt(foot, 'score: who is best?', .2); [0, 2].forEach(i => s.txt(v[i], '', .2)); s.txt(v[1], '1 free', 1); s.w(1.5); });
    s.step('The next pod asks for 3. No node has room. It stays Pending until space appears or a new node joins.', null, () => { s.show(mk2); s.pop(mk2, .2); ['1 free', '1 free', 'tainted'].forEach((t, i) => s.txt(v[i], t, .3 + i * .2)); s.shake(mk2, 1); s.txt(foot, 'status: Pending', 1); s.w(1.5); });
    s.step('The trap: node 1 may be almost idle in reality. The scheduler does not look at use. It only counts what pods asked for.', 'requests:', () => { s.txt(use, 'really used: 8%', .2); s.pop(use, .2); s.pop(v[0], .5); s.txt(foot, 'requests count, not usage', .3); s.w(1); });
  }
};

SC.limits = {
  h: 348, alt: 'CPU above the limit is slowed down, memory above the limit kills the container',
  build(s) {
    s.t(16, 34, 'CPU', 'nm', 'start'); s.t(16, 114, 'memory', 'nm', 'start'); const cv = s.t(384, 34, '0.2 cores', 'val', 'end'), mv = s.t(384, 114, '180 Mi', 'val', 'end');
    s.bar(16, 46, 0, 22, 'run', 368); s.bar(16, 126, 0, 22, 'run', 368); const c = s.bar(16, 46, 50, 22, 'run'), m = s.bar(16, 126, 70, 22, 'run'), ln = (x, y, t, k) => { s.over(s.wire(`M${x} ${y - 6}V${y + 28}`, k)); s.t(x, y + 44, t, 'lb'); }; ln(110, 46, 'request 0.5', 'ready'); ln(270, 46, 'limit 1', 'bad'); ln(120, 126, 'request 256Mi', 'ready'); ln(270, 126, 'limit 512Mi', 'bad');
    const app = PB(s, 200, 222, 'your app', 'running', 'donebox ok', 150, 50), q = [['BestEffort', 'no requests'], ['Burstable', 'asked for less'], ['Guaranteed', 'request = limit']].map(([a, b], i) => PB(s, 70 + i * 130, 222, a, b, 'pbox', 122, 50)); s.hide(q); const foot = s.t(200, 288, '', 'big'), f2 = s.t(200, 314, '', 'lb'), st = (a, b, at) => { s.txt(foot, a, at); s.txt(f2, b, at); };
    s.step('The request is what is reserved for you. The limit is the most you may ever use.', ['requests:', 'limits:'], () => { s.pop(app); st('request = reserved, limit = ceiling', '', .2); s.w(.8); });
    s.step('Load goes up and the app wants more CPU than its limit. It is slowed down, but it stays alive. This is throttling.', 'cpu: "1"', () => { s.wd(c, 254, 1.2); s.count(cv, 2, 10, 1.2, 0, v => (v / 10).toFixed(1) + ' cores'); s.cls(c, 'hot', 1.2); s.cls(app, 'donebox warn', 1.2); s.txt(app.s, 'slower answers', 1.2); st('too much CPU: slow', 'p99 latency jumps, nothing crashes', 1.2); s.w(1.5); });
    s.step('Memory is different. It cannot be slowed down. At the limit the kernel kills the container: OOMKilled, exit code 137.', 'memory: 512Mi', () => { s.wd(c, 50, .3); s.cls(c, 'run', .3); s.txt(cv, '0.2 cores', .3); s.cls(app, 'donebox ok', .1); s.txt(app.s, 'running', .1); s.wd(m, 254, 1.4, .3); s.count(mv, 180, 512, 1.4, .3, v => Math.round(v) + ' Mi'); s.cls(m, 'err', 1.7); s.cls(app, 'donebox err', 1.7); s.txt(app.s, 'OOMKilled (137)', 1.7); s.shake(app, 1.7); st('too much memory: killed', '', 1.7); s.w(2.2); });
    s.step('It restarts. If it keeps dying, Kubernetes waits longer each time: 10 s, 20 s, 40 s, up to 5 minutes. That is CrashLoopBackOff.', null, () => { s.wd(m, 70, .4); s.cls(m, 'run', .3); s.txt(mv, '180 Mi', .3); s.cls(app, 'parkbox warn', .3); ['wait 10 s', 'wait 20 s', 'wait 40 s', 'wait 5 min'].forEach((t, i) => s.txt(app.s, t, .4 + i * .4)); st('CrashLoopBackOff', 'a waiting time, not the cause', .5); s.w(2.1); });
    s.step('When the whole node runs out of memory, pods are evicted. Those that asked for nothing usually go first, Guaranteed ones last.', null, () => { s.fade(app, 0, .2); s.show(q, .2); ['err', 'warn', 'ok'].forEach((k, i) => s.cls(q[i], 'pbox ' + k, .6 + i * .4)); s.shake(q[0], .7); st('who goes first?', 'left to right, simplified', .3); s.w(1.8); });
  }
};

/* Part 1, scenes: network and names */
SC.podip = {
  h: 346, alt: 'The CNI plugin connects a new pod to the node and gives it an address',
  build(s) {
    s.box(8, 8, 384, 262, 'worker node', null, 'lane'); const kl = PB(s, 66, 66, 'kubelet', null, 'mbox', 96, 40), cd = PB(s, 200, 66, 'containerd', null, 'mbox', 108, 40), cni = PB(s, 330, 66, 'CNI plugin', null, 'mbox', 108, 40), ipam = PB(s, 330, 144, 'address book', '23, 24, 25 free', 'chan', 112, 54);
    ['M114 66H146', 'M254 66H276', 'M330 86V117'].forEach(d => s.over(s.wire(d))); const pod = PB(s, 92, 168, 'pod', 'no network', 'parkbox', 128, 66); s.hide(pod); const nic = PB(s, 200, 244, 'node network', null, 'chip', 368, 36); const v = s.drawable(s.over(s.wire('M92 201V226', 'on')), 0), e = s.t(100, 218, '', 'lb', 'start');
    const foot = s.t(200, 298, '', 'big'), f2 = s.t(200, 322, '', 'lb'), st = (a, b, at) => { s.txt(foot, a, at); s.txt(f2, b, at); };
    s.step('The kubelet asks containerd for a pod. First comes only an empty room: a network namespace with no way in or out.', null, () => { s.flow([[90, 66], [186, 66]], 'pod!', 'ready', .6); s.pop(cd, .7); s.show(pod, .9); s.pop(pod, 1.1); st('an empty room', 'a private network namespace', 1); s.w(1.4); });
    s.step('containerd now calls the CNI plugin with one word: ADD. Connecting pods is the plugin\'s job, not Kubernetes\' own.', null, () => { s.flow([[220, 66], [318, 66]], 'ADD', 'ready', .6); s.pop(cni, .7); st('CNI = the network electrician', 'on EKS it is the Amazon VPC CNI', .7); s.w(1.1); });
    s.step('The plugin takes a free address from its book and marks it as used.', 'podIP', () => { s.flow([[330, 80], [330, 134]], '?', 'ready', .5); s.flow([[330, 134], [330, 80]], '10.0.1.23', 'val', .5, .7); s.txt(ipam.s, '24, 25 free', .8); st('10.0.1.23 is taken', 'IPAM = IP address management', .8); s.w(1.5); });
    s.step('It lays a virtual cable, called a veth pair. One end becomes `eth0` inside the pod, the other end sits on the node.', null, () => { s.draw1(v, 1, .8); s.txt(e, 'veth cable', .4); s.txt(pod.s, '10.0.1.23', .8); s.cls(pod, 'donebox ok', .8); s.pop(pod, .8); st('eth0 is plugged in', '', .8); s.w(1.2); });
    s.step('Last come the routes. From now on any pod in the cluster can call 10.0.1.23 directly, without address translation.', null, () => { s.flow([[372, 244], [110, 244], [92, 180]], 'call', 'val', .7, .2); st('every pod can reach every pod', 'the basic network promise', .4); s.w(1.8); });
    s.step('The pod is deleted. The plugin gets DEL and the address goes back. The next pod may get a different one, so never store a pod IP.', null, () => { s.txt(pod.s, 'deleted'); s.cls(pod, 'parkbox err'); s.draw1(v, 0, .3, .2); s.txt(e, '', .2); s.fade(pod, 0, .4, .5); s.txt(ipam.s, '23, 24, 25 free', .9); s.pop(ipam, .9); st('pod IPs are borrowed', 'the name of the Service is what stays', .5); s.w(1.4); });
  }
};

SC.service = {
  h: 352, alt: 'A packet to the Service address is rewritten to a pod address by rules on the node',
  build(s) {
    const Y = [96, 170, 244], ip = ['10.0.1.12', '10.0.2.7', '10.0.3.31']; const w = Y.map(y => s.wire(`M262 170L290 ${y}`)); s.wire('M92 170H118');
    s.node(50, 170, 'box', 'orders pod', null, 'mbox', 92, 70); const k = s.box(120, 78, 142, 184, 'node kernel', 'rules by kube-proxy', 'lane'); s.t(191, 142, 'to 10.100.7.3:80', 'lb'); const R = ip.map((t, i) => PB(s, 191, 168 + i * 32, t, null, 'chan', 122, 27, 7));
    const P = Y.map((y, i) => PB(s, 340, y, 'pay-' + (i + 1), ip[i], 'donebox ok', 100, 52)), list = PB(s, 200, 34, 'list: 3 ready pods', 'EndpointSlice', 'chan', 200, 46); const foot = s.t(200, 304, '', 'big'), f2 = s.t(200, 328, '', 'lb'), st = (a, b, at) => { s.txt(foot, a, at); s.txt(f2, b, at); };
    s.step('The Service payments has the address 10.100.7.3. No machine owns it. You can search the whole cluster and find no network card with this IP.', 'kind: Service', () => { st('a virtual address', 'it exists only as a rule', .2); s.w(.9); });
    s.step('Kubernetes keeps a list of all ready pods with the label `app: payments`. On every node, kube-proxy turns the list into kernel rules.', 'selector:', () => { s.pop(list); s.flow([[200, 46], [191, 120]], 'rules', 'ready', .6, .3); R.forEach((r, i) => s.pop(r, 1 + i * .15)); st('labels decide who is in', '', .3); s.w(1.6); });
    s.step('orders calls the Service. Still on its own node, the kernel picks one line at random and changes the destination to a real pod.', 'port: 80', () => { s.flow([[60, 170], [150, 170]], '.7.3', 'val', .6); s.cls(R[1], 'chan on', .6); s.pop(R[1], .6); s.flow([[230, 170], [326, 170]], '.2.7', 'val', .6, .9); s.cls(w[1], 'on', .9); st('10.100.7.3 becomes 10.0.2.7', 'this is DNAT: change the destination', .8); s.w(1.8); });
    s.step('The answer goes back and the change is undone. orders thinks it talked to the Service the whole time.', 'targetPort', () => { s.flow([[326, 170], [230, 170], [60, 170]], '200', 'done', .7); st('the caller notices nothing', '', .5); s.w(1.6); });
    s.step('pay-2 stops being ready. It leaves the list, and the rules change on every node. New connections go to the other two.', null, () => { s.cls(R[1], 'chan'); s.cls(w[1], '', 0); s.cls(P[1], 'donebox err', .1); s.shake(P[1], .1); s.txt(list.t, 'list: 2 ready pods', .6); s.pop(list, .6); s.fade(R[1], .12, .3, .9); s.flow([[60, 170], [191, 170], [326, 96]], '.1.12', 'val', .5, 1.2); st('unhealthy pods drop out', 'takes a moment to reach all nodes', .6); s.w(2.5); });
    s.step('The choice is made once per connection, not per request. That is fine for short calls, and a real problem for gRPC. Book 2 shows it.', null, () => { s.pop(k, .1, 1.05); st('a rule, not a proxy', 'balances connections, not requests', .2); s.w(.8); });
  }
};

SC.svctypes = {
  h: 332, alt: 'Service types build on each other: ClusterIP, NodePort, LoadBalancer',
  build(s) {
    const lan = s.box(120, 16, 272, 236, 'cluster', null, 'lane'); const P = [96, 200].map((y, i) => PB(s, 344, y, 'pod', '8080', 'donebox ok', 74, 48)), ci = PB(s, 244, 148, 'ClusterIP', '10.100.7.3', 'chan', 92, 60), w = P.map(p => s.over(s.wire(`M290 148L307 ${p.cy}`, 'on'))); s.hide([...w, ci]);
    const N = [82, 214].map(y => PB(s, 162, y, 'node', ':31080', 'mbox', 72, 48)), nw = N.map(p => s.over(s.wire(`M198 ${p.cy}L212 ${p.cy < 148 ? 118 : 178}`))); s.hide(nw); N.forEach(n => s.txt(n.s, '', 0));
    const lb = s.node(56, 148, 'split', 'cloud LB', null, 'pbox on', 84, 68), lw = N.map(p => s.wire(`M98 148L126 ${p.cy}`, 'on')); s.hide([lb, ...lw]); const foot = s.t(200, 284, '', 'big'), f2 = s.t(200, 308, '', 'lb'), st = (a, b, at) => { s.txt(foot, a, at); s.txt(f2, b, at); };
    s.step('Pods inside the cluster, and nobody has a fixed address. We need one that stays.', null, () => { P.forEach((p, i) => s.pop(p, i * .2)); st('pods come and go', '', .2); s.w(.7); });
    s.step('ClusterIP: a stable address that works only inside the cluster. It is the default, and right for most internal services.', 'type: ClusterIP', () => { s.show([ci, ...w]); s.pop(ci, .3); s.flow([[256, 148], [330, 96]], 'req', 'val', .6, .6); st('inside only', 'service to service', .4); s.w(1.5); });
    s.step('NodePort: the same, plus one port between 30000 and 32767 opened on every node. Any node works, even one without the pod.', 'type: NodePort', () => { N.forEach((n, i) => { s.txt(n.s, ':31080', .2); s.pop(n, .2 + i * .15); }); s.show(nw, .3); s.flow([[162, 214], [240, 148], [330, 96]], 'req', 'val', .5, .8); st('a door on every node', 'mostly a building block', .4); s.w(2.1); });
    s.step('LoadBalancer: the same again, plus a real load balancer from the cloud in front. Now the internet can come in.', 'type: LoadBalancer', () => { s.show([lb, ...lw]); s.pop(lb, .3); s.flow([[56, 148], [162, 82], [240, 148], [330, 200]], 'req', 'val', .5, .7); st('open to the world', 'one bill per Service', .4); s.w(2.4); });
    s.step('Each type contains the one before. On EKS you can skip the middle: with IP targets, the load balancer sends straight to the pod.', null, () => { s.fade([...nw, ...lw], .15, .3); s.fade(N, .25, .3); s.fade([ci, ...w], .15, .3); const d = s.arrow('M100 148C160 148 230 96 304 96', 'ar on'); s.hide(d); s.show(d, .4); s.flow([[56, 148], [200, 128], [330, 96]], 'req', 'val', .5, .8); st('EKS shortcut: straight to the pod', 'details in book 2', .5); s.w(2); });
  }
};

SC.fqdn = {
  h: 376, alt: 'How short names are completed with search suffixes and looked up in CoreDNS',
  build(s) {
    const app = s.node(56, 48, 'box', 'orders pod', 'in shop', 'mbox', 100, 82), dns = s.node(322, 48, 'book-open', 'CoreDNS', '10.100.0.10', 'chan', 112, 82); s.wire('M108 48H264'); const ask = s.t(186, 36, '', 'nm sm');
    const rows = [0, 1, 2, 3, 4].map(i => ({ q: s.t(14, 134 + i * 34, '', 'mono', 'start'), a: s.t(386, 134 + i * 34, '', 'nm sm', 'end') })), foot = s.t(200, 328, '', 'big'), f2 = s.t(200, 352, '', 'lb'), st = (a, b, at) => { s.txt(foot, a, at); s.txt(f2, b, at); };
    const run = (name, L, note) => { rows.forEach(r => { s.txt(r.q, ''); s.txt(r.a, ''); }); s.txt(ask, name); L.forEach(([q, a], i) => { const t = .3 + i * .75; s.txt(rows[i].q, q, t); s.flow([[116, 60], [262, 60]], '?', 'ready', .35, t); s.txt(rows[i].a, a, t + .5); s.pop(rows[i].a, t + .5); }); s.w(.5 + L.length * .75); };
    s.step('Code in the namespace shop calls `http://payments`. That is only a short name. The pod has a list of endings, and tries them in this order.', 'var search', () => { s.pop(app); s.txt(ask, 'payments'); ['.shop.svc.cluster.local', '.svc.cluster.local', '.cluster.local', '.<region>.compute.internal'].forEach((q, i) => { s.txt(rows[i].q, q, .3 + i * .2); s.txt(rows[i].a, 'ending ' + (i + 1), .3 + i * .2); }); st('payments is a nickname', 'the FQDN is the full postal address', .2); s.w(1.2); });
    s.step('The first ending is your own namespace, so this works at the first try.', 'tries("payments")', () => { st('found at once', 'name . namespace . svc . cluster.local', .9); run('payments', [['payments.shop.svc.cluster.local', 'found']]); });
    s.step('For another namespace you add its name: `payments.billing`. The first try is wrong, the second one hits.', 'tries("payments.billing")', () => { st('other namespace: add its name', '', 1.5); run('payments.billing', [['payments.billing.shop.svc.cluster.local'.replace('.cluster.local', '…'), 'no'], ['payments.billing.svc.cluster.local', 'found']]); });
    s.step('Now an outside address. It has fewer than 5 dots, so the pod tries all the suffixes first. Four questions are wasted.', 'tries("api.example.com")', () => { st('5 lookups for one name', 'and each one twice: IPv4 and IPv6', 3.6); run('api.example.com', [['api.example.com.shop.svc…', 'no'], ['api.example.com.svc.cluster.local', 'no'], ['api.example.com.cluster.local', 'no'], ['api.example.com.<region>.internal', 'no'], ['api.example.com', 'found']]); });
    s.step('A dot at the end says: this name is complete. One question, one answer. Lowering `ndots` in the pod spec helps too.', 'tries("api.example.com.")', () => { st('the dot saves four lookups', 'helps when DNS is a bottleneck', .9); run('api.example.com.', [['api.example.com.', 'found']]); s.pop(dns); });
  }
};

SC.direct = {
  h: 366, alt: 'Four ways to reach one particular pod',
  build(s) {
    const Y = [66, 140, 214], P = Y.map((y, i) => PB(s, 336, y, 'redis-' + i, '10.0.' + (i + 1) + '.9', 'donebox ok', 104, 54)); s.node(54, 140, 'box', 'your pod', null, 'mbox', 88, 70); const svc = PB(s, 188, 140, 'Service', '10.100.7.3', 'chan', 100, 52), lap = s.node(54, 262, 'monitor', 'laptop', null, 'chip', 88, 66), api = PB(s, 188, 262, 'API server', null, 'pbox', 104, 44); s.hide([lap, api]);
    const dns = PB(s, 130, 38, 'CoreDNS', null, 'chan', 100, 36); s.hide(dns); const foot = s.t(200, 322, '', 'big'), f2 = s.t(200, 346, '', 'lb'), st = (a, b, at) => { s.txt(foot, a, at); s.txt(f2, b, at); }, me = [98, 140], pod = i => [286, Y[i]];
    s.step('The normal way: call the Service. You reach some pod, and you do not get to choose which one.', null, () => { s.flow([me, [188, 140], pod(2)], 'req', 'val', .5, .2); s.flow([me, [188, 140], pod(0)], 'req', 'val', .5, .9); st('some pod answers', 'right for most calls', .3); s.w(2.1); });
    s.step('Way 1: use the pod IP. It simply works, because all pods share one flat network. But the address is gone when the pod is.', 'redis-cli -h 10.0.2.9', () => { s.fade(svc, .15, .2); s.flow([me, pod(1)], '10.0.2.9', 'val', .8, .3); s.cls(P[1], 'donebox on', 1); s.cls(P[1], 'donebox ok', 1.7); st('works, but not for long', 'good for debugging', .4); s.w(1.8); });
    s.step('Way 2: a headless Service, with `clusterIP: None`. DNS returns all pod addresses instead of one, and the client chooses.', 'clusterip=None', () => { s.show(dns); s.flow([[70, 116], [120, 44]], 'redis?', 'ready', .5, .2); s.flow([[130, 44], [80, 116]], '3 IPs', 'ready', .5, .9); s.flow([me, pod(0)], 'req', 'val', .5, 1.6); s.flow([me, pod(2)], 'req', 'val', .5, 1.8); st('you get the whole list', 'gRPC and database clients use this', 1); s.w(2.5); });
    s.step('Way 3: with a StatefulSet every pod also has its own name. `redis-0.redis` is always redis-0, even after a restart.', 'redis-0.redis', () => { s.flow([[70, 116], [120, 44]], 'redis-0?', 'ready', .5, .2); s.flow([me, pod(0)], 'req', 'val', .7, 1); s.cls(P[0], 'donebox on', 1.7); s.cls(P[0], 'donebox ok', 2.4); st('one name, one pod', 'e.g. the primary of a database', 1); s.w(2.5); });
    s.step('Way 4: from your laptop, `kubectl port-forward`. It is a tunnel through the API server to one pod. For debugging only.', 'port-forward', () => { s.fade(dns, 0, .2); s.show([lap, api]); s.flow([[84, 262], [188, 262], pod(2)], ':6379', 'val', .6, .4); s.cls(P[2], 'donebox on', 1.6); st('a tunnel for you alone', 'ends when you close the terminal', .5); s.w(2); });
  }
};

SC.ingress = {
  h: 360, alt: 'One entrance reads host and path and sends each request to the right service',
  build(s) {
    const Y = [76, 156, 236], nm = ['search', 'payments', 'portal']; const S = Y.map((y, i) => s.node(346, y, 'boxes', nm[i], null, 'donebox ok', 92, 66)); s.node(40, 156, 'globe', 'internet', null, 'chip', 70, 66);
    const L = Y.map(y => PB(s, 194, y, 'LB', '$ per hour', 'parkbox warn', 92, 50)), lw = Y.flatMap(y => [s.wire(`M76 156L146 ${y}`), s.wire(`M242 ${y}H298`)]);
    const door = s.box(98, 58, 180, 200, 'one entrance', 'layer 7: reads HTTP', 'lane'), R = [['/api/search', 0], ['/api/pay', 1], ['anything else', 2]].map(([t, i]) => PB(s, 188, 132 + i * 44, t, null, 'chan', 152, 34, 8)), dw = [s.wire('M76 156H98'), ...Y.map((y, i) => s.wire(`M264 ${132 + i * 44}L298 ${y}`))]; s.hide([door, ...R, ...dw]);
    const foot = s.t(200, 306, '', 'big'), f2 = s.t(200, 332, '', 'lb'), st = (a, b, at) => { s.txt(foot, a, at); s.txt(f2, b, at); }, go = (i, l, at) => { s.flow([[52, 156], [188, 132 + i * 44], [326, Y[i]]], l, 'val', .6, at); s.cls(R[i], 'chan on', at + .5); s.cls(R[i], 'chan', at + 1.3); };
    s.step('Three services, three Services of type LoadBalancer: three load balancers, three addresses, three certificates, three bills.', null, () => { L.forEach((l, i) => s.pop(l, i * .2)); st('one per service gets expensive', '', .4); s.w(1.1); });
    s.step('Better: one entrance that understands HTTP. It reads the host name and the path, and follows a small table of rules.', 'kind: Ingress', () => { s.fade([...L, ...lw], 0, .3); s.show([door, ...R, ...dw], .3); s.pop(door, .5, 1.05); st('one door, many rooms', '', .5); s.w(1.1); });
    s.step('A search request matches the first rule and goes to search. A payment matches the second.', 'path: /api/pay', () => { go(0, 'GET', .1); go(1, 'POST', 1); st('the path decides', '', .3); s.w(2.6); });
    s.step('Rules can use the host too. That is how one entrance serves several brands, each with its own domain.', 'host:', () => { s.txt(R[0].t, 'hotels.example', .1); s.txt(R[1].t, 'pay.example', .1); go(2, 'GET', .3); go(0, 'GET', .9); st('the host decides', 'useful for a multi-brand portal', .3); s.w(2.5); });
    s.step('The Ingress object is only a note with wishes. A controller must read it and do the work: on EKS it builds an ALB.', 'ingressClassName', () => { s.pop(door, .1, 1.05); st('no controller, no effect', 'Gateway API is the newer way to write it', .2); s.w(.9); });
  }
};

SC.netpol = {
  h: 330, alt: 'A network policy lets only the API reach the database',
  build(s) {
    const ring = s.box(286, 80, 112, 108, null, null, 'room'); s.hide(ring); const web = s.node(56, 70, 'monitor', 'web', 'app: web', 'pbox', 88, 82), api = s.node(200, 70, 'server', 'api', 'app: api', 'pbox', 88, 82), bad = s.node(56, 200, 'bot', 'hacked pod', 'app: blog', 'parkbox err', 100, 82), db = s.node(344, 134, 'database', 'database', 'app: db', 'chan', 92, 82); const dns = s.node(200, 224, 'book-open', 'DNS', null, 'chan', 80, 64);
    const w1 = s.wire('M100 70H156', 'on'), w2 = s.wire('M244 78L298 112', 'on'), w3 = s.wire('M106 196L298 144', 'bad'), w4 = s.wire('M200 111V192'); const foot = s.t(200, 280, '', 'big'), f2 = s.t(200, 306, '', 'lb'), st = (a, b, at) => { s.txt(foot, a, at); s.txt(f2, b, at); };
    s.step('By default everybody in the cluster may talk to everybody. The web calls the API, the API calls the database.', null, () => { s.flow([[90, 70], [186, 70]], 'req', 'val', .5, .1); s.flow([[214, 74], [330, 130]], 'sql', 'val', .6, .7); st('default: all doors open', '', .2); s.w(1.6); });
    s.step('That includes a pod that was broken into. It can reach the database port as well.', null, () => { s.flow([[90, 192], [330, 138]], 'sql', 'err', .9, .2); s.cls(db, 'chan err', 1.1); s.shake(db, 1.1); st('one weak pod sees everything', '', .4); s.w(1.6); });
    s.step('A NetworkPolicy selects the database pods by label and allows only pods with `app: api` to enter.', ['podSelector', 'app: api'], () => { s.cls(db, 'chan'); s.show(ring); s.pop(ring, .3); st('only api may enter', 'by label, never by IP', .4); s.w(.9); });
    s.step('Same attempt again, and now it is dropped. The call from the API still passes.', 'port: 5432', () => { s.flow([[90, 192], [274, 150]], 'sql', 'err', .7, .1); s.flow([[214, 74], [330, 130]], 'sql', 'val', .6, 1); s.fade(w3, .25, .2, .8); st('blocked without a word', 'the caller sees a timeout', .8); s.w(1.8); });
    s.step('The usual surprise: block all outgoing traffic, and DNS stops too. Then every call fails. Allow port 53 first.', null, () => { s.cls(w4, 'bad'); s.cls(dns, 'chan err', .1); s.shake(dns, .1); s.shake(api, .3); st('forgot DNS? nothing works', 'allow UDP and TCP port 53', .3); s.w(1); });
  }
};

/* Part 1, scenes: releases, state, scaling */
SC.rollout = {
  h: 340, alt: 'Pods of version 1 replaced by version 2, a few at a time', params: [{ k: 'g', label: 'maxSurge (extra pods allowed)', opts: [1, 2], def: 1 }],
  build(s) {
    const g = s.p.g, X = i => 46 + i * 62; const a = s.box(14, 12, 176, 46, 'ReplicaSet v1', 'want 4', 'mbox', { c: 1 }), b = s.box(210, 12, 176, 46, 'ReplicaSet v2', 'want 0', 'mbox', { c: 1 }); s.hide(b);
    const la = s.t(14, 92, 'old', 'nm sm', 'start'), lb = s.t(14, 186, 'new', 'nm sm', 'start'); s.slots(X(0), 126, 4, 62, 50, 44); s.slots(X(0), 220, 4, 62, 50, 44);
    const O = [0, 1, 2, 3].map(i => PB(s, X(i), 126, 'v1', null, 'donebox ok', 48, 42, 8)), N = [0, 1, 2, 3].map(i => PB(s, X(i), 220, 'v2', null, 'parkbox warn', 48, 42, 8)); s.hide(N); const tot = s.t(330, 130, '4', 'huge'), tl = s.t(330, 152, 'ready pods', 'lb'), foot = s.t(200, 288, '', 'big'), f2 = s.t(200, 314, '', 'lb'), st = (x, y, at) => { s.txt(foot, x, at); s.txt(f2, y, at); };
    s.step('Version 1 runs with 4 pods. You change the image in the Deployment. It creates a second ReplicaSet for version 2.', 'image:', () => { s.show(b, .5); s.pop(b, .7); st('two groups, one Deployment', '', .5); s.w(1.1); });
    s.step(`\`maxSurge: ${g}\` allows ${g} extra pod${g > 1 ? 's' : ''}. ${g > 1 ? 'They start' : 'It starts'} next to the old ones. Nothing is removed yet.`, 'maxSurge', () => { for (let i = 0; i < g; i++) { s.show(N[i], .2 + i * .1); s.pop(N[i], .4 + i * .1); } s.txt(b.s, 'want ' + g); st('first add, then remove', 'orange = started, not ready', .3); s.w(1); });
    s.step('Only when a new pod is ready does an old one go. This repeats until everything is replaced.', ['maxUnavailable', 'readinessProbe'], () => { let t = .1; for (let i = 0; i < 4; i += g) { for (let j = i; j < i + g; j++) { s.cls(N[j], 'donebox ok', t + .4); s.fade(O[j], 0, .25, t + .7); if (j + g < 4) { s.show(N[j + g], t + .9, .2); } } s.txt(tot, 4 + g, t + .4); s.txt(tot, 4, t + .75); s.txt(a.s, 'want ' + (4 - i - g), t + .7); s.txt(b.s, 'want ' + Math.min(4, i + 2 * g), t + .9); t += 1.1; } st('never fewer than 4 ready', '`maxUnavailable: 0`'.replace(/`/g, ''), .3); s.w(t); });
    s.step('Now a broken version 3. Its pods never become ready, so the rollout stops here. Users still get version 2.', null, () => { s.txt(la, 'new'); s.txt(lb, 'old, still serving'); s.txt(a.t, 'ReplicaSet v3'); s.txt(a.s, 'want ' + g); for (let i = 0; i < g; i++) { s.txt(O[i].t, 'v3'); s.cls(O[i], 'donebox err'); s.show(O[i], .2); s.shake(O[i], .7); } st('the rollout is stuck, users are fine', 'this works only with a real readiness probe', .5); s.w(1.3); });
    s.step('`kubectl rollout undo` goes back. The ReplicaSet of the good version is still there, so this takes seconds.', null, () => { for (let i = 0; i < g; i++) s.fade(O[i], 0, .3, .2); s.txt(a.s, 'want 0', .2); s.pop(b, .4); st('undo = scale the old group up again', 'with GitOps: revert the commit instead', .3); s.w(1); });
  }
};

SC.shutdown = {
  h: 362, alt: 'Timeline of a pod shutting down: traffic list, application and requests',
  build(s) {
    const X = t => 92 + t * 14.6, Y = [92, 150, 208];[0, 5, 10, 15, 20].forEach(t => { s.wire(`M${X(t)} 60V232`, 'dash'); s.t(X(t), 50, t + ' s', 'lb'); }); ['traffic list', 'your app', 'requests'].forEach((t, i) => s.t(10, Y[i] + 5, t, 'nm sm', 'start')); s.t(10, 22, 'delete pod at 0 s', 'nm', 'start');
    const L = s.bar(X(0), Y[0] - 12, 0, 24, 'hot'), A = s.bar(X(0), Y[1] - 12, 0, 24, 'run'), A2 = s.bar(X(10), Y[1] - 12, 0, 24, 'done'), Lt = s.t(X(0) + 6, Y[0] - 20, '', 'lb', 'start'), At = s.t(X(0) + 6, Y[1] - 20, '', 'lb', 'start'), A2t = s.t(X(10) + 6, Y[1] - 20, '', 'lb', 'start');
    const foot = s.t(200, 292, '', 'big'), f2 = s.t(200, 318, '', 'lb'), f3 = s.t(200, 340, '', 'lb'), st = (a, b, at) => { s.txt(foot, a, at); s.txt(f2, b, at); }; const R = [1, 3, 5].map(t => s.tok('', X(t), Y[2], 'idle', 10)); s.hide(R);
    s.step('A pod is deleted, for example by a new release. Two things start at the same moment, and nobody waits for the other.', null, () => { s.wd(L, 14.6 * 6, 1.6, .2); s.txt(Lt, 'still in the list', .2); s.wd(A, 14.6, .4, .2); s.txt(At, 'SIGTERM', .2); st('two clocks, not in step', 'illustrative times', .3); s.w(2); });
    s.step('The app gets SIGTERM and exits at once. But the load balancer still has it in the list for a few seconds. Those requests fail.', 'SIGTERM', () => { s.txt(At, 'gone at once'); R.forEach((r, i) => { s.show(r, .3 + i * .3, .1); s.cls(r, 'err', .4 + i * .3); s.pop(r, .5 + i * .3); }); st('502 errors in every release', 'the famous rolling-update bug', .6); s.w(1.6); });
    s.step('The fix: a preStop pause. The app keeps answering for 10 more seconds while the list is updated everywhere.', 'time.Sleep', () => { s.fade(R, 0, .15); s.wd(A, 14.6 * 10, 1.4, .3); s.txt(At, 'keeps serving (preStop: 10 s)', .3); R.forEach((r, i) => { s.cls(r, 'done', .5 + i * .3); s.show(r, .6 + i * .3, .1); s.pop(r, .7 + i * .3); }); st('late requests are still answered', '', .8); s.w(1.9); });
    s.step('Then comes SIGTERM. The app takes nothing new, finishes what it has started, closes its connections and exits.', 'srv.Shutdown', () => { s.txt(At, 'keeps serving', .2); s.wd(A2, 14.6 * 6, 1.2, .3); s.txt(A2t, 'finish open work', .3); st('stop taking, finish, leave', '', .4); s.w(1.6); });
    s.step('There is a hard deadline. After 30 seconds by default the process is killed. preStop counts too, so leave enough room.', 'context.WithTimeout', () => { s.pop(A2, .1, 1.06); st('preStop + drain < grace period', 'terminationGracePeriodSeconds, default 30', .2); s.w(.7); });
  }
};

SC.config = {
  h: 338, alt: 'A changed ConfigMap reaches a mounted file, but not an environment variable',
  build(s) {
    const cm = s.box(120, 12, 160, 54, 'ConfigMap', 'LOG=info', 'chan', { c: 1 }); s.wire('M160 66L108 118'); s.wire('M240 66L292 118'); const a = s.box(18, 120, 172, 100, 'pod A', 'environment variable', 'pbox'), b = s.box(210, 120, 172, 100, 'pod B', 'mounted file', 'pbox'), va = s.item('info', 104, 192, 'ready', 74), vb = s.item('info', 296, 192, 'ready', 74); const foot = s.t(200, 272, '', 'big'), f2 = s.t(200, 298, '', 'lb'), st = (x, y, at) => { s.txt(foot, x, at); s.txt(f2, y, at); };
    s.step('Settings live outside the image, in a ConfigMap. Pod A gets the value as an environment variable, pod B as a file.', ['envFrom', 'mountPath'], () => { s.flow([[160, 60], [104, 170]], 'info', 'ready', .7, .2); s.flow([[240, 60], [296, 170]], 'info', 'ready', .7, .2); st('one image, many environments', '', .3); s.w(1.2); });
    s.step('You change the ConfigMap to debug. Nothing restarts.', null, () => { s.txt(cm.s, 'LOG=debug', .2); s.cls(cm, 'chan on', .2); s.pop(cm, .2); st('did it arrive?', '', .5); s.w(.9); });
    s.step('After a short while the file in pod B changes by itself. The variable in pod A never does: it was copied when the process started.', 'mountPath', () => { s.flow([[240, 60], [296, 170]], 'debug', 'val', .8, .2); s.txt(vb, 'debug', 1); s.cls(vb, 'val', 1); s.pop(vb, 1); s.cls(va, 'block', 1.3); s.shake(va, 1.3); st('file: yes. Variable: no', 'and the app must re-read the file', 1); s.w(1.8); });
    s.step('The usual fix is a new pod. Tools such as Helm or Kustomize put a hash of the settings into the pod template, so a change starts a rollout.', 'checksum/config', () => { s.fade([a, va], .1, .3); s.show(a, .7); s.txt(va, 'debug', .7); s.cls(va, 'val', .7); s.show(va, .7); s.pop(va, 1); st('change settings = new release', 'and you can roll it back', .5); s.w(1.4); });
    s.step('A Secret works the same way, but base64 is not encryption. Keep the real secret in AWS Secrets Manager and let an operator bring it in.', 'secretRef', () => { s.txt(cm.t, 'Secret', .1); s.txt(cm.s, 'cGFzcw==', .1); s.cls(cm, 'chan warn', .1); s.txt(va, '****', .3); s.txt(vb, '****', .3); st('cGFzcw== is just pass', 'anyone who may read it, can decode it', .3); s.w(.9); });
  }
};

SC.stateful = {
  h: 340, alt: 'Three numbered pods, each with its own disk',
  build(s) {
    const X = [76, 200, 324], P = X.map((x, i) => PB(s, x, 74, 'db-' + i, '10.0.' + (i + 1) + '.8', 'donebox ok', 106, 54)), D = X.map((x, i) => s.node(x, 178, 'hard-drive', 'disk ' + i, 'data-db-' + i, 'chip', 106, 82)), W = X.map(x => s.wire(`M${x} 101V137`, 'on')); s.hide([...P, ...D, ...W]); X.forEach((x, i) => s.t(x, 28, 'zone ' + 'abc'[i], 'lb')); const foot = s.t(200, 268, '', 'big'), f2 = s.t(200, 294, '', 'lb'), st = (x, y, at) => { s.txt(foot, x, at); s.txt(f2, y, at); };
    s.step('A StatefulSet starts its pods one after another: db-0, then db-1, then db-2. The names have numbers and never change.', 'kind: StatefulSet', () => { P.forEach((p, i) => { s.show([D[i], W[i]], .1 + i * .6); s.show(p, .3 + i * .6); s.pop(p, .4 + i * .6); }); st('in order, with fixed names', '', .4); s.w(2.1); });
    s.step('Each one gets its own disk through its own claim, a PVC. db-1 never sees the disk of db-0.', 'volumeClaimTemplates', () => { D.forEach((d, i) => s.pop(d, i * .2)); st('own name, own disk', '', .2); s.w(.9); });
    s.step('db-1 dies. The new pod is called db-1 again and gets the same disk back. The data is all there. Only the IP is new.', null, () => { s.cls(P[1], 'donebox err'); s.shake(P[1]); s.fade(P[1], 0, .3, .5); s.cls(W[1], 'dash', .5); s.cls(P[1], 'parkbox warn', 1); s.txt(P[1].s, '10.0.2.44', 1); s.show(P[1], 1.1); s.cls(P[1], 'donebox ok', 1.8); s.cls(W[1], 'on', 1.8); s.pop([P[1], D[1]], 1.8); st('same name, same disk, new IP', '', 1.2); s.w(2.3); });
    s.step('An EBS disk lives in one zone. So db-1 can only restart in zone b. If zone b has no free node, it waits.', 'storageClassName', () => { s.cls(D[1], 'chip warn'); s.pop(D[1]); st('the disk ties the pod to its zone', 'a common reason for a Pending pod', .2); s.w(.8); });
    s.step('Scaling down removes the highest number first. The disk stays by default, so nothing is lost by accident. It also keeps costing money.', 'replicas: 3', () => { s.cls(D[1], 'chip'); s.fade(P[2], 0, .4, .2); s.cls(W[2], 'dash', .4); s.pop(D[2], .7); st('the pod goes, the disk stays', '', .5); s.w(1.2); });
  }
};

SC.hpa = {
  h: 356, alt: 'The autoscaler computes the number of pods from the average CPU', params: [{ k: 't', label: 'Target CPU in %', opts: [50, 60, 80], def: 60 }],
  build(s) {
    const T = s.p.t, sv = Math.round(T * .9), n2 = Math.ceil(4 * 90 / T - 1e-9), per = Math.round(360 / n2), n3 = Math.max(2, Math.ceil(120 / T - 1e-9)), low = Math.round(120 / n2), end = Math.round(120 / n3), X = i => 38 + i * 46, base = 214, H = v => v * 1.3;
    s.wire(`M12 ${base}H388`); s.over(s.wire(`M12 ${base - H(T)}H388`, 'dash')); s.t(388, base - H(T) - 7, 'target ' + T + '%', 'lb', 'end');
    const C = Array.from({ length: 8 }, (_, i) => s.col(X(i), base, 32, i < 4 ? H(sv) : 0, 'done')), L = C.map((_, i) => s.t(X(i), base + 20, i < 4 ? 'pod' : '', 'lb')); const av = s.t(14, 34, `average ${sv}%`, 'nm', 'start'), cnt = s.t(386, 34, '4 pods', 'val', 'end'), fm = s.t(200, 272, '', 'mono'), foot = s.t(200, 306, '', 'big'), f2 = s.t(200, 332, '', 'lb'), st = (x, y, at) => { s.txt(foot, x, at); s.txt(f2, y, at); };
    s.step(`Four pods, and the average CPU is ${sv} percent of what they requested. The target is ${T}, so all is well. The autoscaler checks every 15 seconds.`, 'averageUtilization', () => { C.slice(0, 4).forEach((c, i) => s.pop(c, i * .1, 1.05)); st('percent of the request', 'without a request there is no percent', .3); s.w(.8); });
    s.step('A sale starts. The load jumps, and every pod climbs to 90 percent.', null, () => { C.slice(0, 4).forEach(c => { s.ht(c, H(90), 1); s.cls(c, 'hot', .5); }); s.txt(av, 'average 90%', .9); st('too hot', '', .7); s.w(1.2); });
    s.step(`The formula is simple: pods now, times value now, divided by target, rounded up. That gives ${n2}.`, null, () => { s.txt(fm, `4 × 90 / ${T} = ${(360 / T).toFixed(1).replace('.0', '')}`, .2); s.pop(fm, .2); st(`rounded up: ${n2} pods`, '', .8); s.w(1.2); });
    s.step(`${n2 - 4} new pod${n2 > 5 ? 's' : ''} start and the load spreads out. The same work now means about ${per} percent each.`, 'maxReplicas', () => { for (let i = 0; i < n2; i++) { s.ht(C[i], H(per), 1, .5); s.cls(C[i], 'done', 1); if (i >= 4) s.txt(L[i], 'pod', .4); } s.txt(cnt, n2 + ' pods', .4); s.txt(av, `average ${per}%`, 1.3); s.txt(fm, ''); st('the load is shared', 'new pods need time to start, so scale early', 1); s.w(1.7); });
    s.step(`The sale ends. Up goes fast, down goes slowly: the autoscaler looks back 5 minutes first, and only then goes to ${n3}.`, 'stabilizationWindowSeconds', () => { for (let i = 0; i < n2; i++) s.ht(C[i], H(low), .7); s.txt(av, `average ${low}%`, .6); s.txt(fm, 'wait 5 min', .8); for (let i = 0; i < n2; i++) { if (i >= n3) { s.ht(C[i], 0, .4, 1.8); s.txt(L[i], '', 1.8); } else s.ht(C[i], H(end), .4, 1.8); } s.txt(cnt, n3 + ' pods', 1.9); s.txt(av, `average ${end}%`, 2.2); st('fast up, slow down', 'so that it does not flap', .8); s.w(2.4); });
  }
};

SC.pdb = {
  h: 336, alt: 'A disruption budget lets a node be emptied one pod at a time',
  build(s) {
    s.t(100, 26, 'node 1', 'nm'); s.t(300, 26, 'node 2', 'nm'); const n1 = s.box(16, 36, 172, 148, null, null, 'lane'), n2 = s.box(212, 36, 172, 148, null, null, 'lane'); const A = [68, 110, 152].map((y, i) => PB(s, 102, y, 'auth ' + 'abc'[i], null, 'donebox ok', 140, 34, 8)), B = [68, 110, 152].map((y, i) => PB(s, 298, y, 'auth ' + 'def'[i], null, 'parkbox warn', 140, 34, 8)); s.hide(B); const rd = s.t(200, 214, 'ready: 3 of 3', 'val'), foot = s.t(200, 268, '', 'big'), f2 = s.t(200, 294, '', 'lb'), st = (x, y, at) => { s.txt(foot, x, at); s.txt(f2, y, at); };
    s.step('Node 1 needs an upgrade and must be emptied. This is called draining. All three auth pods happen to sit on it.', null, () => { s.cls(n1, 'lane warn', .3); st('kubectl drain node-1', '', .3); s.w(.7); });
    s.step('Without a rule, all three are evicted at the same time. Until the new ones are ready, nobody can log in.', null, () => { A.forEach(a => { s.cls(a, 'donebox err', .2); s.fade(a, .15, .3, .5); }); s.show(B, .7); s.txt(rd, 'ready: 0 of 3', .5); s.pop(rd, .5); st('a short full outage', 'and nobody pushed a release', .6); s.w(1.3); });
    s.step('Back to the start, now with a PodDisruptionBudget: at least 2 must stay ready.', 'minAvailable: 2', () => { s.hide([]); s.fade(B, 0, .2); A.forEach(a => { s.cls(a, 'donebox ok', .2); s.show(a, .2); }); s.txt(rd, 'ready: 3 of 3', .3); s.cls(n1, 'lane'); st('a promise: 2 always ready', '', .3); s.w(.8); });
    s.step('The first eviction is allowed. The second is refused until the replacement on node 2 is ready.', 'minAvailable: 2', () => { s.fade(A[0], .1, .3, .2); s.show(B[0], .4); s.txt(rd, 'ready: 2 of 3', .3); s.shake(A[1], .8); s.cls(B[0], 'donebox ok', 1.5); s.txt(rd, 'ready: 3 of 3', 1.5); s.pop(rd, 1.5); st('one at a time', '', .6); s.w(1.9); });
    s.step('So the node empties step by step, and users notice nothing.', null, () => { let t = .1; [1, 2].forEach(i => { s.fade(A[i], .1, .3, t); s.show(B[i], t + .2); s.txt(rd, 'ready: 2 of 3', t + .1); s.cls(B[i], 'donebox ok', t + .9); s.txt(rd, 'ready: 3 of 3', t + .9); t += 1.2; }); s.cls(n1, 'lane ok', t); st('empty, and nobody noticed', '', t); s.w(t + .3); });
    s.step('Two traps. `minAvailable` equal to `replicas` blocks every drain for ever. And a budget does not help against a crash, only against planned work.', null, () => { s.pop(rd); st('3 of 3 required = upgrade is stuck', 'and spread pods over nodes anyway', .2); s.w(.7); });
  }
};

/* Part 1, still diagrams */
const ar = (s, d, c) => s.arrow(d, c || 'ar');
DG.bigpicture = { h: 452, alt: 'Map of part 1: control plane on top, node with pods below, users coming in from the left, and the scaling and release parts',
  draw(s) {
    s.box(8, 8, 384, 104, null, null, 'lane'); s.t(20, 30, 'control plane: decides', 'nm', 'start'); s.t(380, 30, 'Part 1', 'val', 'end');['API server', 'etcd', 'scheduler', 'controllers'].forEach((t, i) => PB(s, 60 + i * 93.5, 72, t, null, i ? 'mbox' : 'pbox on', 87, 40, 8)); ar(s, 'M200 112V142', 'ar on');
    s.box(8, 146, 384, 186, null, null, 'lane'); s.t(20, 168, 'worker nodes: do the work', 'nm', 'start'); s.node(48, 246, 'users', 'users', null, 'chip', 66, 62); PB(s, 146, 246, 'entrance', 'Ingress', 'chan', 82, 50, 8); PB(s, 242, 246, 'Service', 'fixed name', 'chan', 86, 50, 8);
    [202, 246, 290].forEach(y => { PB(s, 342, y, 'pod', null, 'donebox ok', 76, 34, 8); s.over(s.wire(`M285 246L304 ${y}`)); }); ar(s, 'M82 246H102', 'ar on'); ar(s, 'M188 246H197', 'on'); s.t(150, 306, 'Part 2: addresses and names', 'val');
    [['Part 3', 'release without', 'downtime', 'refresh-cw'], ['Part 4', 'more pods when', 'it gets busy', 'chart-line']].forEach(([a, b, c, i], k) => { const x = 8 + k * 196; s.box(x, 346, 188, 72, null, null, 'pbox'); s.icon(x + 26, 382, i, 26); s.t(x + 50, 370, a, 'val', 'start'); s.t(x + 50, 389, b, 'lb', 'start'); s.t(x + 50, 405, c, 'lb', 'start'); });
    s.t(200, 442, 'you write the wish, Kubernetes keeps it true', 'nm sm');
  } };
DG.controlplane = { h: 300, alt: 'The control plane compared with a hotel',
  draw(s) {
    [['server', 'API server', 'reception desk', 'every request goes here'], ['database', 'etcd', 'the guest book', 'the only memory'], ['settings', 'controllers', 'the supervisors', 'keep wish and reality equal'], ['target', 'scheduler', 'room allocation', 'picks the node'], ['wrench', 'kubelet', 'staff on the floor', 'starts the containers']].forEach(([i, a, b, c], k) => { const y = 34 + k * 50; s.icon(26, y, i, 24); s.t(48, y + 5, a, 'nm', 'start'); PB(s, 208, y, b, null, 'mbox', 142, 34, 8); s.t(288, y + 5, c.length > 18 ? '' : c, 'lb', 'start'); if (c.length > 18) { const w = c.split(' '), h = Math.ceil(w.length / 2); s.t(288, y - 2, w.slice(0, h).join(' '), 'lb', 'start'); s.t(288, y + 14, w.slice(h).join(' '), 'lb', 'start'); } }); s.t(200, 288, 'only the reception talks to the guest book', 'nm sm');
  } };
DG.pod = { h: 262, alt: 'A machine contains pods, a pod contains containers',
  draw(s) {
    s.box(8, 8, 384, 196, null, null, 'chip'); s.t(20, 30, 'node = a building', 'nm', 'start'); s.t(380, 30, '10.0.1.5', 'mono', 'end');[[20, '10.0.1.23', ['API', 'log helper']], [206, '10.0.1.24', ['search']]].forEach(([x, ip, c]) => { s.box(x, 44, 174, 146, null, null, 'room'); s.t(x + 12, 66, 'pod = a flat', 'nm sm', 'start'); s.t(x + 12, 84, ip, 'mono', 'start'); c.forEach((t, i) => PB(s, x + 87, 114 + i * 42, t, null, 'mbox', 142, 34, 8)); }); s.t(293, 160, 'usually just one', 'lb'); s.t(293, 176, 'container', 'lb');
    s.t(200, 230, 'people in one flat share the door and the kitchen', 'nm sm'); s.t(200, 250, 'door = IP address, kitchen = shared folder', 'lb');
  } };
DG.probes = { h: 250, alt: 'Three probes, three questions, three consequences',
  draw(s) {
    s.t(70, 20, 'question', 'lb'); s.t(224, 20, 'if the answer is no', 'lb'); s.t(346, 20, 'may check', 'lb');[['startup', 'booted yet?', 'keep waiting', 'then restart', 'own port', 'chan'], ['readiness', 'can you work?', 'no traffic', 'pod stays', 'database too', 'parkbox warn'], ['liveness', 'are you stuck?', 'restart it', 'container dies', 'only itself', 'pbox err']].forEach(([a, b, c, d, e, k], i) => { const y = 58 + i * 64; PB(s, 70, y, a, b, 'mbox', 122, 50); ar(s, `M134 ${y}H162`); PB(s, 224, y, c, d, k, 118, 50); s.t(346, y + 5, e, 'nm sm'); }); s.t(200, 242, 'mix up the last two and a small problem gets big', 'nm sm');
  } };
DG.scheduler = { h: 290, alt: 'A funnel: all nodes, possible nodes, best node',
  draw(s) {
    [['all nodes', '100', 40, 340, 'chip'], ['enough free CPU and memory?', '40 left', 92, 280, 'chan'], ['taints, node labels, disk zone?', '12 left', 144, 260, 'chan'], ['score: spread, balance, image', 'best 1', 196, 236, 'mbox']].forEach(([a, b, y, w, k]) => PB(s, 160, y, a, null, k, Math.min(w, 300), 38, 8)); ['100', '40', '12', '1'].forEach((t, i) => s.tok(t, 352, 40 + i * 52, i === 3 ? 'run' : 'ready', 18));[0, 1, 2].forEach(i => ar(s, `M160 ${61 + i * 52}V${70 + i * 52}`)); s.t(352, 238, 'nodes left', 'lb'); s.t(160, 238, 'numbers are an example', 'lb'); s.t(200, 274, 'first who can, then who is best', 'nm sm');
  } };
DG.limits = { h: 246, alt: 'CPU is like a road, memory is like a cupboard',
  draw(s) {
    s.box(8, 10, 188, 186, 'CPU', 'can be shared out', 'mbox'); s.box(204, 10, 188, 186, 'memory', 'is either there or not', 'chan'); s.icon(102, 88, 'gauge', 44); s.icon(298, 88, 'memory-stick', 44); s.t(102, 134, 'over the limit:', 'lb'); s.t(102, 156, 'you drive slower', 'nm sm'); s.t(102, 180, 'throttled', 'val'); s.t(298, 134, 'over the limit:', 'lb'); s.t(298, 156, 'the shelf breaks', 'nm sm'); s.t(298, 180, 'killed, code 137', 'val'); s.t(200, 226, 'always set a memory limit. CPU limit: think twice', 'nm sm');
  } };
DG.podip = { h: 282, alt: 'Three address ranges in one cluster: nodes, pods and services',
  draw(s) {
    [['hard-drive', 'node IP', '10.0.1.5', 'a real machine', 'changes with the node', 'chip'], ['box', 'pod IP', '10.0.1.23', 'one pod, while it lives', 'changes with every pod', 'mbox'], ['split', 'Service IP', '10.100.7.3', 'a rule, no machine', 'stays the same', 'chan on']].forEach(([i, a, b, c, d, k], n) => { const y = 14 + n * 78; s.box(8, y, 384, 68, null, null, k); s.icon(38, y + 34, i, 28); s.t(66, y + 29, a, 'nm', 'start'); s.t(66, y + 50, b, 'mono', 'start'); s.t(380, y + 29, c, 'lb', 'end'); s.t(380, y + 50, d, 'nm sm', 'end'); }); s.t(200, 268, 'put names in your code, never these numbers', 'nm sm');
  } };
DG.service = { h: 272, alt: 'Labels connect a Service to its pods',
  draw(s) {
    PB(s, 200, 40, 'Service payments', 'looks for app: payments', 'chan on', 210, 54);[['pay-1', 'app: payments', 1], ['pay-2', 'app: payments', 1], ['search-1', 'app: search', 0]].forEach(([a, b, y], i) => { const x = 70 + i * 130; PB(s, x, 164, a, b, y ? 'donebox ok' : 'pbox', 118, 54); ar(s, `M${200 + (i - 1) * 40} 67L${x} 132`, y ? 'ar on' : 'bad'); }); s.t(84, 100, 'match', 'nm sm'); s.t(330, 100, 'no match', 'nm sm'); s.t(200, 222, 'no pod names, no IPs: only labels', 'nm sm'); s.t(200, 246, 'a typo in a label = a Service with no pods', 'lb');
  } };
DG.svctypes = { h: 300, alt: 'Which Service type to use',
  draw(s) {
    PB(s, 200, 30, 'who calls you?', null, 'pbox on', 150, 38); const n = [[70, 'other pods', 'ClusterIP', 'the default'], [200, 'a client that', 'headless', 'clusterIP: None'], [330, 'the internet', 'LoadBalancer', 'or an Ingress']]; n.forEach(([x, a, b, c], i) => { ar(s, `M${200 + (i - 1) * 50} 49L${x} 82`); s.t(x, 102, a, 'nm sm'); if (i === 1) s.t(x, 118, 'picks the pod', 'nm sm'); ar(s, `M${x} 126V146`); PB(s, x, 176, b, c, ['chan', 'mbox', 'donebox ok'][i], 120, 54); }); PB(s, 135, 244, 'NodePort', 'building block, tests', 'chip', 170, 44, 8); PB(s, 310, 244, 'ExternalName', 'a DNS alias', 'chip', 150, 44, 8); s.t(200, 290, 'if in doubt: ClusterIP', 'nm sm');
  } };
DG.fqdn = { h: 256, alt: 'The full name taken apart like a postal address',
  draw(s) {
    const p = [['payments', 'the service', 'flat', 50, 92, 'pbox on'], ['shop', 'namespace', 'house', 130, 58, 'mbox'], ['svc', 'kind', 'street', 196, 48, 'chan'], ['cluster.local', 'this cluster', 'city', 310, 126, 'chip']]; p.forEach(([a, b, c, x, w, k]) => { PB(s, x, 56, a, null, k, w, 40, 8); s.wire(`M${x} 76V100`); s.t(x, 118, b, 'lb'); s.t(x, 140, c, 'nm sm'); });[98, 164, 224].forEach(x => s.t(x + 2, 62, '.', 'huge')); s.t(8, 22, 'one full name (FQDN), four parts', 'nm', 'start');
    PB(s, 200, 192, 'redis-0.redis.shop.svc.cluster.local', null, 'mbox', 330, 36, 8); s.t(200, 226, 'one pod of a StatefulSet: its name comes first', 'lb'); s.t(200, 248, 'read it from left to right: small to large', 'nm sm');
  } };
DG.direct = { h: 268, alt: 'Table of ways to call a pod and when to use each',
  draw(s) {
    [['Service name', 'payments', 'normal calls', 'on'], ['pod IP', '10.0.2.9', 'debugging', ''], ['headless name', 'redis', 'client balances', ''], ['pod name', 'redis-0.redis', 'one special pod', ''], ['port-forward', 'localhost:6379', 'from your laptop', '']].forEach(([a, b, c, k], i) => { const y = 10 + i * 46; s.box(8, y, 384, 40, null, null, 'pbox ' + k, { r: 8 }); s.t(20, y + 25, a, 'nm sm', 'start'); s.t(134, y + 25, b, 'mono', 'start'); s.t(382, y + 25, c, 'lb', 'end'); }); s.t(200, 260, 'five ways, and the first one is right most of the time', 'nm sm');
  } };
DG.ingress = { h: 268, alt: 'Ingress compared with Gateway API, and who owns what',
  draw(s) {
    s.t(100, 22, 'Ingress', 'nm'); s.t(300, 22, 'Gateway API', 'nm'); s.box(12, 36, 176, 170, null, null, 'lane'); PB(s, 100, 88, 'one object', 'door and rules mixed', 'chan', 156, 54); PB(s, 100, 160, 'annotations', 'different per vendor', 'parkbox warn', 156, 54); s.box(212, 36, 176, 170, null, null, 'lane');[['GatewayClass', 'the cloud team'], ['Gateway', 'the platform team'], ['HTTPRoute', 'your team']].forEach(([a, b], i) => PB(s, 300, 66 + i * 54, a, b, i === 2 ? 'donebox ok' : 'mbox', 156, 46, 8)); s.t(200, 230, 'Ingress is stable but frozen', 'nm sm'); s.t(200, 252, 'new features go into Gateway API', 'lb');
  } };
DG.netpol = { h: 250, alt: 'Three layers of protection: namespace, network policy, security group',
  draw(s) {
    s.box(8, 10, 384, 180, 'security group', 'AWS: which machine or pod may reach what', 'chip'); s.box(26, 62, 348, 118, 'NetworkPolicy', 'Kubernetes: which labels may talk', 'chan'); PB(s, 200, 142, 'your app: login and permissions', null, 'donebox ok', 300, 42, 8); s.t(200, 214, 'three locks, one behind the other', 'nm sm'); s.t(200, 236, 'a namespace alone is only a folder, not a wall', 'lb');
  } };
DG.rollout = { h: 262, alt: 'Three ways to release: rolling, blue-green and canary',
  draw(s) {
    [['rolling', 'swap one by one', ['v1', 'v1', 'v2', 'v2'], 'built in'], ['blue-green', 'switch all at once', ['v1', 'v1', '|', 'v2', 'v2'], '2x cost'], ['canary', 'a few users first', ['v1', 'v1', 'v1', 'v2'], 'needs a tool']].forEach(([a, b, v, c], i) => { const y = 42 + i * 68; s.t(10, y - 1, a, 'nm', 'start'); s.t(10, y + 17, b, 'lb', 'start'); v.forEach((t, k) => t === '|' ? s.wire(`M${144 + k * 36} ${y - 18}V${y + 22}`, 'on') : s.item(t, 144 + k * 36, y + 2, t === 'v2' ? 'val' : 'ready', 32)); s.t(392, y + 6, c, 'nm sm', 'end'); }); s.t(200, 250, 'yellow is the new version', 'nm sm');
  } };
DG.shutdown = { h: 260, alt: 'A shop closing in the right order',
  draw(s) {
    [['1', 'turn the sign to closed', 'leave the traffic list'], ['2', 'wait for people on their way', 'preStop: sleep 10'], ['3', 'serve who is inside', 'finish open requests'], ['4', 'lock the door', 'close connections, exit']].forEach(([n, a, b], i) => { const y = 34 + i * 52; s.tok(n, 28, y, 'run', 15); s.t(56, y + 5, a, 'nm sm', 'start'); s.t(392, y + 5, b, 'lb', 'end'); if (i < 3) s.wire(`M28 ${y + 16}V${y + 36}`); }); s.t(200, 248, 'most apps jump straight to step 4', 'nm sm');
  } };
DG.config = { h: 262, alt: 'Three places for settings and when a change takes effect',
  draw(s) {
    [['file-text', 'ConfigMap', 'log level, URLs', 'next release', 'chan'], ['lock', 'Secret', 'passwords, keys', 'next release', 'parkbox warn'], ['sigma', 'AppConfig', 'rules, feature flags', 'while running', 'donebox ok']].forEach(([i, a, b, c, k], n) => { const y = 10 + n * 70; s.box(8, y, 384, 60, null, null, k); s.icon(36, y + 30, i, 26); s.t(64, y + 27, a, 'nm', 'start'); s.t(64, y + 46, b, 'lb', 'start'); s.t(380, y + 27, 'takes effect', 'lb', 'end'); s.t(380, y + 46, c, 'nm sm', 'end'); }); s.t(200, 244, 'ask: how often does it change, and is it secret?', 'nm sm');
  } };
DG.stateful = { h: 262, alt: 'Deployment pods are interchangeable, StatefulSet pods are not',
  draw(s) {
    s.t(100, 22, 'Deployment', 'nm'); s.t(300, 22, 'StatefulSet', 'nm'); s.box(12, 34, 176, 150, null, null, 'lane'); s.box(212, 34, 176, 150, null, null, 'lane');['api-7f9c-x2k', 'api-7f9c-p8w', 'api-7f9c-q4z'].forEach((t, i) => s.item(t, 100, 62 + i * 46, 'done', 128));['db-0', 'db-1', 'db-2'].forEach((t, i) => { s.item(t, 256, 62 + i * 46, 'val', 56); s.over(s.wire(`M286 ${62 + i * 46}H318`, 'on')); s.icon(338, 62 + i * 46, 'hard-drive', 26); }); s.t(100, 206, 'taxis: take any one', 'nm sm'); s.t(300, 206, 'numbered seats', 'nm sm'); s.t(200, 240, 'your APIs: Deployment. Databases: StatefulSet, or RDS', 'lb');
  } };
DG.hpa = { h: 268, alt: 'Four kinds of autoscaling and what each one changes',
  draw(s) {
    [['HPA', 'more pods', 'CPU, requests per second', 'chart-line', 'donebox ok'], ['VPA', 'bigger pods', 'learns the right size', 'scale', 'mbox'], ['KEDA', 'pods by events', 'queue or Kafka lag', 'inbox', 'chan'], ['Karpenter', 'more nodes', 'when pods find no room', 'server', 'chip']].forEach(([a, b, c, i, k], n) => { const y = 8 + n * 56; s.box(8, y, 384, 50, null, null, k, { r: 10 }); s.icon(32, y + 25, i, 24); s.t(56, y + 31, a, 'nm', 'start'); s.t(142, y + 31, b, 'nm sm', 'start'); s.t(382, y + 31, c, 'lb', 'end'); }); s.t(200, 254, 'pods first, nodes follow', 'nm sm');
  } };
DG.pdb = { h: 244, alt: 'Planned and unplanned loss of pods and what protects against each',
  draw(s) {
    s.t(100, 22, 'planned', 'nm'); s.t(300, 22, 'not planned', 'nm'); s.box(12, 34, 176, 132, null, null, 'donebox ok'); s.box(212, 34, 176, 132, null, null, 'pbox err');['node upgrade', 'Karpenter tidies up', 'cluster scales down'].forEach((t, i) => s.t(100, 64 + i * 26, t, 'nm sm'));['node dies', 'zone goes down', 'out of memory'].forEach((t, i) => s.t(300, 64 + i * 26, t, 'nm sm')); s.t(100, 150, 'budget helps', 'val'); s.t(300, 150, 'spreading helps', 'val'); s.t(200, 196, 'PodDisruptionBudget: how many may go at once', 'nm sm'); s.t(200, 218, 'topologySpreadConstraints: do not put all eggs in one basket', 'lb');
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
