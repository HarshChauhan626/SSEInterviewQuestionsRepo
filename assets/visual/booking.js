{
const GUIDE = {"key":"guide-lld-movie-booking"};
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
  h: 372, alt: 'Three people want seats. Holds run out or become bookings',
  params: [{ k: 'hold', label: 'A hold lasts', opts: ['3 min', '6 min'], def: '6 min' }, { k: 'pays', label: 'Ravi pays', opts: ['yes', 'never'], def: 'yes' }],
  build(s) {
    const H = parseInt(s.p.hold), pays = s.p.pays === 'yes', x = i => 46 + i * 44, y = r => 84 + r * 42, seat = {}, clock = s.t(392, 24, '0 min', 'val', 'end'), foot = s.t(200, 360, '', 'nm sm');
    s.wire('M70 34C140 22 260 22 330 34', 'pipe'); s.t(200, 56, 'screen', 'lb'); [...'ABC'].forEach((r, j) => { for (let i = 1; i < 9; i++) seat[r + i] = s.item(r + i, x(i - 1), y(j), 'idle', 36); });
    const P = ['asha', 'ravi', 'meera'].map((n, i) => ({ b: s.item(n, 70 + i * 130, 248, 'ready', 66), t: s.t(70 + i * 130, 282, '', 'lb'), u: s.t(70 + i * 130, 300, '', 'lb') })); s.t(8, 218, 'customers', 'nm', 'start');
    const st = (ids, c, at) => ids.forEach((q, i) => { s.cls(seat[q], c, at + i * .08); s.pop(seat[q], at + i * .08); }), say = (i, a, b, at) => { s.pop(P[i].b, at); s.txt(P[i].t, a, at); s.txt(P[i].u, b, at); }, time = (v, at = 0) => s.txt(clock, v + ' min', at);
    s.step('Grey seats are free. Three people want to sit in the middle.', null, () => { P.forEach((p, i) => s.pop(p.b, i * .15)); s.w(.8); });
    s.step(`asha holds two seats, then ravi. The seats are theirs for ${H} minutes. asha pays at minute 2, so her seats are booked for good.`, null, () => { say(0, 'holds B4 B5', '', .2); st(['B4', 'B5'], 'run', .3); time(1, 1.1); say(1, 'holds C4 C5', `until minute ${1 + H}`, 1.2); st(['C4', 'C5'], 'run', 1.3); time(2, 2.2); say(0, 'paid', 'booked', 2.3); st(['B4', 'B5'], 'done', 2.4); s.w(3); });
    const over = 1 + H <= 5;
    s.step(over ? 'Minute 5. meera wants C5 and C6. The hold of ravi ended at minute 4, so C5 is free again and she gets both.' : 'Minute 5. meera wants C5 and C6. C6 is free, but ravi still holds C5. She gets neither: all or nothing.', null, () => { time(5); if (over) { st(['C4', 'C5'], 'idle', .2); say(1, 'hold is over', '', .2); say(2, 'holds C5 C6', `until minute ${5 + H}`, 1); st(['C5', 'C6'], 'run', 1.1); } else { say(2, 'wants C5 C6', 'refused', .4); s.shake(P[2].b, .8); s.shake(seat.C5, .8); } s.w(1.8); });
    s.step(!pays ? 'Minute 6. ravi has closed the page. Nobody has to clean up after him.' : over ? 'Minute 6. ravi wants to pay now. It is too late, and he is not charged.' : 'Minute 6. ravi pays in time. Now C4 and C5 are his.', null, () => { time(6); if (pays && over) { say(1, 'wants to pay', 'too late', .3); s.shake(P[1].b, .7); } else if (pays) { say(1, 'paid', 'booked', .3); st(['C4', 'C5'], 'done', .4); } else { s.cls(P[1].b, 'idle', .3); say(1, over ? 'hold is over' : 'gone', over ? '' : 'until minute 7', .3); } s.w(1.1); });
    s.step(over ? 'A short hold gives seats back quickly, but slow payers lose them. Try 6 minutes.' : pays ? 'A longer hold gives people time to pay. meera has to look for other seats.' : 'Minute 8. The hold ended at minute 7 without any work, and meera gets her seats after all.', null, () => { if (!over && !pays) { time(8); st(['C4', 'C5'], 'idle', .2); say(1, 'hold is over', '', .2); say(2, 'holds C5 C6', 'until minute 14', 1); st(['C5', 'C6'], 'run', 1.1); s.w(1.7); } else { s.txt(foot, over ? 'short: seats are free sooner' : 'long: fewer people lose their seats'); s.pop(foot); s.w(.6); } });
  }
};

