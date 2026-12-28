{
const GUIDE = {"key":"guide-lld-logger"};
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
  h: 384, alt: 'Log entries pass a level check and go to a console and a file',
  params: [{ k: 'level', label: 'Level of the logger', opts: ['debug', 'info', 'error'], def: 'info' }, { k: 'file', label: 'The file takes', opts: ['all', 'errors'], def: 'errors' }],
  build(s) {
    const LV = { debug: 0, info: 1, warn: 2, error: 3 }, E = [['debug', 'cache hit'], ['info', 'paid'], ['debug', 'retry in 5'], ['warn', 'slow bank'], ['error', 'mail failed'], ['info', 'bye']], min = LV[s.p.level], y = i => 66 + i * 46, col = ['idle', 'ready', 'hot', 'err'], it = E.map(([l], i) => s.item(l, 42, y(i), col[LV[l]], 62)); s.t(8, 28, 'the program', 'nm sm', 'start');
    const lg = s.node(152, 180, 'filter', 'logger', 'from ' + s.p.level, 'pbox on', 96, 84), A = [['console', 'text', 36, 0], ['file', 'JSON', 206, s.p.file === 'all' ? 0 : 3]].map(([n, f, t, m]) => ({ b: s.box(226, t, 166, 156, n, null, 'chan'), f: s.t(382, t + 23, f, 'lb', 'end'), top: t, m, n: 0 })), no = s.t(152, 262, '', 'lb'), foot = s.t(110, 368, '', 'nm sm'); let skip = 0;
    const go = (i, t) => { const [l, m] = E[i], v = LV[l]; s.mv(it[i], 152, 118, .4, t); if (v < min) { s.fade(it[i], 0, .25, t + .5); s.txt(no, `${++skip} skipped`, t + .5); } else { s.fade(it[i], 0, .2, t + .7); A.forEach(a => { if (v < a.m) return; const o = s.t(238, a.top + 48 + a.n++ * 20, a.top < 100 ? `${l.toUpperCase()} ${m}` : `{"level":"${l}"…`, 'mono', 'start'); s.hide(o); s.show(o, t + .75, .15); }); } };
    s.step('Six messages from a program. Each one has a level: how important it is.', null, () => { it.forEach((o, i) => s.pop(o, i * .08)); s.w(.8); });
    s.step(`The logger is set to “${s.p.level}”. Everything below that is stopped right here, before any work is done.`, null, () => { [0, 1, 2].forEach((i, k) => go(i, k * .9)); s.w(2.9); });
    s.step('What passes goes to every output. Each output has its own format and may have a level of its own.', null, () => { [3, 4, 5].forEach((i, k) => go(i, k * .9)); s.w(2.9); });
    s.step(`${skip} of 6 were skipped. The console shows ${A[0].n}, the file has ${A[1].n}. Change the level and look again.`, null, () => { s.txt(foot, `console ${A[0].n}, file ${A[1].n}`); s.pop(foot); s.w(.6); });
  }
};

