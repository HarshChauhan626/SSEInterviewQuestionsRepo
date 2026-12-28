{
const GUIDE = {"key":"guide-lld-food-delivery"};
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
SC.play = {
  h: 400, alt: 'An order goes from placed to delivered, unless something happens on the way',
  params: [{ k: 'x', label: 'What happens?', opts: ['all goes well', 'kitchen is silent', 'customer cancels', 'rider says no'], def: 'all goes well' }],
  build(s) {
    const x = s.p.x, S = ['placed', 'accepted', 'ready', 'picked up', 'delivered'], y = i => 46 + i * 54, B = S.map((n, i) => s.box(8, y(i) - 20, 130, 40, n, null, 'pbox', { c: 1 })); S.slice(1).forEach((_, i) => s.arrow(`M73 ${y(i) + 21}V${y(i + 1) - 23}`)); const C = s.box(8, y(4) + 40, 130, 40, 'cancelled', null, 'pbox', { c: 1 }), P = [['customer', 'user'], ['kitchen', 'building'], ['rider', 'route']].map(([n, i], k) => s.node(196 + k * 74, 70, i, n, null, 'chip', 68, 70)), L = Array.from({ length: 7 }, (_, i) => s.t(164, 148 + i * 24, '', 'mono', 'start')), foot = s.t(272, 350, '', 'big'); let on = -1, n = 0;
    const go = (i, at) => { if (on >= 0) s.cls(B[on], 'pbox ok', at); const b = i < 0 ? C : B[i]; s.cls(b, i < 0 ? 'pbox err' : 'pbox on', at); s.pop(b, at); on = i; }, say = (t, at, who) => { s.txt(L[n++], t, at); if (who != null) { s.cls(P[who], 'chip on', at); s.pop(P[who], at); s.cls(P[who], 'chip', at + .6); } };
    s.step('An order has a state. Three kinds of people can change it, but each of them only at certain moments.', null, () => { B.forEach((b, i) => s.pop(b, i * .1)); P.forEach((p, i) => s.pop(p, .4 + i * .1)); s.w(1); });
    s.step('asha orders two dosas. The prices are copied into the order. The kitchen has five minutes to answer.', null, () => { go(0, .1); say('asha: place, 280 rupees', .1, 0); s.w(.9); });
    if (x === 'kitchen is silent') {
      s.step('Five minutes pass, and nobody in the kitchen looks at the screen. Now the clock acts as a person and cancels.', null, () => { say('... 5 minutes ...', .1); go(-1, .9); say('clock: cancel', .9); s.w(1.4); });
      s.step('asha gets all her money back and can order elsewhere. An answer that comes later is refused.', null, () => { say('refund: 280', .1, 0); say('kitchen: accept → no', .8, 1); s.txt(foot, 'nobody waits for ever', .8); s.w(1.3); }); return;
    }
    s.step('The kitchen accepts and begins to cook.', null, () => { go(1, .1); say('kitchen: accept', .1, 1); s.w(.9); });
    if (x === 'customer cancels') {
      s.step('asha changes her mind. She may still cancel, but the food is already being made. She pays for it and gets only the delivery fee back.', null, () => { say('asha: cancel', .1, 0); go(-1, .2); say('refund: 40', .7); s.w(1.2); });
      s.step('Had she cancelled before the kitchen accepted, she would have got everything back. The state decides about the money.', null, () => { say('before: refund 280', .1); s.txt(foot, 'state decides the refund', .2); s.w(.8); }); return;
    }
    s.step(x === 'rider says no' ? 'While they cook, the nearest rider is asked. He says no, so the next one is asked. The kitchen does not notice any of this.' : 'While they cook, the nearest free rider is asked. He says yes. The food is ready a little later.', null, () => { if (x === 'rider says no') { say('kabir: no', .1, 2); say('meera: yes', .8, 2); go(2, 1.4); say('kitchen: ready', 1.4, 1); s.w(2.1); } else { say('kabir: yes', .1, 2); go(2, .8); say('kitchen: ready', .8, 1); s.w(1.5); } });
    s.step('The rider picks it up and brings it to asha. After that, nothing can change any more. Delivered is an end.', null, () => { go(3, .1); say('rider: pick up', .1, 2); go(4, 1); say('rider: deliver', 1, 2); s.cls(B[4], 'pbox ok', 1.6); s.txt(foot, 'five states, five steps', 1.6); s.w(2); });
  }
};

SC.price = {
  h: 352, alt: 'An order with a copy of the price stays the same when the menu changes',
  build(s) {
    const lab = s.t(8, 28, '', 'nm', 'start'), mn = s.box(8, 54, 150, 96, 'menu', null, 'pbox'), m1 = s.t(24, 104, 'dosa', 'nm sm', 'start'), mp = s.t(142, 104, '120', 'mono', 'end'), od = s.box(232, 54, 160, 96, 'order 7', null, 'chan'), o1 = s.t(248, 104, '2 × dosa', 'nm sm', 'start'), op = s.t(376, 104, '', 'mono', 'end'), ot = s.t(376, 134, '', 'val', 'end'), ln = s.arrow('M230 100H162', 'ar warn'), foot = s.t(200, 332, '', 'big'), sub = s.t(200, 234, '', 'mono'), sub2 = s.t(200, 262, '', 'mono'), scr = s.box(130, 176, 140, 34, null, null, 'chip'), st = s.t(200, 198, '', 'nm sm'); s.hide([ln, scr]);
    s.step('A dosa costs 120. asha orders two. What does the order store?', null, () => { s.pop(mn); s.pop(od, .3); s.w(.8); });
    s.step('Only the name of the dish, and the price is looked up when it is needed? Then the order has a line to the menu.', null, () => { s.txt(lab, 'look up the price'); s.show(ln, .1); s.txt(op, 'see menu', .2); s.txt(ot, '240', .4); s.w(.9); });
    s.step('In the evening the price goes up to 150. Now the old order costs 300, and the bill of yesterday is suddenly wrong.', null, () => { s.txt(mp, '150', .1); s.pop(mp, .1); s.txt(ot, '300', .6); s.cls(od, 'chan err', .6); s.shake(od, .7); s.txt(foot, 'the past has changed', .7); s.w(1.2); });
    s.step('So copy the price into the order. The menu shows what a dish costs today. The order shows what was agreed.', 'Price int64 // paise, for one', () => { s.txt(lab, 'copy the price'); s.fade(ln, 0, .2); s.cls(od, 'chan ok', .2); s.txt(op, '120', .2); s.txt(ot, '240', .3); s.pop(op, .3); s.txt(foot, 'agreed is agreed', .4); s.w(.9); });
    s.step('One more trap. asha’s screen still shows 120, but the menu already says 150. She presses “order”. What does she pay?', null, () => { s.txt(lab, 'an old screen'); s.txt(foot, ''); s.show(scr, .1); s.txt(st, 'screen: 240', .1); s.txt(sub, 'now it would be 300', .5); s.w(1); });
    s.step('The app sends the total that she has seen. If it is not the total of now, the order is refused, and she sees the new price first.', 'o.Total() != seen', () => { s.cls(scr, 'chip err', .3); s.shake(scr, .3); s.txt(sub, '240 is not 300: refused', .3); s.txt(sub2, 'new price: 300. Order?', .9); s.txt(foot, 'no surprise on the bill', 1); s.w(1.4); });
  }
};

SC.states = {
  h: 384, alt: 'A table of allowed steps replaces flags. What is not in the table cannot happen',
  build(s) {
    const lab = s.t(8, 28, '', 'nm', 'start'), F = ['accepted', 'cooked', 'cancelled', 'delivered'].map((n, i) => ({ b: s.box(8 + (i % 2) * 196, 54 + (i / 2 | 0) * 54, 188, 44, null, null, 'pbox'), t: s.t(24 + (i % 2) * 196, 81 + (i / 2 | 0) * 54, n, 'nm sm', 'start'), v: s.t(182 + (i % 2) * 196, 81 + (i / 2 | 0) * 54, 'false', 'mono', 'end') })), fl = F.flatMap(f => [f.b, f.t, f.v]), R = [['placed', 'accept', 'kitchen', 'accepted'], ['accepted', 'cook', 'kitchen', 'ready'], ['ready', 'pick up', 'rider', 'picked up'], ['picked up', 'deliver', 'rider', 'delivered']], X = [16, 108, 192, 284], rb = R.map((_, i) => s.box(8, 74 + i * 36, 384, 32, null, null, 'lane')), rt = R.map((r, i) => r.map((c, k) => s.t(X[k], 95 + i * 36, c, k === 3 ? 'nm sm' : 'lb', 'start'))), hd = ['state', 'action', 'by', 'new state'].map((h, k) => s.t(X[k], 62, h, 'lb', 'start')), tb = [...rb, ...rt.flat(), ...hd], ask = s.t(200, 250, '', 'mono'), ans = s.t(200, 282, '', 'nm'), foot = s.t(200, 364, '', 'big'); s.hide(tb);
    s.step('How do we store where the order is? The first idea: a yes or no for each thing that can happen.', null, () => { s.txt(lab, 'four flags'); F.forEach((f, i) => s.pop(f.b, i * .1)); s.w(.8); });
    s.step('Four flags have sixteen combinations. Most of them are nonsense: cancelled and delivered at once. But the program allows them all.', null, () => { s.txt(F[2].v, 'true', .2); s.txt(F[3].v, 'true', .5); s.cls([F[2].b, F[3].b], 'pbox err', .6); s.txt(ask, '2 × 2 × 2 × 2 = 16', .2); s.txt(foot, 'who pays for this order?', .7); s.w(1.2); });
    s.step('Better: one state, and a table. Each line says: in this state, this action by this person leads to that state.', 'var moves = map[move]State', () => { s.txt(lab, 'one state, one table'); s.fade(fl, 0, .2); s.show(tb, .3); s.txt(ask, ''); s.txt(foot, ''); s.w(.9); });
    s.step('The rider wants to pick up, but the food is not ready. The state is “accepted”. Is there such a line? No. So the answer is no.', ['moves[move{o.State, do, by}]', 'ErrNotNow'], () => { s.txt(ask, 'accepted + pick up + rider ?', .1); s.cls(rb[1], 'lane on', .3); s.txt(ans, 'not in the table', .8); s.shake(ans, .9); s.w(1.4); });
    s.step('Now the food is ready. The line exists, so the order moves on. The same three words, but another state.', 'o.State = to', () => { s.cls(rb[1], 'lane'); s.txt(ask, 'ready + pick up + rider ?', .1); s.cls(rb[2], 'lane on', .3); s.txt(ans, '→ picked up', .7); s.pop(ans, .7); s.w(1.1); });
    s.step('The person belongs to the question. Without it, a customer could press “accept” for the kitchen.', 'by   Role', () => { s.cls(rb[2], 'lane'); s.txt(ask, 'placed + accept + customer ?', .1); s.txt(ans, 'not in the table', .5); s.txt(foot, 'what is not allowed does not exist', .7); s.w(1.1); });
  }
};

SC.refund = {
  h: 356, alt: 'How much money comes back depends on who cancels and when',
  build(s) {
    const X = [70, 200, 330], S = ['placed', 'accepted', 'ready'].map((n, i) => s.box(X[i] - 60, 44, 120, 44, n, null, 'pbox', { c: 1 })), food = s.bar(60, 136, 0, 26, 'ready', 280), fee = s.bar(300, 136, 0, 26, 'vio'), tf = s.t(180, 126, '', 'lb'), te = s.t(320, 126, '', 'lb'), back = s.bar(60, 196, 0, 26, 'done', 280), tb = s.t(60, 188, 'comes back', 'lb', 'start'), v = s.t(200, 256, '', 'huge'), foot = s.t(200, 336, '', 'big'), who = s.t(200, 288, '', 'mono'); s.arrow('M132 66H138'); s.arrow('M262 66H268');
    const at = i => S.forEach((b, k) => s.cls(b, k === i ? 'pbox on' : 'pbox'));
    s.step('An order for 280 rupees: 240 for the food and 40 for the delivery. When someone cancels, who gets what?', null, () => { s.wd(food, 240, .5, .1); s.mv(fee, 300, null, .01); s.wd(fee, 40, .2, .6); s.txt(tf, 'food 240', .3); s.txt(te, 'fee 40', .7); s.w(1.1); });
    s.step('asha cancels before the kitchen has accepted. Nobody has done anything yet, so everything comes back.', 'return o.Total()', () => { at(0); s.wd(back, 280, .6, .3); s.count(v, 0, 280, .6, .3, n => Math.round(n)); s.txt(who, 'by asha'); s.w(1.2); });
    s.step('She cancels while they are cooking. The food cannot be sold to anyone else. Only the delivery fee comes back.', 'by == Customer && o.State == Accepted', () => { at(1); s.wd(back, 40, .5, .2); s.count(v, 280, 40, .5, .2, n => Math.round(n)); s.txt(foot, 'who changes his mind late, pays', .7); s.w(1.1); });
    s.step('The same moment, but the kitchen cancels, because there is no more dough. That is not asha’s fault, so everything comes back.', null, () => { s.txt(who, 'by the kitchen', .1); s.wd(back, 280, .5, .2); s.count(v, 40, 280, .5, .2, n => Math.round(n)); s.txt(foot, 'same state, other person, other sum', .7); s.w(1.1); });
    s.step('Once the food is ready, nobody can cancel in our table. If something goes wrong now, a person has to decide. That is a complaint, not a step of the order.', null, () => { at(2); s.wd(back, 0, .3, .1); s.txt(v, '–', .1); s.txt(who, 'support', .2); s.txt(foot, 'leave some decisions to people', .3); s.w(.8); });
  }
};

SC.late = {
  h: 350, alt: 'The kitchen does not answer. The order carries its own deadline',
  build(s) {
    const lab = s.t(8, 28, '', 'nm', 'start'), X = t => 40 + t * 48, y = 110, line = s.wire(`M${X(0)} ${y}H${X(7)}`), T = [0, 1, 2, 3, 4, 5, 6, 7].map(t => s.t(X(t), y + 26, t, 'lb')), end = s.wire(`M${X(5)} ${y - 40}V${y + 10}`, 'bad'), el = s.t(X(5), y - 48, 'answer by', 'lb'), now = s.tok('', X(0), y, 'run', 9), b = s.box(110, 166, 180, 58, 'order 7', 'placed', 'pbox on', { c: 1 }), foot = s.t(200, 330, '', 'big'), sub = s.t(200, 270, '', 'mono'); s.t(200, 156, 'minutes', 'lb'); s.hide([end, el]);
    s.step('The order is placed. Now the kitchen must answer. But it is Friday evening, and nobody looks at the screen.', null, () => { s.pop(b); s.mv(now, X(2), y, .8, .2, linear); s.w(1.2); });
    s.step('Without a limit, asha waits for an hour and gets hungry. So each order carries a time: answer before this.', 'o.AnswerBy', () => { s.show([end, el], .1); s.pop(el, .2); s.txt(sub, 'AnswerBy = 5 minutes from now', .3); s.w(.9); });
    s.step('Five minutes are over. Something must look at it. Every few seconds, `Sweep` goes through the orders and cancels those that are too late.', 'func (s *Shop) Sweep', () => { s.mv(now, X(5), y, .9, .1, linear); s.mv(now, X(5) + 12, y, .3, 1.1, linear); s.txt(b.s, 'cancelled by the clock', 1.3); s.cls(b, 'pbox err', 1.3); s.txt(sub, 'refund: everything', 1.4); s.w(1.8); });
    s.step('But what if the kitchen accepts between the end of the time and the next sweep? Then there would be a moment when both are possible.', null, () => { s.txt(lab, 'two seconds too late'); s.cls(b, 'pbox on'); s.txt(b.s, 'placed'); s.mv(now, X(5) + 6, y, .1); s.txt(sub, 'accept?'); s.txt(foot, 'who is faster?', .3); s.w(.8); });
    s.step('So every action first checks the time itself. The clock decides, not the sweep. The sweep is only there so that asha hears about it.', 's.expire(o, time.Now())', () => { s.cls(b, 'pbox err', .4); s.txt(b.s, 'cancelled by the clock', .4); s.txt(sub, 'first expire, then accept → no', .4); s.txt(foot, 'the time in the order is the truth', .6); s.w(1.1); });
  }
};

SC.offer = {
  h: 400, alt: 'The nearest free rider is asked and reserved, and after a no or silence the next one is asked',
  build(s) {
    const lab = s.t(8, 28, '', 'nm', 'start'), K = s.node(110, 180, 'building', 'kitchen', null, 'pbox on', 76, 66), R = [['kabir', 182, 124], ['meera', 40, 80], ['ravi', 196, 288]].map(([n, x, y]) => ({ x, y, b: s.item(n, x, y, 'ready', 58) })), L = Array.from({ length: 6 }, (_, i) => s.t(246, 74 + i * 26, '', 'mono', 'start')), foot = s.t(200, 382, '', 'big'), sub = s.t(110, 330, '', 'lb'); let n = 0; const say = (t, at) => s.txt(L[n++], t, at);
    const ask = (i, at) => { const r = R[i]; s.flow([[110, 180], [r.x, r.y]], '?', 'run', .5, at); s.cls(r.b, 'run', at + .5); s.pop(r.b, at + .5); };
    s.step('Three riders are free. Order 1 is being cooked. Who should bring it?', null, () => { R.forEach((r, i) => s.pop(r.b, i * .15)); s.w(.8); });
    s.step('Ask the nearest. He has 30 seconds to answer. During this time he is reserved, so no other order can get him.', 'r.riders[best].order = order', () => { ask(0, .1); say('order 1 → kabir?', .1); s.txt(sub, 'kabir is reserved, not yet sure', .6); s.w(1.1); });
    s.step('Order 2 comes in at the same moment. kabir is still the nearest, but he is reserved. So meera is asked.', 'x.order != ""', () => { ask(1, .1); say('order 2 → meera?', .1); s.txt(sub, 'one rider, one order', .5); s.txt(foot, 'asked means reserved', .6); s.w(1.1); });
    s.step('kabir says no. He is free again, but for this order he is not asked a second time. The next one is ravi.', 'r.no[order][id]', () => { s.txt(foot, ''); s.shake(R[0].b, .1); s.cls(R[0].b, 'ready', .3); say('kabir: no', .1); ask(2, .6); say('order 1 → ravi?', .6); s.txt(sub, 'kabir is free for other orders', .3); s.w(1.6); });
    s.step('ravi has put his phone away. After 30 seconds the offer is over. Silence counts as a no.', 'time.Now().Before(o.until)', () => { say('ravi: ...', .1); s.cls(R[2].b, 'hot', .4); s.txt(sub, '30 seconds are over', .4); s.cls(R[2].b, 'ready', 1); s.txt(foot, 'silence is a no', 1); s.w(1.4); });
    s.step('meera says yes to order 2. For order 1, all have been asked. So start again from the beginning, with a wider circle or more money.', 'ErrNobody', () => { s.cls(R[1].b, 'done', .1); s.pop(R[1].b, .1); say('meera: yes', .1); s.txt(sub, 'order 1: a new round', .6); s.txt(foot, 'nobody? Offer more and ask again', .6); s.w(1.1); });
  }
};

SC.batch = {
  h: 372, alt: 'Giving each order the nearest rider can be longer in total than matching several orders together',
  build(s) {
    const lab = s.t(8, 28, '', 'nm', 'start'), y = 130, X = k => 40 + k * 36, K = [[4, '1'], [0, '2']].map(([p, n]) => s.item(n, X(p), y - 40, 'run', 30)), R = [[3, 'kabir'], [9, 'meera']].map(([p, n]) => s.item(n, X(p), y + 44, 'ready', 56)); s.wire(`M${X(0) - 10} ${y}H${X(9) + 10}`); [0, 3, 4, 9].forEach(k => { s.wire(`M${X(k)} ${y - 5}v10`); s.t(X(k), y + 18, k, 'lb'); }); s.t(200, 84 - 26, 'kitchens', 'lb'); s.t(200, 208, 'riders, on one long road, in kilometres', 'lb');
    const W = [['M150 159L182 106', 'ar on'], ['M357 159L46 104', 'ar warn'], ['M355 159L190 104', 'ar on'], ['M144 159L46 106', 'ar on']].map(([d, c]) => s.arrow(d, c)), v = s.t(200, 262, '', 'huge'), sub = s.t(200, 290, '', 'mono'), foot = s.t(200, 352, '', 'big'); s.hide(W);
    s.step('Two orders and two riders. Order 1 came first, order 2 a few seconds later.', null, () => { K.forEach((k, i) => s.pop(k, i * .4)); R.forEach((r, i) => s.pop(r, .7 + i * .1)); s.w(1.2); });
    s.step('One after the other: order 1 gets the nearest rider, kabir, one kilometre away. Perfect.', 'OneByOne', () => { s.txt(lab, 'one by one'); s.show(W[0], .1); s.txt(sub, 'order 1: 1 km', .3); s.w(.8); });
    s.step('For order 2 only meera is left. She is nine kilometres away. In total, ten kilometres, and cold food.', null, () => { s.show(W[1], .1); s.txt(sub, '1 + 9', .3); s.txt(v, '10 km', .4); s.pop(v, .4); s.w(.9); });
    s.step('Wait a few seconds and look at both together. kabir takes order 2, meera takes order 1. Three plus five is eight.', 'Together', () => { s.txt(lab, 'together'); s.fade([W[0], W[1]], 0, .2); s.show([W[2], W[3]], .3); s.txt(sub, '3 + 5', .4); s.txt(v, '8 km', .5); s.pop(v, .5); s.w(1); });
    s.step('Measured with 6 orders and 8 riders: 1.33 km against 1.21 km for each order. Nine percent less, for a few seconds of waiting. Is it worth it? Only in a big city.', null, () => { s.txt(v, '−9 %'); s.txt(sub, '2,000 random situations'); s.txt(foot, 'first simple, then measure'); s.w(.8); });
  }
};

SC.events = {
  h: 372, alt: 'The change and the event are written together, and others read the list at their own speed',
  build(s) {
    const lab = s.t(8, 28, '', 'nm', 'start'), sh = s.box(8, 56, 116, 64, 'shop', 'order: accepted', 'pbox on', { c: 1 }), W = [['message', 78], ['statistics', 146], ['find a rider', 214]].map(([n, y]) => s.box(276, y - 24, 116, 48, n, 'waits', 'mbox', { c: 1 })), E = ['placed', 'accepted', 'ready'].map((t, i) => s.item(t, 200, 92 + i * 34, 'ready', 82)), li = s.box(148, 56, 104, 130, null, null, 'chan'), lt = s.t(200, 206, 'events', 'lb'), foot = s.t(200, 352, '', 'big'), sub = s.t(200, 292, '', 'mono'), ar = W.map((_, i) => s.arrow(`M126 88L272 ${78 + i * 68}`, 'ar warn')), rd = W.map((_, i) => s.arrow(`M274 ${78 + i * 68}L256 ${92 + i * 34}`, 'ar on')); E.forEach(e => s.over(e)); s.hide([...E, li, lt, ...ar, ...rd]);
    s.step('The kitchen has accepted. asha wants a message, the owner wants numbers, and somebody must look for a rider.', null, () => { s.pop(sh); W.forEach((w, i) => s.pop(w, .2 + i * .15)); s.w(1); });
    s.step('Call all three directly? If the message service needs ten seconds, the kitchen waits ten seconds. If it fails, was the order accepted or not?', null, () => { s.txt(lab, 'call everyone'); s.show(ar, .1); s.cls(W[0], 'mbox err', .5); s.txt(W[0].s, 'slow', .5); s.cls(sh, 'pbox err', .8); s.txt(foot, 'the kitchen waits for an SMS', .8); s.w(1.2); });
    s.step('So the shop only writes down what has happened. The new state and the event go in together, under the same lock.', 'type Event struct', () => { s.txt(lab, 'write it down'); s.fade(ar, 0, .2); s.txt(foot, ''); s.cls(W[0], 'mbox'); s.txt(W[0].s, 'waits'); s.cls(sh, 'pbox on'); s.show([li, lt], .2); s.show(E[0], .4); s.show(E[1], .6); s.pop(E[1], .7); s.w(1.1); });
    s.step('The others read the list, each at its own speed. The slow one is behind, and nobody else notices.', 'Since(n int)', () => { s.show(rd, .1); s.show(E[2], .4); s.txt(W[0].s, 'has read 1', .5); s.txt(W[1].s, 'has read 3', .6); s.txt(W[2].s, 'has read 3', .7); s.cls([W[1], W[2]], 'mbox ok', .7); s.txt(foot, 'one writes, many read', .8); s.w(1.2); });
    s.step('In a database, this is a second table, written in the same transaction. The pattern has a name: outbox.', null, () => { s.txt(sub, 'orders + events, one COMMIT'); s.pop(li); s.txt(foot, 'both are saved, or none'); s.w(.7); });
  }
};

DG.bigpicture = { h: 420, alt: 'The 45 minutes of the interview: ask, model, write, extend, close',
  draw(s) {
    s.wire('M40 34V392', 'pipe'); [['0', 'Ask', 'which part? who may cancel, and when?', 'message-square', ''], ['5', 'Model', 'order, copy of the price, states', 'boxes', ''], ['14', 'Write', 'a table of steps, time limits', 'code', ' on'], ['27', 'Extend', 'find a rider, events, matching', 'layers', ''], ['42', 'Close', 'say what you would do next', 'circle-check', '']].forEach(([m, a, b, i, c], k) => { const y = 44 + k * 82; s.tok(m, 40, y, k === 2 ? 'run' : 'ready', 20); s.box(80, y - 30, 312, 60, null, null, 'pbox' + c); s.icon(108, y, i, 24); s.t(136, y - 4, a, 'nm', 'start'); s.t(136, y + 15, b, 'lb', 'start'); });
  } };

DG.price = { h: 236, alt: 'What an order points to and what it copies',
  draw(s) {
    [['a reference', ['who the customer is', 'which restaurant', 'which rider'], 'always look at the newest', 'pbox', 100], ['a copy', ['name of the dish', 'price', 'address of delivery'], 'as it was agreed', 'pbox on', 300]].forEach(([t, L, f, c, x]) => { s.t(x, 26, t, 'nm sm'); s.box(x - 94, 40, 188, 106, null, null, c); L.forEach((l, i) => s.t(x, 70 + i * 28, l, 'lb')); s.t(x, 172, f, 'lb'); }); s.t(200, 214, 'ask: may this change after the order?', 'nm sm');
  } };

DG.states = { h: 296, alt: 'All states and steps of an order, with cancelled as a second end',
  draw(s) {
    const N = [['placed', 70, 40], ['accepted', 70, 108], ['ready', 70, 176], ['picked up', 200, 176], ['delivered', 330, 176], ['cancelled', 300, 74]]; N.forEach(([n, x, y], i) => s.box(x - 52, y - 20, 104, 40, n, null, i === 4 ? 'pbox ok' : i === 5 ? 'pbox err' : 'pbox', { c: 1 })); s.arrow('M70 62V84', 'ar on'); s.arrow('M70 130V152', 'ar on'); s.arrow('M124 176H144', 'ar on'); s.arrow('M254 176H274', 'ar on'); s.arrow('M124 40C180 40 200 60 244 68', 'ar warn'); s.arrow('M124 108C180 108 200 90 244 82', 'ar warn'); s.t(200, 240, 'two ends: delivered and cancelled', 'nm sm'); s.t(200, 262, 'from ready on, the food belongs to the rider', 'lb'); s.t(200, 282, 'and only a person can help', 'lb');
  } };

DG.refund = { h: 224, alt: 'Table of refunds by state and person',
  draw(s) {
    const X = [196, 330]; s.t(X[0], 26, 'customer cancels', 'nm sm'); s.t(X[1], 26, 'kitchen cancels', 'nm sm'); [['placed', 'everything', 'everything', 'done', 'done'], ['accepted', 'only the fee', 'everything', 'hot', 'done'], ['ready', 'not possible', 'not possible', 'idle', 'idle']].forEach(([n, a, b, c, d], i) => { const y = 60 + i * 42; s.t(12, y + 5, n, 'nm sm', 'start'); s.item(a, X[0], y, c, 118); s.item(b, X[1], y, d, 118); }); s.t(200, 204, 'a table on the board saves many words', 'nm sm');
  } };

DG.late = { h: 236, alt: 'The check at each action keeps it right, the sweep keeps people informed',
  draw(s) {
    [['check at each action', 'keeps it right', 'a late “accept” is refused', 'pbox on'], ['sweep every few seconds', 'keeps people informed', 'the customer gets a message', 'pbox']].forEach(([a, b, d, c], i) => { const y = 12 + i * 80; s.box(8, y, 384, 70, null, null, c); s.t(22, y + 28, a, 'nm sm', 'start'); s.t(22, y + 50, d, 'lb', 'start'); s.t(378, y + 28, b, 'lb', 'end'); }); s.t(200, 200, 'if the sweep stops, nothing is wrong,', 'nm sm'); s.t(200, 220, 'only later', 'nm sm');
  } };

DG.offer = { h: 246, alt: 'A rider is free, asked or busy',
  draw(s) {
    [['free', 54, 'pbox ok'], ['asked', 200, 'pbox on'], ['busy', 346, 'pbox']].forEach(([n, x, c]) => s.box(x - 46, 64, 92, 52, n, null, c, { c: 1 })); s.arrow('M102 90H150'); s.arrow('M248 90H296'); s.arrow('M190 62C170 26 84 26 64 60'); s.arrow('M346 118C326 170 74 170 54 120'); s.t(127, 26, 'no, or 30 seconds', 'lb'); s.t(273, 80, 'yes', 'lb'); s.t(127, 80, 'offer', 'lb'); s.t(200, 176, 'delivered', 'lb'); s.t(200, 208, 'without “asked”, two orders', 'nm sm'); s.t(200, 228, 'could get the same rider', 'nm sm');
  } };

DG.batch = { h: 236, alt: 'Average way to the kitchen, one by one against together',
  draw(s) {
    s.t(8, 26, 'way to the kitchen, for each order', 'nm sm', 'start'); [['one by one', 1.33, 'hot'], ['together', 1.21, 'done']].forEach(([t, v, c], i) => { const y = 48 + i * 48; s.t(8, y + 15, t, 'lb', 'start'); s.bar(96, y, v * 160, 20, c, 226); s.t(392, y + 15, v.toFixed(2) + ' km', 'mono', 'end'); }); s.t(200, 162, 'measured: 6 orders, 8 riders, 5 × 5 km,', 'lb'); s.t(200, 180, '2,000 random situations, straight lines', 'lb'); s.t(200, 214, 'a small gain, and more waiting', 'nm sm');
  } };

DG.events = { h: 232, alt: 'State and history: what is now and how it came to be',
  draw(s) {
    [['state', ['what is true now', 'one word', 'for the next decision'], 'pbox', 100], ['events', ['how it came to be', 'a list that only grows', 'for everyone else'], 'pbox on', 300]].forEach(([t, L, c, x]) => { s.t(x, 26, t, 'nm sm'); s.box(x - 94, 40, 188, 106, null, null, c); L.forEach((l, i) => s.t(x, 70 + i * 28, l, 'lb')); }); s.t(200, 182, 'written together, in one step', 'nm sm'); s.t(200, 210, '“why was my order cancelled?” Look at the list', 'lb');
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