SC.model = {
  h: 356, alt: 'The state of a seat belongs to one show and not to the chair in the hall',
  build(s) {
    const w = s.words(['movie', 'hall', 'seat', 'show', 'ticket'], 200, 34, { gap: 10 }), foot = s.t(200, 338, '', 'big'), hall = s.box(100, 66, 200, 104, 'hall 1', null, 'chan'), c = ['C6', 'C7', 'C8'].map((k, i) => s.item(k, 146 + i * 54, 130, 'idle', 44)), time = s.t(200, 194, '', 'val');
    const S = ['show at 6 pm', 'show at 9 pm'].map((n, i) => ({ b: s.box(8 + i * 196, 214, 188, 92, n, null, 'pbox'), p: ['C6', 'C7', 'C8'].map((k, j) => s.item(k, 50 + i * 196 + j * 52, 274, 'idle', 42)) })); s.hide(S.flatMap(q => [q.b, ...q.p]));
    s.step('Mark the nouns first. Movie, hall and seat are plain data. The interesting question is: where does “sold” belong?', null, () => { w.forEach((o, i) => { s.cls(o, 'run', i * .12); s.pop(o, i * .12); }); s.w(1); });
    s.step('The first idea: the seat remembers it. C7 is sold for the show at 6 pm.', null, () => { s.txt(time, '6 pm'); s.cls(c[1], 'done', .3); s.pop(c[1], .3); s.w(.8); });
    s.step('Now it is 9 pm. The same chair, another audience. But C7 still says “sold”.', null, () => { s.txt(time, '9 pm'); s.pop(time); s.cls(c[1], 'err', .4); s.shake(c[1], .4); s.txt(foot, 'the chair cannot know this', .4); s.w(.9); });
    s.step('So “sold” belongs to a seat in one show. Each show gets its own list of places.', ['type place struct', 'places map[string]*place'], () => { s.cls(c[1], 'idle'); s.txt(time, ''); s.txt(foot, ''); S.forEach((q, i) => { s.show([q.b, ...q.p], i * .25); s.pop(q.b, i * .25 + .2); }); s.cls(S[0].p[1], 'done', .8); s.pop(S[0].p[1], .8); s.w(1.2); });
    s.step('C7 is sold at 6 and free at 9. The show is the owner: it keeps the places, the holds and the lock.', 'type Show struct', () => { S.forEach(q => s.cls(q.b, 'pbox on')); s.pop(S[1].p[1]); s.cls(w[3], 'done'); s.txt(foot, 'the show is the centre of the design'); s.pop(foot, .2); s.w(.8); });
  }
};