SC.model = {
  h: 372, alt: 'An entry goes from the logger through handlers to the outputs',
  build(s) {
    const lg = s.box(8, 40, 104, 60, 'Logger', 'level, fields', 'pbox', { c: 1 }), hd = s.box(148, 40, 104, 60, 'Hide', 'no secrets', 'mbox', { c: 1 }), fo = s.box(288, 40, 104, 60, 'Fanout', 'to all', 'mbox', { c: 1 }), w0 = s.arrow('M114 70H284'), w1 = s.arrow('M114 70H144'), w2 = s.arrow('M254 70H284'), O = [['Output', 'Text → console', 50], ['Output', 'JSON → file', 232]].map(([a, b, x]) => s.box(x, 176, 148, 60, a, b, 'chan', { c: 1 })), wa = s.arrow('M310 102L160 172'), wb = s.arrow('M340 102L312 172'), foot = s.t(200, 352, '', 'big'), sub = s.t(200, 286, '', 'mono'), e = s.item('entry', 60, 126, 'run', 58); s.hide([hd, w1, w2, e]);
    s.step('A program calls the logger. The rest is a chain of small parts, and each one does a single thing.', null, () => { [lg, fo, ...O].forEach((q, i) => s.pop(q, i * .15)); s.w(.9); });
    s.step('The logger builds an entry: time, level, text and fields. It is data, not a finished line.', 'type Entry struct', () => { s.fade(e, 1, .2); s.pop(e, .2); s.cls(lg, 'pbox on'); s.txt(sub, 'INFO  paid  order=42', .3); s.w(.9); });
    s.step('Fanout gives the entry to all outputs. If one of them fails, the other still gets it.', 'type Handler interface', () => { s.cls(lg, 'pbox'); s.mv(e, 340, 126, .6); s.cls(fo, 'mbox on', .5); s.w(1); });
    s.step('Only an output knows a format. The console gets text for people, the file gets JSON for machines.', null, () => { s.fade(e, 0, .2, .1); s.cls(fo, 'mbox'); O.forEach((o, i) => { s.cls(o, 'chan on', .4 + i * .2); s.pop(o, .5 + i * .2); }); s.txt(sub, 'one entry, two different lines', .5); s.w(1.2); });
    s.step('New wish: no card numbers in the log. A new part goes between two others. It has the same method, so nobody notices.', 'Handle(Entry) error', () => { s.cls(O, 'chan'); s.fade(w0, 0, .2); s.show([hd, w1, w2], .2); s.pop(hd, .5); s.txt(sub, 'card=4111…  →  card=***', .6); s.txt(foot, 'same shape, so any order works', .7); s.w(1.2); });
  }
};

SC.level = {
  h: 336, alt: 'Checking the level first avoids the work for messages that nobody wants',
  build(s) {
    const lab = s.t(8, 28, '', 'nm', 'start'), P = [['check', 'on?'], ['build', 'entry, line'], ['write', 'to the disk']].map(([a, b], i) => s.box(8 + i * 131, 96, 122, 58, a, b, 'pbox', { c: 1 })), e = s.item('debug', 69, 70, 'ready', 62), bar = s.bar(20, 206, 0, 18, 'hot', 360), val = s.t(380, 248, '', 'val', 'end'), l = s.t(20, 248, '', 'lb', 'start'), foot = s.t(200, 316, '', 'big'); s.arrow('M131 125H137'); s.arrow('M262 125H268');
    s.step('Debug messages are switched off in production. But the program still calls the logger thousands of times per second.', null, () => { s.pop(e); s.w(.6); });
    s.step('Naive: build the whole line and look at the level just before writing. The line is thrown away, but the work was done.', null, () => { s.txt(lab, 'check last'); s.mv(e, 200, 70, .4, .2); s.cls(P[1], 'pbox warn', .5); s.mv(e, 331, 70, .4, 1); s.fade(e, 0, .2, 1.5); s.txt(l, 'work for a line that nobody sees', 1); s.txt(foot, 'busy with nothing', 1.5); s.w(1.9); });
    s.step('Better: the check is the first line of the function. One comparison, and out.', 'level < Level(l.shared.level.Load())', () => { s.mv(e, 69, 70, .05); s.cls(P[1], 'pbox'); s.txt(l, ''); s.txt(foot, ''); s.txt(lab, 'check first'); s.fade(e, 1, .2, .2); s.cls(P[0], 'pbox ok', .4); s.fade(e, 0, .2, .8); s.txt(foot, 'the cheap way out comes first', .8); s.w(1.2); });
    s.step('Measured: a message that is off costs 1.5 nanoseconds. One that is formatted and written to a file costs about 930.', null, () => { s.wd(bar, 2, .2, .2); s.txt(l, 'switched off', .2); s.txt(val, '1.5 ns', .3); s.wd(bar, 340, .8, 1.3); s.txt(l, 'written to a file', 1.3); s.txt(val, '930 ns', 1.8); s.txt(foot, '600 times cheaper', 2); s.w(2.4); });
    s.step('The level is an atomic number that all children share. So you can switch to debug during an incident, without a restart.', 'l.shared.level.Store', () => { s.cls(P[0], 'pbox on'); s.pop(P[0]); s.fade(e, 1, .2, .3); s.mv(e, 331, 70, .7, .6); s.cls(e, 'done', 1.3); s.wd(bar, 0, .2); s.txt(l, 'SetLevel(Debug)'); s.txt(val, ''); s.txt(foot, 'change it while running', .3); s.w(1.6); });
  }
};

