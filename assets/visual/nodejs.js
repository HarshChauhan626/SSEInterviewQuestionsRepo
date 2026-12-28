{
const GUIDE = {"key":"guide-nodejs-event-loop"};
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
/* ---------- scenes 1: how Node works, the event loop ---------- */
const chip = (s, l, x, y, c = 'ready', w) => s.item(l, x, y, c, w || Math.max(26, String(l).length * 7.9 + 14));
const orbit = (cx, cy, r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const lap = (s, o, cx, cy, r, d, at = 0, n = 12) => s.via(o, Array.from({ length: n }, (_, i) => orbit(cx, cy, r, -Math.PI / 2 + (i + 1) * 2 * Math.PI / n)), d / n, at);
/* wires are drawn under boxes: lift one above them */
const over = (s, w) => { s.mid.append(w.g); return w; };
const circle = (cx, cy, r) => `M${cx} ${cy - r}A${r} ${r} 0 1 1 ${cx - .01} ${cy - r}`;

/* Hero: one thread, many requests. Simulated clock in ms, slowed down for the eye */
SC.loop = {
  h: 384, alt: 'Requests taking turns on one main thread and waiting for the database without using it',
  params: [{ k: 'n', label: 'Requests', opts: [4, 10, 20], def: 10 }, { k: 'c', label: 'CPU ms per request', opts: [2, 20, 100], def: 2 }],
  build(s) {
    const { n: N, c: C } = s.p, IO = 50, qx = i => 27 + (i % 10) * 38.4, qy = i => 47 + Math.floor(i / 10) * 29;
    s.box(6, 6, 388, 88, 'Ready to run', null, 'chan'); const nq = s.t(384, 26, '0', 'val', 'end');
    const m = s.box(6, 104, 388, 112, 'Main thread', null, 'pbox'), st = s.t(384, 124, 'idle', 'lb', 'end');
    over(s, s.wire(circle(200, 164, 36))); const dot = s.tok('', 200, 128, 'run', 5);
    s.t(62, 158, 'clock', 'lb'); const ck = s.t(62, 180, '0 ms', 'val'); s.t(338, 158, 'busy', 'lb'); const bz = s.t(338, 180, '0%', 'val');
    s.box(6, 226, 388, 54, 'Waiting for the database', null, 'parkbox'); const nw = s.t(384, 246, '0', 'val', 'end');
    s.box(6, 290, 388, 88, 'Answered', null, 'donebox'); const nd = s.t(384, 310, '0', 'val', 'end');
    const r = Array.from({ length: N }, (_, i) => s.tok(i + 1, qx(i), qy(i), 'ready', 13)); s.hide(r);
    s.step(`${N} requests arrive together. Node has one thread for your JavaScript, so they line up.`, null, () => { r.forEach((o, i) => { s.fade(o, 1, .15, i * .05); s.txt(nq, i + 1, i * .05); }); s.w(N * .05 + .4); });
    let sim = 0, D = 0, busy = 0, dn = 0;
    s.step('Each request runs for a moment, asks the database and steps aside. While it waits (orange) it uses no thread, so the next one runs.', null, () => {
      const run = (C === 2 ? .2 : C === 20 ? .3 : .46) * (N > 10 ? .65 : 1), stage = Array(N).fill(0), pos = {}; let ready = r.map((_, i) => i), wait = [];
      const put = (i, x, y, t, d = .22) => { const k = x + ',' + y; if (pos[i] !== k) { pos[i] = k; s.mv(r[i], x, y, d, t); } };
      ready.forEach((i, k) => pos[i] = qx(k) + ',' + qy(k));
      const lay = t => { ready.forEach((i, k) => put(i, qx(k), qy(k), t)); wait.forEach((w, k) => put(w.i, 27 + k * Math.min(36, 358 / wait.length), 265, t)); s.txt(nq, ready.length, t); s.txt(nw, wait.length, t); s.txt(nd, dn, t); };
      const wake = t => { const b = wait.filter(w => w.at <= sim + 1e-9); wait = wait.filter(w => w.at > sim + 1e-9); b.forEach(w => { ready.push(w.i); s.cls(r[w.i], 'ready', t); }); lay(t); };
      while (dn < N) {
        wake(D);
        if (!ready.length) { const nx = Math.min(...wait.map(w => w.at)); s.cls(m, 'pbox', D); s.txt(st, 'asleep, nothing is ready', D); s.count(ck, sim, nx, .7, D, v => Math.round(v) + ' ms'); sim = nx; D += .75; s.txt(bz, Math.round(busy / sim * 100) + '%', D); continue; }
        const i = ready.shift(); s.txt(nq, ready.length, D); put(i, 200, 164, D, .16); s.cls(r[i], 'run', D + .08); s.cls(m, 'pbox on', D); s.txt(st, stage[i] ? 'sending the answer' : 'handling a request', D);
        lap(s, dot, 200, 164, 36, run + .1, D, 8); D += run + .12; sim += C / 2; busy += C / 2; s.txt(ck, Math.round(sim) + ' ms', D); s.txt(bz, Math.round(busy / sim * 100) + '%', D);
        if (stage[i]++) { s.cls(r[i], 'done', D); put(i, qx(dn), qy(dn) + 284, D, .3); dn++; } else { wait.push({ i, at: sim + IO }); s.cls(r[i], 'block', D); }
        lay(D);
      }
      s.cls(m, 'pbox', D + .1); s.txt(st, 'idle', D + .1); s.w(D + .5);
    });
    const one = N * (C + IO);
    s.step(C === 100 ? `${Math.round(sim)} ms for ${N} requests. The waiting overlapped, but the CPU work cannot: ${N} times 100 ms on one thread. This is what "CPU-bound" means.` : `${Math.round(sim)} ms for all ${N}. One at a time would take ${one} ms. The waiting overlaps, and that is the whole trick. Now set the CPU work to 100 ms.`, null, () => { s.pop(nd); s.pop(ck, .2); s.w(.6); });
  }
};

SC.callstack = {
  h: 316, alt: 'Function calls piling up on the call stack while a timer callback waits in a queue',
  build(s) {
    s.box(8, 8, 184, 190, 'Call stack', null, 'pbox'); s.box(208, 8, 184, 84, 'Callback queue', null, 'chan'); s.box(208, 106, 184, 92, 'Printed', null, 'chip');
    s.box(8, 212, 384, 44, null, null, 'lane'); s.t(20, 239, 'sum', 'lb', 'start'); const sum = s.t(60, 240, '–', 'val', 'start'), who = s.t(380, 239, 'stack empty', 'lb', 'end');
    const fr = ['script', 'checkout()', 'total()', 'price()', 'price()'].map((n, i) => { const o = s.item(n, 100, 178 - Math.min(i, 3) * 36, 'run', 152); s.hide(o); return o; });
    const cb = s.item('timer', 300, 64, 'ready', 80), p1 = s.t(222, 152, '177.00', 'mono', 'start'), p2 = s.t(222, 176, 'timer', 'mono', 'start'), foot = s.t(200, 292, '', 'big'); s.hide([cb, p1, p2]);
    const push = (i, at = 0) => { if (i) s.cls(fr[i === 4 ? 2 : i - 1], 'idle', at); s.fade(fr[i], 1, .15, at); s.pop(fr[i], at, 1.1); }, popf = (i, at = 0) => { s.fade(fr[i], 0, .2, at); if (i) s.cls(fr[i === 4 ? 2 : i - 1], 'run', at + .15); };
    s.step('The script itself is the first frame. It sets a timer, and the callback goes into a queue for later.', "setTimeout(", () => { push(0); s.txt(who, 'script is running', 0); s.fade(cb, 1, .2, .7); s.pop(cb, .8); s.w(1.2); });
    s.step('Each call puts a frame on top. Only the top one (yellow) runs. The ones below wait for it to return.', ['checkout([{', 'sum += price', 'console.log(total'], () => { push(1); push(2, .5); push(3, 1); s.txt(who, 'price is running', 1); s.txt(sum, '0', .6); s.w(1.5); });
    s.step('`price` returns, its frame disappears, and `total` continues exactly where it stopped. Then it calls `price` again.', ['return item.cost', 'sum += price'], () => { popf(3); s.txt(sum, '118', .3); s.pop(sum, .3); push(4, .9); popf(4, 1.5); s.txt(sum, '177', 1.8); s.pop(sum, 1.8); s.txt(who, 'total is running', 1.7); s.w(2.2); });
    s.step('`total` and `checkout` return. The timer has been due for a while, but nothing can interrupt running code.', ['return sum', 'console.log(total'], () => { popf(2); s.fade(p1, 1, .2, .5); popf(1, .9); s.txt(who, 'script is running', .9); s.pop(cb, 1.2); s.txt(foot, 'due, but it has to wait', 1.2); s.w(1.6); });
    s.step('The stack is empty. Only now can the event loop take the callback and run it. This rule is called run to completion.', "console.log('timer')", () => { popf(0); s.txt(who, 'stack empty', 0); s.mv(cb, 100, 178, .6, .5); s.cls(cb, 'run', 1); s.fade(p2, 1, .2, 1.3); s.txt(foot, 'empty stack, next callback', .5); s.txt(who, 'timer is running', 1); s.w(1.7); });
  }
};

SC.arch = {
  h: 392, alt: 'A file read going from JavaScript through Node bindings to libuv and a pool thread, then back',
  build(s) {
    const js = s.box(8, 8, 384, 60, 'Your code', 'V8 runs it on the main thread', 'pbox'), b = s.box(8, 88, 384, 40, 'Node bindings (C++)', null, 'chip'), uv = s.box(8, 148, 384, 66, 'libuv', 'event loop and queues', 'mbox');
    b.t.v.y = 5; const pool = s.box(8, 246, 230, 96, 'Thread pool', null, 'pbox'), os = s.box(254, 246, 138, 96, 'OS kernel', null, 'chip'); s.t(323, 288, 'epoll, kqueue,', 'lb'); s.t(323, 306, 'IOCP', 'lb');
    const X = 262, w1 = s.wire(`M${X} 68V88`), w2 = s.wire(`M${X} 128V148`), w3 = s.wire('M123 214V246'), w4 = s.wire('M323 214V246'); s.slots(42, 300, 4, 54, 38, 38, 'round');
    const st = s.t(380, 28, '', 'val', 'end'), foot = s.t(200, 374, '', 'big'), job = chip(s, 'read', X, 44, 'val', 52); s.hide(job);
    s.step('JavaScript has no way to touch a disk. `fs.readFile` is a thin wrapper that hands the request to C++ code.', 'fs.readFile(', () => { s.txt(st, 'busy'); s.cls(js, 'pbox on'); s.fade(job, 1, .2); s.mv(job, X, 108, .5, .5); s.cls(w1, 'on', .5); s.w(1.1); });
    s.step('libuv is the C library that gives Node its event loop. It puts the job in line for a pool thread and returns at once.', null, () => { s.cls(w1, ''); s.cls(w2, 'on'); s.mv(job, X, 190, .4); s.cls(uv, 'mbox on', .3); s.cls(w2, '', .8); s.cls(w3, 'on', .7); s.via(job, [[123, 214], [42, 300]], .35, .7); s.cls(job, 'vio', 1); s.cls(uv, 'mbox', 1.4); s.w(1.6); });
    s.step('The pool thread sits in a blocking read. The main thread does not care: it has already printed line 2.', "console.log('2", () => { s.cls(w3, ''); s.txt(st, 'free'); s.pop(st); s.cls(pool, 'pbox on'); s.txt(foot, 'someone else does the waiting'); s.w(.8); });
    s.step('The data is there. The finished job goes back to libuv, and the loop calls your callback on the main thread.', "console.log('3", () => { s.cls(pool, 'pbox'); s.via(job, [[123, 214], [X, 190]], .4); s.cls(job, 'ready', .5); s.mv(job, X, 44, .6, 1); s.cls(job, 'val', 1.3); s.txt(st, 'busy', 1.4); s.txt(foot, 'callback runs on the main thread', 1); s.w(1.8); });
    s.step('A network request takes the other road. The kernel can watch sockets by itself, so no pool thread is used.', null, () => { s.fade(job, 0, .2); s.txt(st, 'free'); s.cls(js, 'pbox'); s.cls(w4, 'on', .4); s.flow([[X, 44], [X, 190], [323, 270]], 'socket', 'hot', .5, .3); s.cls(os, 'chip on', 1.2); s.txt(foot, 'files: pool. sockets: kernel', .5); s.w(1.7); });
  }
};

SC.blocking = {
  h: 330, alt: 'A waiter who stands at the kitchen for every order, then one who drops off all orders first',
  build(s) {
    const TX = [66, 200, 334], T = ['a', 'b', 'c'].map((n, i) => s.box(TX[i] - 48, 8, 96, 54, 'file ' + n, 'waiting', 'pbox', { c: 1 }));
    const K = s.box(112, 200, 176, 64, null, null, 'chip'); s.icon(140, 232, 'hard-drive', 24); s.t(212, 237, 'disk', 'nm');
    s.t(44, 226, 'time', 'lb'); const ck = s.t(44, 250, '0', 'val'), js = s.tok('JS', 200, 120, 'run', 17), st = s.t(344, 226, 'main thread', 'lb'), s2 = s.t(344, 248, 'free', 'mono'), foot = s.t(200, 310, '', 'big');
    const it = i => { const o = chip(s, 'abc'[i], TX[i], 90, 'ready'); s.hide(o); return o; };
    const serve = (i, at) => { const o = it(i); s.mv(js, TX[i], 120, .35, at); s.fade(o, 1, .1, at + .3); s.mv(js, 200, 166, .4, at + .45); s.mv(o, 200, 208, .45, at + .45); s.fade(o, 0, .1, at + .9); s.cls(js, 'block', at + .9); s.txt(s2, 'stuck', at + .9); s.cls(K, 'chip on', at + .9);
      s.count(ck, i * 3, i * 3 + 3, .9, at + .9); s.cls(K, 'chip', at + 1.8); s.cls(o, 'done', at + 1.7); s.fade(o, 1, .1, at + 1.8); s.cls(js, 'run', at + 1.8); s.txt(s2, 'busy', at + 1.8); s.mv(js, TX[i], 120, .4, at + 1.9); s.mv(o, TX[i], 90, .4, at + 1.9); s.fade(o, 0, .1, at + 2.3); s.cls(T[i], 'pbox ok', at + 2.3); s.txt(T[i].s, 'served', at + 2.3); return at + 2.45; };
    s.step('Think of the main thread as the only waiter in a restaurant. Three files to fetch, and one slow kitchen: the disk.', null, () => { s.pop(js); s.pop(T, .3, 1.05); s.w(.8); });
    s.step('Blocking: the waiter hands over one order and stands at the kitchen until it is ready. Nobody else gets served.', 'fs.readFileSync(a)', () => { s.w(serve(0, 0)); });
    s.step('Same again for `b` and `c`. Most of the time was spent standing still.', ['fs.readFileSync(b)', 'fs.readFileSync(c)'], () => { const e = serve(1, 0); s.w(serve(2, e)); s.txt(foot, '9 time units'); s.pop(foot); s.w(.3); });
    s.step('Non-blocking: drop off all three orders, then walk away. The waiter is free for other tables.', ['fs.readFile(a', 'fs.readFile(b', 'fs.readFile(c', "console.log('this"], () => { s.txt(foot, ''); s.txt(ck, 0); T.forEach(t => { s.cls(t, 'pbox'); s.txt(t.s, 'waiting'); }); let at = .2; [0, 1, 2].forEach(i => { const o = it(i); s.mv(js, TX[i], 120, .25, at); s.fade(o, 1, .1, at + .2); s.mv(js, 200, 166, .3, at + .3); s.mv(o, 200, 208, .35, at + .3); s.fade(o, 0, .1, at + .65); at += .7; }); s.cls(K, 'chip on', .9); s.mv(js, 200, 120, .3, at); s.txt(s2, 'free', at); s.pop(js, at + .35); s.count(ck, 0, 1, 1.8, .2); s.w(at + .7); });
    s.step('Each dish comes out when it is ready, in any order. The waits overlapped, so everything is done in less than half the time.', null, () => { let at = 0; [1, 0, 2].forEach((i, k) => { const o = chip(s, 'abc'[i], 200, 208, 'done'); s.hide(o); s.mv(js, 200, 166, .25, at); s.fade(o, 1, .1, at + .2); s.mv(js, TX[i], 120, .35, at + .35); s.mv(o, TX[i], 90, .35, at + .35); s.fade(o, 0, .1, at + .7); s.cls(T[i], 'pbox ok', at + .7); s.txt(T[i].s, 'served', at + .7); s.txt(ck, 2 + k, at + .3); at += .95; }); s.cls(K, 'chip', at); s.mv(js, 200, 120, .3, at); s.txt(foot, '4 time units instead of 9', at); s.pop(foot, at); s.w(at + .5); });
  }
};

SC.phases = {
  h: 356, alt: 'The event loop walking through timers, pending, poll, check and close',
  build(s) {
    const P = { timers: [200, 34, 'setTimeout', 200, 82], pending: [334, 116, 'late errors', 258, 124], poll: [292, 256, 'I/O callbacks', 262, 210], check: [108, 256, 'setImmediate', 138, 210], close: [66, 116, 'socket closed', 142, 124] }, K = Object.keys(P), B = {};
    K.forEach((k, i) => { const [x, y, sub] = P[k]; B[k] = s.box(x - 58, y - 26, 116, 52, k, sub, 'pbox', { c: 1 }); const a = P[k], b = P[K[(i + 1) % 5]], dx = b[3] - a[3], dy = b[4] - a[4]; s.wire(`M${a[3] + dx * .16} ${a[4] + dy * .16}L${a[3] + dx * .84} ${a[4] + dy * .84}`, 'ar'); });
    const w = s.tok('', P.timers[3], P.timers[4], 'run', 9), c1 = s.t(200, 150, 'the loop', 'nm'), c2 = s.t(200, 172, '', 'val'), foot = s.t(200, 334, '', 'big');
    const go = (list, d, at = 0) => list.forEach((k, i) => { s.mv(w, P[k][3], P[k][4], d, at + i * d); s.cls(B[k], 'pbox on', at + (i + 1) * d - .05); if (i < list.length - 1) s.cls(B[k], 'pbox', at + (i + 1) * d + .3); });
    const off = (k, at = 0) => s.cls(B[k], 'pbox', at), cb = (x, y) => { const o = s.tok('cb', x, y, 'ready', 11); s.hide(o); return o; };
    const cT = cb(262, 20), cC = cb(48, 282), cX = cb(18, 92), cP = cb(352, 282);
    s.step('The loop visits the same stops in the same order, again and again. Each stop has its own queue of callbacks.', null, () => { go(['pending', 'poll', 'check', 'close', 'timers'], .5); off('timers', 2.9); s.w(3); });
    s.step('A connection succeeds. Its callback runs in poll, where nearly all your I/O code runs. It leaves work at three other stops.', ["console.log('poll')", 'setTimeout(', 'setImmediate(', 'sock.destroy'], () => { go(['pending', 'poll'], .4); s.fade(cP, 1, .1, .7); s.cls(cP, 'run', .9); s.txt(c2, 'poll', .9); [[cT, 1.4], [cC, 1.8], [cX, 2.2]].forEach(([o, t]) => { const x = o.v.x, y = o.v.y; s.mv(o, 352, 282, .01, t - .1); s.fade(o, 1, .1, t); s.mv(o, x, y, .5, t); }); s.fade(cP, 0, .2, 2.8); s.txt(foot, 'three callbacks queued', 2.7); s.w(3); });
    const fire = (k, o, log, code) => () => { off(k === 'check' ? 'poll' : k === 'close' ? 'check' : 'close'); go([k], .5); s.cls(o, 'run', .6); s.pop(o, .6); s.txt(c2, log, .7); s.fade(o, 0, .2, 1.2); s.w(1.4); };
    s.step('Next stop is check. `setImmediate` callbacks run here, straight after poll. That is their only purpose.', "console.log('check')", () => { s.txt(foot, 'poll, check', .7); fire('check', cC, 'check')(); });
    s.step('Then close: callbacks for sockets and handles that were shut down.', "console.log('close')", () => { s.txt(foot, 'poll, check, close', .7); fire('close', cX, 'close')(); });
    s.step('Then timers. The loop compares the clock with the earliest timer and runs everything that is due.', "console.log('timers')", () => { s.txt(foot, 'poll, check, close, timers', .7); fire('timers', cT, 'timers')(); });
    s.step('Nothing left to run? The loop sleeps in poll until I/O arrives or the next timer is due. No open work at all: the process exits.', null, () => { off('timers'); go(['pending', 'poll'], .45); s.cls(w, 'block', 1); s.txt(c1, 'asleep', 1); s.txt(c2, '0% CPU', 1); s.txt(foot, 'waiting in poll', 1); s.w(1.3); });
  }
};

SC.microtasks = {
  h: 352, alt: 'Tick and promise queues are emptied before the next timer callback runs',
  build(s) {
    s.box(8, 8, 384, 68, 'Callbacks from the loop', null, 'chan'); const M = s.box(8, 108, 150, 134, 'Main thread', null, 'pbox'), Q1 = s.box(236, 108, 156, 62, 'nextTick queue', null, 'pbox'), Q2 = s.box(236, 180, 156, 62, 'promise queue', null, 'pbox');
    const gate = s.wire('M83 76V108', 'on'), g = s.t(96, 97, 'open', 'lb', 'start'); s.wire('M236 139H158', 'ar'); s.wire('M236 211H158', 'ar'); s.t(197, 131, 'first', 'lb'); s.t(197, 203, 'second', 'lb');
    const A = chip(s, 'timer A', 60, 54, 'ready', 78), B = chip(s, 'timer B', 148, 54, 'ready', 78), tk = chip(s, 'tick', 314, 150, 'ready', 60), pr = chip(s, 'promise', 314, 222, 'ready', 76); s.hide([tk, pr]);
    s.t(12, 281, 'printed', 'lb', 'start'); const out = ['timer A', 'tick', 'promise', 'timer B'].map((t, i) => { const o = chip(s, t, [104, 178, 249, 332][i], 277, 'done', [72, 50, 72, 72][i]); s.hide(o); return o; }), foot = s.t(200, 332, '', 'big'), R = [83, 186];
    const fin = (o, k, at) => { s.fade(o, 0, .15, at); s.fade(out[k], 1, .15, at + .1); s.pop(out[k], at + .1); };
    s.step('Two timers are due. The loop takes `timer A` and runs it on the main thread.', "console.log('timer A')", () => { s.mv(A, ...R, .5); s.cls(A, 'run', .4); s.cls(M, 'pbox on', .4); s.mv(B, 60, 54, .3, .5); s.w(.9); });
    s.step('Inside it, a tick and a promise callback are queued. These two are called microtasks, and they have queues of their own.', ['process.nextTick(', 'Promise.resolve('], () => { s.mv(tk, ...R, .01); s.fade(tk, 1, .1, .1); s.mv(tk, 314, 150, .5, .1); s.mv(pr, ...R, .01, .6); s.fade(pr, 1, .1, .7); s.mv(pr, 314, 222, .5, .7); s.w(1.3); });
    s.step('`timer A` ends. `timer B` is due as well, but the gate is closed: microtasks go first, after every single callback.', null, () => { fin(A, 0, 0); s.cls(M, 'pbox', .1); s.cls(gate, 'bad', .3); s.txt(g, 'closed', .3); s.shake(B, .6); s.txt(foot, 'not yet, timer B', .6); s.w(1.1); });
    s.step('First the nextTick queue until it is empty, then the promise queue until it is empty.', ["log('tick')", "log('promise')"], () => { s.txt(foot, ''); s.cls(Q1, 'pbox on'); s.mv(tk, ...R, .4); s.cls(tk, 'run', .3); fin(tk, 1, .9); s.cls(Q1, 'pbox', .9); s.cls(Q2, 'pbox on', 1.1); s.mv(pr, ...R, .4, 1.1); s.cls(pr, 'run', 1.4); fin(pr, 2, 2); s.cls(Q2, 'pbox', 2); s.w(2.4); });
    s.step('Both are empty, so the gate opens and `timer B` gets its turn. Before Node 11, B ran right after A. Old blog posts still say so.', "console.log('timer B')", () => { s.cls(gate, 'on'); s.txt(g, 'open'); s.mv(B, ...R, .5, .2); s.cls(B, 'run', .6); fin(B, 3, 1.2); s.txt(foot, 'microtasks between callbacks', .3); s.w(1.6); });
  }
};

SC.order = {
  h: 346, alt: 'Letters moving from three queues to the output in the order A G F C E D B',
  build(s) {
    const run = s.box(8, 8, 384, 56, null, null, 'pbox'); s.t(20, 41, 'running now', 'lb', 'start'); const nm = ['ticks', 'promises', 'timers'], Q = nm.map((n, i) => s.box(8 + i * 131, 82, 122, 116, n, null, 'chan'));
    s.box(8, 216, 384, 62, 'Output', null, 'donebox'); const foot = s.t(200, 322, '', 'big'), L = {}, slot = (q, k) => [69 + q * 131, 128 + k * 36]; let n = 0;
    const add = l => { L[l] = s.tok(l, 200, 36, 'ready', 15); s.hide(L[l]); }; 'ABCDEFG'.split('').forEach(add);
    const print = (l, at) => { s.cls(L[l], 'done', at); s.mv(L[l], 100 + n++ * 44, 247, .4, at); }, sync = (l, at) => { s.fade(L[l], 1, .12, at); s.cls(L[l], 'run', at); print(l, at + .4); }, queue = (l, q, k, at) => { s.fade(L[l], 1, .12, at); s.mv(L[l], ...slot(q, k), .45, at + .1); }, take = (l, at) => { s.mv(L[l], 200, 36, .4, at); s.cls(L[l], 'run', at + .3); s.pop(L[l], at + .42); print(l, at + .85); };
    s.step('Run the script from top to bottom. Only plain code prints now: A and G. Everything else goes into a queue.', ["log('A')", "'B timeout'", 'Promise.resolve()', "'F tick'", "log('G')"], () => { s.cls(run, 'pbox on'); sync('A', 0); queue('B', 2, 0, .7); queue('C', 1, 0, 1.3); queue('F', 0, 0, 1.9); sync('G', 2.5); s.w(3.4); });
    s.step('The script is finished. The nextTick queue is always first: F.', "'F tick'", () => { s.cls(Q[0], 'chan on'); take('F', .1); s.cls(Q[0], 'chan', 1); s.w(1.5); });
    s.step('Now the promise queue. C runs, and it does two things: it queues the tick D, and by finishing it makes E ready.', ["'C promise'", "'D tick'"], () => { s.cls(Q[1], 'chan on'); take('C', .1); queue('D', 0, 0, .7); queue('E', 1, 0, 1.5); s.w(2.2); });
    s.step('Is it D or E? E. Node stays in the promise queue until it is empty and only then looks at ticks again.', "'E promise'", () => { s.txt(foot, 'finish this queue first'); take('E', .3); s.shake(L.D, 1); s.cls(Q[1], 'chan', 1.3); s.w(1.8); });
    s.step('The promise queue is empty, so D gets its turn.', "'D tick'", () => { s.txt(foot, ''); s.cls(Q[0], 'chan on'); take('D', .1); s.cls(Q[0], 'chan', 1); s.w(1.5); });
    s.step('Both microtask queues are empty. The event loop moves on, and the timer prints B.', "'B timeout'", () => { s.cls(Q[2], 'chan on'); take('B', .1); s.cls(Q[2], 'chan', 1); s.cls(run, 'pbox', 1.2); s.txt(foot, 'A G F C E D B', 1.2); s.pop(foot, 1.2); s.w(1.6); });
  }
};

SC.immediate = {
  h: 336, alt: 'Two walks through the loop: one starts at timers, the other in poll',
  build(s) {
    const strip = (y, names) => names.map((n, i) => { const b = s.box(8 + i * 98, y, 90, 44, n, null, 'pbox', { c: 1 }); if (i < 3) s.wire(`M${98 + i * 98} ${y + 22}h8`); return b; }), X = i => 53 + i * 98;
    s.t(8, 22, 'From the main script', 'nm', 'start'); const a = strip(62, ['timers', 'poll', 'check', 'timers']); s.t(8, 178, 'From an I/O callback', 'nm', 'start'); const b = strip(218, ['poll', 'check', 'close', 'timers']);
    const r1 = s.t(392, 22, '', 'val', 'end'), r2 = s.t(392, 178, '', 'val', 'end'), foot = s.t(200, 316, '', 'big');
    const p = s.tok('', X(0), 120, 'run', 8), q = s.tok('', X(0), 276, 'run', 8), ti = chip(s, 'timeout', X(0), 46, 'ready', 76), im = chip(s, 'immediate', X(2), 46, 'ready', 88), t2 = chip(s, 'timeout', X(3), 202, 'ready', 76), i2 = chip(s, 'immediate', X(1), 202, 'ready', 88); s.hide([q, t2, i2]);
    const at = (o, bx, d) => { s.cls(o, 'run', d); s.cls(bx, 'pbox on', d); s.pop(o, d); };
    s.step('Both are set in the main script. A delay of 0 is turned into 1 ms. The loop begins with a look at the timers.', ["'timeout 1'", "'immediate 1'"], () => { s.pop([ti, im]); s.w(.6); });
    s.step('If starting up took longer than 1 ms, the timer is already due. It runs first.', "'timeout 1'", () => { at(ti, a[0], .3); s.txt(r1, 'timeout first', .5); s.w(.9); });
    s.step('If startup was quicker, the timer is not due yet. The loop walks on to check, and the immediate wins. So the order is a coin toss.', "'immediate 1'", () => { s.cls(ti, 'block'); s.cls(a[0], 'pbox'); s.txt(r1, ''); s.mv(p, X(2), 120, 1, .4); at(im, a[2], 1.4); s.txt(r1, 'immediate first', 1.5); s.mv(p, X(3), 120, .5, 2); s.mv(ti, X(3), 46, .5, 2.1); s.cls(ti, 'run', 2.6); s.w(2.9); });
    s.step('Inside an I/O callback the starting point is known: we are in poll. Check comes right after poll, and timers come later.', 'fs.readFile(', () => { s.show([q, t2, i2]); s.cls(b[0], 'pbox on', .3); s.pop(q, .4); s.w(.8); });
    s.step('So here the immediate always runs first. That is the answer interviewers want: it depends on where you call it from.', ["'immediate 2'", "'timeout 2'"], () => { s.cls(b[0], 'pbox', .3); s.mv(q, X(1), 276, .5, .2); at(i2, b[1], .7); s.txt(r2, 'immediate first', .8); s.mv(q, X(3), 276, .8, 1.4); at(t2, b[3], 2.2); s.txt(foot, 'poll, check, close, timers', .8); s.w(2.6); });
  }
};

/* ---------- scenes 2: timers, starving, I/O and CPU, threads and processes ---------- */
SC.timers = {
  h: 300, alt: 'A timer due at 100 ms that fires at 250 ms because the thread is busy',
  build(s) {
    const X = ms => 24 + ms * 1.17; s.t(24, 26, 'Main thread', 'nm', 'start'); const st = s.t(376, 26, '', 'lb', 'end'); s.box(24, 38, 352, 44, null, null, 'lane', { r: 8 }); const b = s.bar(X(0), 43, 0, 34, 'run'), cb = s.bar(X(250), 43, 0, 34, 'done'); s.hide(cb);
    s.t(24, 122, 'Timer list', 'nm', 'start'); s.box(24, 134, 352, 44, null, null, 'lane', { r: 8 }); const t = chip(s, '100 ms', X(100), 156, 'block', 66), line = s.wire(`M${X(100)} 34V210`, 'dash warn'); s.lines.after(line.g); s.hide([t, line]);
    s.wire('M24 214H376'); [0, 100, 200, 300].forEach(v => { s.wire(`M${X(v)} 210v8`); s.t(X(v), 236, v, 'lb'); }); const now = s.tok('', X(0), 214, 'run', 7), foot = s.t(200, 280, '', 'big');
    s.step('`setTimeout(fn, 100)` stores one entry: run this at 100 ms or later. No thread counts down for it.', '}, 100);', () => { s.show([t, line], .3); s.pop(t, .4); s.w(.9); });
    s.step('The script now loops for 250 ms. At the 100 ms mark the timer is due, but nobody is there to look.', 'while (', () => { s.txt(st, 'busy'); s.wd(b, 117, 1.2); s.mv(now, X(100), null, 1.2, 0, linear); s.cls(t, 'ready', 1.2); s.pop(t, 1.2); s.txt(foot, 'due now, but the thread is busy', 1.2); s.w(1.6); });
    s.step('Another 150 ms pass. The callback stays in line the whole time.', 'while (', () => { s.wd(b, 292.5, 1.4); s.mv(now, X(250), null, 1.4, 0, linear); s.w(1.5); });
    s.step('The loop gets control back, sees that the timer is overdue and runs it: 150 ms late.', 'console.log(', () => { s.txt(st, 'free, then callback'); s.fade(cb, 1, .1, .2); s.wd(cb, 34, .4, .2); s.cls(t, 'done', .3); s.txt(foot, 'fired at 250 ms, not 100'); s.pop(foot, .3); s.w(.9); });
    s.step('So a delay is a minimum, never a promise. If timers in production are late, something is blocking the thread.', null, () => { s.txt(foot, 'late timer = blocked loop'); s.pop(foot); s.w(.5); });
  }
};

SC.starve = {
  h: 330, alt: 'A bank queue: nextTick callbacks keep jumping to the front, setImmediate callbacks join at the back',
  build(s) {
    const QX = i => 150 + i * 46; const M = s.box(8, 34, 96, 92, 'thread', null, 'pbox'); s.t(150 - 20, 26, 'waiting in line', 'lb', 'start'); s.slots(QX(0), 88, 5, 46, 36, 36, 'round');
    const mk = (l, i, c) => s.tok(l, QX(i), 88, c || 'ready', 15), T = mk('T', 1), R = mk('IO', 2), foot = s.t(200, 306, '', 'big'); let g = s.tok('fn', 56, 92, 'run', 15);
    s.box(8, 166, 384, 92, null, null, 'chip'); s.t(24, 194, 'fn has run', 'lb', 'start'); const c = s.t(24, 226, '1', 'huge', 'start'); s.t(250, 194, 'others served', 'lb', 'start'); const o = s.t(250, 226, '0', 'huge', 'start');
    s.step('A timer (T) and a network callback (IO) are in line. `fn` is running and wants to run again.', ['setTimeout(', 'function greedy'], () => { s.pop(g); s.pop([T, R], .4); s.cls(M, 'pbox on'); s.w(.8); });
    const again = (k, at, n) => { s.via(g, [[104, 130], [QX(0), 88]], .16, at); s.cls(g, 'ready', at + .1); s.mv(g, 56, 92, .22, at + .4); s.cls(g, 'run', at + .55); s.txt(c, n, at + .6); };
    s.step('With `process.nextTick` it goes to the very front. The tick queue must be empty before the loop may continue.', 'process.nextTick(greedy)', () => { again(0, .1, 2); again(1, .9, 3); s.txt(foot, 'always at the front', .3); s.w(1.7); });
    s.step('It keeps doing this, so the tick queue is never empty. T and IO are stuck: no timers, no network, the server looks dead.', 'process.nextTick(greedy)', () => { [40, 300, 1000].forEach((n, i) => again(0, i * .75, n)); s.cls([T, R], 'err', .8); s.shake(T, 1); s.shake(R, 1.1); s.txt(foot, 'the loop is starving', .8); s.w(2.5); });
    s.step('`setImmediate` queues for the next lap instead, behind everyone who is already waiting.', 'setImmediate(polite)', () => { s.cls([T, R], 'ready'); s.txt(foot, 'joins at the back'); s.txt(c, 1); s.via(g, [[104, 142], [QX(3), 142], [QX(3), 88]], .28, .2); s.cls(g, 'ready', .3); s.mv(T, 56, 92, .3, 1.2); s.cls(T, 'run', 1.4); s.mv(R, QX(1), 88, .3, 1.3); s.mv(g, QX(2), 88, .3, 1.3); s.w(1.8); });
    s.step('Timers and I/O get their turn between two runs. If a job must repeat, use `setImmediate`, not `nextTick`.', 'setImmediate(polite)', () => { s.fade(T, 0, .2); s.txt(o, 1, .1); s.mv(R, 56, 92, .3, .2); s.cls(R, 'run', .4); s.mv(g, QX(1), 88, .3, .3); s.fade(R, 0, .2, 1); s.txt(o, 2, 1.1); s.mv(g, 56, 92, .3, 1.2); s.cls(g, 'run', 1.4); s.txt(c, 2, 1.5); s.txt(foot, 'everybody gets served', 1.1); s.w(1.8); });
  }
};

SC.iocpu = {
  h: 376, alt: 'An I/O job that mostly waits and a CPU job that is always busy, then three of each',
  build(s) {
    const X = ms => 60 + ms * .53, lane = (y, n) => { s.t(52, y + 19, n, 'nm sm', 'end'); s.box(58, y, 334, 28, null, null, 'lane', { r: 7 }); }; s.t(60, 20, 'I/O-bound: a database query', 'nm', 'start'); [30, 64, 98].forEach((y, i) => lane(y, 'IO ' + (i + 1)));
    s.t(60, 168, 'CPU-bound: hashing, parsing, resizing', 'nm', 'start'); [178, 212, 246].forEach((y, i) => lane(y, 'CPU ' + (i + 1))); s.wire('M60 288H392'); [0, 200, 400, 600].forEach(v => { s.wire(`M${X(v)} 284v8`); s.t(X(v) + (v === 600 ? -8 : 0), 308, v + (v ? ' ms' : ''), 'lb'); });
    const io = (y, t0, at, d) => { const w = s.bar(X(t0 + 6), y + 5, 0, 18, 'hot'), a = s.bar(X(t0), y + 5, 0, 18, 'run'), z = s.bar(X(t0 + 206), y + 5, 0, 18, 'run'); s.wd(a, 5, .15, at); s.wd(w, 200 * .53 - 1, d, at + .15); s.wd(z, 5, .12, at + .15 + d); };
    const cpu = (y, t0, at, d) => { const a = s.bar(X(t0), y + 5, 0, 18, 'run'); s.wd(a, 200 * .53 - 1, d, at); }, r1 = s.t(386, 50, '', 'lb', 'end'), r2 = s.t(386, 198, '', 'lb', 'end'), foot = s.t(200, 352, '', 'big');
    s.step('A database query takes 200 ms, but your thread only sends it and reads the answer. The orange part is pure waiting.', 'db.query', () => { io(30, 0, .1, 1.2); s.txt(r1, 'thread busy: 0%', 1.5); s.w(1.7); });
    s.step('A CPU job also takes 200 ms, and it needs the thread for every one of them.', 'while (Date', () => { cpu(178, 0, .1, 1.3); s.txt(r2, 'thread busy: 100%', 1.4); s.w(1.6); });
    s.step('Three I/O jobs: the waiting overlaps. All three finish after about 200 ms. Node is excellent at this.', 'db.query', () => { io(64, 7, 0, 1.2); io(98, 14, .15, 1.2); s.txt(foot, '3 queries: about 200 ms', 1.5); s.w(1.8); });
    s.step('Three CPU jobs: only one can have the thread. They line up, and the last one finishes after 600 ms.', 'Math.sqrt', () => { s.txt(r2, ''); s.txt(foot, '3 CPU jobs: 600 ms', 1.7); cpu(212, 200, 0, .9); cpu(246, 400, .9, .9); s.w(2); });
    s.step('Writing `async` in front changes nothing for CPU work. It has to move to another thread, or be cut into pieces.', 'function cpuBound', () => { s.txt(foot, 'async helps waiting, not working'); s.pop(foot); s.w(.5); });
  }
};

SC.epoll = {
  h: 372, alt: 'Sixty sockets watched by the kernel; three become ready and one thread serves them',
  build(s) {
    s.box(8, 8, 384, 156, 'OS kernel watches the sockets', null, 'chip'); const D = Array.from({ length: 60 }, (_, i) => s.tok('', 34 + (i % 15) * 23.7, 52 + Math.floor(i / 15) * 28, 'idle', 7)), R = [20, 38, 11];
    const L = s.box(8, 196, 226, 62, 'Ready list', null, 'chan'), M = s.box(250, 196, 142, 126, 'Main thread', null, 'pbox'), st = s.t(262, 236, 'running', 'lb', 'start'); const w1 = s.wire('M121 164V196'), w2 = s.wire('M234 234H250'); s.t(20, 292, 'served', 'lb', 'start'); const sv = s.t(74, 293, '0', 'val', 'start'), foot = s.t(200, 352, '', 'big');
    s.hide(D); const X = i => 60 + i * 52, items = R.map((k, i) => { const o = s.tok(k, D[k].v.x, D[k].v.y, 'ready', 13); s.hide(o); return o; });
    s.step('Each open connection is a socket. Node registers it with the kernel: tell me when something arrives here.', 'net.createServer', () => { D.forEach((d, i) => s.fade(d, 1, .1, i * .02)); s.w(1.4); });
    s.step('With nothing to do, the thread calls `epoll_wait` and sleeps. Sixty open connections, no CPU used.', 'server.listen', () => { s.txt(st, 'asleep in epoll', .2); s.cls(M, 'pbox warn', .2); s.txt(foot, '60 connections, 1 thread, 0% CPU', .4); s.w(.9); });
    s.step('Data arrives on three sockets. The network card tells the kernel, and the kernel puts those three on a list.', null, () => { R.forEach((k, i) => { s.cls(D[k], 'ready', i * .35); s.pop(D[k], i * .35, 1.8); s.fade(items[i], 1, .1, .4 + i * .35); s.mv(items[i], X(i), 236, .5, .5 + i * .35); }); s.cls(w1, 'ready', .5); s.txt(foot, ''); s.w(1.9); });
    s.step('The thread wakes up with exactly these three and runs their callbacks. It never had to check the other 57.', "socket.on('data'", () => { s.cls(w1, ''); s.cls(M, 'pbox on'); s.txt(st, 'running'); items.forEach((o, i) => { const t = .2 + i * .75; s.mv(o, 321, 276, .3, t); s.cls(o, 'run', t + .25); s.fade(o, 0, .15, t + .62); s.cls(D[R[i]], 'done', t + .65); s.txt(sv, i + 1, t + .65); }); s.w(2.6); });
    s.step('This is why one Node process can hold thousands of connections. macOS calls it kqueue. On Windows, IOCP does the same job.', null, () => { s.cls(M, 'pbox warn'); s.txt(st, 'asleep in epoll'); s.txt(foot, 'no thread per connection'); s.pop(foot); s.w(.5); });
  }
};

SC.pool = {
  h: 388, alt: 'Six hash jobs shared by the threads of the libuv pool while the main thread stays free',
  params: [{ k: 'n', label: 'Pool threads', opts: [1, 2, 4], def: 4 }],
  build(s) {
    const P = s.p.n, J = 6; const m = s.box(8, 8, 384, 46, 'Main thread', null, 'pbox'); m.t.v.y = 5; const ms = s.t(380, 36, 'calling pbkdf2', 'lb', 'end');
    s.box(8, 66, 384, 58, 'Pool queue', null, 'chan'); const j = Array.from({ length: J }, (_, i) => s.tok(i + 1, 200, 31, 'ready', 13)); s.hide(j); const qx = i => 170 + i * 38;
    const Y = k => 138 + k * 44, W = 292, lanes = Array.from({ length: P }, (_, k) => { const b = s.box(8, Y(k), 384, 38, 'T' + (k + 1), null, 'mbox', { r: 9 }); b.t.v.y = 5; s.bar(88, Y(k) + 13, 0, 12, 'run', W); return b; });
    const u = W / (P === 1 ? 6 : P === 2 ? 3 : 2), T = P === 1 ? .8 : 1.3; s.t(16, 338, 'time', 'lb', 'start'); const ck = s.t(54, 339, '0 ms', 'val', 'start'), foot = s.t(200, 370, '', 'big');
    s.step('Six password hashes. Each call returns at once and puts a job in the queue of the libuv thread pool.', 'crypto.pbkdf2(', () => { s.cls(m, 'pbox on'); j.forEach((o, i) => { s.fade(o, 1, .1, i * .15); s.mv(o, qx(i), 104, .4, i * .15); }); s.w(1.4); });
    const go = (a, b, c) => () => { let q = Array(P).fill(0), end = 0; const list = []; for (let i = 0; i < J; i++) list.push([i, i % P, Math.floor(i / P)]); list.filter(x => c(x)).forEach(([i, k, r]) => { const t = (r - a) * (T + .35); s.mv(j[i], 64, Y(k) + 19, .3, t); s.cls(j[i], 'vio', t + .2); s.cls(lanes[k], 'mbox on', t + .2); const bar = s.bar(88 + r * u, Y(k) + 13, 0, 12, 'vio'); s.wd(bar, u - 3, T, t + .3); s.cls(bar, 'done', t + .3 + T); s.cls(j[i], 'done', t + .3 + T); s.mv(j[i], 88 + r * u + u - 16, Y(k) + 19, .3, t + .33 + T); s.cls(lanes[k], 'mbox', t + .3 + T); end = Math.max(end, t + .65 + T); }); return end; };
    s.step(P === 1 ? 'One thread takes one job. The other five wait, although the main thread is free.' : `${P} threads take ${P} jobs. The main thread is free the whole time: the hashing happens elsewhere.`, 'main thread is free', () => { s.cls(m, 'pbox'); s.txt(ms, 'free'); s.count(ck, 0, 116, T, .3, v => Math.round(v) + ' ms'); if (P < J) s.txt(foot, `${J - P} jobs are waiting`, .6); s.w(go(0, 1, x => x[2] === 0)()); });
    const R = Math.ceil(J / P);
    s.step(P === 4 ? 'Jobs 5 and 6 start only when a thread becomes free. That is why the fifth call seems slow for no reason.' : 'The next jobs start only when a thread becomes free.', 'console.log(`hash', () => { const e = go(1, 1, x => x[2] > 0)(); s.count(ck, 116, 116 * R, e - .4, .3, v => Math.round(v) + ' ms'); s.txt(foot, `${R} rounds, about ${116 * R} ms`, e); s.w(e + .1); });
    s.step('Files, DNS lookups and zlib share this pool. Four slow hashes can therefore delay a simple file read.', 'UV_THREADPOOL_SIZE', () => { s.txt(foot, P === 4 ? 'default size: 4' : 'the default is 4'); s.pop(foot); s.w(.5); });
  }
};

SC.freeze = {
  h: 352, alt: 'One heavy request holds the only thread and four other users wait',
  build(s) {
    const Y = i => 34 + i * 52, X0 = 84, U = [0, 1, 2, 3, 4].map(i => { s.icon(26, Y(i), 'user', 22); const t = s.t(46, Y(i) + 5, i === 1 ? '/report' : '/ping', 'lb', 'start'); return t; });
    const M = s.box(292, 14, 100, 248, 'Node', null, 'pbox'), st = s.t(342, 232, 'free', 'mono'); U.forEach((_, i) => s.wire(`M98 ${Y(i)}H292`)); const ms = U.map((_, i) => s.t(196, Y(i) - 9, '', 'mono')), foot = s.t(200, 330, '', 'big'), C = [342, 138];
    const slow = s.bar(302, 246, 0, 6, 'err', 80); s.fade(slow, 1, .01);
    s.step('Normal traffic: every request needs the thread for a moment and gets an answer in about 2 ms.', "res.end('ok')", () => { [0, 2, 3, 4].forEach((i, k) => { const t = k * .5; s.flow([[110, Y(i)], [300, Y(i)], C], '', 'ready', .22, t); s.cls(M, 'pbox on', t + .4); s.cls(M, 'pbox', t + .55); s.flow([C, [300, Y(i)], [110, Y(i)]], '', 'done', .2, t + .5); s.txt(ms[i], '2 ms', t + .9); }); s.w(2.6); });
    s.step('User 2 opens `/report`. The handler computes for two seconds without a break.', ["'/report'", 'heavy maths'], () => { ms.forEach(m => s.txt(m, '')); s.flow([[110, Y(1)], [300, Y(1)], C], '', 'hot', .3); s.cls(M, 'pbox err', .7); s.txt(st, 'busy', .7); s.wd(slow, 28, 1, .8); s.w(1.8); });
    const wait = [0, 2, 3, 4].map(i => { const o = s.item('?', 110, Y(i), 'err', 26); s.hide(o); return o; });
    s.step('Meanwhile everyone else asks for `/ping`, a request that needs no work at all. Nobody is there to answer.', 'while (Date', () => { [0, 2, 3, 4].forEach((i, k) => { s.fade(wait[k], 1, .1, k * .2); s.mv(wait[k], 268, Y(i), .5, k * .2); s.shake(wait[k], 1 + k * .2); s.count(ms[i], 100, 1900, 1.6, .4, v => Math.round(v / 50) * 50 + ' ms'); }); s.wd(slow, 76, 2, .1); s.w(2.2); });
    s.step('The report is done, and only now does the queue move. Measured: `/report` took 2035 ms, and the `/ping` sent 100 ms later took 1937 ms.', "res.end('ok')", () => { s.wd(slow, 80, .1); s.cls(M, 'pbox on', .2); s.txt(ms[1], '2035 ms', .4); s.cls(M, 'pbox', 1.4); s.txt(st, 'free', 1.4); s.wd(slow, 0, .1, .3); [0, 2, 3, 4].forEach((i, k) => { s.cls(wait[k], 'done', .4 + k * .2); s.mv(wait[k], 110, Y(i), .5, .5 + k * .2); s.fade(wait[k], 0, .1, 1 + k * .2); s.txt(ms[i], '1937 ms', 1 + k * .2); }); s.w(1.9); });
    s.step('One slow handler is slow for all users. Typical culprits: big `JSON.parse`, `readFileSync`, a bad regular expression, a loop over a huge array.', null, () => { s.txt(foot, 'never block the event loop'); s.pop(foot); s.w(.5); });
  }
};

SC.chunk = {
  h: 300, alt: 'One long block of work, then the same work cut into slices with requests running in the gaps',
  build(s) {
    s.t(12, 24, 'One long job', 'nm', 'start'); s.box(8, 72, 384, 40, null, null, 'lane', { r: 9 }); s.t(12, 158, 'Same job, cut into slices', 'nm', 'start'); s.box(8, 206, 384, 40, null, null, 'lane', { r: 9 }); const foot = s.t(200, 282, '', 'big');
    const A = s.bar(14, 78, 0, 28, 'run'), rq = [0, 1, 2, 3].map(i => s.tok('R' + (i + 1), 80 + i * 70, 52, 'ready', 13)), r2 = [0, 1, 2, 3].map(i => s.tok('R' + (i + 1), 68 + i * 72, 186, 'ready', 13)); s.hide([...rq, ...r2]); const w1 = s.t(388, 24, '', 'mono', 'end'), w2 = s.t(388, 158, '', 'mono', 'end');
    s.step('100,000 rows in one loop. The bar is the main thread, and there is no gap in it.', 'for (let i', () => { s.wd(A, 262, 1.8); rq.slice(0, 3).forEach((o, i) => { s.fade(o, 1, .1, .5 + i * .5); s.pop(o, .5 + i * .5); }); s.fade(rq[3], 1, .1, 1.9); s.w(2.1); });
    s.step('Requests that arrive in the middle can only run after the last row.', null, () => { rq.forEach((o, i) => { s.mv(o, 296 + i * 26, 92, .3, i * .22); s.cls(o, 'run', i * .22 + .2); }); s.txt(w1, 'R1 waits for everything', .4); s.w(1.3); });
    const seg = [0, 1, 2, 3, 4].map(i => s.bar(14 + i * 74, 212, 0, 28, 'run'));
    s.step('Now stop after every 1000 rows and give the thread back with `setImmediate`. The rest continues on the next lap.', 'setImmediate(', () => { s.wd(seg[0], 40, .5); s.fade(r2[0], 1, .1, .3); s.txt(foot, 'pause here', .6); s.w(1); });
    s.step('The loop uses each gap for whoever is waiting. In a test, 100 other callbacks got a turn during this job.', 'work(rows', () => { s.txt(foot, ''); let t = 0; r2.forEach((o, i) => { if (i) s.fade(o, 1, .1, t - .3); s.mv(o, 68 + i * 74 + .5, 226, .25, t + .02); s.cls(o, 'run', t + .2); s.wd(seg[i + 1], i === 3 ? 60 : 40, .5, t + .3); t += .85; }); s.txt(w2, 'R1 waits for one slice', .5); s.w(t + .05); });
    s.step('The job itself takes slightly longer, and everybody else stops noticing it. For really heavy work, use a worker thread.', null, () => { s.txt(foot, 'do not use nextTick for this'); s.pop(foot); s.w(.5); });
  }
};

SC.workers = {
  h: 384, alt: 'Main thread and worker thread with separate loops and memory, exchanging messages',
  build(s) {
    const mk = (x, n, c) => { const b = s.box(x, 8, 170, 214, n, null, c); s.box(x + 12, 42, 146, 50, 'event loop', null, 'cell', { c: 1, r: 9 }); s.box(x + 12, 100, 146, 50, 'V8 and heap', null, 'cell', { c: 1, r: 9 }); return b; }, A = mk(8, 'Main thread', 'pbox'), B = mk(222, 'Worker', 'mbox'); s.hide(B); const hideB = [];
    s.objs.filter(o => o.v.x > 230 && o.v.y < 200 && o !== B).forEach(o => { if (o.g.parentNode === s.back) { s.hide(o); hideB.push(o); } });
    const ws = s.wire('M178 186H222', 'dash'); s.hide(ws); const job = chip(s, '40', 93, 186, 'val', 40), sA = s.t(166, 28, '', 'lb', 'end'), bar = s.bar(236, 204, 0, 6, 'vio', 142); s.hide([job, bar]);
    s.t(8, 262, 'Requests on the main thread', 'lb', 'start'); s.box(8, 272, 384, 40, null, null, 'lane', { r: 9 }); const rq = Array.from({ length: 9 }, (_, i) => { const o = s.tok(i + 1, 34 + i * 41.5, 292, 'done', 12); s.hide(o); return o; }), foot = s.t(200, 356, '', 'big');
    s.step('Computing fib(40) here would freeze all requests. So we start a worker: a second thread inside the same process.', 'new Worker(', () => { s.cls(A, 'pbox on'); s.fade(job, 1, .2); s.fade([B, ...hideB], 1, .4, .6); s.fade(ws, 1, .3, .7); s.w(1.2); });
    s.step('The worker has its own V8, its own memory and its own event loop. It cannot see your variables.', '} else {', () => { s.pop([B, ...hideB], .1, 1.05); s.cls(A, 'pbox'); s.w(.7); });
    s.step('Input goes over as a message. The data is copied, so sending something huge has a price.', 'workerData: 40', () => { s.mv(job, 200, 186, .4); s.mv(job, 307, 186, .4, .4); s.cls(job, 'vio', .5); s.cls(B, 'mbox on', .8); s.fade(bar, 1, .1, .8); s.w(1); });
    s.step('The worker computes on another CPU core. Meanwhile the main thread keeps answering requests.', ['fib(n - 1)', 'main thread stays'], () => { s.wd(bar, 142, 2.3); rq.forEach((o, i) => { s.fade(o, 1, .1, i * .25); s.pop(o, i * .25); }); s.txt(foot, 'two things truly in parallel', .4); s.w(2.5); });
    s.step('The result comes back as a message event. Starting a worker takes time, so real apps keep a small pool of them.', ['parentPort.postMessage', "worker.on('message'"], () => { s.txt(job, '102334155'); s.cls(bar, 'done'); const o = chip(s, '102334155', 307, 186, 'vio', 92); s.hide(o); s.fade(job, 0, .1); s.fade(o, 1, .1); s.mv(o, 93, 186, .8, .3); s.cls(o, 'val', .9); s.cls(B, 'mbox', .4); s.cls(A, 'pbox on', 1); s.txt(foot, 'as many workers as CPU cores', 1); s.w(1.3); });
  }
};

SC.cluster = {
  h: 372, alt: 'A primary process handing connections to several worker processes',
  params: [{ k: 'n', label: 'Processes', opts: [1, 2, 4], def: 4 }],
  build(s) {
    const N = s.p.n, R = 12; s.t(12, 22, 'connections on port 3000', 'lb', 'start'); const rx = i => 27 + i * 31.4, r = Array.from({ length: R }, (_, i) => s.tok(i + 1, rx(i), 46, 'ready', 12)); const pr = s.box(130, 84, 140, 44, 'primary', null, 'mbox', { c: 1 });
    const w = Math.min(120, (384 - (N - 1) * 8) / N), x0 = 200 - (N * w + (N - 1) * 8) / 2, P = Array.from({ length: N }, (_, i) => { const x = x0 + i * (w + 8), cx = x + w / 2; const wire = s.wire(`M200 128C200 146 ${cx} 138 ${cx} 158`), b = s.box(x, 158, w, 116, 'P' + (i + 1), 'memory', 'pbox'), bar = s.bar(x + 10, 258, 0, 6, 'run', w - 20); return { x, cx, b, bar, wire, w: w - 20 }; }); s.hide(P.flatMap(p => [p.b, p.bar, p.wire])); s.hide(r);
    s.t(12, 306, 'answered', 'lb', 'start'); const nd = s.t(76, 307, '0', 'val', 'start'), foot = s.t(200, 350, '', 'big');
    s.step(`\`cluster.fork()\` starts the same script again as a new process. ${N === 1 ? 'With one process nothing is gained yet.' : `Here ${N} of them, one per CPU core.`}`, 'cluster.fork()', () => { P.forEach((p, i) => { s.fade([p.b, p.bar, p.wire], 1, .2, i * .25); s.pop(p.b, i * .25 + .05, 1.08); }); s.w(N * .25 + .4); });
    s.step('The primary owns the port and hands each new connection to the next process in turn. This is round robin, the default except on Windows.', '.listen(3000)', () => { r.forEach((o, i) => s.fade(o, 1, .1, i * .04)); let end = 0; const free = P.map(() => .7), d = .7; r.forEach((o, i) => { const p = P[i % N], t = Math.max(free[i % N], .7 + i * .14); s.mv(o, 200, 106, .2, t); s.mv(o, p.cx, 224, .25, t + .22); s.cls(o, 'run', t + .4); s.cls(p.b, 'pbox on', t + .4); s.wd(p.bar, 0, .01, t + .4); s.wd(p.bar, p.w, d, t + .45); s.cls(p.b, 'pbox', t + .45 + d); s.cls(o, 'done', t + .45 + d); s.fade(o, 0, .15, t + .5 + d); s.txt(nd, i + 1, t + .5 + d); free[i % N] = t + .55 + d; end = Math.max(end, t + .7 + d); }); s.w(end); });
    s.step('A process crashes. Its own requests are lost, but the others go on, and the primary starts a replacement.', "cluster.on('exit'", () => { const p = P[N - 1]; s.cls(p.b, 'pbox err'); s.shake(p.b); s.txt(p.b.s, 'crashed'); s.fade(p.b, .3, .3, .6); s.fade(p.b, 1, .3, 1.4); s.cls(p.b, 'pbox ok', 1.4); s.txt(p.b.s, 'new', 1.4); s.pop(p.b, 1.5, 1.08); s.w(1.9); });
    s.step('Processes share nothing. A login kept in the memory of P1 does not exist in P2, so keep sessions in Redis or in a signed token.', null, () => { P.forEach(p => { s.cls(p.b, 'pbox'); s.txt(p.b.s, 'memory'); }); s.txt(foot, 'shared state belongs outside'); s.pop(foot); s.w(.5); });
  }
};

/* ---------- scenes 3: async programming ---------- */
SC.callbacks = {
  h: 330, alt: 'Four nested callbacks forming a staircase, then sliding into a straight line',
  build(s) {
    const N = ['db.user', 'db.orders', 'db.invoice', 'reply'], B = N.map((n, i) => s.box(8 + i * 54, 10 + i * 66, 128, 46, n, null, 'pbox', { c: 1 })), W = [0, 1, 2].map(i => s.wire(`M${40 + i * 54} ${56 + i * 66}V${99 + i * 66}H${62 + i * 54}`, 'ar')), E = [0, 1, 2].map(i => { const o = chip(s, 'if (err)', 230 + i * 54, 33 + i * 66, 'err', 80); s.hide(o); return o; });
    s.hide([...B.slice(1), ...W]); const foot = s.t(200, 308, '', 'big'), t = s.tok('', 30, 33, 'run', 8); s.hide(t);
    const go = (i, at) => { s.fade(W[i - 1], 1, .2, at); s.fade(B[i], 1, .2, at + .15); s.cls(B[i - 1], 'pbox ok', at); s.cls(B[i], 'pbox on', at + .2); s.pop(B[i], at + .2, 1.06); };
    s.step('Ask the database for a user. The answer comes later, so you pass a function that says what to do then.', 'db.user(7', () => { s.cls(B[0], 'pbox on'); s.pop(B[0], 0, 1.06); s.w(.7); });
    s.step('The orders need the user, so that call goes inside the first callback. The invoice needs the orders: one level deeper.', ['db.orders(', 'db.invoice('], () => { go(1, .1); go(2, .9); go(3, 1.7); s.w(2.2); });
    s.step('Every level also needs its own error check. Forget one, and that error disappears without a trace.', 'if (err) return', () => { E.forEach((e, i) => { s.fade(e, 1, .15, i * .3); s.pop(e, i * .3); }); s.shake(E[1], 1.3); s.txt(foot, 'callback hell'); s.w(1.7); });
    const C = s.box(232, 10, 160, 244, 'one catch', null, 'room'), cw = [0, 1, 2, 3].map(i => s.wire(`M156 ${33 + i * 66}H232`, 'dash')), ch = s.t(312, 140, 'try / catch', 'mono'); s.hide([C, ch, ...cw]);
    s.step('With promises and `await` the same steps stand in a straight line, and a single catch covers all of them.', null, () => { s.fade([...E, ...W], 0, .25); B.forEach((b, i) => s.mv(b, 92, null, .6, .2 + i * .08)); s.fade([C, ch, ...cw], 1, .3, .9); s.txt(foot, 'same work, flat code', .6); s.w(1.3); });
    s.step('Error first, result second: that is still the callback style in Node’s older APIs. `util.promisify` or `node:fs/promises` give you the promise version.', '(err, user)', () => { s.txt(foot, '(err, result) => { ... }'); s.pop(foot); s.w(.5); });
  }
};

SC.promise = {
  h: 344, alt: 'A promise chain drawn as two rails, one for values and one for errors',
  build(s) {
    const y1 = 112, y2 = 222; const r1 = s.wire(`M74 ${y1}H322`, 'pipe'), r2 = s.wire(`M74 ${y2}H322`, 'pipe'), up = s.wire(`M306 ${y2 - 10}C318 ${y2 - 40} 312 ${y1 + 40} 318 ${y1 + 8}`, 'dash'), down = s.wire(`M192 ${y1 + 24}V${y2 - 6}`, 'dash');
    const F = s.box(8, 78, 66, 180, 'fetch', null, 'mbox', { c: 1 }), A = s.box(88, y1 - 24, 60, 48, 'then', null, 'pbox', { c: 1 }), B = s.box(162, y1 - 24, 60, 48, 'then', null, 'pbox', { c: 1 }), C = s.box(240, y2 - 24, 66, 48, 'catch', null, 'pbox', { c: 1 }), Z = s.box(322, 78, 70, 180, 'finally', null, 'pbox', { c: 1 });
    s.t(88, 74, 'value rail', 'lb', 'start'); s.t(88, 270, 'error rail', 'lb', 'start'); const st = s.t(41, 48, 'pending', 'val'), foot = s.t(200, 320, '', 'big');
    const run = (pts, lab, c, d, at) => { const o = chip(s, lab, ...pts[0], c, 50); s.hide(o); s.fade(o, 1, .1, at); pts.slice(1).forEach((p, i) => s.mv(o, ...p, d, at + .05 + i * d)); return o; };
    const hit = (b, c, at) => { s.cls(b, 'pbox ' + c, at); s.cls(b, 'pbox', at + .7); };
    s.step('A promise is a placeholder for a result that is not here yet. It starts as pending.', 'fetchUser(7)', () => { s.pop(st); s.cls(F, 'mbox warn'); s.w(.7); });
    s.step('It works out: the promise is fulfilled. The value rides the upper rail, and each `then` can change it.', ['user.name', 'show(name)'], () => { s.txt(st, 'fulfilled'); s.cls(F, 'mbox ok'); const o = run([[52, y1], [118, y1], [192, y1], [357, y1]], 'user', 'done', .7, .2); s.txt(o, 'name', .95); hit(A, 'ok', .8); hit(B, 'ok', 1.5); s.txt(o, '', 1.7); s.fade(o, 0, .2, 2.3); hit(Z, 'on', 2.2); s.txt(foot, 'catch is skipped', 1.7); s.w(2.6); });
    s.step('It fails: rejected. The error takes the lower rail, skips every `then`, and stops at the first `catch`.', '.catch(', () => { s.txt(st, 'rejected'); s.cls(F, 'mbox err'); s.txt(foot, ''); const o = run([[52, y2], [273, y2]], 'err', 'err', 1.3, .2); hit(C, 'warn', 1.5); s.cls(o, 'done', 1.8); s.txt(o, 'guest', 1.8); s.mv(o, 357, y1, .6, 2.1); hit(Z, 'on', 2.6); s.fade(o, 0, .2, 2.8); s.txt(foot, 'then is skipped', .7); s.w(3.1); });
    s.step('After `catch` the chain is healthy again and continues on the upper rail. An error thrown inside a `then` drops down in the same way.', '.catch(', () => { s.txt(foot, ''); s.txt(st, 'fulfilled'); s.cls(F, 'mbox ok'); const o = run([[52, y1], [192, y1]], 'user', 'done', .7, .1); s.cls(o, 'err', .9); s.txt(o, 'err', .9); hit(B, 'err', .9); s.cls(down, 'bad', .9); s.mv(o, null, y2, .4, 1.1); s.mv(o, 273, null, .4, 1.5); hit(C, 'warn', 1.8); s.cls(o, 'done', 2); s.txt(o, 'guest', 2); s.cls(up, 'on', 2.1); s.mv(o, 357, y1, .5, 2.2); s.fade(o, 0, .2, 2.8); s.cls(down, 'dash', 2.6); s.cls(up, 'dash', 2.8); s.w(3); });
    s.step('A promise settles once and never changes again. `finally` runs on both rails, which makes it the place for clean-up.', '.finally(', () => { s.pop(Z, 0, 1.06); s.cls(Z, 'pbox on'); s.txt(foot, 'settled once, forever'); s.w(.6); });
  }
};

SC.await = {
  h: 348, alt: 'An async function leaving the call stack at await and coming back through the promise queue',
  build(s) {
    const S = s.box(8, 8, 184, 122, 'Call stack', null, 'pbox'), P = s.box(208, 8, 184, 122, 'Paused functions', null, 'parkbox'), D = s.box(8, 144, 184, 64, 'Database', null, 'chip'), Q = s.box(208, 144, 184, 64, 'promise queue', null, 'chan'); s.box(8, 222, 384, 56, 'Printed', null, 'donebox');
    const m = s.item('script', 100, 108, 'run', 150), f = s.item('getUser()', 100, 74, 'run', 150), v = s.t(300, 104, '', 'lb'), foot = s.t(200, 328, '', 'big'); s.hide(f); const L = ['1', '2', '3', '4 Asha'].map((x, i) => { const o = chip(s, x, [110, 154, 198, 268][i], 252, 'done', i === 3 ? 66 : 30); s.hide(o); return o; }), pr = (i, at) => { s.fade(L[i], 1, .15, at); s.pop(L[i], at); };
    const db = s.bar(22, 186, 0, 8, 'hot'), dt = s.t(180, 164, '', 'lb', 'end');
    s.step('Calling an async function is a normal call. It runs straight away on the main thread, up to the first `await`.', ['getUser(7)', '1 start'], () => { s.fade(f, 1, .15, .2); s.cls(m, 'idle', .2); s.pop(f, .2); pr(0, .8); s.w(1.1); });
    s.step('`await` sends the query and then pauses the function. It leaves the stack, with its variables stored, and the caller gets a promise.', 'await db.find', () => { s.flow([[100, 74], [60, 186]], 'find', 'hot', .5); s.txt(dt, 'working', .5); s.mv(f, 300, 74, .7, .7); s.cls(f, 'block', .9); s.txt(v, 'remembers: id = 7', 1.3); s.cls(m, 'run', 1.1); s.w(1.5); });
    s.step('The caller continues with its next line. Then the stack is empty and the thread is free for other requests.', '2 caller goes on', () => { s.wd(db, 80, 1.3); pr(1, .3); s.fade(m, 0, .2, .9); s.txt(foot, 'the function waits, the thread does not', 1); s.w(1.4); });
    s.step('The database answers. The rest of the function is queued as a microtask. It does not interrupt anyone.', null, () => { s.wd(db, 156, .5); s.cls(db, 'done', .5); s.txt(dt, 'done', .5); s.txt(foot, '', .4); s.txt(v, '', .6); s.mv(f, 300, 188, .5, .7); s.cls(f, 'ready', .8); s.w(1.3); });
    s.step('As soon as the stack is empty it goes back on, with its variables, and continues on the line after `await`.', ['3 resumed', 'return user.name', "log('4'"], () => { s.mv(f, 100, 108, .6); s.cls(f, 'run', .5); pr(2, .9); s.fade(f, 0, .2, 1.4); pr(3, 1.7); s.txt(foot, 'await = pause here, free the thread', .6); s.w(2.1); });
  }
};

SC.parallel = {
  h: 338, alt: 'Three awaits one after another take 370 ms; started together they take 150 ms',
  build(s) {
    const X = ms => 14 + ms * .98, J = [['user', 100], ['cart', 150], ['deals', 120]]; s.t(12, 24, 'One by one', 'nm', 'start'); s.box(8, 36, 384, 44, null, null, 'lane', { r: 9 }); s.t(12, 124, 'Together', 'nm', 'start'); s.box(8, 136, 384, 116, null, null, 'lane', { r: 9 });
    const c1 = s.t(388, 24, '', 'val', 'end'), c2 = s.t(388, 124, '', 'val', 'end'), foot = s.t(200, 314, '', 'big'); s.wire('M14 262H386'); [0, 100, 200, 300].forEach(v => { s.wire(`M${X(v)} 258v8`); s.t(X(v) + (v ? 0 : 4), 283, v, 'lb'); });
    const bar = (x, y, ms, l, d, at) => { const b = s.bar(X(x), y, 0, 28, 'hot'), t = s.t(X(x) + ms * .49, y + 19, l, 'dark'); s.hide(t); s.wd(b, ms * .98 - 2, d, at); s.show(t, at + d * .5, .15); s.cls(b, 'done', at + d); }, k = 1 / 120;
    s.step('The page needs three things. The first `await` starts one request and waits 100 ms for it.', 'await getUser()', () => { bar(0, 44, 100, 'user', 100 * k, .1); s.count(c1, 0, 100, 100 * k, .1, v => Math.round(v) + ' ms'); s.w(1.1); });
    s.step('Only then does the second one start, and after it the third. The waits add up to 370 ms.', ['await getCart()', 'await getDeals()'], () => { bar(100, 44, 150, 'cart', 150 * k, .1); bar(250, 44, 120, 'deals', 120 * k, .1 + 150 * k); s.count(c1, 100, 370, 270 * k, .1, v => Math.round(v) + ' ms'); s.w(270 * k + .4); });
    s.step('But they do not need each other. `Promise.all` gets three promises that are already running.', 'getUser(), getCart()', () => { J.forEach(([l, ms], i) => bar(0, 144 + i * 35, ms, l, ms * k * 1.4, .1)); s.count(c2, 0, 150, 150 * k * 1.4, .1, v => Math.round(v) + ' ms'); s.w(150 * k * 1.4 + .3); });
    s.step('The total is now the slowest one, not the sum. Measured: 371 ms against 150 ms.', 'return Promise.all', () => { s.txt(foot, '370 ms or 150 ms'); s.pop(foot); s.pop(c2); s.w(.5); });
    s.step('Keep them one by one only if a call needs the result of the previous one. A loop with `await` inside deserves a second look.', null, () => { s.txt(foot, 'independent? start together'); s.pop(foot); s.w(.5); });
  }
};

SC.combinators = {
  h: 326, alt: 'Three calls on a timeline and the moment at which each Promise combinator settles',
  build(s) {
    const X = ms => 40 + ms * 3.4, R = [['A', 90, 'done'], ['B', 30, 'err'], ['C', 60, 'done']]; R.forEach(([n], i) => { s.t(20, 33 + i * 36, n, 'nm'); s.box(36, 12 + i * 36, 356, 30, null, null, 'lane', { r: 8 }); });
    s.wire('M40 126H388'); [0, 30, 60, 90].forEach(v => { s.wire(`M${X(v)} 122v8`); s.t(X(v), 147, v ? v + ' ms' : '0', 'lb'); }); const line = over(s, s.wire('M0 8V126', 'on')); line.v.x = X(0); s.hide(line);
    const C = [['all', 8, 166], ['allSettled', 204, 166], ['race', 8, 244], ['any', 204, 244]].map(([n, x, y]) => { const b = s.box(x, y, 188, 70, n, '', 'pbox'); return b; });
    s.step('Three calls start together. A succeeds after 90 ms, B fails after 30 ms, C succeeds after 60 ms.', '// A works', () => { R.forEach(([, ms, c], i) => { const b = s.bar(X(0), 17 + i * 36, 0, 20, 'hot'), d = ms / 90 * 1.6; s.wd(b, ms * 3.4, d, .1); s.cls(b, c, .1 + d); }); s.w(1.9); });
    let p = 0; const mark = (i, ms, c, t) => { s.fade(line, 1, .1); s.mv(line, X(0), null, .15, 0); s.mv(line, X(ms), null, .35 + ms / 130, .25); const e = .65 + ms / 130; if (p) s.cls(C[p - 1], C[p - 1].k); C[i].k = 'pbox ' + c; s.cls(C[i], C[i].k, e); s.txt(C[i].s, t, e); s.pop(C[i], e, 1.05); p = i + 1; s.w(e + .4); };
    s.step('`Promise.all` needs every one of them. The first failure rejects it at 30 ms. A and C keep running, but their results are lost.', 'Promise.all(', () => mark(0, 30, 'err', 'rejects at 30 ms'));
    s.step('`allSettled` always waits for everyone and never rejects. You get a list that says for each call: worked or failed.', 'Promise.allSettled(', () => mark(1, 90, 'ok', '3 results at 90 ms'));
    s.step('`race` takes whoever settles first, good or bad. Here that is the failure. People use it for timeouts.', 'Promise.race(', () => mark(2, 30, 'err', 'rejects at 30 ms'));
    s.step('`any` takes the first success and ignores failures. It rejects only if all of them fail.', 'Promise.any(', () => mark(3, 60, 'ok', 'C at 60 ms'));
  }
};

SC.limit = {
  h: 366, alt: 'Runners take jobs from a list, never more than the limit at the same time',
  params: [{ k: 'n', label: 'Limit', opts: [1, 3, 8], def: 3 }],
  build(s) {
    const N = s.p.n, J = 8, x = i => 32 + i * 48, D = [3, 2, 4, 2, 3, 2, 3, 2].map(v => v * .3); s.t(8, 20, 'items', 'lb', 'start'); s.slots(x(0), 48, J, 48, 40, 34); s.t(8, 312, 'results', 'lb', 'start'); s.slots(x(0), 276, J, 48, 40, 34);
    const nx = s.t(x(0), 86, 'next', 'val'), it = Array.from({ length: J }, (_, i) => s.item(i + 1, x(i), 48, 'ready', 32)), gap = Math.min(110, 384 / N), rx = i => 200 + (i - (N - 1) / 2) * gap, R = Array.from({ length: N }, (_, i) => { const b = s.box(rx(i) - 21, 128, 42, 62, null, null, 'pbox', { r: 12 }); s.t(rx(i), 211, 'run' + (N < 8 ? 'ner ' + (i + 1) : ''), 'lb'); return b; });
    s.t(268, 312, 'in flight', 'lb', 'end'); const live = s.t(278, 313, '0', 'val', 'start'), foot = s.t(200, 346, '', 'big');
    s.step(N === 8 ? 'With a limit of 8, everything starts at once. This is the same as `Promise.all(items.map(fn))`.' : `Eight jobs. Starting all at once could overload the API. So we start only ${N} runner${N > 1 ? 's' : ''}, and all of them share one counter.`, ['let next = 0', 'length: limit'], () => { s.pop(R, .1, 1.06); s.pop(nx, .5); s.w(.9); });
    let n = 0, on = 0, end = 0, rounds = 0; const ev = []; const take = (r, t) => { if (n >= J) { s.cls(R[r], 'pbox', t); return; } const i = n++; s.mv(nx, n < J ? x(n) : x(7), null, .15, t); if (n >= J) s.txt(nx, 'end', t); s.mv(it[i], rx(r), 159, .25, t + .05); s.cls(it[i], 'block', t + .25); s.cls(R[r], 'pbox warn', t + .25); s.txt(live, ++on, t + .25); ev.push({ t: t + .3 + D[i], r, i }); };
    s.step('A runner takes the next item, awaits the call, stores the result and comes back for more.', ['const i = next++', 'await fn('], () => {
      R.forEach((_, r) => take(r, .1 + r * .2)); while (ev.length) { ev.sort((a, b) => a.t - b.t); const { t, r, i } = ev.shift(); s.txt(live, --on, t); s.cls(it[i], 'done', t); s.mv(it[i], x(i), 276, .3, t); end = Math.max(end, t + .35); take(r, t + .02); }
      s.w(end + .1); });
    s.step(N === 1 ? 'Safe but slow: one call at a time. Try 3.' : N === 8 ? 'Fast, but with 10,000 items this means 10,000 open requests: rate limits, timeouts, full memory.' : 'Never more than three in flight, and a slow job does not hold up the others. Results stay in order, because each has its index.', 'results[i]', () => { s.txt(foot, `at most ${N} in flight`); s.pop(foot); s.w(.5); });
    s.step('Why is `next++` safe without a lock? JavaScript runs on one thread, and there is no `await` between reading and adding.', 'const i = next++', () => { s.txt(foot, 'no await in between, no race'); s.pop(foot); s.w(.5); });
  }
};

SC.foreach = {
  h: 354, alt: 'forEach prints done before any save has finished; for of prints it at the end',
  build(s) {
    const X = u => 20 + u * 84; s.t(12, 24, 'ids.forEach(async ...)', 'mono', 'start'); s.box(8, 36, 384, 96, null, null, 'lane', { r: 9 }); s.t(12, 186, 'for (const id of ids)', 'mono', 'start'); s.box(8, 198, 384, 96, null, null, 'lane', { r: 9 });
    const g = s.t(388, 24, '', 'lb', 'end'), g2 = s.t(388, 186, '', 'lb', 'end'), foot = s.t(200, 332, '', 'big'), P = [0, 1, 2].map(i => s.tok('P' + (i + 1), 40, 54 + i * 30, 'block', 11)); s.hide(P);
    const bars = [0, 1, 2].map(i => s.bar(X(.4), 46 + i * 30, 0, 16, 'hot')), d1 = chip(s, 'done', 340, 84, 'err', 60); s.hide(d1);
    s.step('`forEach` calls your async function three times. Each call returns a promise straight away.', 'ids.forEach(', () => { P.forEach((p, i) => { s.fade(p, 1, .1, i * .3); s.pop(p, i * .3); s.wd(bars[i], 30, 1.2 - i * .3, i * .3); }); s.w(1.4); });
    s.step('`forEach` ignores what the function returns. The three promises are thrown away, so nobody can wait for them.', null, () => { P.forEach((p, i) => { s.cls(p, 'idle', i * .15); s.fade(p, .32, .3, .2 + i * .15); }); bars.forEach(b => s.wd(b, 50, .8)); s.txt(g, 'promises ignored', .3); s.w(.9); });
    s.step('The next line runs immediately and prints "done". Zero of three are saved.', "log('done')", () => { s.fade(d1, 1, .15); s.pop(d1, .1); bars.forEach(b => s.wd(b, 64, .6)); s.txt(foot, 'done, 0 of 3 saved', .2); s.w(.8); });
    s.step('The saves finish later. If one fails, the error has no handler and can take down the process.', null, () => { bars.forEach((b, i) => { s.wd(b, 190, .9 + i * .1); s.cls(b, i === 1 ? 'err' : 'done', .9 + i * .1); }); s.txt(g, 'one failed, nobody knows', 1); s.txt(foot, '', .8); s.w(1.4); });
    s.step('A `for...of` loop really waits for each `await`. To run them together, use `await Promise.all(ids.map(save))`.', ['for (const id of ids)', "log('really done')"], () => { [0, 1, 2].forEach(i => { const b = s.bar(X(i) + 2, 208 + i * 30, 0, 16, 'hot'); s.wd(b, 80, .6, i * .62); s.cls(b, 'done', i * .62 + .6); }); const d = chip(s, 'done', 340, 246, 'done', 60); s.hide(d); s.fade(d, 1, .15, 2); s.pop(d, 2); s.txt(g2, 'waits for each one', .3); s.txt(foot, 'done, 3 of 3 saved', 2.1); s.w(2.5); });
  }
};

SC.errors = {
  h: 372, alt: 'An error falling past a try block that is already gone, and one caught by a waiting try block',
  build(s) {
    s.wire('M200 8V268', 'dash'); s.t(100, 24, 'save()', 'mono'); s.t(300, 24, 'await save()', 'mono'); const A = s.box(16, 40, 168, 50, 'lost()', 'running', 'pbox'), B = s.box(216, 40, 168, 50, 'caught()', 'running', 'pbox');
    const na = s.box(16, 148, 168, 44, 'try / catch', null, 'room', { c: 1 }), nb = s.box(216, 148, 168, 44, 'try / catch', null, 'room', { c: 1 }), F = s.box(8, 276, 384, 44, 'the process', null, 'chip', { c: 1 }), foot = s.t(200, 354, '', 'big');
    s.step('Both functions call `save`, which will fail in a moment. Both have a try/catch. Only one of them uses `await`.', ['    save();', '    await save();'], () => { s.cls([A, B], 'pbox on'); s.pop([na, nb], .3, 1.05); s.w(.8); });
    s.step('Without `await`, `lost()` does not stop. It runs to its end and returns, and its try/catch is gone with it.', '    save();', () => { s.txt(A.s, 'returned', .3); s.cls(A, 'pbox ok', .3); s.fade([A, na], .12, .5, .7); s.txt(B.s, 'paused at await', .3); s.cls(B, 'pbox warn', .3); s.w(1.3); });
    const e1 = chip(s, 'Error', 100, 116, 'err', 60), e2 = chip(s, 'Error', 300, 116, 'err', 60); s.hide([e1, e2]);
    s.step('Now the save fails. On the left there is nothing to catch the error. It falls through as an unhandled rejection.', null, () => { s.fade(e1, 1, .15); s.pop(e1); s.mv(e1, 100, 244, .8, .5); s.cls(F, 'chip err', 1.2); s.shake(F, 1.2); s.txt(foot, 'unhandledRejection', 1.2); s.w(1.7); });
    s.step('Since Node 15 this ends the process by default, with every other request in it.', null, () => { s.txt(F.t, 'exit code 1'); s.fade(e1, 0, .3); s.pop(F, 0, 1.04); s.w(.7); });
    s.step('On the right the function is still paused inside its `try`. The error is thrown at the `await` line and gets caught.', ['    await save();', "log('handled'"], () => { s.txt(F.t, 'the process'); s.cls(F, 'chip'); s.txt(foot, ''); s.fade(e2, 1, .15); s.mv(e2, 300, 132, .4, .4); s.cls(nb, 'room ok', .7); s.pop(nb, .7, 1.06); s.fade(e2, 0, .2, 1); s.txt(B.s, 'running again', .9); s.cls(B, 'pbox on', .9); s.txt(foot, 'handled', 1); s.w(1.4); });
  }
};

SC.lostupdate = {
  h: 356, alt: 'Two withdrawals read the same balance and one of them is lost',
  build(s) {
    const M = s.box(120, 8, 160, 78, null, null, 'chan'); s.t(200, 30, 'balance in the database', 'lb'); const v = s.t(200, 68, '100', 'huge'); const mk = (x, n, amt) => { const b = s.box(x, 132, 180, 122, n, null, 'pbox'); s.t(x + 168, 152, 'take ' + amt, 'lb', 'end'); return { b, x: x + 90, r: s.t(x + 90, 206, '–', 'huge'), a: s.t(x + 90, 238, '', 'mono') }; }, A = mk(8, 'Request A', 30), B = mk(212, 'Request B', 50), foot = s.t(200, 332, '', 'big');
    s.wire('M98 132C98 100 150 110 160 86', 'dash'); s.wire('M302 132C302 100 250 110 240 86', 'dash'); s.box(8, 268, 384, 34, null, null, 'lane', { r: 8 }); const lg = s.t(200, 290, '', 'mono');
    const rd = (q, x, at = 0) => { s.pkt([200, 62], [q.x, 196], x, 'ready', .6, at); s.txt(q.a, 'await get', at); s.txt(q.r, x, at + .65); }, wr = (q, x, at = 0) => { s.pkt([q.x, 196], [200, 62], x, 'hot', .6, at); s.txt(q.a, 'await set', at); s.txt(v, x, at + .65); s.pop(v, at + .65); };
    s.step('Two withdrawals from the same account at the same time: 30 and 50. The right answer is 20.', 'withdraw(30), withdraw(50)', () => { s.pop(v); s.w(.6); });
    s.step('A reads 100. While A waits at `await`, the thread is free, so B runs. B also reads 100.', 'await db.get', () => { s.cls(A.b, 'pbox on'); rd(A, '100'); rd(B, '100', .9); s.cls(B.b, 'pbox on', .9); s.txt(lg, 'both hold an old copy: 100', 1.6); s.w(1.9); });
    s.step('Both calculate with their own copy. A writes 70, then B writes 50 over it.', 'await db.set', () => { s.txt(A.r, '70', .1); s.txt(B.r, '50', .3); s.txt(lg, 'A: 100 - 30   B: 100 - 50', .2); wr(A, '70', .8); wr(B, '50', 1.8); s.w(2.6); });
    s.step('The withdrawal of 30 has vanished. One thread does not protect you: every `await` is a place where others can run.', '// balance: 50', () => { s.cls(M, 'chan err'); s.shake(M); s.txt(lg, ''); s.txt(foot, '80 paid out, balance fell by 50'); s.pop(foot); s.w(.8); });
    s.step('The fix: no gap between reading and writing. Let the database subtract in one step, or use a transaction with a lock.', '// UPDATE', () => { s.cls(M, 'chan ok'); s.txt(foot, ''); s.txt(v, '100'); [A, B].forEach(q => { s.txt(q.r, '–'); s.txt(q.a, 'one UPDATE'); }); s.pkt([A.x, 196], [200, 62], '-30', 'val', .6, .5); s.txt(v, '70', 1.15); s.pop(v, 1.15); s.pkt([B.x, 196], [200, 62], '-50', 'val', .6, 1.4); s.txt(v, '20', 2.05); s.pop(v, 2.05); s.txt(foot, '100 - 30 - 50 = 20', 2.1); s.w(2.5); });
  }
};

/* ---------- scenes 4: events, streams, memory, shutdown ---------- */
SC.emitter = {
  h: 322, alt: 'An emit call visiting each listener in turn before the caller continues',
  build(s) {
    const c = s.box(8, 66, 110, 108, 'your code', null, 'pbox'), hub = s.node(200, 120, 'bell', 'orders', null, 'mbox', 80, 66), L = [['email', 40], ['stock', 120], ["'error'", 200]].map(([n, y], i) => s.box(292, y - 24, 100, 48, n, null, i < 2 ? 'pbox' : 'ghost', { c: 1 })), W = [s.wire('M240 108C266 100 266 48 292 42'), s.wire('M240 120H292'), s.wire('M240 134C266 144 266 192 292 198', 'dash')]; s.wire('M118 120H160');
    s.hide([L[0], L[1], W[0], W[1]]); s.box(8, 238, 384, 40, null, null, 'donebox', { r: 9 }); s.t(20, 263, 'printed', 'lb', 'start'); const out = ['0 before', '1 email', '2 stock', '3 after'].map((t, i) => { const o = chip(s, t, 114 + i * 78, 258, 'done', 74); s.hide(o); return o; }), pr = (i, at) => { s.fade(out[i], 1, .12, at); s.pop(out[i], at); };
    const t = s.tok('', 62, 140, 'run', 9), foot = s.t(200, 306, '', 'big');
    s.step('An emitter keeps a list of functions per event name. `on` adds one to that list. Nothing runs yet.', ["console.log('1 email'", "console.log('2 stock'"], () => { [0, 1].forEach(i => { s.fade([L[i], W[i]], 1, .2, .2 + i * .5); s.pop(L[i], .25 + i * .5, 1.08); }); s.w(1.2); });
    s.step('`emit` calls the first listener, waits for it to return, then calls the second. These are plain function calls, in order of registration.', "orders.emit('paid'", () => { pr(0, 0); s.via(t, [[200, 138], [304, 40]], .3, .4); s.cls(W[0], 'on', .6); s.cls(L[0], 'pbox on', .9); pr(1, 1.1); s.via(t, [[200, 138]], .3, 1.5); s.cls(W[0], '', 1.6); s.cls(L[0], 'pbox', 1.5); s.via(t, [[304, 120]], .3, 1.9); s.cls(W[1], 'on', 1.9); s.cls(L[1], 'pbox on', 2.2); pr(2, 2.4); s.w(2.7); });
    s.step('Only when all listeners are done does `emit` return, and your next line runs. So events are not asynchronous by themselves.', "console.log('3 after')", () => { s.via(t, [[200, 138], [62, 140]], .3); s.cls(W[1], '', .2); s.cls(L[1], 'pbox', .1); s.cls(c, 'pbox on', .6); pr(3, .8); s.txt(foot, '0, 1, 2, 3: all synchronous', 1); s.w(1.3); });
    s.step('The event name `error` is special. If nobody listens for it, `emit` throws the error, and that can end your process.', "orders.emit('error'", () => { s.cls(c, 'pbox'); s.txt(foot, ''); s.cls(W[2], 'bad', .3); s.cls(L[2], 'ghost err', .5); s.txt(L[2].t, 'nobody', .5); s.shake(L[2], .5); s.cls(c, 'pbox err', 1); s.shake(c, 1); s.txt(foot, 'always add an error listener', 1.1); s.w(1.6); });
  }
};

SC.streams = {
  h: 322, alt: 'A whole file filling the memory, then the same file flowing through in small chunks',
  build(s) {
    const D = [54, 128], C = [346, 128]; s.wire('M96 128H130'); s.wire('M270 128H304'); s.node(...D, 'hard-drive', 'disk', '154 MB', 'chip'); const cl = s.node(...C, 'smartphone', 'client', 'waiting', 'pbox'), M = s.box(130, 14, 140, 228, null, null, 'pbox'); s.t(200, 36, 'memory', 'nm'); const water = s.col(200, 234, 124, 0, 'hot'), n = s.t(200, 70, '0 MB', 'val'); s.ht(water, 0, .01);
    const bar = s.bar(304, 180, 0, 6, 'run', 84); const foot = s.t(200, 300, '', 'big'), use = foot;
    s.step('`readFile` puts the entire file into memory before your code sees a single byte. The client is still waiting.', 'readFile(path)', () => { [0, 1, 2, 3, 4].forEach(i => s.flow([D, [200, 200 - i * 26]], '', 'hot', .5, i * .25)); s.ht(water, 150, 1.5, .3); s.count(n, 0, 154, 1.5, .3, v => Math.round(v) + ' MB'); s.w(2); });
    s.step('Then it can be sent. With 100 users at the same time this would be about 15 GB, and the process dies.', 'readFile(path)', () => { s.txt(use, '100 users: about 15 GB', .4); s.cls(M, 'pbox err', .4); s.shake(M, .4); s.w(1); });
    s.step('A stream reads 64 KB, passes it on and reads the next 64 KB. The client gets the first bytes right away.', 'createReadStream', () => { s.cls(M, 'pbox'); s.txt(use, ''); s.cls(water, 'run'); s.ht(water, 14, .4); s.txt(n, '64 KB chunks', .3); s.txt(cl.s, 'receiving', .9); for (let i = 0; i < 10; i++) s.flow([D, [200, 190], C], '', 'val', .42, .4 + i * .24); s.wd(bar, 50, 2.6, .9); s.w(3.8); });
    s.step('You can put steps in between, such as gzip. Each one works on one chunk at a time. The file size no longer matters.', 'createGzip', () => { const z = s.item('gzip', 200, 170, 'vio', 56); s.hide(z); s.fade(z, 1, .2); s.pop(z, .2); for (let i = 0; i < 6; i++) { s.flow([D, [200, 200]], '', 'val', .42, .4 + i * .3); s.flow([[200, 200], C], '', 'vio', .42, .9 + i * .3); } s.wd(bar, 84, 2.2, .4); s.txt(cl.s, 'complete', 2.7); s.cls(cl, 'pbox ok', 2.7); s.w(3.1); });
    s.step('Use `pipeline`, not `.pipe()`. It closes every stream when one of them fails. With `.pipe()` the others stay open and leak.', 'await pipeline(', () => { s.txt(foot, 'small, steady memory'); s.pop(foot); s.w(.5); });
  }
};

SC.backpressure = {
  h: 372, alt: 'A tank filling faster than it drains, overflowing, then pausing until it is empty',
  build(s) {
    const top = 84, bot = 244, HW = 128; s.node(54, 118, 'zap', 'source', 'fast', 'pbox'); s.node(346, 214, 'cloud', 'dest', 'slow', 'pbox'); const T = s.box(134, top, 132, bot - top, null, null, 'pbox', { r: 10 }), water = s.col(200, bot - 5, 118, 0, 'ready'); s.wire('M96 118H134', 'pipe'); s.wire('M266 214H304', 'pipe'); s.t(200, 70, 'write buffer', 'nm');
    const hw = over(s, s.wire(`M134 ${HW}H266`, 'dash warn')); s.t(278, HW + 4, '64 KB mark', 'lb', 'start'); s.t(54, 184, 'write() says', 'lb'); const r = s.t(54, 208, '–', 'val'), foot = s.t(200, 350, '', 'big'), H = bot - 5 - HW; s.t(20, 296, 'memory', 'lb', 'start'); s.bar(90, 287, 0, 8, 'run', 290); const mem = s.bar(90, 287, 4, 8, 'run'); s.ht(water, 0, .01);
    const drops = (n, d, at = 0) => { for (let i = 0; i < n; i++) s.flow([[96, 118], [180, 118], [186, 180]], '', 'ready', .16, at + i * d); }, out = (n, d, at = 0) => { for (let i = 0; i < n; i++) s.flow([[250, 214], [316, 214]], '', 'done', .3, at + i * d); };
    s.step('You read fast and write slowly, for example disk to a phone network. What does not fit yet goes into a buffer.', 'dest.write(chunk)', () => { drops(4, .3); out(1, .5, .8); s.ht(water, H * .5, 1.3, .3); s.txt(r, 'true', .4); s.wd(mem, 40, 1.3, .3); s.w(1.8); });
    s.step('The buffer reaches its mark. `write()` now returns false, which means: please stop for a moment.', 'if (!ok)', () => { drops(4, .25); out(1, .5, .5); s.ht(water, H, 1, .2); s.wd(mem, 78, 1, .2); s.txt(r, 'false', 1.2); s.cls(hw, 'bad', 1.2); s.pop(r, 1.2); s.w(1.6); });
    s.step('This is only advice. If you ignore it, `write()` keeps accepting data, and the buffer grows until memory runs out.', null, () => { drops(9, .17); s.ht(water, 151, 1.4, .1); s.cls(water, 'err', .8); s.cls(T, 'pbox err', .9); s.wd(mem, 286, 1.6, .1); s.cls(mem, 'err', .9); s.shake(T, 1.4); s.txt(foot, 'ignored: out of memory', 1); s.w(1.9); });
    s.step('Do it right: after `false`, stop reading. The slow side catches up, the buffer empties, and the stream emits `drain`.', "once(dest, 'drain')", () => { s.cls(water, 'ready'); s.cls(T, 'pbox'); s.cls(mem, 'run'); s.ht(water, H, .2); s.wd(mem, 78, .2); s.txt(foot, 'source is paused'); s.ht(water, 0, 2, .5); s.wd(mem, 4, 2, .5); out(5, .4, .4); s.txt(r, "'drain'", 2.6); s.pop(r, 2.6); s.cls(hw, 'dash warn', 1); s.w(3); });
    s.step('Then writing continues. This stop and go is backpressure. `pipeline()` does it for you, so you rarely write it by hand.', 'for await', () => { s.txt(foot, 'the slow side sets the pace', .3); s.txt(r, 'true', .3); drops(3, .35, .2); out(3, .45, .5); s.ht(water, H * .45, 1, .3); s.wd(mem, 36, 1, .3); s.w(2.1); });
  }
};

SC.leak = {
  h: 376, alt: 'Objects reachable from the root survive garbage collection; a cache that is never cleared keeps growing',
  build(s) {
    const root = s.tok('root', 38, 88, 'run', 21), C = s.box(104, 8, 288, 70, 'cache (a global Map)', null, 'chan'), R = s.box(104, 98, 288, 66, 'current request', null, 'pbox'), w1 = s.wire('M56 78L104 44', 'on'), w2 = s.wire('M58 96L104 128', 'on');
    s.t(28, 198, 'heap used', 'lb', 'start'); const saw = v => { const k = v * 9; return .2 + (k - Math.floor(k)) * .22; }, p1 = s.plot(28, 208, 350, 120, saw, { cls: 'ready', n: 180, hidden: true }), p2 = s.plot(28, 208, 350, 120, v => Math.min(1, saw(v) + v * .72), { cls: 'vio', n: 180, axes: false, hidden: true }); const foot = s.t(200, 360, '', 'big'); s.t(378, 344, 'time', 'lb', 'end');
    const obj = (l, i) => { const o = s.tok(l, 128 + i * 34, 140, 'run', 13); s.hide(o); return o; }, a = [0, 1, 2, 3].map(i => obj('abcd'[i], i));
    s.step('A request creates objects. V8 keeps every object that can be reached from the root: globals, the stack, active closures.', null, () => { a.forEach((o, i) => { s.fade(o, 1, .1, i * .2); s.pop(o, i * .2); }); s.w(1.1); });
    s.step('The request ends and the connection to the root is gone. The garbage collector marks what it can reach and frees the rest.', null, () => { s.cls(w2, ''); s.fade(w2, .15, .3); s.cls(a, 'idle', .3); a.forEach((o, i) => s.fade(o, 0, .3, .9 + i * .12)); s.draw1(p1.line, 1, 1.8, .2); s.txt(foot, 'healthy: up, down, up, down', 1.2); s.w(2.1); });
    const k = Array.from({ length: 8 }, (_, i) => { const o = s.tok(i + 1, 128, 140, 'run', 13); s.hide(o); return o; });
    s.step('Now each request also puts a result into a global cache. Nobody ever removes it, so it stays reachable forever.', 'function leaky', () => { s.txt(foot, ''); s.fade(w2, 1, .2); k.forEach((o, i) => { const t = i * .3; s.fade(o, 1, .1, t); s.mv(o, 126 + i * 34, 52, .35, t + .1); s.cls(o, 'vio', t + .3); }); s.w(2.7); });
    s.step('The collector still runs, but each time a little more is left over. In the end: `JavaScript heap out of memory`.', 'cache.set(req.id', () => { s.draw1(p2.line, 1, 2.2); s.cls(C, 'chan err', 1.9); s.shake(C, 1.9); s.txt(foot, 'leak: every low is higher', 1); s.w(2.4); });
    s.step('Give every cache a limit or an expiry time. Other usual suspects: listeners never removed, intervals never cleared, closures that hold big objects.', ['cache.size > LIMIT', 'cache.delete(oldest)'], () => { s.cls(C, 'chan ok', .5); k.slice(0, 5).forEach((o, i) => { s.cls(o, 'idle', i * .12); s.fade(o, 0, .3, .2 + i * .12); }); s.fade(p2.line, .2, .4, .4); s.txt(foot, 'cache with a limit', .6); s.w(1.3); });
  }
};

SC.shutdown = {
  h: 330, alt: 'A server receiving SIGTERM, refusing new work, finishing open requests and exiting',
  build(s) {
    const wl = s.wire('M92 110H128', 'on'), wd = s.wire('M272 110H308', 'on'); s.node(50, 110, 'split', 'balancer', null, 'chip'); const S = s.box(128, 24, 144, 172, 'Node process', null, 'pbox'), db = s.node(350, 110, 'database', 'DB pool', 'open', 'chip'), st = s.t(200, 180, 'running', 'mono'), r = [0, 1, 2].map(i => s.tok('R' + (i + 1), 158 + i * 42, 110, 'run', 15)), foot = s.t(200, 306, '', 'big');
    s.t(12, 236, 'grace period', 'lb', 'start'); s.bar(12, 248, 0, 10, 'run', 376); const g = s.bar(12, 248, 376, 10, 'run'), gt = s.t(388, 236, '30 s', 'mono', 'end'); const sig = chip(s, 'SIGTERM', 200, 66, 'hot', 80); s.hide(sig);
    s.step('You deploy a new version. The platform sends SIGTERM to the old process: please stop. Three requests are still running.', "'SIGTERM'", () => { s.fade(sig, 1, .15, .3); s.pop(sig, .3); s.w(.9); });
    s.step('`server.close()` stops accepting new connections. The balancer sends new requests to other instances.', 'server.close(', () => { s.txt(st, 'closing', .2); s.cls(S, 'pbox warn', .2); s.cls(wl, 'bad', .3); const n = s.tok('R4', 50, 60, 'ready', 15); s.hide(n); s.fade(n, 1, .1, .6); s.mv(n, 50, 20, .5, .8); s.fade(n, 0, .2, 1.3); s.wd(g, 320, 1.4); s.txt(gt, '26 s', 1); s.w(1.6); });
    s.step('The open requests are allowed to finish. Nobody gets a broken answer.', null, () => { r.forEach((o, i) => { s.cls(o, 'done', .3 + i * .5); s.mv(o, null, 146, .3, .35 + i * .5); s.fade(o, 0, .3, .7 + i * .5); }); s.wd(g, 250, 1.8); s.txt(gt, '20 s', 1.5); s.w(2.1); });
    s.step('Then the callback of `close` runs: close the database pool, flush logs and exit with code 0.', ['db.end()', 'process.exit(0)'], () => { s.cls(wd, 'bad', .4); s.txt(db.s, 'closed', .4); s.pop(db, .4, 1.06); s.txt(st, 'exit 0', 1); s.cls(S, 'pbox ok', 1); s.txt(foot, 'clean exit, no lost requests', 1.1); s.w(1.5); });
    s.step('Without a handler, SIGTERM ends Node at once. If you take too long, SIGKILL follows, by default after 30 s in Kubernetes. It cannot be caught.', 'process.exit(1)', () => { s.wd(g, 0, 1); s.cls(g, 'err', .5); s.txt(st, 'still busy'); s.cls(S, 'pbox warn'); s.cls(S, 'pbox err', .9); s.shake(S, .9); s.txt(st, 'killed', .9); s.txt(gt, 'SIGKILL', .9); s.txt(foot, 'set your own limit below 30 s', .9); s.w(1.2); });
  }
};

/* ---------- still diagrams, one per topic ---------- */
const ar = (s, d, c = 'ar') => over(s, s.wire(d, c));
const L = (s, x, y, a, an = 'middle', c = 'lb') => s.t(x, y, a, c, an);

DG.bigpicture = { h: 440, alt: 'Map of the guide: your code on top, the event loop below it, and the kernel, thread pool and workers at the bottom',
  draw(s) {
    s.box(8, 10, 230, 76, 'Your code', 'one main thread, one call stack', 'pbox on'); s.box(8, 128, 230, 86, 'Event loop', 'picks the next callback', 'mbox'); chip(s, 'ticks', 58, 190, 'ready', 58); chip(s, 'promises', 130, 190, 'ready', 78); chip(s, 'I/O', 200, 190, 'ready', 46);
    ar(s, 'M70 86V124', 'ar'); ar(s, 'M176 128V90', 'ar on'); L(s, 80, 111, 'hands over', 'start'); L(s, 166, 111, '', 'end');
    s.node(66, 300, 'cloud', 'OS kernel', 'network', 'chip', 112, 84); s.node(182, 300, 'cpu', 'thread pool', 'files, hashes', 'chip', 112, 84); s.node(66, 392, 'boxes', 'workers', 'more JS', 'mbox', 112, 74); s.node(182, 392, 'layers', 'cluster', 'more Node', 'mbox', 112, 74);
    ar(s, 'M66 214V254'); ar(s, 'M182 214V254'); L(s, 124, 238, 'waiting');
    const side = (y, icon, t, a, b) => { s.box(258, y, 134, 78, null, null, 'pbox'); s.icon(278, y + 22, icon, 20); s.t(294, y + 27, t, 'nm sm', 'start'); L(s, 270, y + 50, a, 'start'); L(s, 270, y + 66, b, 'start'); };
    side(10, 'code', 'Part 1', 'one thread runs', 'your JavaScript'); side(96, 'route', 'Part 4', 'callbacks, promises', 'and await'); side(182, 'refresh-cw', 'Part 2', 'what runs next', 'and why'); side(268, 'cpu', 'Part 3', 'who waits, who', 'computes'); side(354, 'gauge', 'Part 5', 'streams, memory,', 'clean exit');
  } };

DG.callstack = { h: 276, alt: 'A stack of plates; only the top plate is in use',
  draw(s) {
    ['script', 'checkout()', 'total()', 'price()'].forEach((n, i) => s.item(n, 130, 214 - i * 34, i === 3 ? 'run' : 'idle', 190 - i * 14)); s.wire('M20 236H240'); L(s, 130, 254, 'the first plate leaves last');
    ar(s, 'M54 66V96', 'ar on'); L(s, 54, 56, 'call: add'); ar(s, 'M206 96V66', 'ar'); L(s, 206, 56, 'return: remove'); ar(s, 'M268 112H212', 'ar'); s.t(276, 108, 'runs now', 'nm sm', 'start'); L(s, 276, 125, 'only this one', 'start'); s.wire('M250 140V226'); s.t(276, 180, 'waiting', 'nm sm', 'start'); L(s, 276, 197, 'for the one above', 'start');
  } };

DG.arch = { h: 292, alt: 'Four lines of code and which part of Node handles each',
  draw(s) {
    [['a + b', 'brain', 'V8', 'on the main thread', 'pbox on'], ['setTimeout()', 'timer', 'libuv', 'the timer list', 'mbox'], ['fs.readFile()', 'cpu', 'thread pool', 'one of 4 helpers', 'chip'], ['fetch()', 'cloud', 'OS kernel', 'watches the socket', 'chip']].forEach(([a, i, t, b, c], k) => { const y = 12 + k * 62; s.box(8, y + 4, 132, 42, null, null, 'chan'); s.t(74, y + 30, a, 'mono'); ar(s, `M140 ${y + 25}H196`); s.box(202, y, 190, 50, null, null, c); s.icon(224, y + 25, i, 22); s.t(246, y + 21, t, 'nm sm', 'start'); L(s, 246, y + 38, b, 'start'); });
    s.t(200, 280, 'four calls, four different places', 'nm sm');
  } };

DG.blocking = { h: 266, alt: 'A phone call on hold compared with sending a message',
  draw(s) {
    s.icon(20, 24, 'user', 20); s.t(38, 29, 'Phone call: you stay on the line', 'nm sm', 'start'); s.box(8, 44, 384, 48, null, null, 'lane', { r: 9 }); [['ask', 14, 46, 'run'], ['on hold, cannot do anything else', 62, 248, 'hot'], ['answer', 312, 72, 'run']].forEach(([t, x, w, c]) => { s.bar(x, 51, w, 34, c); s.t(x + w / 2, 73, t, 'dark').txt.setAttribute('style', 'font-size:13px'); });
    s.icon(20, 138, 'message-square', 20); s.t(38, 143, 'Message: ask, then do other things', 'nm sm', 'start'); s.box(8, 158, 384, 48, null, null, 'lane', { r: 9 }); [['ask', 14, 46, 'run'], ['answer', 312, 72, 'run']].forEach(([t, x, w, c]) => { s.bar(x, 165, w, 34, c); s.t(x + w / 2, 187, t, 'dark').txt.setAttribute('style', 'font-size:13px'); }); [0, 1, 2, 3].forEach(i => s.tok('ok', 94 + i * 60, 182, 'done', 13)); L(s, 184, 226, 'time for four other people');
    s.t(200, 256, 'same wait, very different day', 'nm sm');
  } };

DG.phases = { h: 270, alt: 'The life of one callback in five stations',
  draw(s) {
    const n = [[66, 60, 'code', 'you call', 'readFile(cb)', 'pbox on'], [200, 60, 'cloud', 'outside', 'someone works', 'pbox warn'], [334, 60, 'inbox', 'queue', 'cb is ready', 'chan'], [322, 190, 'refresh-cw', 'loop', 'reaches the queue', 'mbox'], [150, 190, 'circle-check', 'cb runs', 'on the main thread', 'pbox on']]; n.forEach(([x, y, i, t, b, c], k) => s.node(x, y, i, t, b, c, k > 2 ? 132 : 112, 82));
    ar(s, 'M122 60H140'); ar(s, 'M256 60H274'); ar(s, 'M334 101V145'); ar(s, 'M256 190H220'); s.t(200, 260, 'the loop only decides when, not what', 'nm sm');
  } };

DG.microtasks = { h: 232, alt: 'A strip: callback, ticks, promises, callback, ticks, promises',
  draw(s) {
    const y = 54; [['timer A', 8, 84, 'pbox on'], ['ticks', 96, 50, 'chan'], ['promises', 150, 78, 'chan'], ['timer B', 236, 74, 'pbox on'], ['ticks', 314, 78, 'chan']].forEach(([t, x, w, c], i) => { const b = s.box(x, y, w, 58, i === 4 ? 'and so on' : t, null, c, { c: 1, r: 8 }); b.t.txt.setAttribute('style', 'font-size:13px'); });
    s.t(8, 34, 'time', 'lb', 'start'); ar(s, 'M44 30H388'); s.wire('M96 124V136H228V124', 'on'); s.t(162, 156, 'between two callbacks', 'nm sm'); L(s, 162, 174, 'both queues are emptied'); s.t(200, 216, 'main dish, side dishes, next main dish', 'nm sm');
  } };

DG.order = { h: 318, alt: 'Four rules in order with an arrow back from the loop to the ticks',
  draw(s) {
    [['1', 'plain code', 'from top to bottom', 'A G', 'pbox on'], ['2', 'all ticks', 'process.nextTick', 'F', 'chan'], ['3', 'all promises', 'then, and code after await', 'C E', 'chan'], ['4', 'one callback from the loop', 'timer, I/O, immediate', 'B', 'pbox']].forEach(([n, t, b, l, c], i) => { const y = 10 + i * 68; s.box(40, y, 300, 54, null, null, c); s.tok(n, 66, y + 27, 'run', 14); s.t(90, y + 23, t, 'nm sm', 'start'); L(s, 90, y + 41, b, 'start'); s.t(328, y + 32, l, 'val', 'end'); if (i < 3) ar(s, `M190 ${y + 54}V${y + 65}`); });
    ar(s, 'M340 241C388 236 388 110 346 105', 'ar on'); s.t(200, 304, 'after 4, always back to 2. D waits there', 'nm sm');
  } };

DG.immediate = { h: 262, alt: 'Decision tree: main script means either order, I/O callback means immediate first',
  draw(s) {
    s.box(104, 10, 192, 50, 'Where are you?', 'when you call both', 'pbox on', { c: 1 }); ar(s, 'M160 60C160 84 98 74 98 98'); ar(s, 'M240 60C240 84 302 74 302 98'); s.box(8, 102, 180, 54, 'main script', 'the loop has not started', 'pbox', { c: 1 }); s.box(212, 102, 180, 54, 'I/O callback', 'you are in poll', 'pbox', { c: 1 }); ar(s, 'M98 156V176'); ar(s, 'M302 156V176');
    s.box(8, 180, 180, 50, 'either order', null, 'pbox warn', { c: 1 }); s.box(212, 180, 180, 50, 'immediate first', null, 'donebox', { c: 1 }); s.t(200, 254, 'the place decides, not the function', 'nm sm');
  } };

DG.timers = { h: 238, alt: 'A timer of 100 ms on a free thread and on a busy thread',
  draw(s) {
    const X = v => 88 + v * 1.06; [['free', 44, 0, 100], ['busy', 114, 250, 250]].forEach(([n, y, b, f]) => { s.t(76, y + 5, n, 'nm sm', 'end'); s.box(X(0), y - 17, 300, 34, null, null, 'lane', { r: 8 }); if (b) { s.bar(X(0) + 2, y - 12, b * 1.06 - 16, 24, 'run'); s.t(X(166), y + 5, 'long calculation', 'dark'); } s.tok('cb', X(f), y, 'done', 13); });
    over(s, s.wire(`M${X(100)} 18V152`, 'dash warn')); L(s, X(100), 172, '100 ms asked for'); s.t(X(250), 172, '250 ms', 'val'); s.t(200, 204, '"at the earliest", not "exactly at"', 'nm sm'); L(s, 200, 226, 'nobody is late on purpose: the thread was busy');
  } };

DG.starve = { h: 252, alt: 'nextTick loops in front of the counter, setImmediate walks to the end of the line',
  draw(s) {
    [['nextTick', 0, 'pbox err'], ['setImmediate', 1, 'donebox']].forEach(([n, k, c]) => { const x = k * 200; s.box(x + 6, 8, 188, 204, null, null, c); s.t(x + 100, 32, n, 'nm'); s.node(x + 46, 96, 'landmark', 'counter', null, 'chip', 66, 58); if (!k) { s.tok('fn', 106, 96, 'run', 14); ar(s, 'M106 78C106 50 60 48 50 62', 'ar bad'); s.tok('A', 144, 96, 'err', 13); s.tok('B', 174, 96, 'err', 13); L(s, 100, 160, 'back to the front,'); L(s, 100, 177, 'again and again'); } else { s.tok('A', 302, 96, 'ready', 13); s.tok('B', 332, 96, 'ready', 13); s.tok('fn', 366, 96, 'run', 14); ar(s, 'M246 126C250 146 360 148 366 114', 'ar on'); L(s, 300, 164, 'to the end of the line'); } });
    s.t(200, 240, 'be polite: join at the back', 'nm sm');
  } };

DG.iocpu = { h: 282, alt: 'A rice cooker works alone, chopping needs your hands',
  draw(s) {
    [['timer', 'I/O-bound', 'rice in the cooker', 'your hands are free', ['database', 'HTTP call', 'reading a file'], 'overlap the waits', 'pbox warn'], ['wrench', 'CPU-bound', 'chopping onions', 'your hands are busy', ['hash', 'big JSON', 'resize image'], 'more hands (threads)', 'pbox on']].forEach(([i, t, a, b, ex, fix, c], k) => { const x = 8 + k * 198; s.box(x, 8, 186, 236, null, null, c); s.icon(x + 26, 34, i, 24); s.t(x + 46, 40, t, 'nm', 'start'); s.t(x + 93, 68, a, 'nm sm'); L(s, x + 93, 86, b); ex.forEach((e, j) => s.item(e, x + 93, 112 + j * 30, k ? 'run' : 'hot', 126)); L(s, x + 93, 210, 'to go faster:'); s.t(x + 93, 230, fix, 'nm sm'); });
    s.t(200, 270, 'waiting or working? ask this first', 'nm sm');
  } };

DG.epoll = { h: 262, alt: 'One thread per connection compared with one thread for all',
  draw(s) {
    s.t(96, 24, 'A thread each', 'nm'); s.t(304, 24, 'Node', 'nm'); s.wire('M200 10V222', 'dash'); [0, 1, 2, 3, 4].forEach(i => { const x = 24 + i * 36; s.tok('', x, 60, 'idle', 10); s.wire(`M${x} 70V122`); s.box(x - 15, 122, 30, 44, 'T', null, 'pbox warn', { c: 1, r: 7 }); }); L(s, 96, 194, '5 connections,'); L(s, 96, 211, '5 threads that wait');
    [0, 1, 2, 3, 4].forEach(i => { const x = 232 + i * 36; s.tok('', x, 60, i === 3 ? 'ready' : 'idle', 10); s.wire(`M${x} 70L304 98`, i === 3 ? 'ready' : ''); }); s.box(244, 98, 120, 34, 'kernel', null, 'chip', { c: 1, r: 9 }); ar(s, 'M304 132V146', 'ar ready'); s.box(244, 150, 120, 32, '1 thread', null, 'pbox on', { c: 1, r: 9 }); L(s, 304, 204, '"number 4 has data"'); s.t(200, 250, 'one doorbell board instead of five guards', 'nm sm');
  } };

DG.pool = { h: 268, alt: 'Four kinds of work feed one pool with four threads',
  draw(s) {
    [['files', 'files'], ['lock', 'hashes'], ['globe', 'dns.lookup'], ['box', 'gzip']].forEach(([i, t], k) => { const y = 14 + k * 54; s.box(8, y, 122, 42, null, null, 'chan'); s.icon(28, y + 21, i, 20); s.t(46, y + 26, t, 'nm sm', 'start'); s.wire(`M130 ${y + 21}C154 ${y + 21} 146 ${[95, 110, 120, 135][k]} 170 ${[95, 110, 120, 135][k]}`); }); s.box(170, 82, 72, 66, 'queue', 'one line', 'chan', { c: 1 });
    [0, 1, 2, 3].forEach(k => { const y = 14 + k * 54; s.box(300, y, 92, 42, 'thread ' + (k + 1), null, 'mbox', { c: 1 }); s.wire(`M242 ${[95, 110, 120, 135][k]}C272 ${[95, 110, 120, 135][k]} 270 ${y + 21} 300 ${y + 21}`); }); s.t(200, 256, 'one bank hall, four counters', 'nm sm');
  } };

DG.freeze = { h: 214, alt: 'A tractor on a one-lane road with cars stuck behind it',
  draw(s) {
    s.t(12, 28, 'The main thread is a road with one lane', 'nm sm', 'start'); s.box(8, 48, 384, 66, null, null, 'lane', { r: 10 }); over(s, s.wire('M14 108H386', 'dash')); s.item('/report', 316, 80, 'err', 116); ['/ping', '/ping', '/ping', '/ping'].forEach((t, i) => s.item(t, 228 - i * 58, 80, 'ready', 50)); ar(s, 'M340 136H384'); L(s, 332, 140, 'driving direction', 'end');
    L(s, 316, 40, ''); L(s, 140, 170, 'could be done in 2 ms,'); L(s, 140, 187, 'but cannot overtake'); ar(s, 'M140 156V118'); L(s, 316, 170, 'slow, and'); L(s, 316, 187, 'in front of all');
  } };

DG.chunk = { h: 286, alt: 'A cycle: work on 1000 rows, step aside, others run, continue',
  draw(s) {
    [[104, 58, 'wrench', '1000 rows', 'a short piece of work', 'pbox on'], [296, 58, 'inbox', 'step aside', 'setImmediate', 'chan'], [296, 202, 'users', 'others run', 'requests, timers', 'donebox'], [104, 202, 'refresh-cw', 'next lap', 'my turn again', 'pbox']].forEach(([x, y, i, t, b, c]) => s.node(x, y, i, t, b, c, 146, 80)); ar(s, 'M177 58H219'); ar(s, 'M296 98V158'); ar(s, 'M223 202H181'); ar(s, 'M104 162V102'); s.t(200, 126, '100 times', 'big'); L(s, 200, 144, 'for 100,000 rows'); s.t(200, 274, 'a long film with breaks', 'nm sm');
  } };

DG.workers = { h: 266, alt: 'Without a worker the main thread is blocked, with a worker it stays free',
  draw(s) {
    const lane = (y, n) => { s.t(66, y + 22, n, 'nm sm', 'end'); s.box(74, y, 318, 34, null, null, 'lane', { r: 8 }); }, dots = (y, a) => a.forEach(x => s.tok('', x, y + 17, 'done', 8)); s.t(8, 24, 'Without a worker', 'nm', 'start'); lane(36, 'main'); s.bar(132, 41, 200, 24, 'run'); s.t(232, 58, 'fib(40)', 'dark'); dots(36, [88, 110, 350, 370]);
    s.t(8, 106, 'With a worker', 'nm', 'start'); lane(118, 'main'); dots(118, [88, 110, 150, 178, 206, 234, 262, 290, 318, 346, 370]); lane(166, 'worker'); s.bar(140, 171, 200, 24, 'vio'); s.t(240, 188, 'fib(40)', 'dark'); ar(s, 'M130 152V178H138', 'ar'); ar(s, 'M340 183H354V154', 'ar on'); L(s, 200, 224, 'green dots: requests that get an answer'); s.t(200, 252, 'a colleague in the next room', 'nm sm');
  } };

DG.cluster = { h: 246, alt: 'One Node process uses one of four cores, four processes use all',
  draw(s) {
    [['One process', 1, 0], ['Four processes', 4, 200]].forEach(([t, n, x]) => { s.t(x + 100, 26, t, 'nm'); [0, 1, 2, 3].forEach(i => { const cx = x + 56 + (i % 2) * 88, cy = 80 + Math.floor(i / 2) * 78; s.node(cx, cy, 'cpu', i < n ? 'Node' : 'idle', null, i < n ? 'pbox on' : 'ghost', 76, 64); }); }); s.wire('M200 14V204', 'dash'); s.t(200, 234, 'four cores: use one, or use them all', 'nm sm');
  } };

DG.callbacks = { h: 254, alt: 'Parts of a callback call: the question, and what to do on failure or success',
  draw(s) {
    s.box(20, 12, 360, 46, null, null, 'chip'); s.t(200, 41, 'db.user(7, (err, user) => ...)', 'mono'); ar(s, 'M118 58V82'); L(s, 118, 98, 'what I want'); ar(s, 'M246 58V82'); L(s, 250, 98, 'call me back when done'); ar(s, 'M250 106C250 126 104 116 104 138', 'ar warn'); ar(s, 'M250 106C250 126 296 116 296 138', 'ar on'); s.box(20, 142, 168, 62, 'err is set', 'it failed: return here', 'pbox err', { c: 1 }); s.box(212, 142, 168, 62, 'err is null', 'use the user', 'donebox', { c: 1 }); s.t(200, 238, 'leave your number, get a call back', 'nm sm');
  } };

DG.promise = { h: 258, alt: 'A promise goes from pending to fulfilled or to rejected and stays there',
  draw(s) {
    s.node(82, 110, 'clock', 'pending', 'no answer yet', 'pbox warn', 134, 90); s.node(302, 58, 'circle-check', 'fulfilled', 'here is the value', 'donebox', 160, 82); s.node(302, 172, 'circle-x', 'rejected', 'here is the error', 'pbox err', 160, 82); ar(s, 'M149 96L216 66', 'ar on'); ar(s, 'M149 124L216 162', 'ar warn'); L(s, 181, 63, 'works'); L(s, 172, 168, 'fails'); s.t(200, 246, 'one way only, and only once', 'nm sm');
  } };

DG.await = { h: 280, alt: 'An async function is cut in two at the await line',
  draw(s) {
    s.box(8, 12, 214, 84, 'Part one', null, 'pbox on'); s.t(20, 58, 'log("1 start")', 'mono', 'start'); s.t(20, 80, 'db.find(id)', 'mono', 'start'); s.wire('M8 122H60'); s.wire('M170 122H222'); s.t(115, 127, 'await', 'val'); s.box(8, 148, 214, 84, 'Part two', null, 'pbox'); s.t(20, 194, 'log("3 resumed")', 'mono', 'start'); s.t(20, 216, 'return user.name', 'mono', 'start');
    ar(s, 'M260 54H226'); s.t(268, 50, 'runs now', 'nm sm', 'start'); L(s, 268, 67, 'like any function', 'start'); ar(s, 'M260 122H230'); s.t(268, 118, 'the gap', 'nm sm', 'start'); L(s, 268, 135, 'thread is free', 'start'); ar(s, 'M260 190H226'); s.t(268, 186, 'runs later', 'nm sm', 'start'); L(s, 268, 203, 'as a microtask', 'start'); s.t(200, 266, 'a bookmark, not a full stop', 'nm sm');
  } };

DG.parallel = { h: 270, alt: 'A chain of dependent calls and a fan of independent calls',
  draw(s) {
    s.t(100, 24, 'Needs the last answer', 'nm sm'); ['user', 'orders', 'invoice'].forEach((t, i) => { s.box(40, 40 + i * 58, 120, 38, t, null, 'pbox warn', { c: 1 }); if (i) ar(s, `M100 ${20 + i * 58}V${37 + i * 58}`); }); L(s, 100, 218, 'one by one'); s.wire('M200 14V224', 'dash'); s.t(300, 24, 'Independent', 'nm sm'); s.box(250, 40, 100, 34, 'page', null, 'pbox on', { c: 1 }); ['user', 'cart', 'deals'].forEach((t, i) => { const x = 238 + i * 62; ar(s, `M300 74L${x} 112`); s.box(x - 28, 116, 56, 40, t, null, 'donebox', { c: 1, r: 9 }).t.txt.setAttribute('style', 'font-size:13px'); }); L(s, 300, 186, 'start together,'); L(s, 300, 203, 'wait for the slowest'); s.t(200, 256, 'tea needs hot water. Toast does not.', 'nm sm');
  } };

DG.combinators = { h: 286, alt: 'Four questions and the matching Promise function',
  draw(s) {
    [['"I need all of them"', 'all', 'one failure stops it'], ['"Tell me how each one went"', 'allSettled', 'never fails'], ['"Whoever answers first"', 'race', 'even if it is an error'], ['"The first good answer"', 'any', 'fails if all fail']].forEach(([q, f, n], k) => { const y = 10 + k * 62; s.box(8, y, 206, 50, null, null, 'chan'); L(s, 111, y + 30, q); ar(s, `M214 ${y + 25}H238`); s.box(244, y, 148, 50, f, n, ['pbox err', 'donebox', 'pbox warn', 'pbox on'][k], { c: 1 }); }); s.t(200, 276, 'say what you need, then pick', 'nm sm');
  } };

DG.limit = { h: 252, alt: 'Calls in flight with limit one, three and no limit against what the API can take',
  draw(s) {
    s.wire('M16 190H384'); [[70, 1, 'limit 1', 'safe, slow', 'ready'], [200, 3, 'limit 3', 'good', 'done'], [330, 8, 'no limit', 'too much', 'err']].forEach(([x, n, a, b, c]) => { for (let i = 0; i < n; i++) s.item('', x, 176 - i * 19, c, 70).g.firstChild.setAttribute('height', 15); s.t(x, 210, a, 'nm sm'); L(s, x, 226, b); }); over(s, s.wire('M16 90H384', 'dash warn')); L(s, 16, 80, 'what the API can take', 'start'); L(s, 16, 22, 'calls at the same time', 'start');
  } };

DG.foreach = { h: 262, alt: 'forEach returns nothing, map returns promises that you can wait for',
  draw(s) {
    const row = (y, n, c) => { s.box(8, y, 84, 48, n, null, c, { c: 1 }); ar(s, `M92 ${y + 24}H112`); [0, 1, 2].forEach(i => s.tok('P' + (i + 1), 130 + i * 34, y + 24, 'block', 14)); ar(s, `M216 ${y + 24}H238`); }; row(38, 'forEach', 'pbox err'); s.box(242, 38, 150, 48, 'thrown away', 'returns undefined', 'ghost', { c: 1 }); s.t(8, 24, 'You get nothing back', 'nm sm', 'start');
    s.t(8, 126, 'You get the promises back', 'nm sm', 'start'); row(140, 'map', 'pbox on'); s.box(242, 140, 150, 48, 'Promise.all', 'waits for all three', 'donebox', { c: 1 }); s.t(200, 230, 'no receipt, no way to ask', 'nm sm'); L(s, 200, 250, 'P1, P2, P3: one promise for each call');
  } };

DG.errors = { h: 288, alt: 'A failed promise: awaited inside try means caught, otherwise the process ends',
  draw(s) {
    s.box(118, 8, 164, 42, 'a promise fails', null, 'pbox err', { c: 1 }); ar(s, 'M200 50V68'); s.box(92, 72, 216, 50, 'Is someone waiting?', 'await in try, or .catch', 'pbox', { c: 1 }); ar(s, 'M140 122C140 144 98 136 98 158', 'ar on'); ar(s, 'M260 122C260 144 302 136 302 158', 'ar warn'); L(s, 92, 144, 'yes', 'end'); L(s, 310, 144, 'no', 'start');
    s.box(8, 162, 180, 54, 'catch runs', 'you decide what happens', 'donebox', { c: 1 }); s.box(212, 162, 180, 54, 'unhandledRejection', 'the process ends', 'pbox err', { c: 1 }).t.txt.setAttribute('style', 'font-size:13.5px'); s.t(200, 252, 'a safety net must still be there', 'nm sm'); L(s, 200, 272, 'when you fall');
  } };

DG.lostupdate = { h: 244, alt: 'Timelines of two requests; the second reads inside the gap of the first',
  draw(s) {
    const lane = (y, n) => { s.t(12, y + 26, n, 'nm', 'start'); s.box(36, y, 356, 40, null, null, 'lane', { r: 9 }); }; lane(52, 'A'); lane(112, 'B'); s.item('read 100', 82, 72, 'ready', 80); s.item('write 70', 254, 72, 'hot', 80); s.item('read 100', 168, 132, 'ready', 80); s.item('write 50', 340, 132, 'hot', 80); over(s, s.wire('M124 42V34H212V42', 'warn')); s.t(168, 24, 'the gap: await', 'nm sm'); ar(s, 'M36 176H390'); L(s, 40, 194, 'time', 'start'); s.t(200, 230, 'B looks before A has written', 'nm sm');
  } };

DG.emitter = { h: 240, alt: 'What people expect from emit and what really happens',
  draw(s) {
    const strip = (y, a, c) => { let x = 8; a.forEach(([t, w, k]) => { s.box(x, y, w - 4, 38, t, null, k, { c: 1, r: 8 }).t.txt.setAttribute('style', 'font-size:12.5px'); x += w; }); }; s.t(8, 24, 'What many expect', 'nm sm', 'start'); strip(36, [['before', 90, 'pbox on'], ['after', 90, 'pbox on'], ['email', 90, 'ghost'], ['stock', 90, 'ghost']]); L(s, 278, 92, 'some time later');
    s.t(8, 124, 'What really happens', 'nm sm', 'start'); strip(136, [['before', 90, 'pbox on'], ['email', 90, 'pbox'], ['stock', 90, 'pbox'], ['after', 90, 'pbox on']]); L(s, 188, 192, 'inside emit(), one after the other'); s.t(200, 228, 'a roll call, not a letter', 'nm sm');
  } };

DG.streams = { h: 262, alt: 'Memory needed by readFile grows with the file, memory for a stream stays flat',
  draw(s) {
    s.wire('M20 196H384'); L(s, 20, 22, 'memory needed', 'start'); [['10 MB', 14, 84], ['100 MB', 60, 200], ['1 GB', 150, 316]].forEach(([t, h, x]) => { s.col(x - 20, 196, 34, h, 'hot'); s.col(x + 20, 196, 34, 5, 'run'); L(s, x, 216, t); }); s.t(296, 38, 'readFile', 'nm sm'); s.t(352, 182, 'stream', 'nm sm', 'start').v.x = 340; L(s, 200, 234, 'size of the file'); s.t(200, 254, 'a pipe instead of a tank', 'nm sm');
  } };

DG.backpressure = { h: 238, alt: 'Data flows from source to destination while signals flow back',
  draw(s) {
    s.node(56, 96, 'hard-drive', 'reader', 'fast', 'pbox on', 92, 76); s.box(150, 58, 100, 76, 'buffer', 'waiting data', 'chan', { c: 1 }); s.node(344, 96, 'smartphone', 'writer', 'slow', 'pbox warn', 92, 76); ar(s, 'M102 96H146', 'ar on'); ar(s, 'M250 96H294', 'ar on'); L(s, 124, 46, 'data'); L(s, 274, 46, 'data'); ar(s, 'M190 134C190 176 56 176 56 138', 'ar warn'); s.t(122, 186, 'false: "stop"', 'mono'); ar(s, 'M344 134C344 176 214 176 214 138', 'ar'); s.t(286, 186, 'finished: "more"', 'mono'); s.t(200, 226, 'data goes right, the brake signal goes left', 'nm sm');
  } };

DG.leak = { h: 270, alt: 'Four things that keep an old object alive',
  draw(s) {
    s.node(200, 128, 'box', 'old object', 'nobody needs it', 'pbox err', 124, 78); [[72, 44, 'database', 'global Map', 'never cleared'], [328, 44, 'bell', 'listener', 'never removed'], [72, 212, 'timer', 'interval', 'never stopped'], [328, 212, 'link', 'closure', 'holds the variable']].forEach(([x, y, i, t, b], k) => { s.box(x - 64, y - 25, 128, 50, t, b, 'mbox', { c: 1 }); ar(s, `M${x < 200 ? 118 : 282} ${y < 128 ? 70 : 186}L${x < 200 ? 136 : 264} ${y < 128 ? 86 : 171}`, 'ar warn'); }); s.t(200, 260, 'one hand', 'nm sm').v.y = 226; s.t(200, 244, 'is enough', 'nm sm');
  } };

DG.shutdown = { h: 236, alt: 'Four steps of closing a shop, matched with server steps',
  draw(s) {
    [['lock', 'close door', 'server', '.close()'], ['users', 'serve rest', 'finish open', 'requests'], ['database', 'cash desk', 'db.end()', ''], ['circle-check', 'lights off', 'exit(0)', '']].forEach(([i, t, a, b], k) => { const x = 52 + k * 99; s.node(x, 66, i, t, null, k === 3 ? 'donebox' : 'pbox', 88, 80); if (k < 3) ar(s, `M${x + 44} 66H${x + 53}`); s.t(x, 138, a, 'mono').txt.setAttribute('style', 'font-size:12.5px'); s.t(x, 156, b, 'mono').txt.setAttribute('style', 'font-size:12.5px'); }); s.t(200, 196, 'the shop closes at 10', 'nm sm'); L(s, 200, 216, 'whoever is inside may still pay');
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