SC.states = {
  h: 322, alt: 'A place goes from free to held to booked, or back to free when the time is over',
  build(s) {
    const S = [[70, 'free', 'for anyone'], [200, 'held', 'for 5 minutes'], [330, 'booked', 'paid']].map(([x, a, b]) => s.box(x - 58, 84, 116, 66, a, b, 'pbox', { c: 1 })), foot = s.t(200, 304, '', 'big'); s.arrow('M128 108H138'); s.arrow('M258 117H268'); s.arrow('M200 152C186 200 90 200 72 154', 'ar warn'); s.t(136, 210, 'time is over', 'lb');
    const t = s.tok('C7', 70, 54, 'ready', 16), bar = s.bar(100, 246, 200, 12, 'run', 200), tl = s.t(200, 236, '', 'lb'), now = s.t(200, 276, '', 'mono'); s.hide([bar]);
    s.step('In one show a place is free, held or booked. Say these three words early. They shape everything else.', null, () => { S.forEach((q, i) => s.pop(q, i * .15)); s.w(.8); });
    s.step('Someone chooses C7. The place now points to a hold, and the hold knows when it ends.', ['hold   *hold', 'type hold struct'], () => { s.mv(t, 200, 54, .5); s.cls(t, 'run', .5); s.cls(S[1], 'pbox on', .5); s.fade(bar, 1, .2, .5); s.txt(tl, 'time left', .5); s.txt(now, 'until 10:05', .5); s.w(.9); });
    s.step('Five minutes later nobody has paid. No timer rings and no job runs. The hold is simply in the past.', '!now.Before(h.Until)', () => { s.wd(bar, 2, 1.3); s.txt(now, 'now 10:05, until 10:05', 1.2); s.cls(t, 'hot', 1.3); s.txt(foot, 'nothing happens, and that is fine', 1.3); s.w(1.7); });
    s.step('The next customer asks for C7. `free` looks at the clock and says yes. The old hold is thrown away.', 'func (p *place) free', () => { s.mv(t, 70, 54, .5); s.cls(t, 'ready', .5); s.cls(S[1], 'pbox', .4); s.cls(S[0], 'pbox on', .5); s.txt(tl, ''); s.fade(bar, 0, .2); s.txt(now, ''); s.txt(foot, 'free is a question, not a stored value', .5); s.w(1); });
    s.step('This time the customer pays. Booked is the end. No clock can take the seat away any more.', 'booked bool', () => { s.cls(S[0], 'pbox'); s.via(t, [[200, 54], [330, 54]], .5); s.cls(t, 'done', 1); s.cls(S[2], 'pbox ok', 1); s.txt(foot, 'booked is final', 1); s.w(1.3); });
  }
};

SC.group = {
  h: 330, alt: 'Taking seats one by one leaves two seats blocked. Checking all first changes nothing on failure',
  build(s) {
    const x = i => 70 + i * 65, y = 150, n = ['C3', 'C4', 'C5', 'C6', 'C7'], o = n.map((k, i) => s.item(k, x(i), y, k === 'C6' ? 'done' : 'idle', 50)), foot = s.t(200, 310, '', 'big'), q = s.t(200, 34, 'ravi wants C4, C5 and C6', 'nm'), l = s.t(200, 62, '', 'lb'), eye = s.icon(x(1), 98, 'search', 24), res = n.map((k, i) => s.t(x(i), 204, '', 'lb')); s.hide(eye);
    s.step('A family wants three seats together. One of them, C6, is already sold.', null, () => { s.pop(o[3]); s.txt(res[3], 'sold'); s.w(.6); });
    s.step('The naive way: take one seat after the other. C4 works. C5 works.', null, () => { s.txt(l, 'one by one'); [1, 2].forEach((i, k) => { s.cls(o[i], 'run', .2 + k * .4); s.pop(o[i], .2 + k * .4); s.txt(res[i], 'taken', .2 + k * .4); }); s.w(1.1); });
    s.step('C6 fails. Now ravi sits on two seats he does not want, and nobody else can have them.', null, () => { s.shake(o[3]); s.cls([o[1], o[2]], 'hot', .5); s.txt(foot, 'two seats blocked for nothing', .5); s.pop(foot, .5); s.w(.9); });
    s.step('Better: only look at first. All three, without changing anything.', 's.check(now, ids)', () => { s.cls([o[1], o[2]], 'idle'); res.forEach(r => s.txt(r, '')); s.txt(foot, ''); s.txt(l, 'first look, then take'); s.fade(eye, 1, .2); s.mv(eye, x(2), 98, .35, .5); s.mv(eye, x(3), 98, .35, 1.1); s.txt(res[1], 'free', .4); s.txt(res[2], 'free', 1); s.txt(res[3], 'sold', 1.6); s.w(1.8); });
    s.step('One is not free, so the answer is no, and it names the seat. Nothing has to be undone.', 'nothing was changed', () => { s.shake(o[3]); s.fade(eye, 0, .2); s.txt(foot, 'C6 is taken. C4 and C5 stay free'); s.pop(foot); s.w(.7); });
    s.step('Then ravi asks for C3, C4 and C5. All free, so all three get the same hold.', 's.places[id].hold = h', () => { s.txt(q, 'ravi wants C3, C4 and C5'); res.forEach(r => s.txt(r, '')); [0, 1, 2].forEach((i, k) => { s.cls(o[i], 'run', .3 + k * .1); s.pop(o[i], .3 + k * .1); s.txt(res[i], 'held', .4); }); s.txt(res[3], 'sold', .1); s.txt(foot, 'one hold, three seats', .4); s.w(.9); });
  }
};