SC.child = {
  h: 352, alt: 'With append two child loggers write into the same memory, with a copy they do not',
  build(s) {
    const lab = s.t(8, 28, '', 'nm', 'start'), x = i => 92 + i * 72, par = s.slots(x(0), 96, 4, 72, 66, 34), F = ['req=9', 'user=7'].map((t, i) => s.item(t, x(i), 96, 'ready', 62)), A = s.item('do=pay', x(2), 96, 'run', 62), B = s.item('do=mail', x(2), 96, 'vio', 62), pt = s.t(8, 60, 'memory of the parent, room for 4', 'lb', 'start'), ca = s.box(8, 170, 186, 76, 'child a', '', 'pbox'), cb = s.box(206, 170, 186, 76, 'child b', '', 'pbox'), foot = s.t(200, 330, '', 'big'), sub = s.t(200, 286, '', 'mono'); s.hide([A, B]);
    s.step('Every message of a request should carry its ID. A child logger remembers these fields, so nobody has to type them again.', null, () => { s.pop(F); s.w(.7); });
    s.step('Two parts of the request make children of their own. With `append`, child a puts its field into the free place behind the others.', null, () => { s.txt(lab, 'with append'); s.fade(A, 1, .2, .2); s.pop(A, .3); s.cls(ca, 'pbox on', .3); s.txt(ca.s, 'req=9 user=7 do=pay', .4); s.w(.9); });
    s.step('Child b does the same. It starts from the same parent, so it uses the same place, and overwrites the field of a.', null, () => { s.fade(A, 0, .15, .3); s.fade(B, 1, .15, .3); s.pop(B, .4); s.txt(cb.s, 'req=9 user=7 do=mail', .4); s.txt(ca.s, 'req=9 user=7 do=mail', .7); s.cls(ca, 'pbox err', .7); s.shake(ca, .8); s.txt(foot, 'a now says something wrong', .8); s.w(1.3); });
    s.step('A copy solves it. `slices.Concat` always makes new memory, so each child has its own.', 'slices.Concat(l.fields, fields)', () => { s.txt(lab, 'with a copy'); s.fade(B, 0, .2); s.txt(foot, ''); s.cls(ca, 'pbox ok', .3); s.cls(cb, 'pbox ok', .3); s.txt(ca.s, 'req=9 user=7 do=pay', .3); s.txt(foot, 'each child has its own fields', .4); s.w(.9); });
    s.step('Children are cheap: a small struct and a copy of a few fields. All of them share the same outputs and the same level.', '&Logger{l.shared', () => { s.pop([ca, cb]); s.txt(sub, 'log.With(…).With(…)', .1); s.w(.7); });
  }
};

