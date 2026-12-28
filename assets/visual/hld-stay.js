{
const GUIDE = {"key":"guide-hld-booking"};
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

const NX = [58, 153, 247, 342], ND = ['Fri', 'Sat', 'Sun', 'Mon'];
SC.play = {
  h: 392, alt: 'Four nights with one room each. Guests hold nights, pay, or lose them again',
  params: [{ k: 'x', label: 'What happens?', opts: ['all goes well', 'two want Saturday', 'nobody pays', 'the hotel says no'], def: 'all goes well' }],
  build(s) {
    const x = s.p.x, N = NX.map((c, i) => s.box(c - 42, 30, 84, 92, ND[i], null, 'chan', { c: 1 })), L = NX.map(c => s.t(c, 98, 'free', 'nm sm')), A = s.node(74, 196, 'user', 'Asha', null, 'pbox', 88, 66), B = s.node(326, 196, 'user', 'Ravi', null, 'pbox', 88, 66), ta = s.t(74, 252, '', 'lb'), tb = s.t(326, 252, '', 'lb'), M = s.node(200, 196, 'credit-card', 'payment', null, 'mbox', 92, 66), msg = s.t(200, 298, '', 'nm sm'), foot = s.t(200, 366, '', 'big');
    s.hide(M); const set = (I, k, t, at) => I.forEach((i, j) => { s.cls(N[i], k, at + j * .12); s.txt(L[i], t, at + j * .12); s.pop(L[i], at + j * .12); });
    s.step('One room, four nights. A booking is not “the room”. It is the room on certain nights.', null, () => { N.forEach((n, i) => s.pop(n, i * .1)); s.w(.8); });
    s.step('Asha wants Friday to Sunday. That is two nights: Friday and Saturday. Both are free, so both are held for ten minutes.', null, () => { s.cls(A, 'pbox on', .1); GO(s, A, N[0], '1', 'val', .5, .2); GO(s, A, N[1], '2', 'val', .5, .3); set([0, 1], 'parkbox', 'held', .8); s.txt(ta, 'pay before 12:10', 1); s.w(1.4); });
    if (x === 'two want Saturday') {
      s.step('At the same moment, Ravi wants Saturday to Monday. Sunday is free. Saturday is not.', null, () => { s.cls(B, 'pbox on', .1); GO(s, B, N[1], '1', 'err', .5, .2); GO(s, B, N[2], '2', 'val', .5, .3); s.shake(N[1], .8); s.w(1.4); });
      s.step('Two nights or nothing. He does not get Sunday alone. He reads “sold out” and sees other dates, before he has paid anything.', null, () => { s.cls(B, 'pbox err', .1); s.txt(tb, 'sold out', .1); s.pop(N[2], .4); s.txt(msg, 'Sunday stays free', .5); s.txt(foot, 'all nights, or none', .7); s.w(1.1); }); return;
    }
    if (x === 'nobody pays') {
      s.step('Asha closes the app. Ten minutes pass. She has not pressed “pay”.', null, () => { s.cls(A, 'chip', .3); s.txt(ta, '12:10, time is over', .4); s.w(.9); });
      s.step('A small job finds the old hold and gives both nights back. Now Ravi can have Saturday and Sunday.', null, () => { set([0, 1], 'chan', 'free', .1); s.cls(B, 'pbox on', .8); GO(s, B, N[1], '1', 'val', .5, .9); GO(s, B, N[2], '2', 'val', .5, 1); set([1, 2], 'parkbox', 'held', 1.5); s.txt(foot, 'a hold has an end', 1.6); s.w(2.1); }); return;
    }
    s.step('She presses “pay”. From now on the ten minutes do not count any more. Her money is reserved, but not yet taken.', null, () => { s.show(M, .1); GO(s, A, M, 'pay', 'val', .5, .4); s.txt(ta, 'paying', .5); s.txt(msg, 'money: reserved', 1); s.w(1.3); });
    if (x === 'the hotel says no') {
      s.step('This room comes from another company. We ask it, and it says no: sold a second ago at the reception.', null, () => { s.cls([N[0], N[1]], 'chan err', .2); s.shake(N[0], .3); s.shake(N[1], .3); s.txt(msg, 'the hotel: no', .3); s.w(1); });
      s.step('So we go back, step by step: free the money, give up the nights, tell Asha. She has not paid a rupee.', null, () => { GO(s, M, A, 'freed', 'ready', .5, .1); s.txt(msg, 'money: freed', .6); set([0, 1], 'chan', 'closed', .7); s.txt(ta, 'sorry, not paid', 1); s.txt(foot, 'each step has a way back', 1.1); s.w(1.5); }); return;
    }
    s.step('The hotel says yes. Now the money is taken, the nights are sold, and the confirmation goes out.', null, () => { set([0, 1], 'donebox', 'sold', .2); s.txt(msg, 'money: taken', .4); s.cls(A, 'pbox ok', .6); s.txt(ta, 'booked', .6); s.txt(foot, 'hold, reserve, confirm, take', .8); s.w(1.2); });
  }
};

SC.search = {
  h: 384, alt: 'A search goes to an index that is a little old. Before booking, the database is asked',
  build(s) {
    const U = s.node(50, 70, 'smartphone', 'phone', null, 'chip', 80, 66), I = s.box(130, 24, 258, 126, 'search index', null, 'chan'), H = ['Sea View', 'Palm Inn', 'Casa Rio', 'Old Fort'].map((t, i) => s.box(142 + (i % 2) * 120, 60 + (i / 2 | 0) * 42, 114, 34, null, null, 'pbox')), ht = ['Sea View', 'Palm Inn', 'Casa Rio', 'Old Fort'].map((t, i) => s.t(199 + (i % 2) * 120, 82 + (i / 2 | 0) * 42, t, 'nm sm')), D = s.node(326, 246, 'database', 'database', null, 'chan', 104, 66), dl = s.t(326, 302, 'Palm Inn: 1 left', 'mono'), W = s.wire('M326 210V156', 'ar dash'), wl = s.t(316, 186, 'changes, seconds later', 'lb', 'end'), S = s.node(92, 246, 'server', 'booking', null, 'mbox', 96, 66), msg = s.t(92, 302, '', 'nm sm'), foot = s.t(200, 362, '', 'big');
    s.step('A guest looks for “Goa, 10 to 13 January, with a pool”. The words, the place and the dates are all in one index, made for searching.', null, () => { s.pkt([92, 70], [128, 70], '?', 'val', .5, .1); s.cls(I, 'chan on', .6); s.w(1); });
    s.step('Two hotels fit. The answer comes in a few hundredths of a second, and the database has not been asked.', null, () => { s.cls([H[0], H[3]], 'chip', .1); s.cls([H[1], H[2]], 'pbox ok', .2); s.pop([H[1], H[2]], .2, 1.06); s.pkt([128, 70], [92, 70], '2', 'done', .5, .7); s.w(1.6); });
    s.step('Somebody books the last room in Palm Inn. The database knows it at once. The index hears of it some seconds later.', null, () => { s.cls(I, 'chan', .1); s.txt(dl, 'Palm Inn: 0 left', .3); s.pop(dl, .3); s.cls(D, 'chan warn', .3); s.pop(wl, .6); s.w(1.1); });
    s.step('In between, our guest presses “book Palm Inn”. The booking does not believe the index. It asks the database.', null, () => { s.pkt([50, 106], [80, 210], 'book', 'val', .6, .1); GO(s, S, D, '1 room?', 'val', .6, .8); s.w(1.6); });
    s.step('Sorry, just sold. He sees Casa Rio instead. That happens rarely, and it is much better than two guests at one bed.', null, () => { GO(s, D, S, 'no', 'err', .5, .1); s.txt(msg, 'just sold', .6); s.cls(H[1], 'pbox err', .7); s.pop(H[2], 1, 1.06); s.txt(foot, 'the index may be old, the booking not', .9); s.w(1.5); });
  }
};

SC.nights = {
  h: 392, alt: 'Two guests lock nights in a different order and block each other. With the same order, one waits and both finish',
  build(s) {
    const N = NX.map((c, i) => s.box(c - 42, 24, 84, 78, ND[i], null, 'chan', { c: 1 })), L = NX.map(c => s.t(c, 82, '1 left', 'mono')), A = s.node(80, 188, 'user', 'Asha', null, 'pbox', 96, 66), B = s.node(320, 188, 'user', 'Ravi', null, 'pbox', 96, 66), wa = s.t(80, 244, 'Fri, Sat', 'lb'), wb = s.t(320, 244, 'Sat, Fri', 'lb'), msg = s.t(200, 292, '', 'nm sm'), foot = s.t(200, 368, '', 'big');
    s.step('Each night has its own number of free rooms. Asha and Ravi both want Friday and Saturday, and one room is left.', null, () => { L.forEach((l, i) => s.pop(l, i * .1)); s.w(.8); });
    s.step('Suppose each takes the nights one by one, in any order. Asha has locked Friday, Ravi has locked Saturday.', null, () => { GO(s, A, N[0], '1', 'val', .5, .1); GO(s, B, N[1], '1', 'vio', .5, .1); s.cls(N[0], 'chan on', .6); s.cls(N[1], 'chan warn', .6); s.w(1); });
    s.step('Now Asha waits for Saturday, and Ravi waits for Friday. Nobody can go on. This is a deadlock, and the database has to stop one of them.', null, () => { s.cls([A, B], 'pbox warn', .1); s.txt(wa, 'waits for Sat', .1); s.txt(wb, 'waits for Fri', .1); s.shake(A, .3); s.shake(B, .3); s.txt(foot, 'both wait for ever', .5); s.w(1.1); });
    s.step('The cure is an order. Everybody locks from the first night to the last. Asha is first and gets both. Ravi waits at Friday and holds nothing.', 'ORDER BY night', () => { s.txt(foot, '', .05); s.cls([A, B], 'pbox', .05); s.cls([N[0], N[1]], 'chan', .05); s.txt(wa, 'Fri, then Sat', .1); s.txt(wb, 'Fri, then Sat', .1); GO(s, A, N[0], '1', 'val', .4, .2); s.cls(N[0], 'chan on', .6); GO(s, A, N[1], '2', 'val', .4, .7); s.cls(N[1], 'chan on', 1.1); s.cls(B, 'pbox warn', 1.1); s.w(1.5); });
    s.step('Two nights wanted, two rows changed. Asha’s booking is written.', 'held + sold < total', () => { [0, 1].forEach(i => { s.txt(L[i], '0 left', .2 + i * .2); s.pop(L[i], .2 + i * .2); s.cls(N[i], 'parkbox', .2 + i * .2); }); s.cls(A, 'pbox ok', .7); s.txt(msg, 'wanted 2, changed 2', .5); s.w(1.1); });
    s.step('Then it is Ravi’s turn. Two wanted, none changed. So everything is taken back, and he sees other dates.', null, () => { GO(s, B, N[0], '1', 'err', .5, .1); s.shake(N[0], .7); s.cls(B, 'pbox err', .8); s.txt(msg, 'wanted 2, changed 0', .7); s.txt(foot, 'count the rows, then decide', .9); s.w(1.3); });
  }
};

SC.price = {
  h: 380, alt: 'Four suppliers are asked at the same time. After 800 milliseconds the answer goes out with what is there',
  build(s) {
    const S = ['our hotels', 'supplier B', 'supplier C', 'supplier D'], full = [40, 90, 246, 246], bars = S.map((n, i) => { const y = 44 + i * 44; s.t(12, y + 13, n, 'nm sm', 'start'); return s.bar(106, y, 0, 18, 'ready', 280); }), r = S.map((_, i) => s.t(380, 38 + i * 44, '', 'mono', 'end')), cut = s.wire('M288 26V214', 'bad'), cl = s.t(288, 232, '800 ms', 'lb'), msg = s.t(200, 262, '', 'nm sm'), P = s.box(60, 280, 280, 44, null, null, 'pbox'), pt = s.t(200, 307, 'prices for the guest', 'nm sm'), foot = s.t(200, 360, '', 'big'); s.over(cut); s.hide([P, pt]);
    s.step('The guest opens a hotel. The same room is sold by four companies. We ask all of them at the same moment, not one after the other.', 'suppliers.map(one)', () => { bars.forEach((b, i) => s.wd(b, 20, .3, .1 + i * .08)); s.w(.8); });
    s.step('Two are quick. The others are still thinking.', null, () => { s.wd(bars[0], full[0], .2, .1); s.cls(bars[0], 'done', .35); s.txt(r[0], '₹4,300', .35); s.wd(bars[1], full[1], .5, .1); s.cls(bars[1], 'done', .65); s.txt(r[1], '₹4,200', .65); [2, 3].forEach(i => s.wd(bars[i], 120, .7, .1)); s.w(1.1); });
    s.step('After 800 milliseconds we stop waiting. A guest does not wait four seconds because one computer somewhere is slow.', 'AbortSignal.timeout(wait)', () => { [2, 3].forEach(i => { s.wd(bars[i], 182, .8, .1); s.cls(bars[i], 'hot', .95); }); s.pop(cl, .95); s.w(1.3); });
    s.step('For C we still have a price from ten minutes ago. We show it as “from”, not as a promise. D has nothing, so D is missing today.', 'cache.get(s.name + room)', () => { s.txt(r[2], '₹4,100 old', .2); s.pop(r[2], .3); s.txt(r[3], '–', .4); s.show([P, pt], .5); s.w(1); });
    s.step('When the guest chooses C, we ask C once more, and only then hold the room. If the price has changed, he sees it before he pays.', null, () => { s.txt(msg, 'ask C again', .1); s.cls(bars[2], '', .2); s.txt(r[2], '₹4,150 now', .8); s.pop(r[2], .8); s.txt(pt, 'was ₹4,100, now ₹4,150. Go on?', .9); s.cls(P, 'pbox on', .9); s.txt(foot, 'show quickly, check before money', 1.1); s.w(1.5); });
  }
};

SC.saga = {
  h: 404, alt: 'A conductor leads a booking through four steps. If one says no, it goes back. If it crashes, it goes on from the saved step',
  params: [{ k: 'x', label: 'What happens?', opts: ['all goes well', 'the hotel says no', 'a crash'], def: 'the hotel says no' }],
  build(s) {
    const x = s.p.x, C = s.node(84, 62, 'workflow', 'conductor', null, 'mbox', 108, 70), J = s.box(196, 27, 192, 70, 'saved', null, 'chan'), jt = s.t(292, 78, 'b_5: step 0', 'mono'), Y = [122, 178, 234, 290], F = ['reserve money', 'confirm room', 'take money', 'write “booked”'], K = ['free money', 'cancel room', 'no way back', 'must succeed'], B = Y.map((y, i) => s.box(12, y, 200, 46, null, null, 'pbox')), T = Y.map((y, i) => s.t(28, y + 28, F[i], 'nm sm', 'start')), U = Y.map((y, i) => s.box(232, y, 156, 46, null, null, i < 2 ? 'pbox' : 'chip')), V = Y.map((y, i) => s.t(310, y + 28, K[i], i < 2 ? 'nm sm' : 'lb')), foot = s.t(200, 380, '', 'big');
    LINK(s, C, J, 'ar');
    const save = (n, at) => { s.txt(jt, 'b_5: step ' + n, at); s.pop(jt, at); }, doit = (i, at) => { s.cls(B[i], 'pbox on', at); s.pop(B[i], at, 1.04); s.cls(B[i], 'pbox ok', at + .6); save(i + 1, at + .7); };
    s.step('Four services must agree: money, hotel, money again, our own booking. No database can do all this in one step. So one part conducts.', null, () => { s.pop(C, .1); B.forEach((b, i) => s.pop(b, .3 + i * .1, 1.04)); s.w(1); });
    s.step('For each step, the way back is planned before. The money is only reserved at first, because freeing it costs nothing.', "undo: 'free money'", () => { doit(0, .1); s.pop(U[0], .5, 1.04); s.w(1.2); });
    if (x === 'the hotel says no') {
      s.step('The hotel answers: no, this room has just been sold at the reception.', null, () => { s.cls(B[1], 'pbox on', .1); s.cls(B[1], 'pbox err', .7); s.shake(B[1], .7); s.w(1.2); });
      s.step('The conductor turns around and writes this down first. It undoes what has been done, from the last step to the first.', "s.going = 'back'", () => { s.txt(jt, 'b_5: back, 1', .1); s.pop(jt, .1); s.cls(U[0], 'pbox on', .6); s.pop(U[0], .6, 1.04); s.cls(U[0], 'pbox ok', 1.1); s.cls(B[0], 'pbox', 1.1); s.txt(jt, 'b_5: back, 0', 1.2); s.w(1.5); });
      s.step('The nights are given back, the guest gets a clear message, and no money has moved.', null, () => { s.txt(jt, 'b_5: failed', .2); s.txt(foot, 'half done is never the end', .4); s.w(.9); }); return;
    }
    if (x === 'a crash') {
      s.step('The hotel has confirmed. But before the conductor writes that down, its server dies.', null, () => { s.cls(B[1], 'pbox on', .1); s.cls(C, 'mbox err', .6); s.shake(C, .7); s.w(1.2); });
      s.step('Another server finds the booking: step 1, not touched for a minute. It takes over.', 'await store.load(id)', () => { s.cls(C, 'mbox ok', .2); s.pop(C, .2); s.pop(jt, .5); s.w(.9); });
      s.step('It does not know whether the hotel was asked. So it asks again with the same number. The hotel recognises it: already confirmed.', '`${id}:${s.step}`', () => { s.pop(B[1], .1, 1.04); s.cls(B[1], 'pbox ok', .6); save(2, .7); s.txt(foot, 'same number, same answer', .8); s.w(1.2); });
      s.step('Then it goes on as if nothing had happened. The guest has only waited a little longer.', null, () => { doit(2, .1); doit(3, 1); s.w(2); }); return;
    }
    s.step('The hotel confirms. From here, cancelling could cost money, but it is still possible.', null, () => { doit(1, .1); s.w(1.1); });
    s.step('Now the money is taken. This is the decision. After it, there is no going back, only forward.', 'last: true', () => { doit(2, .1); s.pop(U[2], .5, 1.04); s.txt(foot, 'the point of no return', .8); s.w(1.2); });
    s.step('The last step only writes in our own database. If it fails, it is tried again until it works. It must never undo the payment.', "name: 'write booked'", () => { doit(3, .1); s.txt(foot, 'booked', .8); s.pop(foot, .8); s.w(1.2); });
  }
};

SC.news = {
  h: 372, alt: 'The booking and its message are written together. A helper sends the message later',
  build(s) {
    const S = s.node(56, 70, 'server', 'booking', null, 'mbox', 92, 66), D = s.box(130, 24, 258, 116, 'database', null, 'chan'), R = [s.box(142, 58, 236, 32, null, null, 'pbox'), s.box(142, 98, 236, 32, null, null, 'pbox')], rt = [s.t(154, 79, 'bookings: b_5 paying', 'mono', 'start'), s.t(154, 119, 'outbox: empty', 'mono', 'start')], H = s.node(200, 206, 'inbox', 'helper', null, 'mbox', 88, 66), O = [['mail', 'mail'], ['search', 'search index'], ['chart-line', 'statistics']].map(([ic, t], i) => s.node(66 + i * 134, 308, ic, t, null, 'chip', 108, 62)), foot = s.t(200, 362, '', 'nm');
    s.step('The booking is final. Now three others must hear of it: the mail, the search index and the statistics.', null, () => { s.pop(O, .1); s.w(.7); });
    s.step('The simple way: write the booking, then send a message. If the server dies exactly in between, nobody ever hears of it. The guest gets no mail.', null, () => { s.pkt([104, 60], [140, 74], '', 'val', .4, .1); s.txt(rt[0], 'bookings: b_5 booked', .5); s.cls(S, 'mbox err', .9); s.shake(S, 1); s.txt(foot, 'booked, but nobody knows', 1.2); s.w(1.5); });
    s.step('Better: the message is a row in the same database. Both are written in one transaction, so there are both or none.', 'INSERT INTO outbox', () => { s.cls(S, 'mbox', .05); s.txt(foot, '', .05); s.pop(R[0], .3, 1.03); s.txt(rt[1], 'outbox: b_5 booked', .4); s.pop(R[1], .4, 1.03); s.cls(R, 'pbox ok', .6); s.w(1.1); });
    s.step('A helper reads the outbox and sends the message on. Each of the three takes it in its own time.', 'SKIP LOCKED', () => { s.pkt([200, 134], [200, 172], 'b_5', 'ready', .4, .1); O.forEach((o, i) => GO(s, H, o, 'b_5', 'done', .5, .7 + i * .15)); s.w(1.7); });
    s.step('Only then does it tick the row. If it dies before, it sends the same message again. So each reader must notice what it already has.', 'SET sent = true', () => { s.txt(rt[1], 'outbox: b_5 sent', .3); s.pop(R[1], .3, 1.03); s.cls(O, 'chip ok', .5); s.txt(foot, 'perhaps twice, but never lost', .7); s.w(1.1); });
  }
};

SC.cancel = {
  h: 384, alt: 'A guest cancels twice by mistake. The nights go back once and the money goes back once',
  params: [{ k: 'd', label: 'Days before arrival', opts: [10, 3, 0], def: 10 }],
  build(s) {
    const d = s.p.d, pct = d === 10 ? 100 : d === 3 ? 50 : 0, back = 12900 * pct / 100, A = s.node(56, 66, 'user', 'Asha', null, 'pbox', 88, 66), K = s.box(128, 28, 260, 76, 'booking b_5', null, 'donebox'), kt = s.t(258, 84, 'booked, ₹12,900', 'mono'), N = [0, 1, 2].map(i => s.box(24 + i * 122, 140, 108, 60, ['Fri', 'Sat', 'Sun'][i], null, 'donebox', { c: 1 })), nt = [0, 1, 2].map(i => s.t(78 + i * 122, 191, 'sold', 'lb')), full = s.bar(24, 248, 352, 18, 'done', 352), bl = s.t(24, 238, 'her money', 'lb', 'start'), bn = s.t(376, 238, '₹12,900 paid', 'mono', 'end'), msg = s.t(200, 304, '', 'nm sm'), foot = s.t(200, 362, '', 'big');
    s.step(`Asha cannot travel. It is ${d ? d + ' days' : 'the day'} ${d ? 'before' : 'of'} the arrival. The rules were shown when she booked, and they are stored with the booking.`, null, () => { s.pop(kt, .2); s.txt(msg, ['full refund until 7 days before'][0], .4); s.w(.8); });
    s.step('She presses “cancel”. The booking changes from booked to cancelled, but only if it is still booked.', "AND state = 'booked'", () => { s.pkt([102, 66], [128, 66], 'x', 'val', .4, .1); s.txt(kt, 'cancelled', .5); s.pop(kt, .5); s.cls(K, 'chip', .5); s.w(1); });
    s.step('In the same step, all three nights are free again. Somebody else can book them at once.', 'SET sold = sold - 1', () => { N.forEach((n, i) => { s.cls(n, 'chan', .1 + i * .2); s.txt(nt[i], 'free', .1 + i * .2); s.pop(nt[i], .1 + i * .2); }); s.w(1); });
    s.step(pct ? `The refund is a message in the outbox. It takes days at the bank, so the screen says so: ₹${back.toLocaleString('en-US')} are on the way.` : 'On the last day nothing is paid back. The room is still free for others, and the screen says clearly why there is no money.', "'refund'", () => { s.wd(full, 352 * pct / 100, .6, .2); s.txt(bn, `₹${back.toLocaleString('en-US')} back`, .7); s.txt(msg, pct + ' percent goes back', .5); s.w(1.2); });
    s.step('Her finger was nervous and pressed twice. The second time, no row is in the state “booked”. So nothing happens twice.', 'only once', () => { s.pkt([102, 66], [128, 66], 'x', 'err', .4, .1); s.shake(K, .6); s.txt(foot, 'one booking, one way back', .8); s.w(1.2); });
  }
};
const STN = { app: [56, 50, 'smartphone', 'app'], srch: [200, 50, 'search', 'search', 'index', 'chan'], sup: [344, 50, 'building', 'suppliers', 'others'], pr: [344, 162, 'coins', 'prices', 'Redis', 'mbox'], bk: [200, 162, 'workflow', 'booking', 'conductor', 'mbox', 96], pay: [56, 162, 'credit-card', 'payment'], db: [200, 274, 'database', 'database', 'nights, bookings', 'chan', 116], job: [56, 274, 'timer', 'end old holds', null, 'pbox', 100], log: [344, 274, 'list-ordered', 'log', null, 'chan'], msg: [344, 374, 'mail', 'mail, tickets', null, 'pbox', 100] };
SC.grow = GROW('The booking drawing grows from three boxes to ten', STN, [
  { cap: 'Three boxes: app, booking, database. For one hotel this is enough, and the most important part is already here.', add: ['app', 'bk', 'db'], link: [['app', 'bk'], ['bk', 'db']], go: [['app', 'bk', 'book'], ['bk', 'db', 'nights']], foot: 'start with what must be right' },
  { cap: 'Problem: for each booking there are a hundred searches, with words, places and dates. They get their own index.', add: ['srch'], link: [['app', 'srch']], go: [['app', 'srch', 'Goa?', 'ready'], ['srch', 'app', '40', 'done']], foot: 'searching never touches the bookings' },
  { cap: 'Problem: paying takes minutes. So the nights are held, and a job ends old holds.', add: ['pay', 'job'], link: [['bk', 'pay'], ['job', 'db']], go: [['bk', 'pay', 'reserve'], ['job', 'db', 'free', 'ready']], foot: 'held is not sold' },
  { cap: 'Problem: many rooms belong to other companies. Their computers are slow, so prices are kept in Redis and asked again before booking.', add: ['sup', 'pr'], link: [['pr', 'sup'], ['bk', 'pr']], go: [['pr', 'sup', '?', 'ready'], ['sup', 'pr', '₹', 'done']], foot: 'show quickly, check before money' },
  { cap: 'Problem: others want to know about each booking. The message is written together with the booking, and sent through a log.', add: ['log', 'msg'], link: [['db', 'log'], ['log', 'msg']], go: [['db', 'log', 'b_5', 'done'], ['log', 'msg', 'b_5', 'done']], foot: 'mail, index and statistics listen' }]);
SC.fails = FAILS('A part of the booking system fails, and searching, booking and an old booking keep working or stop', { srch: [60, 50, 'search', 'search', null, 'chan', 100], bk: [204, 50, 'workflow', 'booking', null, 'mbox', 100], sup: [344, 50, 'building', 'supplier', null, 'pbox', 96], pay: [60, 164, 'credit-card', 'payment', null, 'pbox', 100], db: [204, 164, 'database', 'database', null, 'chan', 100], cp: [344, 164, 'database', 'its copy', null, 'chan', 96] },
  [['srch', 'bk', 'dash'], ['bk', 'sup'], ['bk', 'pay'], ['bk', 'db'], ['db', 'cp']], ['search for a hotel', 'book a room', 'show my booking'], {
  'the payment service': [
    { cap: 'Nobody knows whether the money was reserved. So we do not say “failed”. The booking stays at “paying”, and the nights stay held.', dead: ['pay'], rows: ['works', 'waits', 'works'], foot: '“I do not know” is a real answer' },
    { cap: 'The conductor asks again with the same number, first after seconds, then after minutes. The guest sees: “We will write to you.”', hot: ['bk'], rows: ['works', 'waits', 'works'], foot: 'the same number, so never twice' },
    { cap: 'Payment is back, and every open booking goes on from its saved step. If it takes too long, free everything and say sorry.', back: ['pay'], go: [['bk', 'pay', 'again?']], rows: ['works', 'works', 'works'], foot: 'set a limit, for example 30 minutes' }],
  'the database': [
    { cap: 'No night can be held, so nobody can book. Searching goes on, because the index is a separate copy.', dead: ['db'], rows: ['works', 'stops', 'stops'], foot: 'no booking without the truth' },
    { cap: 'The copy takes over. Each booking is only confirmed when the copy has it too, so no booking is lost.', back: ['cp'], rows: ['works', 'works', 'works'], foot: '120 bookings a second: waiting is fine' }],
  'one supplier': [
    { cap: 'Company C does not answer. Its prices are shown from memory, marked as “from”. All other hotels are not affected.', dead: ['sup'], rows: ['works', 'only small', 'works'], foot: 'one of many, not all' },
    { cap: 'After many errors we stop asking C for a minute. Otherwise all our requests would wait for a computer that does not answer.', hot: ['bk'], rows: ['works', 'only small', 'works'], foot: 'this is called a circuit breaker' },
    { cap: 'One careful question after a minute. C answers, and its rooms can be booked again.', back: ['sup'], go: [['bk', 'sup', '?', 'ready']], rows: ['works', 'works', 'works'], foot: 'try with one, not with all' }],
  'the search index': [
    { cap: 'Nobody can search. But links from mails, old bookings and the pages of hotels still work.', dead: ['srch'], rows: ['stops', 'works', 'works'], foot: 'separate things fail separately' },
    { cap: 'The index is only a copy. It can be built again from the database. Keep a second one ready, because building takes hours.', back: ['srch'], rows: ['works', 'works', 'works'], foot: 'nothing lives only in the index' }] });

DG.bigpicture = PLAN([['0', 'Ask and count', 'our own rooms, or those of others?', 'message-square'], ['8', 'Draw', 'search, hold, pay, confirm', 'boxes'], ['18', 'Go deep', 'nights, prices, going back', 'layers'], ['35', 'Harder questions', 'seats, overbooking, a crash', 'triangle-alert'], ['42', 'Close', 'what can still go wrong', 'circle-check']]);
DG.picture = ARCH(446, 'App to search, booking in the middle with payment, prices, database and log', STN,
  [['app', 'srch', 1], ['app', 'bk', 3], ['bk', 'pr', 2], ['pr', 'sup'], ['bk', 'db', 4], ['bk', 'pay', 5], ['job', 'db', 6], ['db', 'log', 7], ['log', 'msg', 8]], 'the booking in the middle, all others help');
DG.search = { h: 262, alt: 'What is in the search index and what only the database knows',
  draw(s) {
    [['in the index', ['name, place, pool', 'about how many are free', 'price “from”', 'seconds old'], 'chan', 100], ['only in the database', ['the exact number of rooms', 'who holds them', 'the price that counts', 'always right'], 'pbox ok', 300]].forEach(([t, L, c, x]) => { s.box(x - 94, 10, 188, 186, null, null, c); s.t(x, 38, t, 'nm'); L.forEach((l, i) => s.t(x, 76 + i * 32, l, i === 3 ? 'nm sm' : 'lb')); }); s.t(200, 226, 'the index brings people to the door', 'nm sm'); s.t(200, 248, 'the database gives out the key', 'nm sm');
  } };
DG.nights = { h: 262, alt: 'Three stays share nights. Saturday is wanted by all three, and there are two rooms',
  draw(s) {
    NX.forEach((x, i) => { s.t(x, 24, ND[i], 'nm sm'); s.wire(`M${x - 47} 34V196`, 'dash'); }); [['Asha', 0, 2, 'ok'], ['Ravi', 1, 3, 'ok'], ['Tara', 1, 2, 'err']].forEach(([n, a, b, c], i) => { s.box(NX[a] - 44, 44 + i * 48, (b - a) * 94.6 - 6, 38, null, null, 'pbox ' + c); s.t(NX[a] - 34, 68 + i * 48, n, 'nm sm', 'start'); }); ['1 of 2', '2 of 2', '1 of 2', '0 of 2'].forEach((t, i) => s.item(t, NX[i], 212, i === 1 ? 'err' : 'idle', 74)); s.t(200, 250, 'only Saturday is full, so Tara gets a no', 'nm sm');
  } };
DG.price = { h: 250, alt: 'Three prices during one booking: shown, checked, and agreed',
  draw(s) {
    [['in the list', '“from ₹4,100”', 'minutes old', 'chip'], ['when you choose', '₹4,150, valid 15 minutes', 'asked again, signed', 'chan'], ['in the booking', '₹4,150', 'copied, never changes', 'donebox']].forEach(([a, b, c, k], i) => { const y = 8 + i * 68; s.box(8, y, 384, 56, null, null, k); s.t(22, y + 24, a, 'nm sm', 'start'); s.t(378, y + 24, b, 'mono', 'end'); s.t(22, y + 44, c, 'lb', 'start'); if (i < 2) s.arrow(`M200 ${y + 56}V${y + 67}`); }); s.t(200, 236, 'each one is more certain than the one before', 'nm sm');
  } };
DG.saga = { h: 272, alt: 'States of a booking: held, paying, booked, and the ways to expired, failed and cancelled',
  draw(s) {
    const b = (x, y, t, c) => s.box(x, y, 100, 44, t, null, c, { c: 1 }); b(10, 34, 'held', 'pbox warn'); b(150, 34, 'paying', 'pbox on'); b(290, 34, 'booked', 'pbox ok'); b(10, 164, 'expired', 'pbox'); b(150, 164, 'failed', 'pbox err'); b(290, 164, 'cancelled', 'pbox'); s.arrow('M114 56H145'); s.arrow('M254 56H285'); s.arrow('M60 82V159', 'ar dash'); s.arrow('M200 82V159', 'ar dash'); s.arrow('M340 82V159', 'ar dash'); s.t(68, 124, '10 min', 'lb', 'start'); s.t(208, 124, 'a “no”', 'lb', 'start'); s.t(332, 124, 'guest', 'lb', 'end'); s.t(200, 22, 'the good way', 'lb'); s.t(200, 238, 'three ways out, and each one', 'nm sm'); s.t(200, 260, 'gives the nights back', 'nm sm');
  } };
DG.news = { h: 226, alt: 'Three points where the server can crash, and what happens with the outbox',
  draw(s) {
    [['before the transaction', 'nothing is written, nothing is sent', 'pbox'], ['after it, before sending', 'the row waits, the helper sends it', 'pbox ok'], ['after sending, before the tick', 'sent twice, noticed by the number', 'pbox warn']].forEach(([a, b, c], i) => { const y = 8 + i * 60; s.box(8, y, 384, 50, null, null, c); s.icon(32, y + 25, 'zap', 20); s.t(56, y + 21, a, 'nm sm', 'start'); s.t(56, y + 40, b, 'lb', 'start'); }); s.t(200, 212, 'wherever it crashes, nothing gets lost', 'nm sm');
  } };
DG.cancel = { h: 232, alt: 'An example of refund rules on a line of days before arrival',
  draw(s) {
    s.box(12, 48, 190, 60, null, null, 'pbox ok'); s.t(107, 74, 'all back', 'nm sm'); s.t(107, 94, '100 %', 'mono'); s.box(206, 48, 110, 60, null, null, 'pbox warn'); s.t(261, 74, 'half', 'nm sm'); s.t(261, 94, '50 %', 'mono'); s.box(320, 48, 68, 60, null, null, 'pbox err'); s.t(354, 74, 'none', 'nm sm'); s.t(354, 94, '0 %', 'mono'); s.wire('M12 132H388', 'ar'); [['30 days', 40], ['7 days', 204], ['1 day', 318]].forEach(([t, x]) => s.t(x, 154, t, 'lb')); s.t(388, 154, 'arrival', 'lb', 'end'); s.t(200, 28, 'example of a rule', 'lb'); s.t(200, 190, 'store the rule with the booking', 'nm sm'); s.t(200, 212, 'the hotel may change it tomorrow', 'nm sm');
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