SC.locks = {
  h: 352, alt: 'One lock for everything, one per seat with a deadlock, and one per show',
  build(s) {
    const foot = s.t(200, 332, '', 'big'), T = ['one lock', 'per seat', 'per show'].map((t, i) => s.box(8 + i * 131, 8, 122, 40, t, null, 'pbox', { c: 1 })), sh = ['premiere', 'show 2', 'show 3'].map((n, i) => s.box(8 + i * 131, 78, 122, 120, n, null, 'chan')), lk = sh.map((b, i) => s.item('lock', 69 + i * 131, 176, 'run', 50)), big = s.item('lock', 200, 226, 'run', 60); s.hide([...lk, big]);
    const r = [0, 0, 0, 0, 1, 2].map((q, i) => s.tok(i + 1, i < 4 ? 30 + i * 26 : 69 + q * 131, 132, 'ready', 11));
    const A = s.box(20, 92, 150, 60, 'asha', 'has C4', 'mbox'), B = s.box(230, 92, 150, 60, 'ravi', 'has C5', 'mbox'), w1 = s.arrow('M172 110H226', 'ar warn'), w2 = s.arrow('M228 136H174', 'ar warn'), a1 = s.t(200, 100, 'C5', 'lb'), a2 = s.t(200, 158, 'C4', 'lb'); s.hide([A, B, w1, w2, a1, a2]);
    s.step('Many people press “hold” at the same moment. What do we lock? Three answers are possible.', null, () => { T.forEach((t, i) => s.pop(t, i * .15)); s.w(.8); });
    s.step('One lock for the whole cinema is correct. But the rush for the premiere also slows down everyone who wants a quiet show.', null, () => { s.cls(T[0], 'pbox on'); s.fade(big, 1, .2); s.pop(big, .2); s.cls(r[0], 'run', .4); [1, 2, 3, 4, 5].forEach(i => s.cls(r[i], 'hot', .4)); s.txt(foot, 'show 2 and 3 wait for the premiere', .4); s.w(1); });
    s.step('One lock per seat sounds perfect. asha has C4 and wants C5. ravi has C5 and wants C4. Both wait for ever.', null, () => { s.cls(T[0], 'pbox'); s.cls(T[1], 'pbox on'); s.fade([...sh, ...r, big], 0, .2); s.fade([A, B], 1, .2, .2); s.fade([w1, a1], 1, .2, .7); s.fade([w2, a2], 1, .2, 1.1); s.cls([A, B], 'mbox err', 1.4); s.txt(foot, 'deadlock', 1.4); s.pop(foot, 1.4); s.w(1.8); });
    s.step('It can be repaired: always lock in the order of the seat numbers. Then ravi asks for C4 first and simply waits. But it is more code to get wrong.', null, () => { s.txt(B.s, 'waits for C4'); s.txt(A.s, 'has C4 and C5', .3); s.fade([w1, a1], 0, .2); s.cls(A, 'mbox ok', .3); s.cls(B, 'mbox', .3); s.txt(foot, 'works, if everyone keeps the order', .3); s.w(.8); });
    s.step('One lock per show: requests for one show wait for a tiny moment, and shows never wait for each other. This is the choice.', null, () => { s.fade([A, B, w2, a2], 0, .2); s.cls(T[1], 'pbox'); s.cls(T[2], 'pbox ok'); s.fade([...sh, ...r], 1, .2, .2); s.fade(lk, 1, .2, .3); s.cls([r[0], r[4], r[5]], 'run', .5); s.cls([r[1], r[2], r[3]], 'hot', .5); s.txt(foot, 'simple, and no deadlock', .5); s.pop(foot, .5); s.w(1); });
  }
};