SC.line = {
  h: 352, alt: 'Lines of two goroutines get mixed without a lock',
  build(s) {
    const P = ['goroutine 1', 'goroutine 2'].map((n, i) => s.box(8, 36 + i * 70, 116, 54, n, i ? 'login asha' : 'paid order 42', 'mbox', { c: 1 })), f = s.box(196, 36, 196, 124, 'app.log', null, 'chan'), L = [0, 1, 2].map(i => s.t(208, 88 + i * 24, '', 'mono', 'start')), lk = s.item('lock', 160, 98, 'run', 44), foot = s.t(200, 332, '', 'big'), sub = s.t(200, 214, '', 'mono'), sub2 = s.t(200, 240, '', 'mono'); s.hide(lk);
    s.step('Two goroutines want to write a line at the same moment.', null, () => { P.forEach((p, i) => s.pop(p, i * .2)); s.w(.7); });
    s.step('If a line is written in small pieces, the pieces mix. Nobody can read this, and no program can either.', null, () => { s.txt(L[0], 'paid login', .3); s.txt(L[1], 'asha order', .7); s.txt(L[2], '42', 1.1); s.cls(f, 'chan err', 1.1); s.txt(foot, 'two lines, no sense', 1.1); s.w(1.5); });
    s.step('So first build the complete line. Then take the lock and write it with a single call.', ['line := o.Format(e)', 'o.w.Write(line)'], () => { L.forEach(l => s.txt(l, '')); s.cls(f, 'chan'); s.txt(foot, ''); s.show(lk, .1); s.cls(P[0], 'mbox on', .3); s.mv(lk, 160, 63, .3, .2); s.txt(L[0], 'paid order 42', .7); s.mv(lk, 160, 133, .3, 1); s.cls(P[0], 'mbox', 1); s.cls(P[1], 'mbox on', 1.1); s.txt(L[1], 'login asha', 1.5); s.txt(foot, 'whole lines, one after the other', 1.6); s.w(2); });
    s.step('The formatting is the slow part, and it happens outside the lock. Under the lock there is only the write.', 'o.mu.Lock()', () => { s.cls(P[1], 'mbox'); s.pop(lk); s.txt(foot, 'format in parallel, write in turn'); s.w(.7); });
    s.step('One more trap. A user types a line break into his name. Without care, he can put a false line into your log.', 'strconv.Quote(s)', () => { s.fade(lk, 0, .2); s.txt(sub, 'name: asha\\nINFO all fine', .2); s.txt(L[2], '"asha\\nINFO al…', .9); s.pop(L[2], .9); s.txt(foot, 'quoted: one entry stays one line', .9); s.w(1.3); });
  }
};

SC.async = {
  h: 372, alt: 'With a queue the request does not wait for the disk',
  build(s) {
    const lab = s.t(8, 28, '', 'nm', 'start'), y = [84, 144, 204], N = ['request', 'queue', 'disk'], nm = N.map((n, i) => s.t(8, y[i] + 5, n, 'nm sm', 'start')); y.forEach(v => s.wire(`M76 ${v}H392`)); const work = [0, 1, 2].map(i => s.bar(80, y[0] - 9, 0, 18, 'run')), wr = [0, 1, 2].map(i => s.bar(80, y[2] - 9, 0, 18, 'hot')), q = [0, 1, 2].map(i => s.item(i + 1, 100, y[1], 'ready', 26)), end = s.t(392, 262, '', 'mono', 'end'), foot = s.t(200, 352, '', 'big'), W = [40, 40, 40], D = 60; s.hide(q);
    s.step('A request writes three log lines. The disk is busy today, so each write takes longer than the work itself.', null, () => { s.txt(lab, 'write at once'); s.w(.5); });
    s.step('Written at once, the request stands still during each write. The customer waits for our diary.', null, () => { let x = 80, t = .1; for (let i = 0; i < 3; i++) { s.mv(work[i], x, null, .01, 0); s.mv(wr[i], x + 40, null, .01, 0); x += 100; } [0, 1, 2].forEach(i => { s.wd(work[i], W[i], .3, t); s.wd(wr[i], D, .45, t + .3); t += .75; }); s.txt(end, '3 × (40 + 60) = 300', t); s.txt(foot, 'most of the time is waiting', t); s.w(t + .3); });
    s.step('Now with a queue. The request puts the entry in and goes on. One goroutine takes the entries out and writes them.', ['queue   chan Entry', 'range a.queue'], () => { s.txt(lab, 'with a queue'); s.txt(end, ''); s.txt(foot, ''); [...work, ...wr].forEach(b => s.wd(b, 0, .1)); [0, 1, 2].forEach(i => { s.mv(work[i], 80 + i * 42, null, .01, .2); s.mv(wr[i], 122 + i * 62, null, .01, .2); s.wd(work[i], 40, .25, .3 + i * .27); s.fade(q[i], 1, .1, .55 + i * .27); s.mv(q[i], 122 + i * 42, null, .01, .5); s.wd(wr[i], D, .4, .6 + i * .45); s.fade(q[i], 0, .1, .6 + i * .45); }); s.cls(work, 'done', 1.2); s.txt(end, '3 × 40 = 120', 1.2); s.txt(foot, 'the disk works in the background', 1.7); s.w(2.1); });
    s.step('One worker and one queue: the entries stay in order. Two workers would be faster but could swap lines.', null, () => { s.pop(wr); s.txt(foot, 'one worker keeps the order'); s.w(.7); });
    s.step('The price: when the program ends, the queue may still be full. `Close` waits until everything is written. After a hard crash, the rest is lost.', ['close(a.queue)', '<-a.done'], () => { s.show(q, .1); q.forEach((o, i) => s.mv(o, 250 + i * 34, null, .1, 0)); s.cls(q, 'hot', .3); s.txt(foot, 'Close is the last line of main', .4); s.txt(end, '', 0); s.w(.9); });
  }
};