SC.pay = {
  h: 380, alt: 'A hold ends while the bank is still working. The state paying stops the clock',
  build(s) {
    const X = m => 74 + (m - 4) * 200, y = [96, 152, 208], foot = s.t(200, 362, '', 'big'), lab = s.t(8, 28, '', 'nm', 'start'); ['hold', 'bank', 'ravi'].forEach((n, i) => { s.t(8, y[i] + 5, n, 'nm sm', 'start'); s.wire(`M${X(4)} ${y[i]}H392`); }); [[4, '10:04'], [4.5, ''], [5, '10:05'], [5.5, '']].forEach(([m, t]) => t && s.t(X(m), 244, t, 'lb')); s.wire(`M${X(5)} 66V230`, 'dash'); s.t(X(5), 58, 'the hold ends', 'lb');
    const h = s.bar(X(4), y[0] - 9, 0, 18, 'run'), b = s.bar(X(4.8), y[1] - 9, 0, 18, 'ready'), r = s.tok('?', X(5.15), y[2], 'ready', 12), r2 = s.t(X(5.15) + 20, y[2] + 5, '', 'lb', 'start'), m1 = s.t(200, 284, '', 'mono'), m2 = s.t(200, 310, '', 'mono'); s.hide(r);
    s.step('asha has a hold until 10:05. She presses Pay at the last moment, and the bank needs half a minute.', null, () => { s.txt(lab, 'without care'); s.wd(h, 200, 1); s.wd(b, 48, .5, .9); s.w(1.5); });
    s.step('At 10:05 the hold is over, so the seat counts as free. ravi takes it.', null, () => { s.fade(r, 1, .2); s.cls(r, 'run', .4); s.pop(r, .4); s.txt(r2, 'gets C7', .4); s.w(.8); });
    s.step('Then the bank answers: paid. Two people have paid for one seat, or one of them gets a very unpleasant call.', null, () => { s.wd(b, 100, .4); s.cls(b, 'err', .4); s.cls(r, 'err', .5); s.txt(m1, 'asha: paid for C7', .4); s.txt(m2, 'ravi: holds C7', .5); s.txt(foot, 'the worst case', .5); s.pop(foot, .5); s.w(.9); });
    s.step('The fix is one flag. Before the bank is asked, the hold is marked as “paying”. While it is set, the hold cannot run out.', 'h.paying = true', () => { s.txt(lab, 'with the flag “paying”'); s.fade(r, 0, .1); s.txt(r2, ''); s.txt(m1, ''); s.txt(m2, ''); s.txt(foot, ''); s.wd(b, 0, .1); s.cls(b, 'ready', .1); s.wd(h, 160, .1); s.wd(b, 60, .7, .4); s.wd(h, 220, .7, .4); s.txt(m1, 'over() = not paying and too late', .5); s.w(1.3); });
    s.step('ravi asks at 10:05 and hears: taken. The bank says yes, and the seat is booked.', ['s.places[id].booked = true', 'Payer.Charge'], () => { s.cls(r, 'ready'); s.fade(r, 1, .2); s.shake(r, .3); s.cls(r, 'idle', .6); s.txt(r2, 'taken', .3); s.wd(b, 100, .5, .3); s.wd(h, 260, .5, .3); s.cls(h, 'done', .9); s.cls(b, 'done', .9); s.txt(m1, 'asha: booked', .9); s.txt(foot, 'one seat, one owner', .9); s.w(1.2); });
    s.step('If the bank says no, the flag goes away and the clock counts again. The time is over by now, so the seat becomes free.', ['h.paying = false', 'return payErr'], () => { s.cls(b, 'err'); s.cls(h, 'idle', .3); s.txt(m1, 'asha: card refused'); s.txt(foot, 'then it is just an old hold', .3); s.w(.7); });
  }
};