SC.full = {
  h: 362, alt: 'When the queue is full the logger waits or drops, and says how much is missing',
  build(s) {
    const lab = s.t(8, 28, '', 'nm', 'start'), X = i => 124 + i * 38, qb = s.box(100, 70, 200, 60, null, null, 'chan'), Q = [0, 1, 2, 3, 4].map(i => s.item('i', X(i), 100, 'ready', 30)), wk = s.node(352, 100, 'hard-drive', 'disk', 'stuck', 'chip err', 78, 84), rq = s.node(48, 100, 'server', 'app', 'works', 'pbox', 78, 84), nw = s.item('info', 48, 178, 'run', 48), er = s.item('error', 48, 178, 'err', 56), rep = s.item('7 dropped', 200, 210, 'hot', 100), foot = s.t(200, 342, '', 'big'), cnt = s.t(200, 178, '', 'mono'); s.hide([nw, er, rep]); s.t(200, 56, 'queue with 5 places', 'lb');
    s.step('The disk hangs. The queue is full after a moment. What should the next entry do? This question always comes.', null, () => { Q.forEach((o, i) => s.pop(o, i * .1)); s.shake(wk, .5); s.w(.9); });
    s.step('Answer one: wait. No entry is lost. But now the whole program stands still, because of its log.', 'a.queue <- e', () => { s.txt(lab, 'wait'); s.show(nw); s.cls(rq, 'pbox err', .4); s.txt(rq.s, 'waits', .4); s.txt(foot, 'complete, but dangerous', .5); s.w(.9); });
    s.step('Answer two: drop. The program goes on, and we count what is missing.', 'a.dropped.Add(1)', () => { s.txt(lab, 'drop'); s.cls(rq, 'pbox ok'); s.txt(rq.s, 'goes on'); s.fade(nw, 0, .3, .2); s.count(cnt, 0, 7, .8, .3, v => `dropped: ${Math.round(v)}`); s.txt(foot, 'fast, with a gap', .4); s.w(1.3); });
    s.step('A good mixture: info may be dropped, errors wait. Errors are rare, and you need them most when things go wrong.', 'e.Level < Error', () => { s.txt(lab, 'drop info, wait for errors'); s.show(er, .1); s.pop(er, .3); s.txt(foot, 'keep what matters', .3); s.w(.8); });
    s.step('The disk works again. First comes one honest line: 7 entries are missing. Then the rest.', '"log entries dropped"', () => { s.cls(wk, 'chip ok'); s.txt(wk.s, 'works'); s.show(rep, .2); s.pop(rep, .3); s.mv(rep, 340, 178, .5, .7); Q.forEach((o, i) => { s.mv(o, 352, 178, .3, 1.2 + i * .15); s.fade(o, 0, .1, 1.5 + i * .15); }); s.mv(er, 142, 100, .4, 1.6); s.txt(cnt, 'dropped: 0', 1); s.txt(foot, 'a gap that is written down', .9); s.w(2.4); });
  }
};

SC.rotate = {
  h: 360, alt: 'A full file is renamed, older ones move on, and the oldest is deleted',
  build(s) {
    const y = i => 62 + i * 58, N = ['app.log', 'app.log.1', 'app.log.2'], row = N.map((n, i) => { s.t(8, y(i) + 5, n, 'mono', 'start'); return s.slots(204, y(i), 1, 0, 200, 38); }), mk = (t, i, w, c) => { const b = s.box(104, y(i) - 19, 200, 38, null, null, 'lane'), f = s.bar(110, y(i) - 12, w, 24, c), tx = s.t(350, y(i) + 5, t, 'nm sm'); return { b, f, tx, all: [b, f, tx] }; };
    const c = mk('monday', 2, 188, 'idle'), b = mk('tuesday', 1, 188, 'ready'), a = mk('wednesday', 0, 150, 'run'), n = mk('thursday', 0, 0, 'run'), foot = s.t(200, 340, '', 'big'), say = s.t(200, 260, '', 'mono'); s.hide(n.all); const down = (o, i, at) => { s.mv(o.b, 204, y(i), .5, at); s.mv(o.f, 110, y(i) - 12, .5, at); s.mv(o.tx, 350, y(i) + 5, .5, at); };
    s.step('A log grows for ever, and one night the disk is full. So a file gets a limit, and only a few old ones are kept.', null, () => { s.pop([a.b, b.b, c.b]); s.w(.7); });
    s.step('Before each line, look at the size. This line does not fit any more.', '> l.max', () => { s.wd(a.f, 188, .6, .1); s.cls(a.f, 'hot', .7); s.txt(say, 'size + line > max', .7); s.txt(foot, 'time for a new file', .7); s.w(1.1); });
    s.step('Start with the oldest, otherwise one would overwrite the next. Number 2 disappears, and number 1 takes its place.', 'i := l.keep - 1', () => { s.fade(c.all, 0, .3, .1); down(b, 2, .5); s.txt(say, '.1 → .2', .5); s.txt(foot, 'the oldest first', .3); s.w(1.2); });
    s.step('The full file becomes number 1. It is only a new name, so nothing is copied, however large it is.', 'os.Rename(l.path, l.old(1))', () => { down(a, 1, .1); s.cls(a.f, 'ready', .6); s.txt(say, 'app.log → .1', .1); s.txt(foot, 'renaming takes no time', .3); s.w(.9); });
    s.step('Then a new, empty file is opened, and the line is written. If opening fails, we go on in the old file: too long is better than lost.', 'l.open() == nil', () => { s.show(n.all, .1); s.pop(n.b, .3); s.wd(n.f, 24, .3, .5); s.txt(say, 'open app.log', .1); s.txt(foot, 'three files at most', .6); s.w(1.1); });
  }
};

DG.bigpicture = { h: 420, alt: 'The 45 minutes of the interview: ask, model, write, extend, close',
  draw(s) {
    s.wire('M40 34V392', 'pipe'); [['0', 'Ask', 'levels, outputs, how much, may it lose?', 'message-square', ''], ['5', 'Model', 'logger, entry, handler, output', 'boxes', ''], ['13', 'Write', 'level check, fields, whole lines', 'code', ' on'], ['28', 'Extend', 'background, full queue, file size', 'layers', ''], ['42', 'Close', 'say what you would do next', 'circle-check', '']].forEach(([m, a, b, i, c], k) => { const y = 44 + k * 82; s.tok(m, 40, y, k === 2 ? 'run' : 'ready', 20); s.box(80, y - 30, 312, 60, null, null, 'pbox' + c); s.icon(108, y, i, 24); s.t(136, y - 4, a, 'nm', 'start'); s.t(136, y + 15, b, 'lb', 'start'); });
  } };

DG.model = { h: 246, alt: 'Everything that takes an entry has the same method and can be combined',
  draw(s) {
    s.box(130, 10, 140, 50, 'Handler', 'Handle(Entry)', 'pbox on', { c: 1 }); [['Output', 'writes', 'chan'], ['Fanout', 'to several', 'mbox'], ['Hide', 'changes', 'mbox'], ['Async', 'later', 'mbox']].forEach(([a, b, c], i) => { const x = 8 + i * 98; s.box(x, 112, 90, 56, a, b, c, { c: 1 }); s.wire(`M200 62L${x + 45} 110`); }); s.t(200, 202, 'the last one writes, the others pass on', 'nm sm'); s.t(200, 226, 'each part can be tested alone', 'lb');
  } };