SC.together = {
  h: 318, alt: 'A window of three seats slides along the row and looks for the best free place',
  build(s) {
    const x = i => 40 + i * 46, y = 134, taken = [3], o = Array.from({ length: 8 }, (_, i) => s.item('B' + (i + 1), x(i), y, taken.includes(i) ? 'done' : 'idle', 40)), foot = s.t(200, 298, '', 'big'), win = s.arrow(`M${x(0) - 24} ${y - 24}H${x(2) + 24}V${y + 24}H${x(0) - 24}Z`, 'on'), note = s.t(200, 214, '', 'mono'), best = s.t(200, 246, '', 'nm sm'); s.hide(win); s.wire(`M${(x(3) + x(4)) / 2} 84V186`, 'dash'); s.t((x(3) + x(4)) / 2, 74, 'middle', 'lb'); s.t(8, 28, 'three seats together, please', 'nm', 'start');
    const go = (k, at) => s.mv(win, k * 46, 0, .35, at);
    s.step('Three friends want to sit together, as close to the middle as possible. B4 is sold.', null, () => { s.pop(o[3]); s.w(.6); });
    s.step('Walk along the row and count free seats in a row. After B3 there are three, so B1 to B3 would be possible.', ['run++', 'best, bestOff = start, off'], () => { s.fade(win, 1, .2); [0, 1, 2].forEach(i => { s.cls(o[i], 'run', .2 + i * .25); }); s.txt(note, 'off = |0 + 2 - 7| = 5', .8); s.txt(best, 'best so far: B1 to B3', 1); s.w(1.3); });
    s.step('B4 is sold. The count goes back to zero, because a group may not have a stranger in the middle.', 'run = 0', () => { s.cls([o[0], o[1], o[2]], 'idle'); s.shake(o[3]); s.txt(note, 'run = 0', .2); s.w(.7); });
    s.step('B5 to B7 are three again, and nearer to the middle. They are the new best.', 'off < bestOff', () => { go(4, 0); [4, 5, 6].forEach((i, k) => s.cls(o[i], 'run', .3 + k * .15)); s.txt(note, 'off = |4 + 6 - 7| = 3', .8); s.txt(best, 'best so far: B5 to B7', .9); s.w(1.2); });
    s.step('B6 to B8 is further away. So the suggestion is B5 to B7. One walk along the row was enough.', 'return ids, true', () => { go(5, 0); s.cls(o[4], 'idle', .2); s.cls(o[7], 'run', .2); s.txt(note, 'off = |5 + 7 - 7| = 5', .4); go(4, 1.1); s.cls(o[4], 'done', 1.4); s.cls(o[5], 'done', 1.4); s.cls(o[6], 'done', 1.4); s.cls(o[7], 'idle', 1.3); s.txt(foot, 'B5, B6, B7', 1.4); s.pop(foot, 1.4); s.w(1.8); });
  }
};