DG.level = { h: 240, alt: 'What each level means and who should act',
  draw(s) {
    [['DEBUG', 'for the developer, normally off', 'idle'], ['INFO', 'something normal happened', 'ready'], ['WARN', 'strange, but it still works', 'hot'], ['ERROR', 'something failed, look at it', 'err']].forEach(([a, b, c], i) => { const y = 30 + i * 44; s.item(a, 56, y, c, 84); s.t(116, y + 5, b, 'nm sm', 'start'); }); s.t(200, 204, 'levels have an order, so they are numbers', 'nm sm'); s.t(200, 226, '“from WARN” means WARN and ERROR', 'lb');
  } };

DG.child = { h: 244, alt: 'Each child adds fields to those of its parent',
  draw(s) {
    [['log', '', 200, 14, 'pbox', 120], ['request 9', 'req=9', 200, 84, 'pbox', 120], ['payment', 'req=9 do=pay', 100, 154, 'pbox ok', 170], ['mail', 'req=9 do=mail', 300, 154, 'pbox ok', 170]].forEach(([a, b, x, y, c, w]) => s.box(x - w / 2, y, w, 48, a, b || 'no fields', c, { c: 1 })); s.arrow('M200 64V80'); s.arrow('M180 134L110 150'); s.arrow('M220 134L290 150'); s.t(200, 230, 'say it once, and every line has it', 'nm sm');
  } };

DG.line = { h: 232, alt: 'What happens under the lock and what does not',
  draw(s) {
    s.t(8, 26, 'everything under the lock', 'nm sm', 'start'); [0, 1].forEach(i => { s.bar(8 + i * 192, 40, 130, 22, 'hot'); s.bar(140 + i * 192, 40, 52, 22, 'err'); }); s.t(8, 84, '1 formats and writes, then 2', 'lb', 'start'); s.t(8, 122, 'only the write under the lock', 'nm sm', 'start'); [0, 1].forEach(i => { s.bar(8, 136 + i * 28, 130, 22, 'ready'); s.bar(140 + i * 54, 136 + i * 28, 52, 22, 'err'); }); s.t(256, 156, 'both format at once', 'lb', 'start'); s.t(200, 216, 'make the locked part short', 'nm sm');
  } };

DG.async = { h: 236, alt: 'Cost of one log call: switched off, with a queue, and directly to a file',
  draw(s) {
    s.t(8, 26, 'one call, measured', 'nm sm', 'start'); [['switched off', 1.5, 'done'], ['into the queue', 200, 'run'], ['directly to a file', 930, 'hot']].forEach(([t, v, c], i) => { const y = 48 + i * 46; s.t(8, y + 15, t, 'lb', 'start'); s.bar(122, y, Math.max(6, v * .205), 20, c, 194); s.t(392, y + 15, v + ' ns', 'mono', 'end'); }); s.t(200, 204, 'the difference grows when the disk is slow', 'nm sm'); s.t(200, 226, 'small cloud machine, two processors', 'lb');
  } };

DG.full = { h: 246, alt: 'Waiting against dropping when the queue is full',
  draw(s) {
    [['wait', ['nothing is lost', 'the program can stop', 'good for: payments,', 'audit logs'], 'pbox', 100], ['drop and count', ['there are gaps', 'the program goes on', 'good for: web servers,', 'debug messages'], 'pbox on', 300]].forEach(([t, L, c, x]) => { s.t(x, 26, t, 'nm sm'); s.box(x - 94, 40, 188, 128, null, null, c); L.forEach((l, i) => s.t(x, 68 + i * 26, l, 'lb')); }); s.t(200, 202, 'ask: is this log a diary', 'nm sm'); s.t(200, 222, 'or a legal document?', 'nm sm');
  } };

DG.rotate = { h: 232, alt: 'How much disk space the files can use at most',
  draw(s) {
    [['app.log', 'in use', 'run', 160], ['app.log.1', 'full', 'ready', 240], ['app.log.2', 'full', 'ready', 240]].forEach(([a, b, c, w], i) => { const y = 14 + i * 44; s.t(8, y + 18, a, 'mono', 'start'); s.bar(100, y, w, 28, c, 240); s.t(352, y + 18, b, 'lb', 'start'); }); s.t(200, 176, 'max 100 MB, keep 2: never more than 300 MB', 'nm sm'); s.t(200, 200, 'a limit that you can calculate', 'nm sm'); s.t(200, 222, 'some tools change the file every day instead', 'lb');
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