SC.db = {
  h: 366, alt: 'Two servers lock the same rows in the database. The second one waits and then sees that they are taken',
  build(s) {
    const X = [84, 316], sv = X.map((x, i) => s.node(x, 58, 'server', 'server ' + (i + 1), i ? 'ravi: C5 C4' : 'asha: C4 C5', 'pbox', 150, 84)), db = s.box(60, 160, 280, 134, 'table show_seats', null, 'chan'), row = ['C4', 'C5', 'C6'].map((k, i) => { const y = 200 + i * 32; return { k: s.item(k, 96, y, 'idle', 40), h: s.t(136, y + 5, 'free', 'mono', 'start'), l: s.icon(316, y, 'lock', 18) }; }), foot = s.t(200, 348, '', 'big'); s.hide(row.map(r => r.l));
    const send = (i, l, at, c = 'ready') => s.flow([[X[i], 100], [X[i] + (i ? -40 : 40), 160]], l, c, .4, at), lock = (k, on, at) => s.fade(row[k].l, on, .15, at);
    s.step('Now there are several servers. A lock in the memory of one server says nothing to the other. The database is what they share.', null, () => { sv.forEach((q, i) => s.pop(q, i * .15)); s.pop(db, .4); s.w(.9); });
    s.step('Server 1 opens a transaction and locks its two rows, sorted by seat.', ['ORDER  BY seat', 'FOR    UPDATE'], () => { s.cls(sv[0], 'pbox on'); send(0, 'lock', 0); lock(0, 1, .5); lock(1, 1, .7); s.cls([row[0].k, row[1].k], 'run', .7); s.w(1.1); });
    s.step('Server 2 wants the same rows. It also starts with C4, although ravi clicked C5 first. So it waits, and there is no deadlock.', 'ORDER  BY seat', () => { s.cls(sv[1], 'pbox on'); send(1, 'lock', 0); s.cls(sv[1], 'pbox warn', .5); s.txt(sv[1].s, 'waits for C4', .5); s.txt(foot, 'sorted, so nobody waits in a circle', .5); s.w(1); });
    s.step('Server 1 changes the rows if they are free. Two seats, two rows changed: commit.', ['AND    NOT booked', 'As many rows'], () => { s.txt(foot, '2 of 2 rows: COMMIT', .4); [0, 1].forEach(i => { s.txt(row[i].h, 'asha, until 10:05', .2); s.cls(row[i].k, 'done', .4); lock(i, 0, .7); }); s.cls(sv[0], 'pbox ok', .7); s.txt(sv[0].s, 'has C4 C5', .7); s.w(1); });
    s.step('Now server 2 gets the rows and runs the same change. The condition fails, no row is changed: rollback.', ['hold_until <= now()', 'ROLLBACK'], () => { lock(0, 1, .1); lock(1, 1, .2); s.txt(sv[1].s, 'changes 0 rows', .5); s.txt(foot, '0 of 2 rows: ROLLBACK', .6); s.pop(foot, .6); lock(0, 0, 1); lock(1, 0, 1); s.cls(sv[1], 'pbox err', .9); s.w(1.3); });
  }
};

DG.bigpicture = { h: 420, alt: 'The 45 minutes of the interview: ask, model, write, extend, close',
  draw(s) {
    s.wire('M40 34V392', 'pipe'); [['0', 'Ask', 'how long a hold, how many seats, scale', 'message-square', ''], ['5', 'Model', 'show, place, hold: three states', 'boxes', ''], ['13', 'Write', 'hold all or nothing, pay, release', 'code', ' on'], ['30', 'Extend', 'seats together, servers, big rush', 'layers', ''], ['42', 'Close', 'say what you would do next', 'circle-check', '']].forEach(([m, a, b, i, c], k) => { const y = 44 + k * 82; s.tok(m, 40, y, k === 2 ? 'run' : 'ready', 20); s.box(80, y - 30, 312, 60, null, null, 'pbox' + c); s.icon(108, y, i, 24); s.t(136, y - 4, a, 'nm', 'start'); s.t(136, y + 15, b, 'lb', 'start'); });
  } };

DG.model = { h: 262, alt: 'What stays the same for every show and what belongs to one show',
  draw(s) {
    [['stays the same', ['film: name, length', 'hall: rows', 'seat: C7, premium'], 'pbox', 100], ['belongs to one show', ['place: free, held, booked', 'hold: who, until when', 'price for this evening'], 'pbox on', 300]].forEach(([t, L, c, x]) => { s.t(x, 24, t, 'nm sm'); s.box(x - 94, 38, 188, 126, null, null, c); L.forEach((l, i) => s.t(x, 70 + i * 34, l, 'lb')); }); s.arrow('M202 100H198'); s.t(200, 196, '10 shows in one hall: 1 list of seats,', 'nm sm'); s.t(200, 216, '10 lists of places', 'nm sm'); s.t(200, 246, 'find what a state really belongs to', 'lb');
  } };

DG.states = { h: 232, alt: 'Two ways to end a hold: a timer for each, or looking at the clock when asked',
  draw(s) {
    [['a timer per hold', 'timer', ['10,000 holds, 10,000 timers', 'lost when the program stops', 'can ring during a payment'], 'pbox err', 100], ['look at the clock', 'clock', ['nothing runs', 'right after a restart too', 'one line of code'], 'pbox ok', 300]].forEach(([t, i, L, c, x]) => { s.box(x - 94, 12, 188, 168, null, null, c); s.icon(x, 38, i, 26); s.t(x, 74, t, 'nm sm'); L.forEach((l, k) => s.t(x, 104 + k * 24, l, 'lb')); }); s.t(200, 214, '“until” is a time, not an alarm', 'nm sm');
  } };

DG.group = { h: 236, alt: 'First a phase that only looks, then a phase that only changes',
  draw(s) {
    [['look', ['does the seat exist?', 'is it in the list twice?', 'is it free now?'], 'may fail', 'chan', 92], ['change', ['make the hold', 'point all seats to it', 'fix the price'], 'cannot fail', 'pbox ok', 308]].forEach(([t, L, f, c, x]) => { s.box(x - 84, 14, 168, 138, t, null, c, {}); L.forEach((l, i) => s.t(x, 68 + i * 26, l, 'lb')); s.t(x, 176, f, 'nm sm'); }); s.arrow('M178 84H220', 'ar on'); s.t(200, 216, 'no undo code, because there is nothing to undo', 'nm sm');
  } };

DG.locks = { h: 238, alt: 'Three sizes of a lock with their advantages and problems',
  draw(s) {
    [['whole cinema', 'very simple', 'one rush slows all', 'pbox'], ['one show', 'simple enough', 'only this show waits', 'pbox ok'], ['one seat', 'least waiting', 'deadlock, keep the order', 'pbox']].forEach(([a, b, c, k], i) => { const y = 14 + i * 62; s.box(8, y, 384, 52, null, null, k); s.icon(32, y + 26, 'lock', 28 - i * 6); s.t(56, y + 23, a, 'nm sm', 'start'); s.t(56, y + 41, b, 'lb', 'start'); s.t(380, y + 32, c, 'lb', 'end'); }); s.t(200, 224, 'lock what changes together: the seats of one show', 'nm sm');
  } };

DG.pay = { h: 246, alt: 'What can happen at the end of a payment and what the seat does then',
  draw(s) {
    s.box(130, 10, 140, 44, 'paying', 'the clock stands still', 'pbox on', { c: 1 }); [[70, 'bank: yes', 'booked', 'pbox ok'], [200, 'bank: no', 'clock runs again', 'pbox'], [330, 'no answer', 'ask, same key', 'pbox warn']].forEach(([x, a, b, c]) => { s.arrow(`M200 54L${x} 100`); s.box(x - 61, 104, 122, 62, a, b, c, { c: 1 }); }); s.t(200, 202, 'for each ending there is a rule,', 'nm sm'); s.t(200, 222, 'so no seat stays in “paying” for ever', 'nm sm');
  } };

DG.together = { h: 226, alt: 'Seats left alone after different choices',
  draw(s) {
    [['leaves one seat alone', [1, 1, 1, 0, 2, 2, 2, 1], 'nobody buys B4', 60], ['leaves a pair', [1, 1, 1, 2, 2, 2, 0, 0], 'a couple fits here', 144]].forEach(([t, R, n, y]) => { s.t(8, y - 28, t, 'nm sm', 'start'); s.t(392, y - 28, n, 'lb', 'end'); R.forEach((v, i) => s.item('B' + (i + 1), 32 + i * 48, y, ['idle', 'done', 'run'][v], 40)); }); s.t(200, 194, 'a better rule also avoids single empty seats', 'nm sm'); s.t(200, 214, 'offer it as an extension', 'lb');
  } };

DG.db = { h: 250, alt: 'The same three ideas in memory and in the database',
  draw(s) {
    s.t(100, 24, 'in memory', 'nm sm'); s.t(300, 24, 'in the database', 'nm sm'); [['lock of the show', 'FOR UPDATE'], ['free(now)', 'WHERE NOT booked …'], ['look, then change', 'count the rows']].forEach(([a, b], i) => { const y = 42 + i * 54; s.box(8, y, 176, 42, a, null, 'chan', { c: 1 }); s.box(216, y, 176, 42, b, null, 'pbox on', { c: 1 }); s.arrow(`M186 ${y + 21}H212`, 'ar on'); }); s.t(200, 228, 'same design, other tools', 'nm sm');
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
