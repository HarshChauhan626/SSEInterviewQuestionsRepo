{
const GUIDE = {"key":"guide-kafka"};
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
/* ---------- hero and part 1 (the log), part 2 (producers) ---------- */
const lane = (s, x, y, w, name) => { const b = s.box(x, y - 21, w, 42, null, null, 'chan'); if (name) s.t(x - 8, y + 5, name, 'mono', 'end'); return b; };

/* hero: partitions and consumers, with settings */
SC.playground = {
  h: 390, alt: 'Twelve records in several partitions, read by the consumers of one group',
  params: [{ k: 'p', label: 'Partitions', opts: [2, 4, 6], def: 4 }, { k: 'c', label: 'Consumers', opts: [1, 2, 4, 6], def: 2 }],
  build(s) {
    const { p: P, c: C } = s.p, N = 12, pw = 388 / P, px = i => 6 + pw * i + pw / 2, cw = 388 / C, cx = i => 6 + cw * i + cw / 2, bw = Math.min(110, cw - 8), dx = i => 27 + i * 31.4;
    for (let i = 0; i < P; i++) { s.t(px(i), 20, 'P' + i, 'mono'); s.box(px(i) - (pw - 8) / 2, 28, pw - 8, 160, null, null, 'chan'); }
    const own = i => i % C, wires = Array.from({ length: P }, (_, i) => s.wire(`M${px(i)} 188C${px(i)} 208 ${cx(own(i))} 196 ${cx(own(i))} 216`));
    const con = Array.from({ length: C }, (_, i) => ({ b: s.box(cx(i) - bw / 2, 216, bw, 50, 'C' + (i + 1), null, i < P ? 'pbox' : 'chip', { c: 1 }) }));
    s.box(6, 282, 388, 66, 'Finished', null, 'donebox'); const nd = s.t(384, 302, '0', 'val', 'end'), foot = s.t(200, 376, '', 'big');
    const rec = Array.from({ length: N }, (_, i) => { const o = s.item(i + 1, px(i % P), 172 - Math.floor(i / P) * 26, 'ready', 28); s.hide(o); return o; });
    s.step(`Twelve records arrive. Kafka spreads them over ${P} partitions. Each partition is a list that only grows.`, null, () => { rec.forEach((o, i) => { s.fade(o, 1, .15, i * .07); s.pop(o, i * .07, 1.15); }); s.w(1.2); });
    let end = 0, most = 0;
    s.step(C > P ? `Each partition has exactly one reader. With ${C} consumers for ${P} partitions, ${C - P} of them have nothing to do.` : C === 1 ? 'One consumer reads all partitions, one record after the other. Grey means read. The records stay where they are.' : `Each partition has exactly one reader in the group. ${C} consumers work side by side. Grey means read, not deleted.`, null, () => {
      const ev = []; let dn = 0;
      con.forEach((q, k) => { let t = 0, n = 0; for (let i = 0; i < N; i++) if (own(i % P) === k) { ev.push({ t, i, k }); t += .62; n++; } most = Math.max(most, n); });
      ev.sort((a, b) => a.t - b.t).forEach(({ t, i, k }) => { const o = s.item(i + 1, rec[i].v.x, rec[i].v.y, 'run', 28), at = t + .05; s.hide(o); s.fade(o, 1, .05, at); s.cls(rec[i], 'idle', at); s.cls(wires[i % P], 'on', at); s.via(o, [[cx(k), 248]], .3, at); s.cls(wires[i % P], '', at + .3); s.cls(con[k].b, 'pbox on', at + .3); s.cls(con[k].b, 'pbox', at + .56); s.via(o, [[dx(dn), 328]], .3, at + .4); s.cls(o, 'done', at + .55); s.txt(nd, ++dn, at + .7); end = Math.max(end, at + .75); });
      if (C > P) con.slice(P).forEach(q => s.txt(q.b.t, 'idle', .3)); s.w(end + .1);
    });
    s.step(C > P ? 'So the number of partitions is the speed limit. More consumers than partitions only cost money.' : C === P ? 'One consumer per partition is the fastest this topic can go. To go faster you need more partitions, or faster code.' : `This took ${most} rounds. Add consumers and it gets faster, until there is one for each partition.`, null, () => { s.txt(foot, `done in ${most} rounds`); s.pop(foot); s.w(.5); });
  }
};

SC.log = {
  h: 316, alt: 'Records are appended to a log and two readers move along it at their own pace',
  build(s) {
    const x = k => 116 + k * 41, Y = 70; s.node(44, Y, 'shopping-cart', 'shop', null, 'pbox', 70, 66); s.box(92, Y - 23, 300, 46, null, null, 'chan'); s.slots(x(0), Y, 7, 41, 34, 30);
    const off = Array.from({ length: 7 }, (_, k) => s.t(x(k), Y + 52, k, 'mono')); s.hide(off); s.t(84, Y + 52, 'offset', 'lb', 'end'); const rec = [], foot = s.t(200, 292, '', 'big');
    const add = (k, at) => { const o = s.item('r' + k, 60, Y, 'ready', 32); s.hide(o); s.fade(o, 1, .1, at); s.mv(o, x(k), Y, .45, at); s.show(off[k], at + .4, .2); rec[k] = o; };
    s.t(84, 158, 'billing', 'nm sm', 'end'); s.t(84, 208, 'e-mail', 'nm sm', 'end'); s.wire('M96 153H392', 'dash'); s.wire('M96 203H392', 'dash'); const b = s.tok('', x(0), 153, 'run', 11), e = s.tok('', x(0), 203, 'vio', 11);
    const walk = (o, a, z, at, c) => { for (let k = a; k < z; k++) { s.pop(rec[k], at + (k - a) * .5, 1.25); s.mv(o, x(k + 1), null, .4, at + (k - a) * .5 + .1); } };
    s.step('The shop writes orders into a log. Each record goes to the end and gets the next number: its offset.', 'producer.produce', () => { [0, 1, 2, 3].forEach(k => add(k, k * .4)); s.w(1.9); });
    s.step('Billing reads from the front. Its marker moves on, but the records stay in the log. Reading deletes nothing.', 'c.poll', () => { walk(b, 0, 4, .1); s.txt(foot, 'a marker moves, the log stays'); s.w(2.2); });
    s.step('E-mail starts later and reads the very same records, with its own marker. Neither reader disturbs the other.', 'group.id', () => { walk(e, 0, 3, .1); s.txt(foot, 'each reader has its own place'); s.w(1.7); });
    s.step('Billing had a bug yesterday? Move its marker back and read again. This is called a replay.', 'auto.offset.reset', () => { s.mv(b, x(1), null, .6, .1); s.cls(b, 'block', .1); s.txt(foot, 'replay from offset 1', .3); walk(b, 1, 4, 1); s.cls(b, 'run', 1); s.w(2.6); });
    s.step('Old records go away by age or size, by default after 7 days. It does not matter whether anyone has read them.', null, () => { [4, 5].forEach((k, i) => add(k, i * .35)); [0, 1].forEach((k, i) => { s.cls(rec[k], 'err', 1 + i * .2); s.fade(rec[k], 0, .4, 1.3 + i * .2); s.fade(off[k], 0, .4, 1.3 + i * .2); }); s.txt(foot, 'deleted by age, not by reading', 1.2); s.w(2.1); });
  }
};

SC.partitions = {
  h: 348, alt: 'Records are hashed by key and appended to one of three partitions',
  build(s) {
    const y = i => 146 + i * 54, x = k => 84 + k * 63; s.node(52, 50, 'shopping-cart', 'producer', null, 'pbox', 86, 66); const h = s.box(136, 26, 176, 48, 'hash(key) % 3', null, 'mbox', { c: 1 }); s.wire('M95 50H136');
    [0, 1, 2].forEach(i => { lane(s, 48, y(i), 344, 'P' + i); s.slots(x(0), y(i), 5, 63, 56, 28); }); const c = [0, 0, 0], foot = s.t(200, 326, '', 'big'), all = {};
    const add = (l, i, at, cls = 'ready') => { const o = s.item(l, 52, 50, cls, 54); s.hide(o); s.fade(o, 1, .1, at); s.mv(o, 224, 50, .3, at); s.pop(h, at + .3, 1.05); s.mv(o, x(c[i]++), y(i), .4, at + .4); all[l] = o; };
    s.step('A topic is split into partitions. Each one is a separate log and can live on a different machine.', 'partitions', () => { s.pop(h, .2, 1.05); s.w(.7); });
    s.step('The key decides where a record goes. The producer hashes "asha" and takes the remainder: partition 0.', 'murmur2(', () => { add('asha', 0, 0); s.txt(foot, 'asha goes to P0', .8); s.w(1); });
    s.step('Other keys land elsewhere. The same key always gives the same partition, so everything about Asha is in one line, in order.', '-> P', () => { [['priya', 1], ['asha', 0], ['meena', 2], ['ravi', 0], ['asha', 0]].forEach(([l, i], n) => add(l, i, n * .45)); s.txt(foot, 'same key, same partition', 1.5); s.w(2.8); });
    s.step('Without a key, Kafka fills one partition for a whole batch, then switches to another. That is fast, but gives no order.', null, () => { [['–', 1], ['–', 1], ['–', 2], ['–', 2]].forEach(([l, i], n) => add(l, i, n * .3 + (n > 1 ? .3 : 0), 'idle')); s.txt(foot, 'no key: batches take turns', .4); s.w(2.1); });
    s.step('Order is promised inside one partition only. Between P0 and P1 nobody knows which record will be handled first.', 'assert', () => { s.txt(foot, 'order per partition, not per topic'); s.pop(foot); s.w(.6); });
  }
};

SC.segments = {
  h: 366, alt: 'Finding offset 2057 by choosing a segment file, a sparse index entry and a short scan',
  build(s) {
    const F = [['0.log', '0 to 999'], ['1000.log', '1000 to 1999'], ['2000.log', '2000 to now']].map(([a, b], i) => s.box(8 + i * 131, 32, 122, 56, a, b, 'chip')); s.t(8, 20, 'folder orders-0', 'nm sm', 'start');
    s.box(8, 112, 190, 118, '2000.index', null, 'chan'); const rows = [['2000', 'byte 0'], ['2040', 'byte 4096'], ['2080', 'byte 8192']].map(([a, b], i) => { const y = 158 + i * 25; return [s.bar(16, y - 16, 0, 23, 'ready'), s.t(24, y, a, 'mono', 'start'), s.t(92, y, b, 'mono', 'start')]; });
    const q = s.item('2057?', 300, 140, 'val', 60), qt = s.t(300, 180, 'which byte?', 'lb'); s.hide([q, qt]);
    const X = o => 24 + (o - 2000) * 3.2; s.box(8, 258, 384, 40, null, null, 'chip'); [2000, 2040, 2080].forEach(o => { s.over(s.wire(`M${X(o)} 258V298`)); s.t(X(o), 316, o, 'mono'); }); s.t(392, 250, '2000.log, up close', 'lb', 'end');
    const scan = s.bar(X(2040), 268, 0, 20, 'run'), foot = s.t(200, 348, '', 'big'), nw = s.item('new', 340, 60, 'val', 40); s.hide(nw);
    s.step('On disk a partition is a folder of files called segments. The file name is the first offset inside.', 'segments = [', () => { F.forEach((f, i) => s.pop(f, i * .2, 1.05)); s.w(.9); });
    s.step('New records are only added to the end of the last file. Disks are very fast at that: no searching, no jumping.', null, () => { s.cls(F[2], 'chip on'); [0, .6].forEach(t => { s.mv(nw, 350, 140, .01, t); s.fade(nw, 1, .1, t + .02); s.mv(nw, 350, 70, .4, t + .05); s.fade(nw, 0, .1, t + .48); }); s.txt(foot, 'append only'); s.w(1.3); });
    s.step('A consumer asks for offset 2057. Step one: pick the file. It is the last one that starts before 2057.', 'bisect_right(segments', () => { s.show([q, qt]); s.pop(q, .3); s.cls(F[2], 'chip', 0); F.forEach((f, i) => s.pop(f, .6 + i * .25, 1.05)); s.cls(F[2], 'chip on', 1.2); s.txt(foot, 'file 2000.log', 1.2); s.w(1.6); });
    s.step('Step two: a small index says where some offsets begin. The nearest one before 2057 is 2040, at byte 4096.', 'bisect_right([o', () => { s.wd(rows[0][0], 174, .2, .1); s.wd(rows[0][0], 0, .1, .5); s.wd(rows[1][0], 174, .2, .6); rows[1].slice(1).forEach(t => s.cls(t, 'dark', .75)); s.txt(foot, 'jump to byte 4096', .8); s.w(1.2); });
    s.step('Step three: jump there and read on for 17 records. The index stays small, because it does not list every record.', 'offset - start', () => { s.wd(scan, 17 * 3.2, 1.1, .2); s.txt(foot, 'read 17 records, found', 1.2); s.pop(q, 1.3); s.w(1.7); });
    s.step('Cleaning up is cheap too. When a whole segment is older than the limit, Kafka just deletes the file.', null, () => { s.cls(F[0], 'chip err', .1); s.fade(F[0], .12, .5, .6); s.txt(foot, 'old file gone'); s.w(1.2); });
  }
};

SC.compaction = {
  h: 316, alt: 'Compaction removes older records of a key and keeps the newest',
  build(s) {
    const L = [['asha', 'Pune'], ['ravi', 'Delhi'], ['asha', 'Mumbai'], ['john', 'Goa'], ['ravi', 'null'], ['asha', 'Nagpur']], x = k => 42 + k * 63; s.t(8, 22, 'topic: customer-address', 'nm sm', 'start'); s.box(8, 36, 384, 78, null, null, 'chan');
    const r = L.map(([k, v], i) => ({ o: s.item(k, x(i), 62, 'ready', 52), v: s.t(x(i), 98, v, 'lb'), n: s.t(x(i), 132, i, 'mono') })), foot = s.t(200, 294, '', 'big');
    r.forEach(q => s.hide([q.o, q.v, q.n])); const T = s.box(90, 160, 220, 96, 'latest address', null, 'donebox'), a = s.t(106, 208, '', 'mono', 'start'), b = s.t(106, 234, '', 'mono', 'start'); s.hide([T]);
    s.step('Each record says "this customer now lives there". Asha moved twice, so the log holds three records for her.', 'log = [', () => { r.forEach((q, i) => { s.show([q.o, q.v, q.n], i * .25); s.pop(q.o, i * .25); }); s.w(1.8); });
    s.step('Only the newest record of each key still matters. The cleaner marks the older ones.', 'latest = {', () => { [0, 1, 2].forEach((k, i) => { s.cls(r[k].o, 'err', .3 + i * .25); s.shake(r[k].o, .3 + i * .25); }); [3, 4, 5].forEach(k => s.cls(r[k].o, 'val', .3)); s.txt(foot, 'newest per key wins', .4); s.w(1.3); });
    s.step('In the background it rewrites the files without them. The others keep their offsets, so readers are not confused.', 'latest[r[1]]', () => { [0, 1, 2].forEach(k => s.fade([r[k].o, r[k].v, r[k].n], 0, .5)); s.txt(foot, 'offsets keep their numbers', .5); s.w(.9); });
    s.step('A record with an empty value is a tombstone: "delete Ravi". After about a day the tombstone goes too.', 'tombstone', () => { s.cls(r[4].o, 'block'); s.pop(r[4].o, .1); s.fade([r[4].o, r[4].v, r[4].n], 0, .5, 1.1); s.txt(foot, 'null = delete this key'); s.w(1.7); });
    s.step('A new service reads this short log from the start and knows every current address. The topic works like a table.', 'compact(log)', () => { s.show(T); s.pop(r[3].o, .5); s.txt(a, 'john    Goa', .7); s.pop(r[5].o, 1); s.txt(b, 'asha    Nagpur', 1.2); s.txt(foot, 'a log you can use as a table', 1.3); s.w(1.7); });
  }
};

SC.producer = {
  h: 386, alt: 'Records are collected into batches per partition and sent by a background thread',
  build(s) {
    s.node(46, 44, 'code', 'your code', null, 'pbox', 82, 64); const se = s.box(116, 22, 122, 44, 'serialize', null, 'mbox', { c: 1 }), pa = s.box(262, 22, 130, 44, 'pick partition', null, 'mbox', { c: 1 }); s.wire('M87 44H116'); s.wire('M238 44H262');
    s.box(8, 90, 384, 144, 'Buffer in memory', null, 'parkbox'); s.t(384, 110, '32 MB', 'lb', 'end'); const y = i => 138 + i * 35, x = k => 86 + k * 42, B = [0, 1, 2].map(i => { s.t(40, y(i) + 5, 'P' + i, 'mono'); s.slots(x(0), y(i), 5, 42, 34, 26); return s.t(300, y(i) + 5, '', 'lb', 'start'); });
    const sn = s.node(84, 296, 'refresh-cw', 'sender', null, 'mbox', 96, 66), br = s.node(316, 296, 'server', 'broker', null, 'pbox', 96, 66), w = s.wire('M132 296H268'), foot = s.t(200, 364, '', 'big'), c = [0, 0, 0], its = [[], [], []];
    const add = (i, at) => { const o = s.item('', 46, 44, 'ready', 26); s.hide(o); s.fade(o, 1, .1, at); s.mv(o, 177, 44, .2, at); s.mv(o, 327, 44, .2, at + .22); s.mv(o, x(c[i]++), y(i), .35, at + .45); its[i].push(o); };
    s.step('Your code calls send. The record becomes bytes, gets a partition, and send returns at once. Nothing is on the network yet.', 'producer.produce', () => { s.pop(se, .25, 1.05); s.pop(pa, .5, 1.05); add(0, 0); s.txt(foot, 'send() does not wait', .8); s.w(1); });
    s.step('Records for the same partition collect in one batch. A batch waits up to linger.ms for company, or until it is full.', ['linger.ms', 'batch.size'], () => { [0, 1, 0, 2, 0, 1, 0].forEach((i, n) => add(i, n * .22)); s.txt(foot, 'small records share a ride', .6); s.w(2.2); });
    s.step('P0 is full. A second thread, the sender, takes the ready batches and squeezes them (compression).', 'compression.type', () => { s.txt(B[0], 'full', 0); s.txt(B[1], 'time is up', .3); its[0].concat(its[1]).forEach((o, i) => { s.cls(o, 'run', .1 + i * .03); s.mv(o, 84, 296, .5, .5 + i * .05); s.fade(o, 0, .1, .95 + i * .05); }); s.txt(foot, 'full or waited long enough', .3); s.cls(sn, 'mbox on', .9); s.w(1.6); });
    s.step('One request carries several batches to the broker. Up to 5 requests may be on the way at the same time.', null, () => { s.txt(B[0], ''); s.txt(B[1], ''); s.cls(w, 'on'); s.pkt([132, 296], [270, 296], 'P0 P1', 'val', .8, .1); s.cls(br, 'pbox on', .9); s.txt(foot, '7 records, 1 request', .3); s.w(1.3); });
    s.step('The broker answers, and your callback runs once per record. Only now do you know that it was stored.', 'def on_delivery', () => { s.cls(br, 'pbox'); s.cls(w, ''); s.cls(sn, 'mbox'); s.pkt([270, 296], [132, 296], 'ok', 'done', .5, .1); s.flow([[84, 262], [46, 80]], 'ok', 'done', .5, .7); s.txt(foot, 'always check the callback', .8); s.w(1.5); });
  }
};

SC.acks = {
  h: 326, alt: 'A record is sent to a leader with two followers, and the leader fails',
  params: [{ k: 'a', label: 'acks (-1 is all)', opts: [0, 1, -1], def: 1 }],
  build(s) {
    const a = s.p.a, P = [54, 130], L = [206, 130], F = [[340, 62], [340, 198]]; s.wire('M96 130H162'); const wf = F.map(([x, y]) => s.wire(`M248 ${130 + (y - 130) * .3}L296 ${y}`));
    const pr = s.node(...P, 'shopping-cart', 'producer', 'waiting', 'pbox', 88, 80), le = s.node(...L, 'server', 'B1 leader', 'empty', 'pbox', 92, 80), fo = F.map((q, i) => s.node(...q, 'server', 'B' + (i + 2), 'empty', 'chip', 88, 80)), foot = s.t(200, 304, '', 'big'), sub = s.t(200, 270, '', 'lb');
    const all = a === -1, lab = all ? 'acks=all' : 'acks=' + a; s.t(8, 24, lab, 'nm', 'start');
    s.step('A payment of 500 rupees is sent to the leader of the partition. B2 and B3 hold copies.', 'p.produce', () => { s.pkt([98, 130], [160, 130], 'Rs 500', 'val', .6, .2); if (a) { s.txt(le.s, 'Rs 500', .85); s.cls(le, 'pbox on', .85); } else { s.txt(pr.s, 'says ok', .2); s.cls(pr, 'pbox ok', .2); } s.w(1.1); });
    if (a === 0) {
      s.step('With acks=0 the producer does not wait for an answer. It says "ok" the moment the bytes leave.', '"acks": acks', () => { s.txt(foot, 'fastest, no proof'); s.pop(pr, .1, 1.05); s.w(.6); });
      s.step('If the connection breaks right now, or the leader is just restarting, the record is gone.', 'acks=0', () => { s.cls(le, 'pbox err', .1); s.shake(le, .1); s.txt(le.s, 'down', .1); s.txt(foot, 'payment lost', .6); s.w(1); });
      s.step('Nobody notices. The producer never asked, so it cannot retry. Use this only for data you can afford to lose, such as metrics.', 'result == [None]', () => { s.txt(sub, 'no error, no retry'); s.pop(foot); s.w(.6); });
    } else if (a === 1) {
      s.step('With acks=1 the leader writes it to its own log and answers right away. The copies are not made yet.', '"acks": acks', () => { s.pkt([160, 130], [98, 130], 'ok', 'done', .5, .1); s.txt(pr.s, 'says ok', .6); s.cls(pr, 'pbox ok', .6); s.txt(foot, 'one copy so far', .6); s.w(1); });
      s.step('In exactly this moment the leader dies. B2 and B3 never got the record.', 'acks=1', () => { s.cls(le, 'pbox err', .1); s.shake(le, .1); s.txt(le.s, 'dead', .1); wf.forEach(w => s.cls(w, 'bad', .2)); s.txt(foot, 'the only copy is gone', .3); s.w(.8); });
      s.step('B2 becomes the new leader, without the payment. The producer was told "ok", but the record is lost.', 'result == [None]', () => { s.cls(fo[0], 'chip on', .2); s.txt(fo[0].t, 'B2 leader', .2); s.pop(fo[0], .2, 1.06); s.txt(foot, 'said ok, but lost', .7); s.w(1); });
    } else {
      s.step('With acks=all the leader does not answer yet. First the in-sync followers fetch the record and store it.', '"acks": acks', () => { F.forEach((q, i) => { s.pkt([250, 130], [q[0] - 46, q[1]], '500', 'val', .5, .1 + i * .3); s.cls(wf[i], 'on', .1 + i * .3); s.txt(fo[i].s, 'Rs 500', .65 + i * .3); s.cls(fo[i], 'chip ok', .65 + i * .3); }); s.txt(foot, 'three copies', 1.1); s.w(1.4); });
      s.step('Now it answers "ok". This takes a little longer, usually a few milliseconds.', 'result == [None]', () => { wf.forEach(w => s.cls(w, '')); s.pkt([160, 130], [98, 130], 'ok', 'done', .5, .1); s.txt(pr.s, 'says ok', .6); s.cls(pr, 'pbox ok', .6); s.w(1); });
      s.step('The leader dies. B2 takes over and has the payment. What was confirmed stays safe.', 'acks=all', () => { s.cls(le, 'pbox err', .1); s.shake(le, .1); s.txt(le.s, 'dead', .1); s.cls(fo[0], 'chip on', .7); s.txt(fo[0].t, 'B2 leader', .7); s.pop(fo[0], .7, 1.06); s.txt(foot, 'said ok, and still there', 1); s.w(1.4); });
    }
  }
};

SC.idempotent = {
  h: 340, alt: 'A repeated record is recognised by its sequence number and dropped',
  build(s) {
    const pr = s.node(58, 66, 'shopping-cart', 'producer', 'id 7', 'pbox', 96, 84), x = k => 212 + k * 62; s.box(160, 24, 232, 126, 'partition 0', null, 'chan'); s.slots(x(0), 78, 3, 62, 54, 30); const last = s.t(176, 134, 'last number from id 7:', 'lb', 'start'), n = s.t(320, 135, 'none', 'val', 'start');
    s.wire('M106 66H160'); s.box(8, 186, 384, 70, 'what the broker does', null, 'mbox'); const say = s.t(200, 238, '', 'nm sm'), foot = s.t(200, 312, '', 'big');
    const send = (l, no, at) => { const o = s.item(l, 58, 66, 'val', 56), t = s.t(58, 36, '', 'mono'); s.hide(o); s.fade(o, 1, .1, at); s.mv(o, 170, 78, .5, at); return o; };
    s.step('The producer gets an id, here 7, and counts what it sends to each partition: 0, 1, 2 and so on.', 'self.last = [], {}', () => { s.pop(pr, .1, 1.06); s.txt(foot, 'id 7, next number 0', .3); s.w(.7); });
    let a; s.step('"Pay 500" arrives with number 0. The broker stores it, but its answer gets lost on the way back.', 'self.log.append', () => { a = send('#0 500', 0, 0); s.mv(a, x(0), 78, .3, .55); s.cls(a, 'ready', .9); s.txt(n, '0', .9); s.txt(say, '0 is new: store it', .7); const o = s.item('ok', 160, 112, 'done', 32); s.hide(o); s.fade(o, 1, .1, 1); s.mv(o, 128, 112, .3, 1); s.cls(o, 'err', 1.3); s.shake(o, 1.35); s.fade(o, 0, .2, 1.8); s.txt(foot, 'stored, but no answer', 1.4); s.w(2.1); });
    s.step('No answer, so the producer sends the same record again. Without a number, the customer would now pay twice.', 'so it is retried', () => { const o = send('#0 500', 0, .1); s.cls(o, 'block', .1); s.txt(foot, 'the same number again: 0', .3); s.txt(say, 'number 0? let me check', .6); s.mv(o, x(1), 78, .3, .7); s.w(1.1); s._r = o; });
    s.step('The broker compares: 0 is not newer than 0. It drops the copy and answers "ok" anyway.', 'if seq <= last', () => { s.cls(s._r, 'err'); s.shake(s._r, .05); s.fade(s._r, 0, .3, .5); s.txt(say, '0 again: drop it, answer ok', .2); s.pkt([160, 112], [108, 90], 'ok', 'done', .5, .9); s.txt(foot, 'paid once', 1.2); s.w(1.6); });
    s.step('Number 1 follows and fits. If 2 were missing and 3 came first, the broker would refuse it, so the order is safe too.', 'seq != last + 1', () => { const o = send('#1 90', 1, 0); s.mv(o, x(1), 78, .3, .55); s.cls(o, 'ready', .9); s.txt(n, '1', .9); s.txt(say, '1 follows 0: store it', .7); s.txt(foot, 'no doubles, no gaps', 1); s.w(1.3); });
  }
};

/* ---------- part 3 (brokers) and part 4 (consumers) ---------- */
SC.replication = {
  h: 336, alt: 'A leader and two followers, with the high watermark moving when copies are complete',
  build(s) {
    const y = i => 56 + i * 64, x = k => 122 + k * 46, N = ['B1', 'B2', 'B3'], role = ['leader', 'follower', 'follower'], rl = []; const bx = N.map((n, i) => { s.t(8, y(i) - 1, n, 'nm', 'start'); rl[i] = s.t(8, y(i) + 16, role[i], 'lb', 'start'); const b = s.box(94, y(i) - 23, 298, 46, null, null, i ? 'chip' : 'chan'); s.slots(x(0), y(i), 6, 46, 36, 30); return b; });
    const it = [[], [], []], put = (b, k, at, from) => { const o = s.item(k, x(k), from == null ? y(b) : y(from), b ? 'ready' : 'val', 34); s.hide(o); s.fade(o, 1, .1, at); if (from != null) s.mv(o, x(k), y(b), .4, at); it[b].push(o); return o; };
    const hw = s.over(s.wire('M0 26V214', 'on')), hl = s.t(99, 236, 'high watermark', 'val'), foot = s.t(200, 312, '', 'big'); s.hide([hw, hl]); hw.v.x = 99; const HW = (k, at) => { s.mv(hw, 99 + k * 46, null, .5, at); s.mv(hl, Math.min(320, 99 + k * 46), null, .5, at); };
    s.step('Each partition has copies on several brokers. One is the leader. Producers write to it, and consumers normally read from it.', null, () => { bx.forEach((b, i) => s.pop(b, i * .15, 1.03)); s.txt(foot, 'three copies of one partition'); s.w(.8); });
    s.step('Three records arrive at the leader. The followers ask for new data all the time, and copy it.', 'end = {', () => { [0, 1, 2].forEach(k => { put(0, k, k * .3); put(1, k, .6 + k * .3, 0); put(2, k, .8 + k * .3, 0); }); s.txt(foot, 'followers fetch from the leader', .6); s.w(2); });
    s.step('All in-sync copies have records 0 to 2. The high watermark marks that point. Consumers may read only what lies before it.', 'min(end[b]', () => { s.show([hw, hl]); HW(3, .2); it[0].forEach((o, i) => s.cls(o, 'done', .7 + i * .1)); s.txt(foot, 'left of the line = safe', .7); s.w(1.1); });
    s.step('Two more records. B2 copies them, but B3 is slow. The line has to wait for the slowest in-sync copy.', 'high_watermark()', () => { [3, 4].forEach((k, i) => { put(0, k, i * .3); put(1, k, .5 + i * .3, 0); }); s.cls(bx[2], 'chip warn', .9); s.shake(bx[2], .9); s.txt(rl[2], 'slow', .9); s.txt(foot, '3 and 4 not readable yet', 1); s.w(1.4); });
    s.step('After 30 seconds behind, B3 is dropped from the in-sync list (ISR). Now two copies are enough, and the line moves on.', 'isr.remove', () => { s.cls(bx[2], 'chip err', .2); s.txt(rl[2], 'not in ISR', .2); HW(5, .6); [3, 4].forEach(k => s.cls(it[0][k], 'done', 1.1)); s.txt(foot, 'B3 may return once it has caught up', 1.1); s.w(1.5); });
  }
};

SC.failover = {
  h: 366, alt: 'The leader fails, a follower takes over, and writes stop when too few copies remain',
  build(s) {
    const X = [68, 200, 332], ct = s.box(110, 14, 180, 44, 'controller', null, 'mbox', { c: 1 }), b = X.map((x, i) => s.node(x, 140, 'server', 'B' + (i + 1), i ? 'follower' : 'leader', i ? 'chip' : 'chip on', 104, 80)), w = X.map(x => s.wire(`M200 58L${x} 100`, 'dash'));
    s.t(8, 216, 'in sync (ISR)', 'nm sm', 'start'); const isr = X.map((x, i) => s.tok('B' + (i + 1), 190 + i * 60, 211, 'done', 15)), min = s.t(392, 216, 'min 2', 'lb', 'end'), pr = s.node(200, 280, 'shopping-cart', 'producer', null, 'pbox', 96, 60), foot = s.t(200, 348, '', 'big');
    const wr = (i, at, ok = 1) => { const o = s.item('write', 200, 262, 'val', 52); s.hide(o); s.fade(o, 1, .1, at); s.via(o, [[X[i] + (i === 1 ? 74 : i ? -70 : 70), 236], [X[i], 160]], .35, at); if (!ok) { s.cls(o, 'err', at + .7); s.shake(o, at + .72); } s.fade(o, 0, .2, at + (ok ? .75 : 1.2)); };
    s.step('Three copies, all in sync. The rule here: a write needs at least 2 in-sync copies (min.insync.replicas=2).', 'MIN_ISR = 2', () => { wr(0, .1); s.pop(isr, .9); s.txt(foot, '3 of 3 in sync'); s.w(1.3); });
    s.step('B1 crashes. It stops sending heartbeats, and after 9 seconds the controller counts it as dead.', 'def elect', () => { s.cls(b[0], 'chip err', .1); s.shake(b[0], .1); s.txt(b[0].s, 'dead', .1); s.cls(w[0], 'bad', .4); s.cls(ct, 'mbox warn', .7); s.cls(isr[0], 'err', .9); s.fade(isr[0], .15, .3, 1.2); s.txt(foot, 'no heartbeat from B1', .7); s.w(1.6); });
    s.step('It picks a new leader from the in-sync copies: B2. Clients learn this from fresh metadata and carry on by themselves.', 'b in isr and b in alive', () => { s.cls(ct, 'mbox on'); s.pkt([200, 60], [200, 100], 'lead', 'vio', .4, .1); s.cls(b[1], 'chip on', .5); s.txt(b[1].s, 'leader', .5); s.pop(b[1], .5, 1.06); s.cls(ct, 'mbox', .8); wr(1, 1); s.txt(foot, '2 of 3 in sync, still fine', 1); s.w(2); });
    s.step('Now B3 fails too. Only one copy is left. With acks=all Kafka refuses the write instead of taking a risk.', 'NotEnoughReplicas', () => { s.cls(b[2], 'chip err', .1); s.shake(b[2], .1); s.txt(b[2].s, 'dead', .1); s.cls(w[2], 'bad', .2); s.cls(isr[2], 'err', .4); s.fade(isr[2], .15, .3, .7); wr(1, .9, 0); s.txt(foot, 'reads work, writes are refused', 1.6); s.w(2.4); });
    s.step('B1 returns, copies what it missed, and joins the in-sync list again. Writes work again, and nothing was lost.', 'write({"B2", "B3"})', () => { s.cls(b[0], 'chip', .1); s.txt(b[0].s, 'follower', .1); s.cls(w[0], 'dash', .1); s.pkt([150, 140], [118, 140], '', 'ready', .5, .3); s.fade(isr[0], 1, .3, 1); s.cls(isr[0], 'done', 1); s.pop(isr[0], 1); wr(1, 1.3); s.txt(foot, 'safe first, available second', 1.3); s.w(2.3); });
  }
};

SC.kraft = {
  h: 360, alt: 'Three controllers agree on a metadata log and brokers copy it',
  build(s) {
    const X = [72, 200, 328], bX = [56, 152, 248, 344]; s.t(8, 20, 'controllers', 'nm sm', 'start'); const c = X.map((x, i) => s.node(x, 72, i ? 'cpu' : 'landmark', 'K' + (i + 1), 'log up to 41', i ? 'mbox' : 'mbox on', 112, 80));
    const wc = [s.wire('M128 72H144'), s.over(s.wire('M72 112V126H328V112'))]; s.t(8, 206, 'brokers', 'nm sm', 'start'); const br = bX.map((x, i) => s.node(x, 254, 'server', 'B' + (i + 1), 'has 41', 'pbox', 86, 74)), foot = s.t(200, 340, '', 'big'), act = s.t(72, 146, 'active', 'val');
    s.step('Someone must know which topics exist and who leads what. In Kafka this is itself a log, kept by a few controllers.', null, () => { c.forEach((q, i) => s.pop(q, i * .15, 1.05)); s.txt(foot, 'cluster facts, stored as a log', .3); s.w(.8); });
    s.step('"Create topic orders." The active controller writes it as entry 42 and sends it to the other two.', 'majority(controllers)', () => { s.flow([[200, 170], [110, 118]], 'create topic', 'val', .6, .1); s.txt(c[0].s, 'log up to 42', .8); s.pop(c[0], .8, 1.06); s.pkt([110, 126], [200, 126], '42', 'vio', .5, 1); s.txt(c[1].s, 'log up to 42', 1.5); s.cls(c[1], 'mbox ok', 1.5); s.txt(foot, 'entry 42: create topic orders', .8); s.w(1.9); });
    s.step('Two of three have it. That is a majority, so the entry counts. K3 can be slow without stopping anyone.', 'must agree', () => { s.txt(foot, '2 of 3 = decided'); s.pop(foot, .1); s.txt(c[2].s, 'log up to 42', 1); s.w(1.2); });
    s.step('Brokers fetch the new entries, just like a consumer reads a topic. Now all of them know "orders".', null, () => { bX.forEach((x, i) => { s.pkt([Math.min(320, Math.max(80, x)), 160], [x, 220], '42', 'ready', .5, i * .15); s.txt(br[i].s, 'has 42', .55 + i * .15); s.cls(br[i], 'pbox ok', .55 + i * .15); }); s.txt(foot, 'brokers read along', .6); s.w(1.4); });
    s.step('The active controller dies. The others vote, and K2 takes over. It has the whole log in memory, so this is quick.', 'may fail', () => { s.cls(c[0], 'mbox err', .1); s.shake(c[0], .1); s.txt(c[0].s, 'dead', .1); s.fade(act, 0, .2, .2); s.pkt([300, 126], [226, 126], 'vote', 'vio', .5, .5); s.cls(c[1], 'mbox on', 1.1); s.mv(act, 200, null, .01, .8); s.fade(act, 1, .2, 1.1); s.pop(c[1], 1.1, 1.06); s.txt(foot, '3 controllers survive 1 failure', 1.2); s.w(1.6); });
  }
};

SC.groups = {
  h: 356, alt: 'Four partitions shared inside one group, and read completely by a second group',
  build(s) {
    const X = k => 45 + k * 77.5, p = [0, 1, 2, 3].map(i => s.box(X(i) - 34, 30, 68, 42, 'P' + i, null, 'chan', { c: 1 })); s.t(8, 20, 'topic: orders', 'nm sm', 'start');
    s.box(6, 118, 388, 88, null, null, 'lane'); s.t(16, 197, 'group: billing', 'nm sm', 'start'); s.box(6, 236, 388, 70, null, null, 'lane'); s.t(16, 296, 'group: e-mail', 'nm sm', 'start'); const foot = s.t(200, 336, '', 'big');
    const c = [0, 1, 2, 3, 4].map(i => s.tok('C' + (i + 1), X(i), 152, 'run', 17)); s.hide(c.slice(1)); const set = n => [0, 1, 2, 3].map(i => s.over(s.wire(`M${X(i)} 72C${X(i)} 100 ${X(i % n)} 100 ${X(i % n)} 135`, 'on'))), W = { 1: set(1), 2: set(2), 4: set(4) }; s.hide([...W[1], ...W[2], ...W[4]]);
    const sw = (a, b, at) => { if (a) s.fade(W[a], 0, .2, at); s.show(W[b], at + .25); };
    s.step('One consumer in the group "billing". It has to read all four partitions alone.', '["C1"]))', () => { s.show(W[1]); s.txt(foot, 'one reader, four partitions'); s.pop(c[0], .2); s.w(.7); });
    s.step('A second one starts with the same group name. Kafka splits the work: two partitions each. You configure nothing.', '["C1", "C2"]))', () => { s.show(c[1]); s.pop(c[1]); sw(1, 2, .3); s.txt(foot, 'two each', .6); s.w(1); });
    s.step('With four consumers each has exactly one partition. This is as parallel as it gets.', '% len(consumers)', () => { s.show([c[2], c[3]]); s.pop([c[2], c[3]]); sw(2, 4, .3); s.txt(foot, 'one each', .6); s.w(1); });
    s.step('A fifth has nothing to do. Two readers on one partition would destroy the order, so the group never allows it.', 'C5 gets nothing', () => { s.show(c[4]); s.cls(c[4], 'idle', .3); s.shake(c[4], .3); s.txt(foot, 'C5 waits as a spare', .5); s.w(.9); });
    const e = s.tok('E1', X(1.5), 262, 'vio', 17), we = [0, 1, 2, 3].map(i => s.over(s.wire(`M${X(i)} 72C${X(i)} 170 ${X(1.5)} 160 ${X(1.5)} 245`, 'vio'))); s.hide([e, ...we]);
    s.step('Another group is a different story. "E-mail" gets every record too, with its own offsets. Groups do not share, they repeat.', null, () => { s.show(e); s.pop(e); s.fade([...W[4], ...c], .3, .3, .2); s.show(we, .3); s.txt(foot, 'same group shares, other group repeats', .5); s.w(1.1); });
  }
};

SC.commit = {
  h: 384, alt: 'Committing after work repeats a record after a crash, committing before work loses one',
  build(s) {
    const x = k => 40 + k * 50, mk2 = (Y, name) => { s.t(8, Y - 34, name, 'nm sm', 'start'); s.box(14, Y - 22, 262, 44, null, null, 'chan'); const r = [0, 1, 2, 3, 4].map(k => s.item(k, x(k), Y, 'ready', 32)), n = r.map((_, k) => s.t(x(k), Y + 62, '', 'mono')), m = s.over(s.wire(`M0 ${Y - 27}V${Y + 27}`, 'on')); m.v.x = 15; const ml = s.t(296, Y + 62, 'times handled', 'lb', 'start'); return { r, n, m, c: s.node(334, Y, 'cpu', 'consumer', 'running', 'pbox', 98, 72) , Y }; };
    const A = mk2(64, 'Work first, then commit'), B = mk2(224, 'Commit first, then work'), foot = s.t(200, 364, '', 'big'), go = (q, k, at) => s.mv(q.m, 15 + k * 50, null, .3, at), did = (q, k, n, at) => { s.pop(q.r[k], at, 1.25); s.cls(q.r[k], 'done', at + .1); s.txt(q.n[k], n + '×', at + .1); };
    s.t(15, 104, '', 'lb');
    s.step('A commit saves "I am done up to here". The yellow line is that mark. A restarted consumer continues from it.', 'consumer.commit', () => { [A, B].forEach(q => s.pop(q.c, .2, 1.05)); s.txt(foot, 'yellow line = committed offset'); s.w(.7); });
    s.step('As long as nothing fails, both ways look the same. Records 0 and 1 are handled once.', 'handle(msg)', () => { [0, 1].forEach(k => { did(A, k, 1, k * .7); go(A, k + 1, k * .7 + .3); go(B, k + 1, k * .7); did(B, k, 1, k * .7 + .3); }); s.w(1.5); });
    s.step('Now both crash in the middle of record 2. Above, the work was done but not committed. Below, it was committed but not done.', ['1. do the work', '2. then move'], () => { did(A, 2, 1, 0); go(B, 3, 0); [A, B].forEach(q => { s.cls(q.c, 'pbox err', .6); s.shake(q.c, .6); s.txt(q.c.s, 'crashed', .6); }); s.txt(foot, 'crash between the two steps', .6); s.w(1.1); });
    s.step('They restart at the mark. Above, record 2 is handled a second time. Below, it is skipped and never handled.', 'consumer.poll', () => { [A, B].forEach(q => { s.cls(q.c, 'pbox ok'); s.txt(q.c.s, 'restarted'); }); did(A, 2, 2, .4); s.cls(A.n[2], 'val', .5); go(A, 3, .8); s.cls(B.r[2], 'err', .4); s.txt(B.n[2], '0×', .4); did(B, 3, 1, .9); go(B, 4, .7); did(A, 3, 1, 1.2); go(A, 4, 1.5); s.txt(foot, 'once more, or never', .6); s.w(1.9); });
    s.step('Most teams choose the upper way and make work safe to repeat, for example "insert order 2 only if it is not there".', 'enable.auto.commit', () => { s.txt(foot, 'at least once + safe to repeat'); s.pop(foot, .1); s.fade([...B.r, ...B.n, B.m, B.c], .35, .4, .2); s.w(.8); });
  }
};

SC.rebalance = {
  h: 384, alt: 'In the old protocol all partitions stop, in the new one only two partitions move',
  build(s) {
    const cX = [70, 200, 330], row = (Y, t) => { s.t(8, Y - 40, t, 'nm sm', 'start'); return cX.map((x, i) => { const b = s.box(x - 62, Y - 30, 124, 66, null, null, i < 2 ? 'pbox on' : 'chip'); b.l = s.t(x, Y + 28, i < 2 ? 'C' + (i + 1) + ' reading' : 'C3 new', 'lb'); return b; }); };
    const Y1 = 62, Y2 = 246, A = row(Y1, 'Classic, range assignor'), B = row(Y2, 'New protocol (Kafka 4)'), spot = (c, k) => cX[c] - 38 + k * 38; const mkT = Y => [0, 1, 2, 3, 4, 5].map(i => s.tok('P' + i, spot(Math.floor(i / 3), i % 3), Y - 6, 'run', 15)), a = mkT(Y1), b = mkT(Y2), foot = s.t(200, 366, '', 'big');
    const la = s.t(200, 168, '', 'lb'), lb = s.t(200, 313, '', 'lb'); s.hide([A[2], A[2].l, B[2], B[2].l]);
    s.step('Two consumers share six partitions. Now a third one starts, and the work must be divided again. This is a rebalance.', null, () => { s.show([A[2], A[2].l, B[2], B[2].l], .2); s.pop([A[2], B[2]], .3, 1.05); s.txt(foot, 'C3 wants to help', .3); s.w(.8); });
    s.step('The old way: everybody gives back everything first. For a moment nobody reads any partition.', 'def on_revoke', () => { a.forEach((o, i) => { s.mv(o, 65 + i * 54, 132, .5, .1 + i * .04); s.cls(o, 'block', .1 + i * .04); }); [0, 1].forEach(i => { s.cls(A[i], 'pbox err', .2); s.txt(A[i].l, 'stopped', .2); }); s.txt(la, '6 of 6 partitions stand still', .7); s.txt(foot, 'stop the world', .7); s.w(1.1); });
    s.step('Then the new plan is handed out, and all start again. In a big group this pause can take many seconds.', 'def on_assign', () => { a.forEach((o, i) => { s.mv(o, spot(Math.floor(i / 2), i % 2) + 19, Y1 - 6, .5, .1 + i * .05); s.cls(o, 'run', .7); }); A.forEach((q, i) => { s.cls(q, 'pbox on', .8); s.txt(q.l, `C${i + 1} reading`, .8); }); s.txt(la, '', .1); s.txt(foot, 'everybody starts again', .7); s.w(1.2); });
    s.step('The new way: the broker tells C1 to give up only P2, and C2 only P5. The other four are read without any break.', '"group.protocol"', () => { [2, 5].forEach(i => { s.cls(b[i], 'block', .1); s.mv(b[i], i === 2 ? 140 : 260, 308, .5, .2); }); s.txt(lb, '2 of 6 move', .5); s.txt(foot, 'four partitions never stop', .5); s.w(.9); });
    s.step('Then C3 gets these two. No common pause at all. Switch it on with group.protocol=consumer.', '"group.protocol"', () => { [2, 5].forEach((i, k) => { s.mv(b[i], spot(2, k) + 19, Y2 - 6, .5, k * .15); s.cls(b[i], 'run', .7); }); s.cls(B[2], 'pbox on', .7); s.txt(B[2].l, 'C3 reading', .7); s.txt(lb, '', .1); s.txt(foot, 'only what must move, moves', .7); s.w(1.1); });
  }
};

SC.exactlyonce = {
  h: 372, alt: 'Output and offset are written in one transaction and become visible together',
  build(s) {
    s.box(8, 34, 112, 62, 'orders', null, 'chan'); const inp = s.item('500', 64, 76, 'ready', 44), app = s.node(200, 74, 'cpu', 'tax app', 'idle', 'pbox', 100, 82), of = s.box(282, 22, 110, 62, 'offsets', null, 'chan'), iv = s.box(282, 104, 110, 62, 'invoices', null, 'chan'); s.wire('M120 66H150'); const w1 = s.wire('M250 62L282 54'), w2 = s.wire('M250 88L282 132');
    const tc = s.node(100, 210, 'landmark', 'transaction', 'nothing open', 'mbox', 150, 78), rd = s.node(316, 226, 'search', 'reader', 'sees nothing', 'pbox', 124, 78), w3 = s.wire('M170 115L120 171', 'dash'); s.wire('M337 166V187', 'dash'); const foot = s.t(200, 348, '', 'big'), sub = s.t(200, 300, '', 'lb');
    let a, b; const put = at => { a = s.item('90', 200, 74, 'block', 40); b = s.item('1', 200, 74, 'block', 40); s.hide([a, b]); s.fade([a, b], 1, .1, at); s.mv(a, 337, 146, .5, at); s.mv(b, 337, 64, .5, at + .3); s.cls(w2, 'warn', at); s.cls(w1, 'warn', at + .3); s.txt(tc.s, 'open', at); };
    s.step('An app reads an order, computes 18% tax and writes an invoice. Two things must happen together: the invoice and the new offset.', 'transactional.id', () => { s.flow([[64, 76], [200, 74]], '500', 'val', .6, .2); s.txt(app.s, 'working', .8); s.cls(app, 'pbox on', .8); s.w(1.1); });
    s.step('It opens a transaction and writes both. They are in the logs already, but marked as not yet confirmed.', ['begin_transaction', 'send_offsets_to'], () => { put(.1); s.txt(foot, 'written, but not confirmed', .7); s.w(1.1); });
    s.step('Crash! The coordinator cancels the open transaction. A reader with read_committed skips both entries.', 'read_committed', () => { s.cls(app, 'pbox err', .1); s.shake(app, .1); s.txt(app.s, 'crashed', .1); s.txt(tc.s, 'aborted', .7); s.cls(tc, 'mbox err', .7); s.cls([a, b], 'err', .8); s.cls([w1, w2], '', .8); s.fade([a, b], .0, .4, 1.3); s.txt(foot, 'as if it never happened', 1.2); s.w(1.8); });
    s.step('The app restarts. The offset did not move, so it reads the same order again and does the same work.', 'init_transactions', () => { s.cls(app, 'pbox on', .1); s.txt(app.s, 'working', .1); s.flow([[64, 76], [200, 74]], '500', 'val', .5, .2); s.cls(tc, 'mbox', .3); put(.8); s.txt(foot, 'try again', .3); s.w(1.8); });
    s.step('This time it commits. Invoice and offset become visible in the same moment. The result counts exactly once.', 'commit_transaction', () => { s.cls(w3, 'on'); s.txt(tc.s, 'committed', .3); s.cls(tc, 'mbox ok', .3); s.cls([a, b], 'done', .6); s.pop([a, b], .6); s.cls([w1, w2], '', .6); s.txt(rd.s, 'sees 90, once', .9); s.cls(rd, 'pbox ok', .9); s.txt(inp, '500', 0); s.cls(inp, 'idle', .6); s.txt(foot, 'both or neither', .9); s.w(1.3); });
    s.step('The promise ends at the edge of Kafka. An e-mail or a bank call made in between can still happen twice.', null, () => { s.txt(foot, 'exactly once, inside Kafka'); s.txt(sub, 'outside systems: make calls safe to repeat'); s.pop(foot, .1); s.w(.6); });
  }
};

SC.sharegroup = {
  h: 362, alt: 'Four workers take single records from one partition and confirm them one by one',
  build(s) {
    const x = k => 46 + k * 62, wx = k => 58 + k * 95; s.t(8, 22, 'one partition', 'nm sm', 'start'); s.box(8, 34, 384, 50, null, null, 'chan'); const r = [0, 1, 2, 3, 4, 5].map(k => s.item(k, x(k), 59, 'ready', 44)), st = r.map((_, k) => s.t(x(k), 104, '', 'lb'));
    const w = [0, 1, 2, 3].map(k => s.node(wx(k), 214, 'cpu', 'W' + (k + 1), 'free', 'pbox', 82, 76)), foot = s.t(200, 338, '', 'big'), sub = s.t(200, 292, '', 'lb'), wi = {};
    const take = (k, i, at, again) => { const L = s.wire(`M${x(k)} 110L${wx(i)} 176`, 'on'); s.hide(L); s.show(L, at, .15); wi[k] = L; s.cls(r[k], 'run', at); s.txt(st[k], again ? '2nd try' : 'locked', at); s.txt(w[i].s, 'record ' + k, at); s.cls(w[i], 'pbox on', at); }, done = (k, i, at) => { s.fade(wi[k], 0, .2, at); s.cls(r[k], 'done', at); s.pop(r[k], at); s.txt(st[k], 'done', at); s.txt(w[i].s, 'free', at); s.cls(w[i], 'pbox', at); };
    s.step('One partition and four workers. In a normal consumer group three of them would sit idle. A share group lifts that limit.', null, () => { w.forEach((q, i) => s.pop(q, i * .12, 1.05)); s.txt(foot, 'Kafka as a work queue', .4); s.w(.9); });
    s.step('Each worker takes different records from the same partition. A taken record is locked, by default for 30 seconds.', 'def acquire', () => { [0, 1, 2, 3].forEach(k => take(k, k, .1 + k * .25)); s.txt(foot, 'locked for 30 seconds', .8); s.w(1.3); });
    s.step('Records are confirmed one by one, in any order. Number 2 may finish before number 0. The strict order is the price.', 'def accept', () => { done(2, 2, .2); take(4, 2, .6); done(0, 0, 1); done(3, 3, 1.3); take(5, 3, 1.6); s.txt(foot, 'no order any more', .4); s.w(2); });
    s.step('Worker 2 crashes while holding record 1. The lock runs out, the record becomes free, and worker 1 takes it.', 'def release', () => { s.cls(w[1], 'pbox err', .1); s.shake(w[1], .1); s.txt(w[1].s, 'crashed', .1); s.fade(wi[1], 0, .3, .8); s.cls(r[1], 'ready', .8); s.txt(st[1], 'free again', .8); take(1, 0, 1.5, 1); done(1, 0, 2.3); s.txt(foot, 'nothing gets stuck', 1.5); s.w(2.6); });
    s.step('Kafka counts the tries. After 5 it gives up on a record, so one bad record cannot block the rest.', 'self.tries < MAX_TRIES', () => { done(4, 2, .1); s.fade(wi[5], 0, .2, .6); s.cls(r[5], 'err', .6); s.shake(r[5], .6); s.txt(st[5], '5 tries', .6); s.txt(w[3].s, 'free', .8); s.cls(w[3], 'pbox', .8); s.txt(sub, 'since Kafka 4.4 it can go to a dead letter topic', .9); s.txt(foot, 'given up after 5 tries', .9); s.w(1.3); });
  }
};

/* ---------- part 5 (scaling), part 6 (EKS, KEDA, Lambda), part 7 (patterns) ---------- */
SC.lag = {
  h: 372, alt: 'Records arriving and leaving per second, and the lag over half an hour',
  params: [{ k: 'n', label: 'Consumers', opts: [4, 5, 6, 10], def: 6 }],
  build(s) {
    const n = s.p.n, spare = n * 1000 - 5000, L = t => Math.max(0, 1.8 - spare * t * 60 / 1e6), k = v => v.toLocaleString('en'); s.t(8, 28, 'arriving', 'nm sm', 'start'); s.t(8, 62, 'handled', 'nm sm', 'start');
    const i = s.bar(82, 14, 0, 18, 'ready', 230), o = s.bar(82, 48, 0, 18, spare > 0 ? 'done' : spare ? 'err' : 'hot', 230), it = s.t(392, 28, '', 'mono', 'end'), ot = s.t(392, 62, '', 'mono', 'end');
    const p = s.plot(52, 104, 330, 176, L, { x0: 0, x1: 30, y0: 0, y1: 3.6, cls: spare > 0 ? 'on' : 'warn', hidden: true }); s.t(60, 100, 'lag, million records', 'lb', 'start'); [[1.8, '1.8'], [3.6, '3.6']].forEach(([v, t]) => s.t(38, p.py(v) + 5, t, 'mono', 'end')); [10, 20, 30].forEach(t => s.t(p.px(t) - (t === 30 ? 14 : 0), 300, t + ' min', 'lb'));
    const d = s.tok('', ...p.at(0), 'block', 9), foot = s.t(200, 352, '', 'big');
    s.step('Lag is the number of records written but not yet handled. Here 1.8 million have piled up during a night-time outage.', 'backlog', () => { s.pop(d, .3, 1.6); s.txt(foot, 'lag now: 1.8 million', .3); s.w(.8); });
    s.step('5,000 new records arrive every second. That does not stop while you catch up.', 'incoming', () => { s.wd(i, 115, .6, .1); s.txt(it, '5,000 / s', .5); s.w(.9); });
    s.step(`${n} consumers handle 1,000 each: ${k(n * 1000)} per second. ${spare > 0 ? `So ${k(spare)} per second are left to eat the backlog.` : spare ? 'That is less than what arrives.' : 'Exactly what arrives, so nothing is left for the backlog.'}`, 'spare =', () => { s.wd(o, n * 23, .6, .1); s.txt(ot, k(n * 1000) + ' / s', .5); s.txt(foot, `spare: ${k(spare)} per second`, .6); s.w(.9); });
    s.step(spare > 0 ? `The lag falls. It reaches zero after ${1800 / (spare / 1000) / 60} minutes.` : spare ? 'The lag never falls. It keeps growing until you add consumers or make the code faster.' : 'The lag stays where it is, for ever. Keeping up is not the same as catching up.', 'backlog / spare', () => { s.draw1(p.line, 1, 2.4); for (let q = 1; q <= 24; q++) { const a = p.at(30 * smooth(q / 24)); s.mv(d, a[0], a[1], .1, (q - 1) * .1, linear); } if (spare > 0) s.cls(d, 'done', 2.3); else s.cls(d, spare ? 'err' : 'block', 1); s.txt(foot, spare > 0 ? `caught up in ${1800 / (spare / 1000) / 60} minutes` : spare ? 'never catches up' : 'never catches up', 2.3); s.w(2.6); });
    s.step(n === 10 ? 'Plan for the catch-up, not only for the normal day. Extra capacity decides how long an outage hurts.' : 'Try 10 consumers. Plan for the catch-up, not only for the normal day.', null, () => { s.pop(foot); s.w(.5); });
  }
};

SC.hotkey = {
  h: 344, alt: 'One partition gets most of the load, then a salted key spreads it',
  build(s) {
    const A = [11, 8, 75, 6], B = [32, 17, 28, 23], x = k => 56 + k * 96, Y = 240, sc = 2.3; s.wire('M12 240H388'); const lim = s.wire('M12 142H388', 'bad'), lt = s.t(388, 134, 'limit: 40', 'lb', 'end'); s.hide([lim, lt]);
    const c = A.map((_, i) => s.col(x(i), Y, 54, 0, 'ready')), v = A.map((_, i) => s.t(x(i), Y - 8, '', 'mono')); A.forEach((_, i) => s.t(x(i), Y + 24, 'P' + i, 'nm')); const foot = s.t(200, 322, '', 'big'), key = s.t(12, 24, '', 'mono', 'start'), st = A.map((_, i) => s.t(x(i), Y + 44, '', 'lb'));
    const to = (N, O, at) => N.forEach((q, i) => { s.ht(c[i], q * sc, .8, at + i * .06); s.mv(v[i], null, Y - 8 - q * sc, .8, at + i * .06); s.count(v[i], O[i], q, .8, at + i * .06); });
    s.step('Events use the shop as key. One shop is huge: it makes 70 of 100 events. Watch where they land.', '"bigshop"] * 70', () => { s.txt(key, 'key = "bigshop"'); to(A, [0, 0, 0, 0], .2); s.w(1.3); });
    s.step('Partition 2 gets 75 of 100. Its one consumer can only do 40, so it falls behind, while the other three are bored.', '"plain "', () => { s.show([lim, lt], .1); s.cls(c[2], 'err', .4); s.pop(c[2], .4, 1.05); A.forEach((_, i) => s.txt(st[i], i === 2 ? 'falls behind' : 'bored', .6)); s.txt(foot, 'more consumers do not help here', .8); s.w(1.2); });
    s.step('Fix: add a small number to the big key only: bigshop#0 to bigshop#15. Now it is spread over all partitions.', 'def salted', () => { s.txt(key, 'key = "bigshop#0" ... "bigshop#15"'); s.cls(c[2], 'ready', .3); to(B, A, .3); st.forEach(t => s.txt(t, 'fine', 1.2)); s.txt(foot, 'not perfect, but all below the limit', 1.2); s.w(1.5); });
    s.step('The price: events of this shop are no longer in one line. Salt a key only if you do not need the order of that key.', 'i % 16', () => { c.forEach((o, i) => s.cls(o, 'hot', i * .1)); s.txt(foot, 'load spread, order given up'); s.pop(foot, .1); s.w(.8); });
  }
};

SC.addpartitions = {
  h: 338, alt: 'After adding a fourth partition, new records of the same customer go to another partition',
  build(s) {
    const y = i => 56 + i * 54, x = k => 82 + k * 68 + (k > 1 ? 52 : 0), D = 'asha ravi priya tara john sita'.split(' '), o3 = [0, 0, 1, 1, 2, 2], o4 = [0, 2, 2, 1, 3, 0]; const ln = [0, 1, 2, 3].map(i => { const t = s.t(40, y(i) + 5, 'P' + i, 'mono', 'end'), b = s.box(48, y(i) - 21, 344, 42, null, null, 'chan'); return [b, t]; }); s.hide(ln[3]);
    s.t(116, 22, 'before', 'nm sm'); const af = s.t(304, 22, 'after', 'nm sm'), dv = s.over(s.wire('M212 28V244', 'dash')); s.hide([af, dv]); const foot = s.t(200, 316, '', 'big'), n1 = [0, 0, 0, 0], n2 = [0, 0, 0, 0], old = [], nw = [];
    s.step('Six customers, three partitions. The formula is hash(key) % 3, so each customer always lands in the same line.', 'def partition', () => { D.forEach((l, i) => { const q = s.item(l, x(n1[o3[i]]++), y(o3[i]), 'ready', 58); s.hide(q); s.show(q, i * .15, .2); s.pop(q, i * .15); old.push(q); }); s.txt(foot, 'hash(key) % 3', .4); s.w(1.3); });
    s.step('Traffic grows, so someone adds a fourth partition. Old records stay where they are. Nothing is moved.', null, () => { s.show(ln[3], .1); s.pop(ln[3][0], .2, 1.04); s.show([af, dv], .5); s.txt(foot, 'hash(key) % 4', .5); s.w(1); });
    s.step('But the formula has changed. Four of these six customers now land in a different partition.', 'partition(key, 4)', () => { D.forEach((l, i) => { const q = s.item(l, x(2 + n2[o4[i]]++), y(o4[i]), o3[i] === o4[i] ? 'done' : 'block', 58); s.hide(q); s.show(q, i * .3, .2); s.pop(q, i * .3); nw.push(q); }); s.txt(foot, 'orange = moved', .6); s.w(2.1); });
    s.step('Ravi’s old record waits in P0, his new one in P2. Two consumers read them, and the new one may come first.', null, () => { s.cls([old[1], nw[1]], 'err', .1); s.pop([old[1], nw[1]], .1, 1.3); const L = s.over(s.drawable(s.wire('M168 78C190 110 180 150 250 158', 'on'), 0)); s.draw1(L, 1, .6, .4); s.txt(foot, 'his order is broken', .7); s.w(1.2); });
    s.step('So plan for a few years of growth from the start. If you must change a keyed topic later, create a new one and move over.', 'keys changed partition', () => { s.txt(foot, '3 to 4: about 75% of all keys move'); s.pop(foot, .1); s.w(.7); });
  }
};

SC.addbrokers = {
  h: 356, alt: 'A new broker stays empty until partitions are moved to it',
  build(s) {
    const X = k => 52 + k * 99, b = [0, 1, 2, 3].map(i => { const q = s.box(X(i) - 45, 14, 90, 196, 'B' + (i + 1), null, i < 3 ? 'pbox' : 'chip'); return q; }), py = k => 62 + k * 38, P = [0, 1, 2].map(i => [0, 1, 2, 3].map(k => s.item('P' + (i * 4 + k), X(i), py(k), 'ready', 56))); s.hide(b[3]); s.hide(b[3].t);
    s.t(8, 234, 'load', 'lb', 'start'); const bar = X(0) && [0, 1, 2, 3].map(i => s.bar(X(i) - 40, 242, 0, 12, i < 3 ? 'hot' : 'run', 80)), pc = [0, 1, 2, 3].map(i => s.t(X(i), 274, '', 'mono')), foot = s.t(200, 334, '', 'big'), sub = s.t(200, 304, '', 'lb'); s.hide([bar[3], pc[3]]);
    s.step('Three brokers hold twelve partitions and are 80% busy. That is too close to the limit.', 'total = 3 * 2000', () => { [0, 1, 2].forEach(i => { s.wd(bar[i], 64, .7, i * .1); s.count(pc[i], 0, 80, .7, i * .1, v => Math.round(v) + '%'); }); s.w(1.1); });
    s.step('You add a broker. It joins in seconds, but it stays empty. Kafka does not move existing partitions by itself.', 'share = total / 4', () => { s.show([b[3], b[3].t, bar[3], pc[3]]); s.pop(b[3], .1, 1.04); s.txt(pc[3], '0%', .3); s.txt(foot, 'a new broker does nothing at first', .5); s.w(.9); });
    const c = []; s.step('So you start a reassignment. The new broker copies one partition from each of the others, like a normal follower.', 'to copy', () => { [0, 1, 2].forEach(i => { const o = s.item('P' + (i * 4 + 3), X(i), py(3), 'block', 56); s.hide(o); s.fade(o, 1, .1, i * .5); s.mv(o, X(3), py(i), 1.1, i * .5); c.push(o); }); s.txt(sub, 'copying 1.5 TB while traffic goes on', .3); s.txt(foot, 'copy first, switch later', .5); s.w(2.3); });
    s.step('Copying competes with real traffic, so set a speed limit. At 100 MB/s these 1.5 TB take about 4 hours.', 'MB/s:', () => { s.txt(sub, 'throttle: 100 MB/s'); s.pop(sub, .1, 1.1); s.txt(foot, 'about 4.2 hours', .3); s.w(.8); });
    s.step('When the copies are complete, leaders switch over and the old copies are deleted. Now all four carry the same load.', 'hours_to_move', () => { c.forEach((o, i) => s.cls(o, 'ready', .1 + i * .1)); [0, 1, 2].forEach(i => { s.fade(P[i][3], 0, .4, .3); s.wd(bar[i], 48, .8, .5); s.count(pc[i], 80, 60, .8, .5, v => Math.round(v) + '%'); s.cls(bar[i], 'run', 1); }); s.wd(bar[3], 48, .8, .5); s.count(pc[3], 0, 60, .8, .5, v => Math.round(v) + '%'); s.txt(sub, ''); s.txt(foot, 'four brokers at 60%', 1.2); s.w(1.6); });
  }
};

SC.tiered = {
  h: 340, alt: 'Finished segments are copied to S3 and later removed from the broker disk',
  build(s) {
    s.box(8, 24, 384, 92, 'broker disk (fast, expensive)', null, 'chip'); s.box(8, 176, 384, 92, 'S3 (slower, cheap)', null, 'chan'); const x = k => 50 + k * 60, D = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], a = D.map((d, k) => s.item(d, x(k), 82, 'ready', 50)), b = D.map((d, k) => s.item(d, x(k), 82, 'idle', 50)); s.hide([...a, ...b]); const foot = s.t(200, 318, '', 'big');
    s.step('The log grows file by file. Here is one segment per day. Keeping 30 days on fast disks, three times, gets expensive.', 'disk_gb(30)', () => { a.forEach((o, i) => { s.show(o, i * .2, .2); s.pop(o, i * .2); }); s.cls(a[5], 'val', 1.2); s.txt(foot, '30 days, 3 copies: 389 TB', .8); s.w(1.6); });
    s.step('With tiered storage a finished segment is copied to S3 in the background. The newest one, still being written, stays local.', '+ 30 days in S3', () => { [0, 1, 2, 3, 4].forEach(k => { s.fade(b[k], 1, .1, k * .25); s.mv(b[k], x(k), 234, .7, k * .25); }); s.txt(foot, 'finished files go to S3', .4); s.w(1.9); });
    s.step('After a day the broker deletes its own copy. It keeps only the hot end of the log.', 'disk_gb(1)', () => { [0, 1, 2, 3].forEach(k => s.fade(a[k], 0, .4, k * .15)); s.txt(foot, 'local: 13 TB instead of 389', .7); s.w(1.2); });
    s.step('Normal consumers read the newest data from the broker. A replay of Monday also asks the broker, which fetches it from S3.', null, () => { const n = s.tok('now', 372, 146, 'run', 18), r = s.tok('old', 50, 146, 'vio', 18); s.hide([n, r]); s.show([n, r]); s.pkt([350, 100], [372, 128], '', 'val', .5, .4); s.pkt([50, 222], [50, 166], '', 'vio', .9, .4); s.txt(foot, 'same consumer code for both', .8); s.w(1.6); });
    s.step('Scaling gets faster as well. A new broker only has to copy the small local part, not 30 days of data.', null, () => { s.pop([a[4], a[5]], .1); s.txt(foot, 'less to copy = quicker to scale'); s.w(.7); });
  }
};

SC.keda = {
  h: 392, alt: 'KEDA reads the lag, turns the first pod on, and the HPA adds the rest',
  params: [{ k: 'l', label: 'Lag', opts: [0, 250, 900], def: 250 }],
  build(s) {
    const L = s.p.l, want = Math.ceil(L / 100), n = Math.min(6, want); s.node(58, 60, 'list-ordered', 'orders', '6 partitions', 'chan', 100, 82); const k = s.node(200, 60, 'gauge', 'KEDA', 'asks every 30 s', 'mbox', 116, 82), h = s.node(340, 60, 'scale', 'HPA', 'waiting', 'mbox', 104, 82); s.wire('M108 60H142'); const w = s.wire('M258 60H288');
    const lg = s.bar(20, 124, 0, 12, 'hot', 360), lt = s.t(20, 156, 'lag 0', 'val', 'start'); s.t(380, 156, 'target: 100 per pod', 'lb', 'end'); s.box(8, 174, 384, 126, 'Deployment billing-consumer', null, 'lane'); const X = i => 41 + i * 63.6; s.slots(X(0), 250, 6, 63.6, 54, 60);
    const pod = [0, 1, 2, 3, 4, 5].map(i => s.node(X(i), 250, 'box', 'pod', null, 'pbox on', 54, 60)), foot = s.t(200, 372, '', 'big'), sub = s.t(200, 330, '', 'lb'); s.hide(pod);
    s.step('At night nothing happens. KEDA can scale a consumer down to zero pods, which the normal HPA cannot do by default.', 'minReplicaCount', () => { s.txt(foot, '0 pods, 0 cost'); s.w(.7); });
    s.step(L ? `Orders arrive. KEDA compares the end of each partition with the committed offset. The difference is the lag: ${L}.` : 'KEDA keeps asking. The end of each partition equals the committed offset, so the lag is 0.', 'lagThreshold', () => { s.pkt([142, 60], [110, 60], '?', 'vio', .5, .1); s.pkt([108, 60], [142, 60], L, 'hot', .5, .8); s.wd(lg, L * .4, 1, .3); s.count(lt, 0, L, 1, .3, v => 'lag ' + Math.round(v)); s.cls(k, 'mbox on', 1.3); s.txt(foot, L ? `${L} records are waiting` : 'nothing to do', 1.2); s.w(1.6); });
    if (!L) { s.step('No lag, so no pods. The first record will wake it up at the next check, so expect some seconds of delay.', 'activationLagThreshold', () => { s.cls(k, 'mbox'); s.txt(foot, 'try a lag of 250 or 900'); s.pop(foot); s.w(.6); }); return; }
    s.step('The first step, from 0 to 1, is done by KEDA itself. The pod starts and joins the consumer group.', 'activationLagThreshold', () => { s.show(pod[0], .2); s.pop(pod[0], .2); s.txt(foot, 'KEDA: 0 to 1', .3); s.w(.9); });
    s.step(want > 6 ? `From there the HPA takes over. ${L} ÷ 100 would be ${want} pods, but the topic has 6 partitions, so it stops at 6.` : `From there the HPA takes over: ${L} ÷ 100, rounded up, makes ${n} pods.`, 'maxReplicaCount', () => { s.cls(k, 'mbox'); s.cls(w, 'on'); s.pkt([256, 60], [292, 60], L, 'hot', .4, .1); s.cls(h, 'mbox on', .5); s.txt(h.s, `wants ${n}`, .5); for (let i = 1; i < n; i++) { s.show(pod[i], .6 + i * .2); s.pop(pod[i], .6 + i * .2); } s.txt(sub, want > 6 ? 'pod 7 would find no free partition' : '', 1.6); s.txt(foot, `HPA: 1 to ${n}`, .8); s.w(.9 + n * .2); });
    s.step('The lag is gone. The HPA removes pods slowly, so that a short pause does not cause a rebalance each time.', 'pollingInterval', () => { s.wd(lg, 0, .9, 0); s.count(lt, L, 0, .9, 0, v => 'lag ' + Math.round(v)); s.txt(sub, ''); for (let i = n - 1; i > 0; i--) s.fade(pod[i], 0, .3, 1 + (n - i) * .25); s.txt(foot, 'HPA: back to 1', 1.2); s.w(1.4 + n * .25); });
    s.step('Five minutes without lag, and KEDA switches off the last one.', 'cooldownPeriod', () => { s.cls(h, 'mbox'); s.cls(w, ''); s.txt(h.s, 'waiting'); s.fade(pod[0], 0, .4, .5); s.txt(foot, 'KEDA: 1 to 0', .5); s.w(1); });
  }
};

SC.nodes = {
  h: 376, alt: 'Waiting pods make Karpenter start a new machine, and later a pod stops cleanly',
  build(s) {
    const N = [0, 1].map(i => s.box(8 + i * 196, 104, 188, 116, i ? 'EC2 node 2' : 'EC2 node 1', null, i ? 'chip' : 'chip')), X = i => 40 + (i % 3) * 62 + (i > 2 ? 196 : 0), p = [0, 1, 2, 3, 4, 5].map(i => s.node(X(i), 172, 'box', 'pod', null, i < 3 ? 'pbox on' : 'parkbox warn', 54, 60)); const K = s.node(330, 48, 'container', 'Karpenter', null, 'mbox', 110, 64), foot = s.t(200, 356, '', 'big');
    s.box(8, 262, 384, 48, null, null, 'chan'); const P = [0, 1, 2, 3, 4, 5].map(i => s.item('P' + i, 40 + i * 64, 286, 'ready', 46)), w = P.map((_, i) => s.wire(`M${40 + i * 64} 262L${X(i)} 220`)); const wa = [0, 1, 2].map(i => s.wire(`M${72 + i * 128} 262L${X(i)} 221`, 'on')), wb = P.map((_, i) => s.wire(`M${40 + i * 64} 262L${X(i)} 221`, 'on')); s.hide([...w, ...wb, N[1], N[1].t, ...p.slice(3)]); const W = i => [44 + i * 62, 48], wt = s.t(204, 53, '', 'nm sm', 'start');
    s.step('Three pods fill the machine. Each reads two partitions. Then the lag grows, and KEDA asks for six pods.', 'requests:', () => { s.pop(p.slice(0, 3), .1); s.txt(foot, '6 pods wanted, room for 3', .4); s.w(.8); });
    s.step('Three new pods find no space. Kubernetes marks them "Pending". They exist, but they do not run yet.', 'cpu: 500m', () => { [3, 4, 5].forEach((i, k) => { s.mv(p[i], ...W(k), .01, 0); s.show(p[i], .1 + k * .15); }); s.txt(wt, 'pending', .1); s.txt(foot, 'pods without a machine', .4); s.w(.9); });
    s.step('Karpenter watches for exactly this. It picks a fitting machine type and starts it. That often takes about a minute.', null, () => { s.cls(K, 'mbox on', .1); s.pop(K, .1, 1.06); s.show([N[1], N[1].t], .7); s.pop(N[1], .7, 1.04); s.txt(foot, 'KEDA adds pods, Karpenter adds machines', .7); s.w(1.2); });
    s.step('The pods start and join the consumer group. The partitions are divided again: one each.', 'KAFKA_GROUP', () => { s.cls(K, 'mbox'); s.txt(wt, ''); [3, 4, 5].forEach((i, k) => { s.mv(p[i], X(i), 172, .5, k * .15); s.cls(p[i], 'pbox on', .6 + k * .15); }); s.fade(wa, 0, .3, .8); s.show(wb, 1.1); s.txt(foot, 'one partition per pod', 1.1); s.w(1.5); });
    s.step('Later a pod must go. Kubernetes sends SIGTERM and waits. The app finishes its batch, commits, and leaves the group.', 'terminationGrace', () => { s.cls(p[5], 'pbox warn', .1); const o = s.item('SIGTERM', 330, 120, 'hot', 72); s.hide(o); s.show(o, .1, .1); s.fade(o, 0, .2, 1); s.pkt([X(5), 200], [360, 262], 'commit', 'done', .5, 1.1); s.fade([p[5], wb[5]], 0, .4, 1.8); s.show(s._l = s.hide(s.wire(`M360 262L${X(4)} 221`, 'on')), 2.1); s.txt(foot, 'clean exit = short rebalance', 1.6); s.w(2.5); });
  }
};

SC.strimzi = {
  h: 384, alt: 'Brokers as pods in three zones, each with its own disk that survives a failed machine',
  build(s) {
    const X = [70, 200, 330], op = s.box(110, 10, 180, 42, 'Strimzi operator', null, 'mbox', { c: 1 }); X.forEach((x, i) => { s.box(x - 62, 70, 124, 214, 'zone ' + 'abc'[i], null, 'lane'); }); const nd = X.map((x, i) => s.box(x - 54, 100, 108, 92, 'machine', null, 'chip'));
    const b = X.map((x, i) => s.node(x, 158, 'server', 'B' + (i + 1), null, 'pbox on', 74, 56)), d = X.map((x, i) => s.node(x, 246, 'hard-drive', 'disk ' + (i + 1), null, 'chan', 92, 60)), w = X.map(x => s.wire(`M${x} 186V216`, 'on')); X.forEach((x, i) => s.over(w[i])); s.hide([...b, ...d, ...w]); const foot = s.t(200, 364, '', 'big'), sub = s.t(200, 312, '', 'lb');
    s.step('You describe the cluster in YAML: three brokers, 500 GB each. The Strimzi operator turns that into real pods and disks.', ['replicas: 3', 'size: 500Gi'], () => { s.pop(op, .1, 1.05); X.forEach((_, i) => { s.show([b[i], d[i], w[i]], .4 + i * .3); s.pop(b[i], .4 + i * .3); }); s.txt(foot, 'you write YAML, it runs Kafka', .8); s.w(1.6); });
    s.step('With rack awareness the three copies of each partition go to three zones. A whole data centre may fail.', 'topologyKey', () => { X.forEach((x, i) => { const o = s.item('P0', x - 24, 128, 'val', 30); s.hide(o); s.show(o, .1 + i * .2); s.pop(o, .1 + i * .2); s.fade(o, 0, .2, 1.8); }); s.txt(foot, 'one copy per zone'); s.w(2.1); });
    s.step('The machine under B2 dies. The pod is gone, but its disk is not. An EBS volume lives independently of the machine.', 'persistent-claim', () => { s.cls(nd[1], 'chip err', .1); s.shake(nd[1], .1); s.fade(b[1], 0, .3, .5); s.cls(w[1], '', .5); s.txt(foot, 'pod gone, data still there', .7); s.w(1.2); });
    s.step('A new machine starts in the same zone, because an EBS volume cannot leave its zone. B2 comes back with its old disk.', 'class: gp3', () => { s.fade(nd[1], 0, .3, 0); s.cls(nd[1], 'chip', .35); s.fade(nd[1], 1, .3, .5); s.show(b[1], 1); s.pop(b[1], 1); s.cls(w[1], 'on', 1.2); s.txt(sub, 'it copies only what it missed', 1.3); s.txt(foot, 'back in minutes, not hours', 1.3); s.w(1.6); });
    s.step('For an update it restarts one broker at a time, and waits until all copies are in sync before touching the next.', 'min.insync.replicas', () => { s.txt(sub, ''); [0, 1, 2].forEach(i => { s.cls(b[i], 'pbox warn', i * .8); s.cls(b[i], 'pbox ok', i * .8 + .6); s.pop(b[i], i * .8 + .6, 1.1); }); s.txt(foot, 'rolling update, one by one'); s.w(2.5); });
  }
};

SC.lambda = {
  h: 384, alt: 'Lambda pollers read partitions, build batches and invoke functions',
  build(s) {
    const y = i => 52 + i * 58; s.t(48, 20, 'topic', 'nm sm'); s.box(116, 28, 118, 226, null, null, 'room'); s.t(175, 20, 'run by AWS', 'nm sm'); s.t(334, 20, 'your function', 'nm sm'); const p = [0, 1, 2, 3].map(i => s.box(8, y(i) - 21, 80, 42, 'P' + i, null, 'chan', { c: 1 }));
    const po = [0, 1, 2, 3].map(i => s.box(130, y(i) - 20, 90, 40, 'poller', null, 'mbox', { c: 1 })), f = [0, 1, 2, 3].map(i => s.node(334, y(i), 'zap', '', null, 'chip', 92, 44)), one = [0, 1, 2, 3].map(i => s.over(s.wire(`M88 ${y(i)}L130 ${y(0) - 6 + i * 4}`, 'on'))), four = [0, 1, 2, 3].map(i => s.wire(`M88 ${y(i)}H130`, 'on')); const out = [0, 1, 2, 3].map(i => s.wire(`M220 ${y(i)}H288`)); s.hide([...po.slice(1), ...four, ...out.slice(1)]); const foot = s.t(200, 364, '', 'big'), sub = s.t(200, 288, '', 'lb');
    const trip = (i, j, at, l) => { s.pkt([90, y(i)], [175, y(j)], l || '•••', 'ready', .4, at); s.pkt([222, y(j)], [288, y(j)], l || '•••', 'val', .4, at + .5); s.cls(f[j], 'chip on', at + .9); s.cls(f[j], 'chip ok', at + 1.4); };
    s.step('With Lambda you do not write a consumer. AWS runs a poller for you, called an event source mapping. It is a normal consumer group.', null, () => { s.pop(po[0], .2, 1.06); s.txt(foot, 'AWS does the polling', .3); s.w(.8); });
    s.step('The poller collects records into a batch and calls your function when the batch is full, the wait time is over, or it reaches 6 MB.', 'event["records"]', () => { trip(0, 0, .1, '100'); s.txt(sub, 'default: up to 100 records, at most 10,000', .3); s.txt(foot, 'one call, many records', .9); s.w(1.7); });
    s.step('If the function returns without an error, the offset is committed and the next batch follows. One partition is handled in order.', 'whole batch is done', () => { s.pkt([288, y(0)], [222, y(0)], 'ok', 'done', .4, .1); s.pkt([130, y(0)], [90, y(0)], 'commit', 'done', .4, .6); s.txt(sub, ''); s.txt(foot, 'return = commit', .6); trip(0, 0, 1.2, '100'); s.w(2.8); });
    s.step('The lag grows. AWS checks about once a minute and adds pollers, up to one per partition. More functions run side by side.', 'for r in batch', () => { s.fade(one, 0, .2, .1); s.show([...four, ...out.slice(1)], .3); [1, 2, 3].forEach(i => { s.show(po[i], .2 + i * .2); s.pop(po[i], .2 + i * .2, 1.06); }); [0, 1, 2, 3].forEach(i => trip(i, i, 1.1 + i * .12, '100')); s.txt(foot, '4 partitions, up to 4 pollers', .8); s.w(3.1); });
    s.step('Too slow for sudden peaks? In provisioned mode you set a minimum and maximum of pollers that are always ready.', null, () => { s.cls(po, 'mbox on', .1); s.txt(sub, 'each handles up to 5 MB per second'); s.txt(foot, 'ready pollers cost extra'); s.w(.7); });
  }
};

SC.lambdafail = {
  h: 372, alt: 'One bad record blocks its partition until the batch is split and the record is set aside',
  build(s) {
    const x = k => 44 + k * 62; s.t(8, 20, 'orders-0', 'nm sm', 'start'); s.box(8, 32, 384, 50, null, null, 'chan'); const r = [1, 2, 3, 4, 5, 6].map((n, k) => s.item(n, x(k), 57, k === 3 ? 'block' : 'ready', 40)), fr = s.over(s.box(20, 37, 360, 40, null, null, 'room', { par: s.mid })); s.hide(fr);
    const f = s.node(200, 160, 'zap', 'Lambda', 'ready', 'pbox', 116, 82), q = s.node(332, 262, 'inbox', 'SQS', 'empty', 'parkbox', 104, 76), tr = s.t(24, 165, '', 'mono', 'start'), ok = s.t(24, 262, '', 'nm sm', 'start'), foot = s.t(200, 348, '', 'big'), W = s.wire('M200 82V119'); s.wire('M258 174C300 180 332 195 332 224', 'dash');
    const call = (ks, at, good) => { ks.forEach(k => { const o = s.item(k + 1, x(k), 57, k === 3 ? 'hot' : 'val', 30); s.hide(o); s.fade(o, 1, .05, at); s.mv(o, 200, 150, .35, at + .05); s.fade(o, 0, .1, at + .4); }); s.cls(f, good ? 'pbox ok' : 'pbox err', at + .5); if (!good) s.shake(f, at + .5); s.txt(f.s, good ? 'ok' : 'error', at + .5); if (good) ks.forEach(k => { s.cls(r[k], 'done', at + .6); s.pop(r[k], at + .6); }); };
    s.step('A batch of six records. Number 4 is broken, for example half a JSON. The function throws an error.', 'work(r)', () => { s.show(fr); call([0, 1, 2, 3, 4, 5], .2, 0); s.txt(foot, 'one bad record, six fail', .9); s.w(1.3); });
    s.step('By default Lambda sends the whole batch again, without limit. Nothing behind it is read. The partition is blocked and lag grows.', 'MaximumRetryAttempts', () => { [0, 1, 2].forEach(i => { call([0, 1, 2, 3, 4, 5], i * .8, 0); s.txt(tr, `try ${i + 2}`, i * .8 + .4); }); s.txt(foot, 'a poison pill blocks the partition', .6); s.w(2.6); });
    s.step('First help: split the batch on an error. The first half succeeds at once. The problem must be in the second half.', 'BisectBatch', () => { s.txt(tr, 'split'); call([0, 1, 2], .1, 1); s.txt(ok, '1 2 3 done', .8); call([3, 4, 5], 1.1, 0); s.txt(foot, 'only half is repeated', 1); s.w(2); });
    s.step('Better: the function itself says which record failed. Then only number 4 is tried again.', 'batchItemFailures', () => { s.txt(tr, 'report'); [4, 5].forEach((k, i) => { s.cls(r[k], 'done', .2 + i * .1); s.pop(r[k], .2 + i * .1); }); s.txt(ok, 'all but 4 done', .4); s.txt(foot, 'report the bad ones', .3); s.w(.8); });
    s.step('With a limit of 3 retries, Lambda then sends the details to SQS, SNS, S3 or a topic, and moves on.', 'DestinationConfig', () => { s.txt(tr, '3 tries'); const o = s.item('4', x(3), 57, 'hot', 30); s.hide(o); s.fade(o, 1, .05, .1); s.via(o, [[200, 150], [332, 245]], .45, .2); s.fade(o, 0, .1, 1.1); s.cls(r[3], 'err', .2); s.txt(q.s, '1 waiting', 1.1); s.cls(q, 'parkbox warn', 1.1); s.cls(f, 'pbox', .8); s.txt(f.s, 'next batch', .8); s.fade(fr, 0, .2, 1); s.txt(foot, 'the partition moves again', 1.2); s.w(1.6); });
  }
};

SC.retry = {
  h: 372, alt: 'A failing record goes through retry topics into a dead letter topic while others continue',
  build(s) {
    const T = [['orders', 52, 'chan'], ['retry.1m', 118, 'parkbox'], ['retry.10m', 184, 'parkbox'], ['dlq', 250, 'chip']]; T.forEach(([n, y, c]) => { s.box(8, y - 24, 216, 48, null, null, c); s.t(18, y + 5, n, 'nm sm', 'start'); }); const c = s.node(330, 118, 'cpu', 'consumer', 'reading', 'pbox', 110, 82), bk = s.node(330, 236, 'landmark', 'bank API', 'down', 'chip err', 110, 78), wb = s.wire('M330 159V197', 'bad'), foot = s.t(200, 348, '', 'big'), clk = s.t(114, 300, '', 'val');
    const o = ['A', 'B', 'C'].map((l, i) => s.item(l, 200 - i * 38, 52, i ? 'ready' : 'val', 30)), go = (q, at, okc) => { s.mv(q, 330, 100, .4, at); s.pop(c, at + .4, 1.05); };
    s.step('Order A needs the bank, and the bank is down. If the consumer waits here, B and C wait as well.', 'process(record)', () => { go(o[0], .1); s.cls(o[0], 'block', .6); s.shake(o[0], .6); s.txt(c.s, 'A failed', .6); s.txt(foot, 'waiting would block everyone', .7); s.w(1.2); });
    s.step('Instead it writes A to a retry topic, commits, and goes on. B and C are done without delay.', 'send(NEXT[topic]', () => { s.mv(o[0], 200, 118, .5, .1); s.txt(c.s, 'reading', .4); [1, 2].forEach(i => { go(o[i], .4 + i * .45); s.cls(o[i], 'done', .9 + i * .45); s.fade(o[i], 0, .2, 1.05 + i * .45); }); s.txt(foot, 'the main topic keeps moving', .9); s.w(2.3); });
    s.step('A minute later the retry consumer tries A again. The bank is still down, so A moves to the 10-minute topic.', 'orders.retry.10m', () => { s.txt(clk, '1 minute later'); go(o[0], .4); s.shake(o[0], .9); s.mv(o[0], 200, 184, .5, 1.3); s.txt(foot, 'wait longer each time', 1.3); s.w(1.9); });
    s.step('If that fails too, A lands in the dead letter topic. An alarm rings, and a person looks at it.', '"orders.dlq"', () => { s.txt(clk, '10 minutes later'); go(o[0], .3); s.shake(o[0], .8); s.cls(o[0], 'err', .8); s.mv(o[0], 200, 250, .5, 1.2); s.txt(foot, 'parked for a human', 1.2); s.w(1.8); });
    s.step('The bank is back and someone sends A in again. Note: A was overtaken by B and C. This pattern gives up the order.', 'either way: commit', () => { s.txt(clk, 'replay'); s.cls(bk, 'chip ok'); s.txt(bk.s, 'up'); s.cls(wb, 'on'); go(o[0], .4); s.cls(o[0], 'done', .8); s.fade(o[0], 0, .3, 1.2); s.txt(c.s, 'A done', .9); s.txt(foot, 'nothing lost, order given up', 1); s.w(1.7); });
  }
};

SC.outbox = {
  h: 356, alt: 'Order and event are stored in one database transaction, then a relay sends the event to Kafka',
  build(s) {
    const ap = s.node(54, 74, 'server', 'shop', null, 'pbox', 88, 72); s.box(140, 22, 148, 190, 'database', null, 'chip'); const t1 = s.box(152, 54, 124, 60, 'orders', null, 'pbox'), t2 = s.box(152, 136, 124, 60, 'outbox', null, 'parkbox'), kf = s.node(344, 230, 'list-ordered', 'Kafka', 'orders', 'chan', 88, 80), rl = s.node(200, 264, 'refresh-cw', 'relay', 'reads outbox', 'mbox', 116, 76), foot = s.t(200, 336, '', 'big');
    const w1 = s.wire('M98 74H140'), bad = s.wire('M54 110C54 250 160 262 300 236', 'bad'), w3 = s.wire('M200 212V226', 'on'), w4 = s.wire('M258 264C280 264 280 236 300 236', 'on'); s.hide([rl, rl.t, w3, w4, t2, t2.t]);
    s.step('The shop must do two things: save the order, and tell Kafka. These are two systems, without a common transaction.', null, () => { s.pkt([98, 74], [200, 96], 'A1', 'val', .5, .2); s.pop(ap, .1, 1.05); s.txt(foot, 'two writes, two chances to fail', .4); s.w(1); });
    let a, b; s.step('It saves the order, then crashes. Kafka never hears about it. The customer paid, but nobody ships.', 'INSERT INTO orders', () => { a = s.item('A1', 98, 74, 'done', 36); s.hide(a); s.fade(a, 1, .1, .1); s.mv(a, 214, 96, .4, .1); s.cls(ap, 'pbox err', .7); s.shake(ap, .7); s.cls(kf, 'chan err', .9); s.txt(kf.s, 'no event', .9); s.txt(foot, 'order saved, event missing', .9); s.w(1.4); });
    s.step('The outbox pattern: write the event into a second table of the same database, in the same transaction. Both or neither.', ['INSERT INTO outbox', 'with db:'], () => { s.fade(bad, 0, .2); s.fade(a, 0, .1); s.cls(ap, 'pbox on'); s.cls(kf, 'chan'); s.txt(kf.s, 'orders'); s.show([t2, t2.t], .1); s.mv(a, 98, 74, .05, .2); s.fade(a, 1, .1, .5); s.mv(a, 214, 96, .4, .5); b = s.item('event', 98, 74, 'hot', 50); s.hide(b); s.fade(b, 1, .1, .5); s.mv(b, 214, 178, .4, .5); s.pop([a, b], 1); s.txt(foot, 'one transaction, two rows', 1); s.w(1.4); });
    s.step('A relay reads the outbox and sends each row to Kafka. Usually Debezium does this by following the database log.', 'def relay', () => { s.show([rl, rl.t, w3, w4]); s.pop(rl, .1, 1.05); s.via(b, [[200, 250], [344, 216]], .5, .5); s.cls(b, 'val', .9); s.cls(kf, 'chan ok', 1.5); s.pop(kf, 1.5, 1.05); s.txt(foot, 'the event always arrives', 1.5); s.w(1.9); });
    s.step('If the relay crashes after sending, it sends the row again. So consumers must recognise an order they already know.', 'may repeat', () => { s.cls(rl, 'mbox warn', .1); const c = s.item('event', 200, 250, 'hot', 50); s.hide(c); s.fade(c, 1, .1, .2); s.mv(c, 344, 216, .5, .3); s.fade(c, 0, .2, .85); s.txt(foot, 'never lost, sometimes twice', .6); s.w(1.2); });
  }
};

SC.schema = {
  h: 348, alt: 'A schema registry checks a change, and an old record is read with the new schema',
  build(s) {
    const p = s.node(56, 82, 'server', 'producer', 'v1', 'pbox', 92, 78), k = s.node(200, 82, 'list-ordered', 'Kafka', null, 'chan', 92, 78), c = s.node(344, 82, 'server', 'consumer', 'v1', 'pbox', 92, 78), g = s.box(96, 180, 208, 86, 'schema registry', null, 'mbox'), v = s.t(110, 230, '1: id', 'mono', 'start'), v2 = s.t(110, 252, '', 'mono', 'start'), foot = s.t(200, 326, '', 'big'); s.wire('M102 82H154'); s.wire('M246 82H298'); s.wire('M56 121C56 190 70 222 96 222', 'dash'); s.wire('M344 121C344 190 330 222 304 222', 'dash');
    s.step('Kafka stores only bytes. It does not know what is inside. Producer and consumer have to agree on the format: the schema.', null, () => { s.pkt([102, 82], [154, 82], '0101', 'ready', .6, .2); s.pkt([246, 82], [298, 82], '0101', 'ready', .6, .8); s.txt(foot, 'Kafka sees only bytes', .5); s.w(1.6); });
    s.step('A registry stores each schema under a number. Every record carries just that number, so the consumer can look it up.', 'v1 = {', () => { s.pop(g, .1, 1.04); s.cls(v, 'val', .2); s.pkt([102, 82], [154, 82], '#1', 'val', .6, .4); s.pkt([246, 82], [298, 82], '#1', 'val', .6, 1); s.pkt([330, 130], [306, 200], '1?', 'vio', .5, 1.7); s.txt(foot, 'record = number + data', .6); s.w(2.4); });
    s.step('Someone wants to add "coupon" without a default. Old records do not have it, so new readers would break. The registry says no.', '"coupon"', () => { const o = s.item('+ coupon', 56, 110, 'hot', 84); s.hide(o); s.fade(o, 1, .1, .1); s.mv(o, 200, 248, .6, .2); s.cls(o, 'err', .9); s.shake(o, .9); s.fade(o, 0, .3, 1.5); s.cls(g, 'mbox err', .9); s.txt(foot, 'refused before it does harm', 1); s.w(1.9); });
    s.step('With a default value it is fine. The registry checks this rule, called compatibility, and stores version 2.', '"default": ""', () => { s.txt(v2, '2: id, coupon = ""', .5); s.cls(v2, 'val', .5); s.cls(g, 'mbox ok', .5); s.pop(g, .5, 1.04); s.txt(foot, 'version 2 accepted', .6); s.w(1); });
    s.step('Update the consumers first. They read old records too, and the default fills the gap. Then update the producers.', 'schemaless_reader', () => { s.cls(g, 'mbox'); s.txt(c.s, 'v2', .2); s.cls(c, 'pbox on', .2); s.pkt([102, 82], [154, 82], '#1', 'ready', .5, .4); s.pkt([246, 82], [298, 82], '#1', 'ready', .5, .9); s.cls(c, 'pbox ok', 1.5); s.txt(p.s, 'v2', 1.8); s.cls(p, 'pbox on', 1.8); s.txt(foot, 'readers first, then writers', 1.2); s.w(2.1); });
  }
};

SC.slow = {
  h: 360, alt: 'A consumer needs longer than five minutes for a batch and is removed from the group',
  build(s) {
    const a = s.node(66, 64, 'cpu', 'C1', 'working', 'pbox on', 104, 80), b = s.node(334, 64, 'cpu', 'C2', 'other work', 'pbox', 104, 80), p = s.item('P0', 66, 126, 'val', 50), co = s.node(200, 64, 'landmark', 'group', 'all fine', 'mbox', 104, 80); s.wire('M118 64H148'); s.wire('M252 64H282');
    s.t(20, 172, 'time since the last poll', 'nm sm', 'start'); const br = s.bar(20, 184, 0, 16, 'run', 300), mi = s.t(20, 224, '0 min', 'val', 'start'); s.over(s.wire('M320 178V208', 'bad')); s.t(320, 224, '5 min', 'lb'); s.t(20, 258, 'records done', 'nm sm', 'start'); const rd = s.bar(140, 246, 0, 16, 'done', 240), foot = s.t(200, 340, '', 'big'), sub = s.t(200, 296, '', 'lb'), u = 60;
    s.step('C1 takes 500 records and calls a slow API for each: 1 second. A second thread keeps sending heartbeats, so it looks healthy.', 'max_poll_records = 500', () => { s.wd(br, 60, .9); s.count(mi, 0, 1, .9, 0, v => v.toFixed(0) + ' min'); s.wd(rd, 29, .9); s.txt(sub, '500 records × 1 second = 500 seconds', .3); s.w(1.1); });
    s.step('But there is a second clock: the time between two polls. After 5 minutes the group decides that C1 is stuck.', 'max_poll_interval = 300', () => { s.wd(br, 300, 1.5); s.count(mi, 1, 5, 1.5, 0, v => v.toFixed(0) + ' min'); s.wd(rd, 144, 1.5); s.cls(br, 'err', 1.5); s.cls(a, 'pbox err', 1.6); s.shake(a, 1.6); s.txt(a.s, 'removed', 1.6); s.txt(co.s, 'C1 is stuck', 1.6); s.txt(foot, '300 done, nothing committed', 1.7); s.w(2.1); });
    s.step('Its partition goes to C2, which starts the same 500 records from the beginning, and has the same problem.', 'kicked out', () => { s.mv(p, 334, 126, .7, .1); s.cls(p, 'hot', .1); s.txt(b.s, 'working', .8); s.cls(b, 'pbox warn', .8); s.wd(rd, 0, .3, .5); s.wd(br, 0, .3, .5); s.cls(br, 'run', .8); s.count(mi, 5, 0, .3, .5, v => v.toFixed(0) + ' min'); s.txt(foot, 'the same work again and again', .9); s.txt(co.s, 'C2 takes over', .2); s.w(1.3); });
    s.step('The fix: take fewer records per round. 100 records need 100 seconds, far below the limit.', 'max_poll_records = 100', () => { s.txt(sub, '100 records × 1 second = 100 seconds'); s.wd(br, 100, .9, .2); s.count(mi, 0, 1.7, .9, .2, v => v.toFixed(1) + ' min'); s.wd(rd, 48, .9, .2); s.cls(b, 'pbox ok', 1.1); s.txt(b.s, 'poll in time', 1.1); s.wd(br, 0, .15, 1.3); s.txt(mi, '0 min', 1.4); s.cls(p, 'done', 1.1); s.txt(co.s, 'all fine', 1.1); s.txt(foot, 'smaller bites, regular polls', 1.1); s.w(1.6); });
    s.step('Or make the work itself faster: call the API for many records at once, or hand records to several threads.', 'verdict(1)', () => { s.txt(sub, 'batch calls, or worker threads with care for the order'); s.wd(rd, 240, .8, .1); s.txt(foot, 'speed up the slow part', .2); s.w(1.1); });
  }
};

/* ---------- still diagrams, one per topic, plus the big picture and two for reference sections ---------- */
const bx = (s, x, y, w, h, a, b, c = 'pbox') => s.box(x - w / 2, y - h / 2, w, h, a, b, c, { c: 1 });
const ln2 = (s, x, y, a, b, an = 'middle') => { s.t(x, y, a, 'lb', an); if (b) s.t(x, y + 16, b, 'lb', an); };
const end = (s, y, t) => s.t(200, y, t, 'nm sm');

DG.bigpicture = { h: 516, alt: 'Map of the guide: producers write to brokers, consumer groups read, and ten parts explain the picture and its surroundings',
  draw(s) {
    s.node(56, 60, 'shopping-cart', 'producers', 'Part 2', 'pbox', 96, 82); s.box(128, 16, 150, 214, 'Kafka cluster', 'Part 3: brokers', 'room'); [['P0', 86], ['P1', 130], ['P2', 174]].forEach(([p, y]) => { s.box(138, y - 17, 130, 34, null, null, 'chan'); s.t(148, y + 5, p, 'mono', 'start'); [0, 1, 2, 3].forEach(k => s.item('', 186 + k * 21, y, 'ready', 15)); }); s.t(203, 218, 'Part 1: the log', 'lb');
    s.arrow('M104 60C122 60 118 100 134 112', 'ar on'); s.node(342, 60, 'cpu', 'billing', 'group 1', 'pbox', 92, 82); s.node(342, 164, 'cpu', 'e-mail', 'group 2', 'pbox', 92, 82); s.arrow('M270 112L292 74', 'ar on'); s.arrow('M270 140L292 158', 'ar on'); s.t(342, 224, 'Part 4: consumers', 'lb');
    s.node(56, 170, 'landmark', 'controllers', 'who leads?', 'mbox', 96, 82); s.arrow('M104 170H124', 'ar dash');
    [['Part 5: scaling', 'lag, hot keys, sizing,', 'quotas, cost'], ['Part 6: EKS and AWS', 'KEDA, Karpenter,', 'Strimzi, Lambda'], ['Part 7: streams', 'Connect, tables,', 'counting in windows'], ['Part 8: patterns', 'retries, outbox, saga,', 'views, large files'], ['Part 9: disasters', 'replay, second region', ''], ['Part 10: designs', 'delivery, payments,', 'click statistics']].forEach(([t, a, b], i) => { const x = 8 + (i % 2) * 198, y = 246 + Math.floor(i / 2) * 88; s.box(x, y, 186, 78, t, null, 'lane'); ln2(s, x + 11, y + 40, a, b, 'start'); });
  } };

DG.log = { h: 300, alt: 'A classic queue deletes a message after reading, a log keeps it for all readers',
  draw(s) {
    s.t(8, 22, 'Classic queue', 'nm', 'start'); s.box(8, 34, 230, 46, null, null, 'parkbox'); [0, 1, 2].forEach(i => s.item('m' + (3 - i), 60 + i * 52, 57, 'block', 38)); s.arrow('M184 57H272', 'ar warn'); s.node(320, 57, 'user', 'one reader', null, 'pbox', 96, 64); s.t(8, 104, 'read once, then gone', 'lb', 'start'); s.wire('M8 128H392', 'dash');
    s.t(8, 156, 'Kafka log', 'nm', 'start'); s.box(8, 168, 230, 46, null, null, 'chan'); [0, 1, 2, 3].forEach(i => s.item('r' + i, 38 + i * 52, 191, 'ready', 38)); bx(s, 332, 166, 112, 36, 'billing', null); bx(s, 332, 216, 112, 36, 'e-mail', null); s.arrow('M194 168C210 150 240 152 272 162', 'ar on'); s.arrow('M90 214C110 240 210 240 272 222', 'ar on'); s.t(8, 250, 'stays for days, each reader has its own place', 'lb', 'start'); end(s, 286, 'a diary, not a to-do list');
  } };

DG.partitions = { h: 292, alt: 'Topic orders with three partitions, each with a leader and two copies on three brokers',
  draw(s) {
    s.t(200, 20, 'topic "orders": 3 partitions, 3 copies each', 'nm sm'); [68, 200, 332].forEach((x, b) => { s.box(x - 60, 36, 120, 196, 'broker ' + (b + 1), null, 'pbox'); [0, 1, 2].forEach(p => { const L = p === b, y = 88 + p * 50; s.box(x - 50, y - 18, 100, 38, null, null, L ? 'chan on' : 'chip'); s.t(x - 42, y + 6, 'P' + p, 'mono', 'start'); s.t(x + 44, y + 6, L ? 'leader' : 'copy', 'lb', 'end'); }); }); s.t(200, 254, 'each broker leads some partitions, so the work is shared', 'lb'); end(s, 280, 'topic > partition > record');
  } };

DG.segments = { h: 262, alt: 'Four reasons why Kafka is fast: append only, page cache, batches, zero copy',
  draw(s) {
    const N = [['pen', 'file-text', 'append only', 'disk never', 'has to search'], ['', 'boxes', 'batches', 'many records', 'in one request'], ['', 'memory-stick', 'page cache', 'new data is', 'still in memory'], ['', 'zap', 'zero copy', 'file to network', 'without detour']]; N.forEach(([_, ic, t, a, b], i) => { const x = 104 + (i % 2) * 192, y = 56 + Math.floor(i / 2) * 102; s.box(x - 92, y - 44, 184, 88, null, null, i % 2 ? 'chan' : 'pbox'); s.icon(x - 66, y - 18, ic, 26); s.t(x - 42, y - 12, t, 'nm sm', 'start'); ln2(s, x - 42, y + 10, a, b, 'start'); });
    s.t(200, 226, 'zero copy does not work together with TLS', 'lb'); end(s, 250, 'four simple tricks make a disk fast');
  } };

DG.compaction = { h: 262, alt: 'Delete keeps the last days of everything, compact keeps the last value of each key',
  draw(s) {
    const g = (x, t, a, b, c) => { s.box(x - 94, 14, 188, 200, t, null, 'lane'); s.t(x - 82, 58, a, 'mono', 'start'); s.t(x, 196, b, 'lb'); c(x); };
    g(102, 'delete', 'keep 7 days', 'for events: clicks, orders', x => { [0, 1, 2, 3, 4, 5].forEach(i => s.item(i < 3 ? 'old' : 'new', x - 56 + (i % 3) * 56, 96 + Math.floor(i / 3) * 42, i < 3 ? 'err' : 'ready', 44)); });
    g(298, 'compact', 'keep newest per key', 'for state: address, price', x => { [['A1', 0], ['B1', 0], ['A2', 0], ['A3', 1], ['B2', 1], ['C1', 1]].forEach(([l, k], i) => s.item(l, x - 56 + (i % 3) * 56, 96 + Math.floor(i / 3) * 42, k ? 'ready' : 'err', 44)); });
    s.t(200, 234, 'red goes away', 'lb'); end(s, 256, 'cleanup.policy decides what is thrown out');
  } };

DG.producer = { h: 268, alt: 'One request per record compared with one request for a whole batch',
  draw(s) {
    s.t(8, 22, 'every record alone', 'nm sm', 'start'); [0, 1, 2, 3].forEach(i => { s.item('', 30, 44 + i * 27, 'ready', 20); s.arrow(`M46 ${44 + i * 27}H296`, 'ar warn'); }); s.node(346, 80, 'server', 'broker', '4 requests', 'pbox', 92, 82); s.wire('M8 138H392', 'dash');
    s.t(8, 164, 'together, after waiting 5 ms', 'nm sm', 'start'); s.box(12, 178, 116, 40, null, null, 'chan on'); [0, 1, 2, 3].forEach(i => s.item('', 30 + i * 26, 198, 'ready', 20)); s.arrow('M130 198H296', 'ar on'); s.node(346, 192, 'server', 'broker', '1 request', 'pbox', 92, 82); end(s, 258, 'a full bus instead of four taxis');
  } };

DG.acks = { h: 262, alt: 'Three acknowledgement levels with what they wait for and when a record can be lost',
  draw(s) {
    [['acks=0', 'waits for', 'nobody', 'lost at any', 'small problem', 'err'], ['acks=1', 'waits for', 'the leader', 'lost if the', 'leader dies', 'warn'], ['acks=all', 'waits for all', 'in-sync copies', 'safe with', 'min 2 in sync', 'ok']].forEach(([t, a, b, c, d, k], i) => { const x = 70 + i * 130; s.box(x - 61, 14, 122, 186, null, null, 'pbox ' + k); s.t(x, 40, t, 'nm'); ln2(s, x, 66, a, b); [0, 1, 2].forEach(j => s.tok('', x - 30 + j * 30, 112, j < [0, 1, 3][i] ? 'done' : 'idle', 11)); ln2(s, x, 156, c, d); }); s.t(8, 222, 'faster', 'lb', 'start'); s.arrow('M52 218H344', 'ar'); s.t(392, 222, 'safer', 'lb', 'end'); end(s, 252, 'green = copies that exist when you hear "ok"');
  } };

DG.idempotent = { h: 236, alt: 'Without numbers a retry is stored twice, with numbers only once',
  draw(s) {
    const r = (y, t, its, w, c) => { s.t(8, y - 30, t, 'nm sm', 'start'); s.box(8, y - 20, 250, 42, null, null, 'chan'); its.forEach(([l, k], i) => s.item(l, 52 + i * 78, y, k, 68)); bx(s, 332, y, 116, 42, w, null, c); s.arrow(`M260 ${y}H270`); }; r(60, 'without numbers', [['pay 500', 'ready'], ['pay 500', 'err'], ['pay 90', 'ready']], 'paid twice', 'pbox err'); r(156, 'with numbers', [['#0 500', 'ready'], ['#1 90', 'ready']], 'paid once', 'donebox ok'); end(s, 216, 'on by default since Kafka 3.0');
  } };

DG.replication = { h: 268, alt: 'Producer, leader, followers and consumer, and who asks whom',
  draw(s) {
    s.node(56, 72, 'shopping-cart', 'producer', 'sends', 'pbox', 92, 80); s.node(200, 72, 'server', 'leader', 'zone a', 'chan on', 100, 80); s.node(344, 72, 'user', 'consumer', 'asks', 'pbox', 92, 80); s.arrow('M104 72H146', 'ar on'); s.arrow('M296 72H254', 'ar'); s.node(120, 196, 'server', 'follower', 'zone b', 'chip', 100, 80); s.node(280, 196, 'server', 'follower', 'zone c', 'chip', 100, 80); s.arrow('M136 154L172 116', 'ar ready'); s.arrow('M264 154L228 116', 'ar ready'); s.t(200, 142, 'asks', 'lb'); end(s, 260, 'everyone goes to the leader, followers too');
  } };

DG.failover = { h: 250, alt: 'With three copies and a minimum of two: what works with three, two, one or zero copies alive',
  draw(s) {
    ['in sync', 'write', 'read'].forEach((t, i) => s.t([70, 230, 336][i], 24, t, 'nm sm')); [[3, 1, 1], [2, 1, 1], [1, 0, 1], [0, 0, 0]].forEach(([n, w, r], i) => { const y = 58 + i * 42; s.box(8, y - 18, 384, 36, null, null, 'lane', { r: 8 }); [0, 1, 2].forEach(j => s.tok('', 42 + j * 28, y, j < n ? 'done' : 'err', 10)); s.t(230, y + 5, w ? 'yes' : 'refused', w ? 'val' : 'mono'); s.t(336, y + 5, r ? 'yes' : 'no', r ? 'val' : 'mono'); }); end(s, 234, '3 copies, min.insync.replicas=2, acks=all');
  } };

DG.kraft = { h: 260, alt: 'Before: Kafka plus a separate ZooKeeper. Now: controllers inside Kafka',
  draw(s) {
    s.t(100, 22, 'until Kafka 3', 'nm'); s.t(300, 22, 'Kafka 4', 'nm'); s.wire('M200 14V226', 'dash'); s.node(100, 72, 'building', 'ZooKeeper', 'a second system', 'parkbox warn', 136, 80); s.arrow('M100 114V150', 'ar warn'); s.box(16, 154, 168, 66, 'Kafka brokers', null, 'pbox'); s.t(27, 200, 'must ask next door', 'lb', 'start');
    s.box(214, 34, 178, 186, null, null, 'room'); s.node(303, 80, 'cpu', 'controllers', 'part of Kafka', 'mbox on', 136, 76); s.arrow('M303 120V150', 'ar on'); s.box(224, 154, 158, 56, 'Kafka brokers', null, 'pbox'); s.t(235, 198, 'read the same log', 'lb', 'start'); end(s, 250, 'one system to run instead of two');
  } };

DG.groups = { h: 268, alt: 'Same group shares the records, different groups each get all records',
  draw(s) {
    s.t(100, 22, 'same group', 'nm'); s.t(300, 22, 'different groups', 'nm'); s.wire('M200 12V234', 'dash'); const top = x => { [1, 2, 3, 4].forEach((n, i) => s.item(n, x - 51 + i * 34, 52, 'ready', 26)); }; top(100); top(300);
    s.arrow('M80 70L58 114', 'ar on'); s.arrow('M120 70L142 114', 'ar on'); s.arrow('M280 70L258 114', 'ar vio'); s.arrow('M320 70L342 114', 'ar vio'); [[56, 'worker 1', '1 and 3'], [144, 'worker 2', '2 and 4']].forEach(([x, a, b]) => bx(s, x, 146, 82, 60, a, b)); [[256, 'billing'], [344, 'e-mail']].forEach(([x, a]) => bx(s, x, 146, 82, 60, a, 'all four', 'mbox')); s.t(100, 204, 'they share the work', 'lb'); s.t(300, 204, 'everybody gets everything', 'lb'); end(s, 256, 'the group name (group.id) decides');
  } };

DG.commit = { h: 236, alt: 'Three delivery promises with how to get them',
  draw(s) {
    [['at most once', 'commit, then work', '0 or 1 times', 'may be lost', 'warn'], ['at least once', 'work, then commit', '1 or more', 'may repeat', 'on'], ['exactly once', 'transactions', 'counts 1 time', 'inside Kafka', 'ok']].forEach(([t, h, n, w, c], i) => { const x = 69 + i * 131; s.box(x - 62, 14, 124, 176, null, null, 'pbox ' + c); s.t(x, 40, t, 'nm sm'); s.t(x, 66, h, 'lb'); s.icon(x, 104, ['circle-x', 'repeat', 'circle-check'][i], 32); s.t(x, 148, n, 'mono'); s.t(x, 172, w, 'lb'); }); end(s, 220, 'the middle one is the usual choice');
  } };

DG.rebalance = { h: 262, alt: 'Four things that start a rebalance and how to have fewer',
  draw(s) {
    s.node(200, 116, 'refresh-cw', 'rebalance', null, 'mbox on', 110, 72); [[70, 40, 'new pod', 'scale up'], [330, 40, 'pod leaves', 'deploy, scale down'], [70, 192, 'pod crashes', 'silent for 45 s'], [330, 192, 'pod too slow', '5 min without poll']].forEach(([x, y, a, b], i) => { bx(s, x, y, 128, 54, a, b, i > 1 ? 'pbox warn' : 'pbox'); s.arrow(`M${x < 200 ? 134 : 266} ${y + (y < 100 ? 14 : -14)}L${x < 200 ? 150 : 250} ${y < 100 ? 84 : 148}`, i > 1 ? 'ar warn' : 'ar'); }); end(s, 252, 'the two at the bottom are avoidable');
  } };

DG.exactlyonce = { h: 252, alt: 'Inside Kafka exactly once is possible, outside systems need protection of their own',
  draw(s) {
    s.box(8, 20, 262, 176, 'inside Kafka', null, 'room'); bx(s, 54, 100, 76, 48, 'orders', 'topic', 'chan'); s.node(144, 100, 'cpu', 'app', null, 'pbox', 56, 62); bx(s, 226, 66, 74, 40, 'invoices', null, 'chan'); bx(s, 226, 134, 74, 40, 'offsets', null, 'chan'); s.arrow('M92 100H113', 'ar on'); s.arrow('M172 88L187 74', 'ar on'); s.arrow('M172 112L187 126', 'ar on'); s.t(139, 184, 'one transaction covers this', 'lb');
    s.node(338, 66, 'mail', 'e-mail', null, 'pbox warn', 88, 60); s.node(338, 146, 'database', 'other DB', null, 'pbox warn', 88, 60); s.t(338, 196, 'not covered', 'lb'); end(s, 238, 'outside: use a unique id, so repeats do no harm');
  } };

DG.sharegroup = { h: 250, alt: 'Consumer group and share group side by side',
  draw(s) {
    const c = (x, t, k, L) => { s.box(x - 94, 12, 188, 196, null, null, k); s.t(x, 38, t, 'nm'); L.forEach(([a, b], i) => { s.t(x - 82, 68 + i * 34, a, 'lb', 'start'); s.t(x - 82, 84 + i * 34, b, 'nm sm', 'start'); }); }; c(102, 'consumer group', 'pbox', [['unit of work', 'a partition'], ['most workers', 'as many as partitions'], ['order', 'kept'], ['confirm', 'everything up to here']]); c(298, 'share group', 'pbox on', [['unit of work', 'a single record'], ['most workers', 'more than partitions'], ['order', 'not kept'], ['confirm', 'each one alone']]); end(s, 236, 'a stream to follow, or jobs to finish?');
  } };

DG.lag = { h: 214, alt: 'Lag is the distance between the end of the log and the committed offset',
  draw(s) {
    s.box(8, 62, 384, 46, null, null, 'chan'); [0, 1, 2, 3, 4, 5, 6, 7].forEach(i => s.item(92 + i, 36 + i * 46.5, 85, i < 4 ? 'done' : 'block', 38)); s.arrow('M199 34V58', 'ar on'); s.t(199, 26, 'committed: 96', 'val'); s.arrow('M388 34V58', 'ar'); s.t(392, 26, 'end: 100', 'mono', 'end'); s.over(s.wire('M204 122V130H384V122', 'warn')); s.t(294, 150, 'lag = 100 − 96 = 4', 'nm sm'); s.t(100, 134, 'handled', 'lb'); end(s, 200, 'lag is counted for each group and partition');
  } };

DG.hotkey = { h: 262, alt: 'Examples of keys from bad to good',
  draw(s) {
    [['country', 'India gets everything', 'err', 'circle-x'], ['date', 'today is always hot', 'err', 'circle-x'], ['shop id', 'fine, until one is huge', 'warn', 'triangle-alert'], ['order id', 'even, order kept per order', 'ok', 'circle-check'], ['no key', 'even, no order at all', 'ok', 'circle-check']].forEach(([k, t, c, ic], i) => { const y = 34 + i * 41; s.box(8, y - 18, 384, 36, null, null, 'pbox ' + c, { r: 9 }); s.t(20, y + 5, k, 'mono', 'start'); s.t(130, y + 5, t, 'lb', 'start'); s.icon(372, y, ic, 20); }); end(s, 246, 'many different values, none of them huge');
  } };

DG.addpartitions = { h: 256, alt: 'How many partitions: divide the target by what one producer and one consumer partition can do, take the larger',
  draw(s) {
    bx(s, 200, 36, 220, 44, 'target: 200 MB per second', null, 'pbox on'); s.arrow('M150 60L110 84'); s.arrow('M250 60L290 84'); s.box(12, 88, 180, 70, null, null, 'pbox'); ln2(s, 102, 112, 'writing', '20 MB/s per partition'); s.t(102, 148, '200 / 20 = 10', 'mono'); s.box(208, 88, 180, 70, null, null, 'pbox'); ln2(s, 298, 112, 'reading', '5 MB/s per consumer'); s.t(298, 148, '200 / 5 = 40', 'mono'); s.arrow('M298 160V184', 'ar on'); bx(s, 298, 206, 180, 40, '40, plus reserve: 60', null, 'donebox ok'); s.t(12, 200, 'the larger number wins.', 'lb', 'start'); s.t(12, 216, 'measure your own speeds', 'lb', 'start'); end(s, 248, 'divide the target by what one can do');
  } };

DG.addbrokers = { h: 286, alt: 'Which part to scale for which bottleneck',
  draw(s) {
    s.t(100, 20, 'what is full?', 'nm sm'); s.t(300, 20, 'what helps?', 'nm sm'); [['lag, idle partitions', 'more consumers'], ['consumers = partitions', 'more partitions'], ['one partition is hot', 'a better key'], ['broker CPU, network', 'more or bigger brokers'], ['broker disk', 'tiered storage, retention']].forEach(([a, b], i) => { const y = 52 + i * 44; bx(s, 100, y, 180, 34, null, null, 'pbox warn'); s.t(100, y + 5, a, 'nm sm'); s.arrow(`M192 ${y}H206`, 'ar on'); bx(s, 301, y, 182, 34, null, null, 'donebox'); s.t(301, y + 5, b, 'nm sm'); }); end(s, 276, 'find the full part first, then scale only that');
  } };

DG.tiered = { h: 222, alt: 'Storage for 30 days at 50 MB per second: 389 TB on brokers, or 13 TB on brokers and 130 TB in S3',
  draw(s) {
    s.t(8, 24, '30 days on the brokers', 'nm sm', 'start'); s.bar(8, 34, 270, 30, 'hot'); s.t(288, 55, '389 TB disk', 'mono', 'start'); s.t(8, 100, '1 day on the brokers, 30 days in S3', 'nm sm', 'start'); s.bar(8, 110, 9, 30, 'hot'); s.t(28, 131, '13 TB disk', 'mono', 'start'); s.bar(8, 148, 90, 30, 'ready'); s.t(108, 169, '130 TB in S3', 'mono', 'start'); end(s, 208, 'example: 50 MB arrive per second, 3 copies');
  } };

DG.keda = { h: 268, alt: 'Three scalers and what each of them adds: KEDA, HPA and Karpenter',
  draw(s) {
    [['gauge', 'KEDA', 'wakes up the app', '0 to 1 pod, and back to 0', 'mbox on'], ['scale', 'HPA', 'adds more pods', '1 to N pods, by lag', 'mbox'], ['container', 'Karpenter', 'adds machines', 'when pods find no room', 'mbox']].forEach(([ic, t, a, b, c], i) => { const y = 44 + i * 70; s.box(8, y - 30, 384, 60, null, null, c); s.icon(38, y, ic, 28); s.t(68, y + 5, t, 'nm', 'start'); s.t(172, y - 4, a, 'nm sm', 'start'); s.t(172, y + 15, b, 'lb', 'start'); if (i < 2) s.arrow(`M38 ${y + 31}V${y + 39}`, 'ar on'); }); s.t(200, 232, 'pods = lag ÷ target, never more than partitions', 'nm sm'); end(s, 258, 'three helpers, each with one job');
  } };

DG.nodes = { h: 214, alt: 'The timeline of a clean shutdown',
  draw(s) {
    s.wire('M30 74H370', 'pipe'); [['SIGTERM', 'stop polling', 'block'], ['finish', 'the current batch', 'run'], ['commit', 'save the offset', 'run'], ['close()', 'leave the group', 'done']].forEach(([a, b, c], i) => { const x = 50 + i * 100; s.tok(i + 1, x, 74, c, 17); s.t(x, 40, a, 'nm sm'); s.t(x, 116, b.split(' ')[0] + (b.split(' ').length > 2 ? ' ' + b.split(' ')[1] : ''), 'lb'); s.t(x, 132, b.split(' ').slice(b.split(' ').length > 2 ? 2 : 1).join(' '), 'lb'); }); s.over(s.wire('M50 156H350', 'on')); s.t(200, 176, 'must fit into terminationGracePeriodSeconds', 'lb'); end(s, 204, 'too slow, and Kubernetes kills the pod');
  } };

DG.strimzi = { h: 276, alt: 'Who does what with Amazon MSK and with Strimzi on EKS',
  draw(s) {
    s.t(228, 22, 'MSK', 'nm'); s.t(338, 22, 'Strimzi', 'nm'); [['machines, disks', 'AWS', 'you'], ['broker updates', 'AWS', 'operator'], ['failed broker', 'AWS', 'operator + you'], ['topics, users', 'you', 'YAML'], ['moving partitions', 'you *', 'Cruise Control'], ['newest version', 'later', 'sooner']].forEach(([a, b, c], i) => { const y = 50 + i * 32; s.box(8, y - 14, 384, 28, null, null, 'lane', { r: 7 }); s.t(18, y + 5, a, 'lb', 'start'); s.t(228, y + 5, b, 'nm sm'); s.t(338, y + 5, c, 'nm sm'); }); s.t(200, 244, '* Express brokers can balance by themselves', 'lb'); end(s, 268, 'pay with money, or with your own time');
  } };

DG.lambda = { h: 262, alt: 'Your own consumer pod compared with Lambda: which parts you write',
  draw(s) {
    const c = (x, t, L, k) => { s.box(x - 92, 12, 184, 208, null, null, k); s.t(x, 38, t, 'nm'); L.forEach(([a, m], i) => { s.box(x - 80, 52 + i * 40, 160, 32, null, null, m ? 'pbox on' : 'chip', { r: 8 }); s.t(x, 73 + i * 40, a, 'nm sm'); }); }; c(102, 'pod on EKS', [['poll loop', 1], ['commit offsets', 1], ['scaling rules', 1], ['your logic', 1]], 'lane'); c(298, 'Lambda', [['poll loop', 0], ['commit offsets', 0], ['scaling rules', 0], ['your logic', 1]], 'lane'); s.t(200, 236, 'yellow = your job, grey = done by AWS', 'lb'); end(s, 256, 'less control, less to operate');
  } };

DG.lambdafail = { h: 256, alt: 'Four settings that stop a bad record from blocking a partition',
  draw(s) {
    [['report the bad ones', 'retry only what failed', 'ReportBatchItemFailures'], ['split the batch', 'find the bad half', 'BisectBatchOnFunctionError'], ['limit the tries', 'default is without end', 'MaximumRetryAttempts'], ['set it aside', 'look at it later', 'DestinationConfig']].forEach(([a, b, c], i) => { const y = 38 + i * 50; s.box(8, y - 22, 384, 44, null, null, 'pbox'); s.tok(i + 1, 32, y, 'run', 13); s.t(54, y - 2, a, 'nm sm', 'start'); s.t(54, y + 14, b, 'lb', 'start'); s.t(382, y + 5, c, 'mono sm', 'end'); }); end(s, 244, 'use all four together');
  } };

DG.retry = { h: 270, alt: 'Decision: is the data broken or is a system down',
  draw(s) {
    bx(s, 200, 32, 170, 40, 'record failed', null, 'pbox err'); bx(s, 200, 98, 230, 44, 'would it work later?', null, 'mbox'); s.arrow('M200 54V74'); s.arrow('M130 122L96 150', 'ar warn'); s.t(88, 138, 'yes', 'nm sm'); s.arrow('M270 122L304 150', 'ar warn'); s.t(314, 138, 'no', 'nm sm'); s.box(8, 154, 184, 78, 'retry topic', null, 'parkbox warn'); ln2(s, 19, 194, 'time-out, system down,', 'too many requests', 'start'); s.box(208, 154, 184, 78, 'dead letter topic', null, 'chip err'); ln2(s, 219, 194, 'broken JSON, missing', 'field, unknown type', 'start'); end(s, 260, 'never retry what can never work');
  } };

DG.outbox = { h: 250, alt: 'Four ways to order two writes, and only the outbox is safe',
  draw(s) {
    [['database first, then Kafka', 'crash between: event missing', 'err', 'circle-x'], ['Kafka first, then database', 'crash between: event about nothing', 'err', 'circle-x'], ['both in one DB transaction', 'then a relay sends it: safe', 'ok', 'circle-check']].forEach(([a, b, c, ic], i) => { const y = 46 + i * 64; s.box(8, y - 27, 384, 54, null, null, 'pbox ' + c); s.t(20, y - 4, a, 'nm sm', 'start'); s.t(20, y + 14, b, 'lb', 'start'); s.icon(364, y, ic, 26); }); end(s, 236, 'this is called the dual write problem');
  } };

DG.schema = { h: 244, alt: 'Three compatibility modes and who must be updated first',
  draw(s) {
    [['BACKWARD', 'new readers read old data', 'consumers first', 'add a field with default'], ['FORWARD', 'old readers read new data', 'producers first', 'add any field'], ['FULL', 'both directions', 'any order', 'only optional fields']].forEach(([m, a, b, c], i) => { const y = 46 + i * 62; s.box(8, y - 27, 384, 54, null, null, i ? 'pbox' : 'pbox on'); s.t(20, y + 5, m, 'mono', 'start'); s.t(106, y - 4, a, 'lb', 'start'); s.t(106, y + 14, c, 'lb', 'start'); s.t(382, y + 5, b, 'nm sm', 'end'); }); end(s, 230, 'BACKWARD is the default in most registries');
  } };

DG.slow = { h: 232, alt: 'Two clocks watch a consumer: heartbeats and polls',
  draw(s) {
    [['heart-pulse', 'heartbeat', 'Is the process alive?', 'every 3 s, limit 45 s', 'clock', 'pbox'], ['x', 'poll', 'Does it make progress?', 'limit 5 minutes', 'timer', 'pbox warn']].forEach(([_, t, a, b, ic, c], i) => { const x = 102 + i * 196; s.box(x - 92, 14, 184, 166, null, null, c); s.icon(x, 48, ic, 34); s.t(x, 90, t, 'nm'); s.t(x, 118, a, 'nm sm'); s.t(x, 142, b, 'lb'); s.t(x, 164, i ? 'max.poll.interval.ms' : 'session.timeout.ms', 'mono sm'); }); end(s, 212, 'breathing is not the same as working');
  } };

DG.sizing = { h: 330, alt: 'Worked example for sizing a cluster',
  draw(s) {
    [['100,000 records/s × 1 KB', '= 100 MB/s in', 'chan'], ['× 3 copies', '= 300 MB/s written to disks', 'chan'], ['3 groups read everything', '= 300 MB/s out', 'chan'], ['100 MB/s × 3 days × 3 copies', '= 78 TB of disk', 'chan'], ['one consumer does 5 MB/s', '= 20 consumers, 30 partitions', 'pbox on']].forEach(([a, b, c], i) => { const y = 34 + i * 56; s.box(8, y - 23, 384, 46, null, null, c); s.t(20, y - 2, a, 'nm sm', 'start'); s.t(20, y + 15, b, 'lb', 'start'); s.icon(366, y, ['inbox', 'copy', 'send', 'hard-drive', 'cpu'][i] === 'copy' ? 'layers' : ['inbox', '', 'git-branch', 'hard-drive', 'cpu'][i], 24); }); end(s, 314, 'then add reserve, so one broker may fail');
  } };

DG.security = { h: 214, alt: 'Three security questions: encrypted, who are you, what may you do',
  draw(s) {
    [['lock', 'encrypt', 'TLS', 'nobody can listen'], ['key-round', 'identify', 'IAM or SCRAM', 'who are you?'], ['shield-check', 'allow', 'ACLs, IAM policy', 'what may you do?']].forEach(([ic, a, b, c], i) => { const x = 69 + i * 131; s.box(x - 62, 14, 124, 154, null, null, 'pbox'); s.icon(x, 48, ic, 32); s.t(x, 92, a, 'nm'); s.t(x, 118, b, 'nm sm'); s.t(x, 144, c, 'lb'); }); end(s, 200, 'all three, always, also inside the VPC');
  } };

/* ---------- the added chapters: why, bootstrap, fetch, journey, quotas, zones, Connect, Streams, more patterns, second region ---------- */
SC.why = {
  h: 372, alt: 'Direct connections between services compared with one shared log in the middle',
  build(s) {
    const Y = [50, 126, 202, 278], L = [['shopping-cart', 'orders'], ['credit-card', 'payments'], ['boxes', 'stock']], R = [['landmark', 'billing'], ['mail', 'e-mail'], ['chart-line', 'reports'], ['shield-check', 'fraud']];
    const l = L.map(([i, t], k) => s.node(56, Y[k], i, t, null, 'pbox', 92, 62)), r = R.map(([i, t], k) => s.node(344, Y[k], i, t, null, 'pbox', 92, 62)), k = s.box(158, 22, 84, 290, 'Kafka', null, 'chan', { c: 1 }), foot = s.t(200, 348, '', 'big'); s.hide([k, k.t, r[3]]);
    const d = []; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) d.push(s.wire(`M102 ${Y[a]}L298 ${Y[b]}`)); s.hide(d); const i = [0, 1, 2].map(a => s.wire(`M102 ${Y[a]}H158`, 'on')), o = [0, 1, 2, 3].map(b => s.wire(`M242 ${Y[b]}H298`, 'on')); s.hide([...i, ...o]);
    s.step('A new order must be billed. The order service calls the billing service directly. With two services this is fine.', null, () => { s.show(d[0], .1); s.pkt([102, Y[0]], [298, Y[0]], 'order', 'val', .8, .3); s.txt(foot, '1 connection'); s.w(1.3); });
    s.step('Then e-mail, reports, payments and stock join. Everybody calls everybody. Three senders and three receivers make nine connections.', null, () => { d.slice(1).forEach((w, n) => s.show(w, n * .15)); s.txt(foot, '3 × 3 = 9 connections', 1.2); s.w(1.6); });
    s.step('E-mail is down for a minute. All three senders now wait for it or fail as well, although they only wanted to pass on some news.', null, () => { s.cls(r[1], 'pbox err', .1); s.shake(r[1], .1); [1, 4, 7].forEach(n => s.cls(d[n], 'bad', .3)); l.forEach((q, n) => s.cls(q, 'pbox warn', .6 + n * .15)); s.txt(foot, 'one failure spreads', .8); s.w(1.3); });
    s.step('With Kafka in the middle, each service has one connection. Senders write down what happened. Receivers read when they can.', null, () => { s.fade(d, 0, .3); s.show([k, k.t], .3); s.show([...i, ...o.slice(0, 3)], .6); l.forEach(q => s.cls(q, 'pbox', .5)); s.txt(foot, '3 + 3 = 6 connections', .7); s.w(1.1); });
    s.step('E-mail comes back and reads what it missed. A new service for fraud checks plugs in, and no sender has to change anything.', null, () => { s.cls(r[1], 'pbox ok', .1); [0, .25, .5].forEach(t => s.pkt([242, Y[1]], [300, Y[1]], '', 'ready', .4, t)); s.show([r[3], o[3]], .9); s.pop(r[3], .9); s.txt(foot, 'new readers without new work', 1); s.w(1.5); });
  }
};

SC.bootstrap = {
  h: 366, alt: 'A client asks one broker for the map of the cluster and then talks to the leaders directly',
  build(s) {
    const Y = [58, 152, 246], c = s.node(62, 66, 'smartphone', 'client', 'knows B1', 'pbox', 106, 82), b = Y.map((y, i) => s.node(338, y, 'server', 'B' + (i + 1), ['leads P2', 'leads P0', 'leads P1'][i], 'chip', 104, 80)), m = s.box(8, 148, 140, 118, 'my map', null, 'lane'), row = ['P0 → ?', 'P1 → ?', 'P2 → ?'].map((t, i) => s.t(24, 196 + i * 26, t, 'mono', 'start')), foot = s.t(200, 342, '', 'big');
    const w = Y.map(y => s.wire(`M116 74L286 ${y}`)); s.hide(w);
    s.step('A client starts with the address of one or two brokers: the bootstrap servers. It does not know yet who leads which partition.', null, () => { s.show(w[0], .2); s.pop(c, .2, 1.05); s.txt(foot, 'one address is enough to begin'); s.w(.8); });
    s.step('It asks: "Which brokers are there, and who leads what?" Every broker can answer this, because all of them know the whole cluster.', null, () => { s.pkt([118, 72], [286, 58], 'who leads?', 'vio', .6, .1); s.pkt([286, 58], [118, 72], 'map', 'val', .6, .9); ['P0 → B2', 'P1 → B3', 'P2 → B1'].forEach((t, i) => { s.txt(row[i], t, 1.5 + i * .12); s.cls(row[i], 'val', 1.5 + i * .12); }); s.txt(c.s, 'has the map', 1.5); s.txt(foot, 'this is called metadata', 1.5); s.w(2); });
    s.step('Now it opens connections to the leaders themselves. There is no central gate, so nothing in the middle can become a bottleneck.', null, () => { s.show([w[1], w[2]], .1); s.cls(w, 'on', .2); Y.forEach((y, i) => { s.pkt([118, 74], [286, y], ['P2', 'P0', 'P1'][i], 'val', .7, .3 + i * .2); s.cls(b[i], 'chip on', 1 + i * .2); }); s.txt(foot, 'straight to the leader', .6); s.w(1.6); });
    s.step('B2 fails and B1 now leads P0. The old map is wrong. The client gets an error, asks again, and carries on by itself.', null, () => { s.cls(b, 'chip'); s.cls(b[1], 'chip err', .05); s.shake(b[1], .1); s.txt(b[1].s, 'down', .1); s.cls(w[1], 'bad', .1); s.txt(b[0].s, 'leads P2, P0', .6); s.pkt([286, 58], [118, 72], 'new map', 'val', .6, 1); s.txt(row[0], 'P0 → B1', 1.6); s.pop(row[0], 1.6); s.txt(foot, 'ask again and go on', 1.2); s.w(2); });
    s.step('The map contains addresses. If they work only inside the cluster, a client outside gets the map but reaches nobody. A classic trap.', null, () => { s.txt(row[0], 'b1.internal'); s.txt(row[1], 'b3.internal'); s.txt(row[2], 'b1.internal'); s.cls(row, 'mono'); s.cls([w[0], w[2]], 'bad', .3); s.cls(c, 'pbox err', .5); s.shake(c, .5); s.txt(c.s, 'who is that?', .5); s.txt(foot, 'check advertised.listeners', .7); s.w(1.1); });
  }
};

SC.fetch = {
  h: 380, alt: 'A consumer asks, the broker holds the question until data arrives, and poll takes records from memory',
  build(s) {
    const x = k => 40 + k * 46; s.t(8, 20, 'broker', 'nm sm', 'start'); s.box(8, 30, 384, 48, null, null, 'chan'); s.slots(x(0), 54, 8, 46, 36, 30); const r = [0, 1, 2, 3].map(k => s.item(k, x(k), 54, 'idle', 34)), foot = s.t(200, 358, '', 'big');
    s.t(8, 172, 'consumer', 'nm sm', 'start'); s.box(8, 184, 186, 126, 'fetched, in memory', null, 'parkbox'); const app = s.node(308, 246, 'code', 'your code', 'calls poll()', 'pbox', 120, 86), w = s.wire('M100 78V184', 'dash'), clk = s.t(124, 134, '', 'val', 'start'); s.wire('M194 246H248'); const bx2 = k => [40 + (k % 4) * 40, 236 + Math.floor(k / 4) * 38];
    s.step('The consumer has read up to offset 3. It asks the broker: "Give me everything from 4 on." Kafka never sends anything by itself.', null, () => { s.pkt([100, 184], [100, 90], 'from 4?', 'vio', .7, .2); s.cls(w, 'on', .2); s.txt(foot, 'the consumer asks, always'); s.w(1.1); });
    s.step('There is nothing new. Instead of saying "no", the broker keeps the question open for up to half a second.', null, () => { s.count(clk, 0, 300, 1.5, .1, v => 'waits ' + Math.round(v) + ' ms'); s.cls(w, 'warn', .1); s.txt(foot, 'long polling saves useless questions', .3); s.w(1.7); });
    const n = []; s.step('Four records arrive. The broker answers at once and sends them all together.', null, () => { [4, 5, 6, 7].forEach((k, i) => { const o = s.item(k, x(k), 54, 'ready', 34); s.hide(o); s.show(o, i * .1, .1); s.pop(o, i * .1); const c = s.item(k, x(k), 54, 'val', 34); s.hide(c); s.fade(c, 1, .05, .7 + i * .08); s.mv(c, ...bx2(i), .6, .7 + i * .08); n.push(c); }); s.txt(clk, 'answer', .7); s.cls(w, 'on', .6); s.txt(foot, 'one answer, many records', .9); s.w(1.7); });
    s.step('Your code calls poll(). It gets records from this memory, not from the network. By default up to 500 at once.', null, () => { s.txt(clk, ''); s.cls(app, 'pbox on', .1); n.forEach((o, i) => { s.mv(o, 308, 224, .4, .2 + i * .1); s.fade(o, 0, .1, .55 + i * .1); }); s.txt(app.s, 'has 4 records', .9); s.txt(foot, 'poll() is usually very fast', .5); s.w(1.3); });
    s.step('While you work, the client already asks for the next ones. So the next poll() does not have to wait.', null, () => { s.pkt([100, 184], [100, 90], 'from 8?', 'vio', .6, .1); s.txt(app.s, 'working', .1); [8, 9, 10].forEach((k, i) => { const c = s.item(k, 100, 80, 'val', 34); s.hide(c); s.fade(c, 1, .05, .9 + i * .1); s.mv(c, ...bx2(i), .5, .9 + i * .1); }); s.txt(foot, 'fetching ahead', .9); s.w(1.8); });
  }
};

SC.journey = {
  h: 372, alt: 'One order travels through eight stations from the shop to the committed offset',
  build(s) {
    const T = [['shopping-cart', 'send()'], ['boxes', 'batch'], ['server', 'leader'], ['layers', 'copies'], ['circle-check', 'ok'], ['inbox', 'fetch'], ['cpu', 'work'], ['map-pin', 'commit']]; const P = T.map((_, i) => i < 4 ? [52 + i * 98.7, 74] : [348 - (i - 4) * 98.7, 204]); s.wire('M52 74H348V204H52', 'pipe');
    const n = T.map(([ic, t], i) => s.node(...P[i], ic, t, null, i < 2 ? 'pbox' : i < 5 ? 'chan' : 'pbox', 78, 66)), ms = P.map(([x, y], i) => s.t(x, y + (i < 4 ? -42 : 52), '', 'mono')), foot = s.t(200, 348, '', 'big'), sub = s.t(200, 304, '', 'lb'), o = s.item('17', 52, 44, 'val', 34); s.hide(o); const t = [0, 5, 6, 9, 10, 12, 32, 35], ty = i => P[i][1] + (i < 4 ? 44 : -44);
    const go = (i, at) => { s.mv(o, P[i][0], ty(i), .45, at); s.cls(n[i], (i > 1 && i < 5 ? 'chan' : 'pbox') + ' on', at + .4); s.cls(n[i], (i > 1 && i < 5 ? 'chan' : 'pbox') + ' ok', at + .9); s.txt(ms[i], t[i] + ' ms', at + .4); };
    s.mv(o, 52, ty(0), .01, 0);
    s.step('Order 17 is placed. send() puts it into a batch, where it waits a few milliseconds for company.', null, () => { s.show(o, .1, .1); go(0, .1); go(1, 1); s.txt(foot, 'producer: a short wait'); s.w(2); });
    s.step('The batch goes to the leader of the partition, which writes it to its log. The followers fetch their copies.', null, () => { go(2, .1); go(3, 1); s.txt(foot, 'brokers: write and copy', .3); s.w(2); });
    s.step('All in-sync copies have it, so the leader answers "ok". The shop now knows that the order is safe. Consumers may see it.', null, () => { go(4, .1); s.cls(o, 'done', .5); s.txt(foot, 'safe after 10 ms', .5); s.w(1.1); });
    s.step('Billing has an open question at the broker and gets the order at once. Then your own code runs. This is mostly the longest part.', null, () => { s.cls(o, 'val'); go(5, .1); go(6, 1); s.txt(foot, 'your work: 20 ms', 1.3); s.w(2); });
    s.step('Billing commits: "done up to 17". If it crashes before that, it handles the order again. The journey is complete.', null, () => { go(7, .1); s.cls(o, 'done', .5); s.txt(sub, 'times are an example'); s.txt(foot, '35 ms, more than half in your own code', .6); s.w(1.2); });
  }
};

SC.quotas = {
  h: 352, alt: 'A test job takes most of the capacity until a quota slows it down',
  build(s) {
    const a = s.node(60, 70, 'shopping-cart', 'shop', '20 MB/s', 'pbox', 100, 82), b = s.node(60, 190, 'flask-conical', 'load test', 'not started', 'pbox', 100, 82), k = s.node(330, 130, 'server', 'broker', 'relaxed', 'chan', 112, 90), wa = s.wire('M110 70L274 118', 'on'), wb = s.wire('M110 190L274 142'), foot = s.t(200, 330, '', 'big');
    s.t(20, 264, 'capacity', 'nm sm', 'start'); const A = s.bar(104, 252, 0, 18, 'done', 280), B = s.bar(104, 252, 0, 18, 'hot'), pc = s.t(384, 290, '', 'mono', 'end'), q = s.item('limit 30', 190, 172, 'vio', 78); s.hide(q);
    s.step('The shop sends 20 MB per second. The broker can handle 100, so there is plenty of room.', null, () => { s.wd(A, 56, .6, .1); s.txt(pc, '20 of 100', .6); s.w(.9); });
    s.step('A colleague starts a load test on the same cluster. It takes everything it can get.', null, () => { s.txt(b.s, '80 MB/s'); s.cls(b, 'pbox warn'); s.cls(wb, 'warn'); s.mv(B, 160, null, .01, 0); s.wd(B, 224, 1.2, .2); s.txt(pc, '100 of 100', 1.4); s.cls(k, 'chan err', 1.4); s.txt(k.s, 'overloaded', 1.4); s.w(1.7); });
    s.step('Now the shop suffers as well. Its orders wait behind test data. In big companies this is called the noisy neighbour.', null, () => { s.cls(a, 'pbox err', .1); s.shake(a, .1); s.txt(a.s, 'slow', .1); s.cls(wa, 'bad', .1); s.txt(foot, 'one client can hurt all others', .3); s.w(.9); });
    s.step('A quota gives each client a limit, here 30 MB per second and broker. Kafka does not refuse the data. It delays its answers.', null, () => { s.show(q, .1); s.pop(q, .1); s.wd(B, 84, 1, .5); s.txt(b.s, '30 MB/s', 1); s.cls(k, 'chan', 1.2); s.txt(k.s, 'relaxed', 1.2); s.txt(pc, '50 of 100', 1.4); s.txt(foot, 'slowed down, not thrown out', 1); s.w(1.7); });
    s.step('The test takes longer, which hurts nobody. The shop is fast again. Set quotas before you need them.', null, () => { s.cls(a, 'pbox ok'); s.txt(a.s, '20 MB/s'); s.cls(wa, 'on'); s.txt(foot, 'fair shares for everyone', .2); s.w(.7); });
  }
};

SC.azcost = {
  h: 366, alt: 'A consumer reads from a leader in another zone, then from a copy in its own zone',
  build(s) {
    const X = [70, 200, 330]; X.forEach((x, i) => s.box(x - 62, 14, 124, 256, 'zone ' + 'abc'[i], null, 'lane')); const b = X.map((x, i) => s.node(x, 88, 'server', 'B' + (i + 1), i === 1 ? 'leader P0' : 'copy P0', i === 1 ? 'chip on' : 'chip', 100, 78)), c = s.node(70, 216, 'cpu', 'consumer', 'in zone a', 'pbox', 104, 78), w1 = s.over(s.wire('M122 216C190 216 200 190 200 127', 'warn')), w2 = s.over(s.wire('M70 127V177', 'on')), r = [s.over(s.wire('M150 80H120', 'ready')), s.over(s.wire('M250 80H280', 'ready'))], foot = s.t(200, 344, '', 'big'), m = s.t(200, 302, '', 'val'); s.hide([w1, w2, ...r]);
    s.step('Three brokers in three zones. Partition P0 has its leader in zone b. Our consumer happens to run in zone a.', null, () => { s.pop(b[1], .1, 1.05); s.pop(c, .4, 1.05); s.txt(foot, 'zones = separate data centres'); s.w(.9); });
    s.step('It reads from the leader, so every byte crosses from one zone to another. Cloud providers charge for that.', null, () => { s.show(w1, .1); [0, .5, 1].forEach(t => s.via(((o) => (s.hide(o), s.fade(o, 1, .1, .2 + t), s.fade(o, 0, .1, 1 + t), o))(s.item('GB', 200, 140, 'hot', 32)), [[190, 200], [126, 214]], .4, .2 + t)); s.txt(m, 'paid traffic', .5); s.w(2.2); });
    s.step('With three zones, about two out of three reads go to a distant leader. With a lot of data this becomes a large part of the bill.', null, () => { s.txt(m, '2 of 3 reads cross a zone'); s.pop(m, .1); s.txt(foot, 'chance decides where the leader is', .3); s.w(.8); });
    s.step('Now the consumer tells Kafka its zone (client.rack). The leader answers: "There is a copy right next to you, use that."', null, () => { s.pkt([126, 206], [196, 140], 'zone a', 'vio', .6, .1); s.pkt([196, 140], [126, 206], 'use B1', 'vio', .6, .9); s.fade(w1, 0, .3, 1.5); s.show(w2, 1.6); s.txt(m, '', .1); s.txt(foot, 'read from the nearest copy', 1.6); s.w(2); });
    s.step('Reading is local now. The copy is a tiny bit behind the leader, so records arrive slightly later. For most uses that is fine.', null, () => { s.show(r); [0, .4, .8].forEach(t => s.pkt([70, 130], [70, 178], 'GB', 'done', .4, .1 + t)); s.cls(b[0], 'chip ok', .2); s.txt(m, 'no zone crossed', .4); s.txt(foot, 'cheaper, a few milliseconds later', .6); s.w(1.6); });
  }
};

SC.connect = {
  h: 376, alt: 'Source and sink connectors move data, and tasks are divided over workers',
  build(s) {
    const d = s.node(54, 62, 'database', 'Postgres', null, 'chip', 92, 70), k = s.node(200, 62, 'list-ordered', 'Kafka', null, 'chan', 92, 70), z = s.node(346, 62, 'cloud', 'S3', null, 'chip', 92, 70), wd = s.wire('M100 62H154'), wz = s.wire('M246 62H300'), foot = s.t(200, 354, '', 'big'); const W = [0, 1].map(i => s.box(8 + i * 198, 178, 186, 104, 'worker ' + (i + 1), null, 'mbox')); const TX = i => 38 + (i % 2) * 90 + 18 + (i > 1 ? 198 : 0);
    const t = [['read 1', 'val'], ['write 1', 'ready'], ['read 2', 'val'], ['write 2', 'ready']].map(([l, c], i) => s.item(l, TX(i), 240, c, 76)), a = s.t(127, 118, 'source', 'nm sm'), b = s.t(273, 118, 'sink', 'nm sm'); s.hide([...W, W[0].t, W[1].t, ...t, a, b]);
    s.step('A table must get into Kafka, and a topic into S3. Everybody needs this. Must every team write its own program for it?', null, () => { s.pop([d, z], .2, 1.05); s.txt(foot, 'the same job in every company'); s.w(.8); });
    s.step('Kafka Connect has ready-made parts. A source connector reads changes from the database and writes them to a topic.', null, () => { s.show(a); s.cls(wd, 'on'); [0, .35, .7].forEach(q => s.pkt([100, 62], [156, 62], '', 'val', .4, .2 + q)); s.txt(foot, 'source: into Kafka', .3); s.w(1.5); });
    s.step('A sink connector does the opposite. You only fill in settings: which table, which topic, which bucket.', null, () => { s.show(b); s.cls(wz, 'on'); [0, .35, .7].forEach(q => s.pkt([246, 62], [302, 62], '', 'ready', .4, .2 + q)); s.txt(foot, 'sink: out of Kafka', .3); s.w(1.5); });
    s.step('The work is cut into tasks. Several workers share them, exactly like consumers in a group share partitions.', null, () => { s.show([...W, W[0].t, W[1].t], .1); t.forEach((o, i) => { s.show(o, .5 + i * .2); s.pop(o, .5 + i * .2); }); s.txt(foot, 'more tasks, more speed', .8); s.w(1.6); });
    s.step('Worker 1 dies. Its tasks move to worker 2 and continue from the last saved position. Nobody has to get up at night.', null, () => { s.cls(W[0], 'mbox err', .1); s.shake(W[0], .1); s.mv(t[0], TX(2), 226, .6, .7); s.mv(t[1], TX(3), 226, .6, .85); s.mv(t[2], null, 260, .4, .6); s.mv(t[3], null, 260, .4, .6); s.txt(foot, 'tasks move, data goes on', 1.1); s.w(1.6); });
  }
};

SC.streamtable = {
  h: 352, alt: 'A stream of payments is added up into a table, and the table is rebuilt from the stream',
  build(s) {
    const E = [['asha +500', 'a', 500], ['ravi +200', 'r', 200], ['asha −100', 'a', -100], ['ravi +50', 'r', 50]], x = k => 56 + k * 96; s.t(8, 22, 'stream: what happened', 'nm sm', 'start'); s.box(8, 34, 384, 52, null, null, 'chan'); const e = E.map(([t], k) => s.item(t, x(k), 60, 'ready', 86)); s.hide(e);
    s.t(98, 138, 'table: how things are now', 'nm sm', 'start'); const T = s.box(98, 150, 204, 100, null, null, 'donebox'); s.t(118, 188, 'asha', 'mono', 'start'); s.t(118, 224, 'ravi', 'mono', 'start'); const v = { a: s.t(282, 189, '0', 'val', 'end'), r: s.t(282, 225, '0', 'val', 'end') }, foot = s.t(200, 328, '', 'big'), sub = s.t(200, 288, '', 'lb');
    const run = (at, dt) => { const n = { a: 0, r: 0 }; E.forEach(([, k, d], i) => { const c = s.item(d > 0 ? '+' + d : '−' + -d, x(i), 60, 'val', 50), t = at + i * dt; s.hide(c); s.fade(c, 1, .05, t); s.mv(c, 240, k === 'a' ? 184 : 220, dt * .6, t); s.fade(c, 0, .08, t + dt * .6); const f = n[k]; n[k] += d; s.txt(v[k], n[k], t + dt * .7); s.pop(v[k], t + dt * .7); }); };
    s.step('Each payment is an event: "Asha gets 500", "Ravi gets 200". The stream lists everything that happened, in order.', null, () => { E.forEach((_, i) => { s.show(e[i], i * .3); s.pop(e[i], i * .3); }); s.w(1.5); });
    s.step('Add the events up, one after the other, and you get a table: what each person has right now.', null, () => { run(.1, .7); s.txt(foot, 'stream, added up = table', 1); s.w(3.1); });
    s.step('It works the other way round, too. Write down each change of the table, and you have a stream again.', null, () => { s.pop(v.a, .1); s.pop(v.r, .3); s.txt(foot, 'changes of a table = stream', .2); s.w(.8); });
    s.step('The computer with the table breaks. The numbers are gone. But the stream in Kafka is still there.', null, () => { s.cls(T, 'donebox err', .1); s.shake(T, .1); s.txt(v.a, '?', .4); s.txt(v.r, '?', .4); s.txt(foot, 'table lost, history safe', .5); s.w(1); });
    s.step('A new computer reads the stream from the beginning and ends with exactly the same numbers. This is the idea behind Kafka Streams.', null, () => { s.cls(T, 'donebox', 0); s.txt(v.a, '0', .05); s.txt(v.r, '0', .05); run(.2, .45); s.txt(foot, 'rebuilt: asha 400, ravi 250', 2); s.w(2.3); });
  }
};

SC.streams = {
  h: 384, alt: 'A stream application filters payments, counts them in a local store and writes alerts',
  build(s) {
    const X = [48, 149, 250, 351], N = [['list-ordered', 'payments', 'chan'], ['filter', 'filter', 'mbox'], ['hash', 'count', 'mbox'], ['bell', 'alerts', 'chan']].map(([i, t, c], k) => s.node(X[k], 58, i, t, null, c, 84, 68)); [98, 199, 300].forEach((x, i) => s.wire(`M${X[i] + 42} 58H${X[i + 1] - 42}`));
    const st = s.box(180, 132, 140, 78, 'local store', null, 'chip'), a = s.t(194, 176, 'asha: 0', 'mono', 'start'), b = s.t(194, 198, 'ravi: 0', 'mono', 'start'), ch = s.box(8, 144, 126, 54, 'changelog', 'a topic', 'chan'), w = s.wire('M250 92V132', 'on'), w2 = s.wire('M180 171H134', 'on'), foot = s.t(200, 362, '', 'big'); s.hide([st, st.t, a, b, ch, ch.t, ch.s, w, w2]);
    const I = [0, 1].map(i => s.box(8 + i * 198, 240, 186, 66, 'instance ' + (i + 1), i ? 'P2, P3 and their counts' : 'P0, P1 and their counts', 'lane')); s.hide(I.flatMap(q => [q, q.t, q.s])); const f = (l, k, c, at, d = .35) => { const o = s.item(l, X[0], 58, c, 44); s.hide(o); s.fade(o, 1, .05, at); for (let j = 1; j <= k; j++) s.mv(o, X[j], 58, d, at + (j - 1) * (d + .1)); return [o, at + k * (d + .1)]; };
    s.step('Task: warn if someone makes three large payments. A Kafka Streams app is a normal program. It reads one topic and writes to another.', null, () => { N.forEach((q, i) => s.pop(q, i * .2, 1.06)); s.txt(foot, 'read, compute, write'); s.w(1); });
    s.step('The filter drops small amounts. It looks at each record alone and remembers nothing. Such steps are called stateless.', null, () => { const [o, t] = f('90', 1, 'ready', .1); s.cls(o, 'err', t); s.shake(o, t); s.fade(o, 0, .2, t + .4); const [p, u] = f('5000', 2, 'val', .9); s.fade(p, 0, .15, u); s.txt(foot, 'small ones are dropped', .6); s.w(2.1); });
    s.step('Counting needs a memory. The app keeps a small store on its own disk. That is much faster than asking a database each time.', null, () => { s.show([st, st.t, a, b, w], .1); s.txt(a, 'asha: 1', .3); [0, 1].forEach(i => { const [p, u] = f('5000', 2, 'val', .5 + i * .7, .25); s.fade(p, 0, .1, u); s.txt(a, 'asha: ' + (i + 2), u); s.pop(a, u); }); const al = s.item('asha!', X[2], 58, 'hot', 54); s.hide(al); s.fade(al, 1, .05, 2.1); s.mv(al, X[3], 58, .4, 2.1); s.fade(al, 0, .15, 2.6); s.txt(foot, 'third time: alert', 2.2); s.w(2.9); });
    s.step('What if this disk breaks? Every change of the store is also written to a small topic, the changelog. From there it can be rebuilt.', null, () => { s.show([ch, ch.t, ch.s, w2], .1); s.pkt([180, 171], [136, 171], '3', 'val', .5, .4); s.pop(ch, .9, 1.05); s.txt(foot, 'the memory has a backup', .6); s.w(1.2); });
    s.step('Need more speed? Start the program a second time. Partitions are shared as in any group, and the counts move with them.', null, () => { s.show(I.flatMap(q => [q, q.t, q.s]), .1); s.pop(I[1], .3, 1.04); s.txt(foot, 'scale by starting it again', .4); s.w(.9); });
  }
};

SC.windows = {
  h: 344, alt: 'Clicks are counted in windows of five minutes, and a late click is accepted within the grace period',
  build(s) {
    const x = t => 20 + t * 24, W = [0, 1, 2].map(i => { const b = s.box(x(i * 5) + 2, 116, 116, 98, null, null, 'chan'); b.n = s.t(x(i * 5 + 2.5), 204, '', 'val'); return b; }); s.wire('M20 236H380'); [0, 5, 10, 15].forEach(t => { s.over(s.wire(`M${x(t)} 230V242`)); s.t(x(t) + (t === 15 ? -8 : t ? 0 : 8), 260, '10:' + String(t).padStart(2, '0'), 'mono'); }); const foot = s.t(200, 322, '', 'big'), now = s.over(s.wire('M0 104V236', 'on')), nl = s.t(20, 96, 'now', 'val'); now.v.x = 20; const NOW = (t, d, at) => { s.mv(now, x(t), null, d, at, linear); s.mv(nl, x(t), null, d, at, linear); };
    const ev = (t, y, at, c = 'ready') => { const o = s.tok('', x(t), 34, c, 9); s.hide(o); s.fade(o, 1, .1, at); s.mv(o, x(t), y, .4, at); return o; };
    s.step('"How many clicks?" has no answer, because clicks never end. So cut time into pieces, here of five minutes. These are windows.', null, () => { W.forEach((b, i) => s.pop(b, .1 + i * .2, 1.04)); s.txt(foot, 'count per window'); s.w(.9); });
    s.step('Each click carries its own time and falls into the window it belongs to. At 10:05 the first window has three.', null, () => { NOW(5.8, 2, 0); [[1, 150], [2.4, 170], [3.6, 148]].forEach(([t, y], i) => { ev(t, y, .3 + i * .45); s.txt(W[0].n, i + 1, .7 + i * .45); }); s.txt(foot, 'three clicks from 10:00 to 10:05', 1.6); s.w(2.3); });
    let l; s.step('Now a click from 10:04 arrives. The phone was in a tunnel. By the clock it is late, but it belongs to the first window.', null, () => { ev(5.5, 150, 0); s.txt(W[1].n, 1, .4); l = s.tok('', x(6), 34, 'block', 10); s.hide(l); s.show(l, .6, .1); s.pop(l, .7, 1.5); s.txt(foot, 'event time is not arrival time', .8); s.w(1.4); });
    s.step('With a grace period of two minutes the first window stays open a little longer. The late click still counts.', null, () => { s.cls(W[0], 'chan warn', .1); s.mv(l, x(4.2), 172, .7, .3); s.cls(l, 'done', 1); s.txt(W[0].n, 4, 1); s.pop(W[0].n, 1); s.txt(foot, 'late, but accepted', 1); s.w(1.5); });
    s.step('At 10:07 the window closes for good. Whatever comes later for it is dropped. You choose between waiting longer and answering sooner.', null, () => { NOW(8, 1, 0); s.cls(W[0], 'chan ok', .7); const o = s.tok('', x(8), 34, 'block', 10); s.hide(o); s.show(o, 1, .1); s.mv(o, x(4.6), 98, .5, 1.2); s.cls(o, 'err', 1.7); s.shake(o, 1.75); s.fade(o, 0, .3, 2.2); s.txt(foot, 'too late', 1.8); s.w(2.6); });
  }
};

SC.breaker = {
  h: 368, alt: 'A consumer pauses while the bank is down, tests with one record and then goes on',
  build(s) {
    s.t(8, 20, 'payments', 'nm sm', 'start'); s.box(8, 32, 384, 44, null, null, 'chan'); const r = [1, 2, 3, 4, 5, 6, 7, 8].map((n, i) => s.item(n, 360 - i * 45, 54, 'ready', 34)); const c = s.node(110, 160, 'cpu', 'consumer', 'working', 'pbox', 116, 84), b = s.node(318, 160, 'landmark', 'bank API', 'up', 'chip ok', 116, 84), g = s.wire('M168 160H200M224 160H260', 'on'), sw = s.over(s.wire('M200 160H224', 'on')), op = s.over(s.wire('M200 160L220 142', 'bad')), foot = s.t(200, 346, '', 'big'), sub = s.t(200, 296, '', 'lb'), st = s.t(212, 128, 'closed', 'val'); s.hide(op);
    s.t(20, 254, 'lag', 'nm sm', 'start'); const lg = s.bar(56, 243, 20, 14, 'ready', 330); const use = (i, at, ok) => { const q = s.item(i + 1, 110, 150, ok ? 'val' : 'hot', 30); s.hide(q); s.fade(q, 1, .05, at); s.cls(r[i], ok ? 'done' : 'block', at); s.mv(q, 318, 150, .4, at); s.fade(q, 0, .1, at + .4); if (!ok) s.shake(b, at + .4); };
    s.step('For each payment the consumer asks the bank. Everything works. The switch between them is closed, so requests pass.', null, () => { use(0, .2, 1); use(1, .7, 1); s.txt(foot, 'closed = requests pass'); s.w(1.4); });
    s.step('The bank goes down. Every try waits for a time-out. Sending thousands of records to retry topics would only create a second mess.', null, () => { s.cls(b, 'chip err', .1); s.txt(b.s, 'down', .1); [0, .6, 1.2].forEach(t => use(2, .3 + t, 0)); s.cls(c, 'pbox warn', .8); s.txt(c.s, '3 failures', 1.6); s.wd(lg, 80, 1.8, .2); s.txt(foot, 'the problem is not the record', 1); s.w(2.1); });
    s.step('After some failures the switch opens. The consumer pauses reading, but keeps calling poll(), so it stays in its group.', null, () => { s.fade(sw, 0, .1); s.fade(op, 1, .1); s.txt(st, 'open'); s.cls(g, ''); s.cls(c, 'pbox'); s.txt(c.s, 'paused'); s.wd(lg, 220, 1.4, .1); s.cls(lg, 'hot', .5); s.txt(sub, 'records wait safely in the log'); s.txt(foot, 'open = nobody bothers the bank', .3); s.w(1.6); });
    s.step('Every 30 seconds it lets one single record through as a test. The bank is back, and the answer is good.', null, () => { s.txt(st, 'testing'); s.cls(b, 'chip', .1); use(2, .5, 1); s.cls(b, 'chip ok', 1); s.txt(b.s, 'up', 1); s.pkt([260, 172], [170, 172], 'ok', 'done', .4, 1.1); s.txt(foot, 'one test, not a thousand', .4); s.w(1.7); });
    s.step('The switch closes. The consumer works off what has piled up. Nothing was lost, and even the order is still right.', null, () => { s.fade(op, 0, .1); s.fade(sw, 1, .1); s.txt(st, 'closed'); s.cls(g, 'on'); s.cls(c, 'pbox on'); s.txt(c.s, 'catching up'); [3, 4, 5, 6, 7].forEach((i, k) => use(i, .2 + k * .3, 1)); s.wd(lg, 12, 1.7, .2); s.cls(lg, 'ready', 1.4); s.txt(sub, ''); s.txt(foot, 'late, but complete and in order', 1.2); s.w(2.2); });
  }
};

SC.saga = {
  h: 384, alt: 'Order, payment and stock react to events, and a failure is undone by further events',
  build(s) {
    const X = [66, 200, 334], N = [['shopping-cart', 'order', 'new'], ['credit-card', 'payment', 'waiting'], ['boxes', 'stock', 'waiting']].map(([i, t, b], k) => s.node(X[k], 70, i, t, b, 'pbox', 108, 84)); s.box(8, 176, 384, 62, null, null, 'chan'); s.t(18, 196, 'events in Kafka', 'lb', 'start'); X.forEach(x => s.wire(`M${x} 112V176`)); const foot = s.t(200, 360, '', 'big'), cus = s.t(200, 290, 'customer: 500 rupees', 'val'); let n = 0; const ex = k => [44, 102, 168, 250, 336][k], W = ['placed', 'paid', 'sold out', 'refunded', 'cancelled'];
    const say = (k, at, c = 'ready') => { const i = n++, o = s.item(W[i], X[k], 112, c, W[i].length * 8 + 8); s.hide(o); s.fade(o, 1, .1, at); s.mv(o, ex(i), 218, .5, at); }, hear = (k, at) => { s.pkt([X[k], 184], [X[k], 116], '!', 'vio', .4, at); s.cls(N[k], 'pbox on', at + .4); };
    s.step('An order needs three services, each with a database of its own. There is no common transaction. So they talk through events.', null, () => { s.cls(N[0], 'pbox on', .1); say(0, .3); s.txt(foot, 'event 1: order placed', .5); s.w(1); });
    s.step('Payment hears "placed", takes the money, and says "paid". It does not know who listens.', null, () => { s.cls(N[0], 'pbox'); hear(1, .1); s.txt(N[1].s, 'took 500', .7); s.txt(cus, 'customer: 0 rupees', .8); say(1, 1); s.txt(foot, 'event 2: paid', 1.1); s.w(1.7); });
    s.step('Stock hears "paid" and looks at the shelf. It is empty. This is not a technical error, it is simply bad luck.', null, () => { s.cls(N[1], 'pbox'); hear(2, .1); s.cls(N[2], 'pbox err', .8); s.shake(N[2], .8); s.txt(N[2].s, 'empty', .8); say(2, 1.1, 'err'); s.txt(foot, 'event 3: sold out', 1.2); s.w(1.8); });
    s.step('Nobody can undo the past. But payment hears "sold out" and does the opposite of what it did before: it gives the money back.', null, () => { hear(1, .1); s.txt(N[1].s, 'gave 500 back', .7); s.txt(cus, 'customer: 500 rupees', .8); s.pop(cus, .8); say(1, 1, 'hot'); s.txt(foot, 'event 4: refunded', 1.1); s.w(1.7); });
    s.step('The order is cancelled. After a short time of disorder everything fits again. This chain of steps and counter-steps is a saga.', null, () => { s.cls(N[1], 'pbox'); hear(0, .1); s.txt(N[0].s, 'cancelled', .7); s.cls(N[0], 'pbox ok', .7); say(0, .9, 'done'); s.txt(foot, 'consistent in the end', 1.1); s.w(1.7); });
  }
};

SC.cqrs = {
  h: 372, alt: 'One log of events feeds three different views, and a fourth is added later',
  build(s) {
    const Y = [46, 128, 210, 292], sh = s.node(52, 128, 'shopping-cart', 'shop', 'writes', 'pbox', 86, 80), k = s.box(118, 30, 84, 276, 'events', null, 'chan'), V = [['search', 'search', 'Elasticsearch'], ['database', 'my orders', 'DynamoDB'], ['chart-line', 'sales today', 'Redis'], ['sparkles', 'suggestions', 'new']].map(([i, t, b], q) => s.node(326, Y[q], i, t, b, q < 3 ? 'pbox' : 'mbox', 124, 74)), w = Y.map(y => s.wire(`M202 ${y}H264`, 'on')), foot = s.t(200, 350, '', 'big'); s.wire('M95 128H118', 'on'); s.hide([V[3], w[3]]); const ev = [0, 1, 2, 3, 4].map(i => { const o = s.item('e' + (i + 1), 160, 76 + i * 44, 'ready', 40); s.hide(o); return o; });
    s.step('The shop writes down only what happened: ordered, paid, sent. It does not care who will need this, and how.', null, () => { ev.forEach((o, i) => { s.fade(o, 1, .1, i * .25); s.pop(o, i * .25); }); s.txt(foot, 'write once'); s.w(1.5); });
    s.step('Several consumers read the same events. Each builds the view it needs, in the database that suits it best.', null, () => { [0, 1, 2].forEach(q => [0, .3].forEach(t => s.pkt([202, Y[q]], [266, Y[q]], '', 'val', .4, .1 + q * .15 + t))); [0, 1, 2].forEach(q => s.cls(V[q], 'pbox ok', .8 + q * .15)); s.txt(foot, 'read in many shapes', .7); s.w(1.5); });
    s.step('Typing a product name asks the search view. Opening "my orders" asks another one. Each answers quickly, without heavy joins.', null, () => { s.cls(V, 'pbox'); s.cls(V[3], 'mbox'); [0, 1, 2].forEach((q, i) => { s.cls(V[q], 'pbox on', .1 + i * .4); s.pop(V[q], .1 + i * .4, 1.05); s.cls(V[q], 'pbox', .5 + i * .4); }); s.txt(foot, 'each question has its own view', .3); s.w(1.5); });
    s.step('A year later someone has a new idea: suggestions. The new view reads all old events that are still kept, and is ready.', null, () => { s.show([V[3], w[3]], .1); s.pop(V[3], .1); ev.forEach((o, i) => { s.pop(o, .5 + i * .2); s.pkt([202, Y[3]], [266, Y[3]], '', 'vio', .3, .5 + i * .2); }); s.txt(foot, 'new ideas can use old data', .8); s.w(1.9); });
    s.step('The price: views are a moment behind. After "buy", the order may be missing in the list for some milliseconds.', null, () => { const o = s.item('e6', 60, 128, 'hot', 40); s.hide(o); s.show(o, .1, .1); s.mv(o, 160, 290, .6, .2); s.cls(V[1], 'pbox warn', .3); s.cls(V[1], 'pbox ok', 1.4); s.pkt([202, Y[1]], [266, Y[1]], 'e6', 'val', .4, 1); s.txt(foot, 'eventually consistent', .5); s.w(1.7); });
  }
};

SC.claimcheck = {
  h: 352, alt: 'A large photo is stored in S3 and only its address travels through Kafka',
  build(s) {
    const a = s.node(60, 74, 'smartphone', 'app', 'photo, 8 MB', 'pbox', 104, 84), k = s.node(200, 74, 'list-ordered', 'Kafka', 'limit 1 MB', 'chan', 104, 84), c = s.node(340, 74, 'eye', 'checker', 'waiting', 'pbox', 104, 84), z = s.node(200, 224, 'cloud', 'S3', 'empty', 'chip', 116, 84), w = s.wire('M112 74H148'), w2 = s.wire('M252 74H288'), w3 = s.wire('M60 116C60 200 90 224 142 224', 'dash'), w4 = s.wire('M340 116C340 200 310 224 258 224', 'dash'), foot = s.t(200, 328, '', 'big');
    s.step('A user uploads a photo of 8 MB. The app sends it through Kafka. But Kafka accepts only about 1 MB per batch by default.', null, () => { const o = s.item('8 MB', 60, 60, 'hot', 60); s.hide(o); s.show(o, .1, .1); s.mv(o, 134, 60, .5, .3); s.cls(o, 'err', .8); s.shake(o, .85); s.fade(o, 0, .2, 1.4); s.cls(k, 'chan err', .8); s.cls(k, 'chan', 1.7); s.txt(foot, 'too large', .9); s.w(1.8); });
    s.step('You could raise the limit. But then each copy, each cache and each consumer has to carry the big thing. All others get slower.', null, () => { s.txt(foot, 'a truck in the bicycle lane'); s.pop(foot, .1); s.w(.7); });
    s.step('Better: put the photo into S3. That is what S3 is made for.', null, () => { s.cls(w3, 'on'); const o = s.item('8 MB', 60, 110, 'ready', 60); s.hide(o); s.show(o, .1, .1); s.via(o, [[80, 200], [200, 206]], .5, .2); s.fade(o, 0, .1, 1.25); s.txt(z.s, 'photo 17', 1.2); s.cls(z, 'chip ok', 1.2); s.txt(foot, 'large things into S3', .5); s.w(1.6); });
    s.step('Through Kafka goes only a small note: "Photo 17 is in S3, at this address." It has a few hundred bytes.', null, () => { s.cls([w, w2], 'on'); s.flow([[112, 60], [200, 60], [288, 60]], 'link', 'val', .6, .2); s.txt(c.s, 'has the link', 1.5); s.txt(foot, 'only the address travels', .5); s.w(1.8); });
    s.step('The consumer fetches the photo when it needs it. Keep it in S3 at least as long as the record is kept in Kafka.', null, () => { s.cls(w4, 'on'); const o = s.item('8 MB', 250, 210, 'done', 60); s.hide(o); s.show(o, .2, .1); s.via(o, [[320, 190], [340, 116]], .45, .3); s.fade(o, 0, .1, 1.2); s.txt(c.s, 'checks photo', 1.2); s.cls(c, 'pbox ok', 1.2); s.txt(foot, 'like a cloakroom ticket', .6); s.w(1.6); });
  }
};

SC.replay = {
  h: 372, alt: 'A corrected version reads the old records again as a new group and replaces the old one',
  build(s) {
    const x = k => 42 + k * 63; s.t(8, 20, 'orders, still in the log', 'nm sm', 'start'); s.box(8, 32, 384, 46, null, null, 'chan'); const r = [100, 200, 100, 300, 200, 100].map((v, k) => s.item(v, x(k), 55, 'ready', 46)), a = s.over(s.wire('M0 26V84', 'bad')), b = s.over(s.wire('M0 26V84', 'on')); a.v.x = 390; b.v.x = 12; s.hide(b);
    const A = s.box(20, 128, 164, 100, 'billing v1', 'table: tax', 'pbox err'), B = s.box(216, 128, 164, 100, 'billing v2', 'table: tax_new', 'pbox'), va = s.t(102, 210, '50', 'huge'), vb = s.t(298, 210, '0', 'huge'), rep = s.node(200, 284, 'chart-line', 'tax report', null, 'chip', 116, 62), wa = s.wire('M102 228V284H142', 'bad'), wb = s.wire('M298 228V284H258', 'on'); s.hide([B, B.t, B.s, vb, wb]); const foot = s.t(200, 352, '', 'big');
    s.step('Version 1 used 5% tax instead of 18%. All six orders have been handled, and the total is wrong: 50 instead of 180.', null, () => { s.pop(va, .2); s.shake(A, .3); s.txt(foot, 'wrong result, already saved', .4); s.w(.9); });
    s.step('With a normal queue the orders would be gone. In Kafka they are still there, as long as the retention time is not over.', null, () => { r.forEach((o, i) => s.pop(o, i * .1)); s.txt(foot, 'the raw data is still there', .3); s.w(1); });
    s.step('Start the corrected version 2 next to the old one, with a new group name. It begins at the first record and fills a new table.', null, () => { s.show([B, B.t, B.s, vb, b], .1); let t = 0; [100, 200, 100, 300, 200, 100].forEach((v, k) => { const q = .5 + k * .4; s.mv(b, x(k) + 31, null, .3, q); s.cls(r[k], 'val', q); s.cls(r[k], 'ready', q + .35); t += v * .18; s.txt(vb, Math.round(t), q + .3); }); s.cls(B, 'pbox on', .4); s.txt(foot, 'new group, new table', .5); s.w(3); });
    s.step('Version 2 has caught up. Compare both results calmly. Up to now no user has noticed anything.', null, () => { s.cls(B, 'pbox ok', .1); s.pop([va, vb], .2); s.txt(foot, '50 or 180? now you can compare', .3); s.w(.9); });
    s.step('Then let the report read the new table, and switch version 1 off. If something is wrong, you can switch back within seconds.', null, () => { s.fade(wa, 0, .3, .1); s.show(wb, .3); s.pop(rep, .4, 1.06); s.cls(rep, 'chip ok', .4); s.fade([A, A.t, A.s, va, a], .25, .4, .7); s.txt(foot, 'switched without a break', .6); s.w(1.2); });
  }
};

SC.multiregion = {
  h: 380, alt: 'A second cluster gets copies with a small delay and takes over when the first region fails',
  build(s) {
    const Y = [64, 214], N = ['Mumbai', 'Hyderabad'], bx = N.map((n, i) => s.box(8, Y[i] - 48, 384, 100, n, null, i ? 'lane' : 'lane')), ln = Y.map(y => s.box(86, y - 18, 214, 44, null, null, 'chan')), x = k => 110 + k * 34, a = [], b = []; const c = Y.map((y, i) => s.node(346, y + 4, 'cpu', 'billing', i ? 'asleep' : 'at 4', i ? 'chip' : 'pbox on', 80, 74)), sh = s.node(46, Y[0] + 12, 'shopping-cart', 'shop', null, 'pbox', 64, 58); const w = s.wire('M193 90V196', 'vio'), wl = s.t(206, 146, 'copies all the time', 'lb', 'start'), foot = s.t(200, 358, '', 'big'), sub = s.t(200, 306, '', 'lb');
    const put = (k, at) => { const o = s.item(k, x(k), Y[0] + 4, 'ready', 28); s.hide(o); s.show(o, at, .1); s.pop(o, at); a.push(o); }, cp = (k, at) => { const o = s.item(k, x(k), Y[0] + 4, 'vio', 28); s.hide(o); s.fade(o, 1, .05, at); s.mv(o, x(k), Y[1] + 4, .5, at); b.push(o); };
    s.step('Three zones protect against a broken data centre, but not against the loss of a whole region. For that you need a second cluster.', null, () => { [0, 1, 2, 3].forEach(k => put(k, k * .2)); s.txt(foot, 'one region, one risk'); s.w(1.1); });
    s.step('A copy tool, such as MirrorMaker 2 or MSK Replicator, reads the first cluster like a consumer and writes to the second.', null, () => { s.cls(w, 'on'); [0, 1, 2, 3].forEach(k => cp(k, .1 + k * .25)); s.txt(foot, 'a copy, some moments later', .8); s.w(1.6); });
    s.step('Mumbai fails. Two records had arrived there, but were not copied yet. The distance is large, so the copy is always a little behind.', null, () => { put(4, 0); put(5, .2); s.cls(ln[0], 'chan err', .8); s.shake(ln[0], .8); s.cls(c[0], 'pbox err', .8); s.txt(c[0].s, 'down', .8); s.cls(w, 'bad', .8); s.txt(wl, 'interrupted', .8); s.cls([a[4], a[5]], 'err', 1); s.txt(foot, '4 and 5 are missing for now', 1.1); s.w(1.6); });
    s.step('Shop and billing switch to Hyderabad. The saved positions were copied too, but roughly. So a few records are handled twice.', null, () => { s.mv(sh, 46, Y[1] + 12, .8, .1); s.cls(c[1], 'pbox on', .8); s.txt(c[1].s, 'from 2', .8); [2, 3].forEach((k, i) => { s.cls(b[k], 'block', 1 + i * .3); s.pop(b[k], 1 + i * .3); }); s.txt(sub, 'orange = handled a second time', 1.2); s.txt(foot, 'business goes on', 1); s.w(1.8); });
    s.step('Decide in advance: how many seconds of data may be missing, and how fast must you be back? And practise the switch.', null, () => { s.txt(sub, ''); s.txt(foot, 'a plan you never tried is no plan'); s.pop(foot, .1); s.w(.7); });
  }
};

/* ---------- still diagrams of the added chapters, and the three design drawings ---------- */
const list = (s, rows, { y = 14, h = 44, g = 8, x2 = 150, c = 'pbox' } = {}) => rows.forEach(([a, b, k, ic], i) => { const Y = y + i * (h + g); s.box(8, Y, 384, h, null, null, k || c, { r: 10 }); s.t(20, Y + h / 2 + 5, a, 'nm sm', 'start'); [].concat(b).forEach((t, j, A) => s.t(x2, Y + h / 2 + 5 + (j - (A.length - 1) / 2) * 16, t, 'lb', 'start')); if (ic) s.icon(372, Y + h / 2, ic, 22); });
const cols = (s, C, h = 180) => { const w = (384 - (C.length - 1) * 8) / C.length; C.forEach(([t, ic, L, k], i) => { const x = 8 + i * (w + 8) + w / 2; s.box(x - w / 2, 14, w, h, null, null, k || 'pbox'); s.t(x, 40, t, 'nm sm'); if (ic) s.icon(x, 74, ic, 30); L.forEach((l, j) => s.t(x, (ic ? 112 : 70) + j * 19, l, 'lb')); }); };

DG.why = { h: 252, alt: 'A command tells one service what to do, an event tells everybody what happened',
  draw(s) {
    s.t(8, 22, 'command: "do this!"', 'nm sm', 'start'); s.node(56, 72, 'shopping-cart', 'order', null, 'pbox', 88, 62); s.arrow('M102 72H296', 'ar warn'); s.t(198, 62, 'send this bill now', 'lb'); s.node(344, 72, 'landmark', 'billing', null, 'pbox warn', 88, 62); s.wire('M8 116H392', 'dash');
    s.t(8, 142, 'event: "this happened"', 'nm sm', 'start'); s.node(56, 190, 'shopping-cart', 'order', null, 'pbox', 88, 62); s.box(134, 170, 112, 40, 'order placed', null, 'chan', { c: 1 }); s.arrow('M102 190H130', 'ar on'); [['billing', 160], ['e-mail', 190], ['anyone', 220]].forEach(([t, y]) => { s.arrow(`M248 190L288 ${y}`, 'ar on'); s.t(296, y + 5, t, 'nm sm', 'start'); }); s.t(200, 242, 'the sender does not know who listens', 'nm sm');
  } };
DG.bootstrap = { h: 252, alt: 'The same broker needs one address for clients inside and another for clients outside',
  draw(s) {
    s.box(150, 14, 242, 190, 'inside the cluster or VPC', null, 'room'); s.node(222, 118, 'server', 'B1', null, 'chip on', 84, 66); s.node(340, 70, 'box', 'app', null, 'pbox ok', 74, 56); s.node(52, 118, 'user', 'laptop', null, 'pbox', 84, 66); s.arrow('M302 78L268 100', 'ar on'); s.t(272, 178, 'inside: b1.internal:9092', 'lb'); s.arrow('M96 118H176', 'ar warn'); s.t(74, 178, 'outside:', 'lb'); s.t(74, 194, 'b1.shop.com:9094', 'lb'); s.t(200, 236, 'each door needs an address that works there', 'nm sm');
  } };
DG.fetch = { h: 246, alt: 'Three settings that decide how large the bites of a consumer are',
  draw(s) { list(s, [['fetch.min.bytes', ['wait until this much', 'is there'], 'chan', 'inbox'], ['fetch.max.wait.ms', ['but answer after', 'this time anyway'], 'chan', 'timer'], ['max.poll.records', ['hand my code only', 'this many at once'], 'pbox on', 'code']], { h: 54, x2: 184 }); s.t(200, 224, 'the first two save network, the third protects your code', 'nm sm'); } };
DG.journey = { h: 232, alt: 'Which guarantee is won at which station',
  draw(s) {
    s.wire('M30 64H370', 'pipe'); [['sent', 'can be lost', 'err'], ['leader has it', 'one copy', 'block'], ['ok received', 'safe', 'done'], ['work done', 'may repeat', 'run'], ['committed', 'finished', 'done']].forEach(([a, b, c], i) => { const x = 44 + i * 78; s.tok(i + 1, x, 64, c, 16); const w = a.split(' '); s.t(x, 104, w.length > 2 ? w.slice(0, 2).join(' ') : w[0], 'nm sm'); if (w.length > 1) s.t(x, 121, w.slice(w.length > 2 ? 2 : 1).join(' '), 'nm sm'); s.t(x, 150, b, 'lb'); }); s.t(200, 24, 'what is true at each point?', 'nm sm'); s.t(200, 190, 'a crash left of 3: the producer tries again', 'lb'); s.t(200, 208, 'a crash between 4 and 5: the consumer repeats', 'lb');
  } };
DG.quotas = { h: 226, alt: 'Three kinds of limits: bytes written, bytes read and processor time', draw(s) { cols(s, [['write', 'inbox', ['MB per second', 'and broker', 'for producers']], ['read', 'search', ['MB per second', 'and broker', 'for consumers']], ['requests', 'cpu', ['share of the', 'broker threads', 'for everyone']]], 166); s.t(200, 212, 'given to a user, an application, or both', 'nm sm'); } };
DG.azcost = { h: 262, alt: 'Three kinds of traffic between zones and how to reduce each',
  draw(s) { s.t(20, 22, 'crossing zones', 'nm sm', 'start'); s.t(180, 22, 'what you can do', 'nm sm', 'start'); list(s, [['producer to leader', ['compress, larger batches'], 'pbox', 'layers'], ['copies', ['on MSK free of charge.', 'your own cluster: you pay'], 'pbox', 'server'], ['leader to consumer', ['read from the nearest copy'], 'pbox on', 'map-pin']], { y: 36, h: 52, x2: 180 }); s.t(200, 242, 'the last one is usually the largest', 'nm sm'); } };
DG.connect = { h: 270, alt: 'Examples of source and sink connectors',
  draw(s) {
    s.t(70, 24, 'sources', 'nm sm'); s.t(330, 24, 'sinks', 'nm sm'); [['database', 'Postgres, MySQL'], ['files', 'files, SFTP'], ['smartphone', 'IoT, MQTT'], ['cloud', 'SaaS apps']].forEach(([i, t], k) => { const y = 60 + k * 46; s.box(8, y - 18, 126, 36, null, null, 'chip', { r: 9 }); s.t(71, y + 5, t, 'lb'); s.arrow(`M136 ${y}L156 ${100 + k * 20}`); }); s.box(160, 60, 80, 146, 'Kafka', null, 'chan on', { c: 1 }); [['S3, data lake'], ['Elasticsearch'], ['Snowflake, Redshift'], ['another database']].forEach(([t], k) => { const y = 60 + k * 46; s.box(264, y - 18, 128, 36, null, null, 'chip', { r: 9 }); s.t(328, y + 5, t, 'lb'); s.arrow(`M242 ${100 + k * 20}L261 ${y}`); }); s.t(200, 256, 'settings instead of programs', 'nm sm');
  } };
DG.streamtable = { h: 262, alt: 'The list of moves of a board game and the board as it stands now',
  draw(s) {
    s.t(94, 24, 'the list of moves', 'nm sm'); s.box(12, 36, 164, 178, null, null, 'chan'); ['1. e4', '1. ... e5', '2. Nf3', '2. ... Nc6', '3. Bb5'].forEach((t, i) => s.t(34, 66 + i * 32, t, 'mono', 'start')); s.t(300, 24, 'the board now', 'nm sm'); const o = 212; for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) s.box(o + c * 29.5, 36 + r * 29.5, 28, 28, null, null, (r + c) % 2 ? 'chip' : 'lane', { r: 3 }); [[4, 3, 'run'], [3, 3, 'vio'], [5, 4, 'run'], [2, 1, 'vio'], [3, 0, 'run']].forEach(([r, c, k]) => s.tok('', o + 14 + c * 29.5, 50 + r * 29.5, k, 9)); s.arrow('M180 110H206', 'ar on'); s.t(200, 248, 'from the moves you can always rebuild the board', 'nm sm');
  } };
DG.streams = { h: 232, alt: 'Steps without memory and steps with memory',
  draw(s) { const c = (x, t, u, L, k) => { s.box(x - 94, 14, 188, 176, null, null, k); s.t(x, 40, t, 'nm'); s.t(x, 60, u, 'lb'); L.forEach(([a, b], i) => { s.t(x - 80, 90 + i * 34, a, 'nm sm', 'start'); s.t(x - 80, 105 + i * 34, b, 'lb', 'start'); }); }; c(102, 'stateless', 'forgets at once', [['filter', 'only large payments'], ['map', 'rupees to dollars'], ['branch', 'split into topics']], 'pbox'); c(298, 'stateful', 'must remember', [['count, sum', 'clicks per page'], ['join', 'order + customer'], ['window', 'last five minutes']], 'pbox on'); s.t(200, 218, 'memory makes it powerful, and harder to run', 'nm sm'); } };
DG.windows = { h: 266, alt: 'Tumbling, hopping and session windows over the same clicks',
  draw(s) {
    const E = [0.6, 1.5, 2.2, 5.1, 5.6, 8.7, 9.2, 9.6], x = t => 108 + t * 27.5; const row = (y, a, b, W) => { s.t(8, y - 2, a, 'nm sm', 'start'); s.t(8, y + 14, b, 'lb', 'start'); W.forEach(([p, q, d]) => s.box(x(p) + 1, y - 18 + (d || 0) * 15, (q - p) * 27.5 - 2, d == null ? 36 : 12, null, null, 'chan', { r: 6 })); }; s.t(8, 34, 'clicks', 'nm sm', 'start'); E.forEach(t => s.tok('', x(t), 30, 'run', 5)); row(80, 'tumbling', 'side by side', [[0, 3.33], [3.33, 6.66], [6.66, 10]]); row(144, 'hopping', 'overlapping', [[0, 5, 0], [2.5, 7.5, 1], [5, 10, 2]]); row(212, 'session', 'until it is quiet', [[.3, 2.6], [4.8, 6], [8.4, 9.9]]); s.t(200, 256, 'the same clicks, cut in three ways', 'nm sm');
  } };
DG.breaker = { h: 250, alt: 'The three states of a circuit breaker',
  draw(s) {
    const n = (x, y, a, b, c) => bx(s, x, y, 128, 56, a, b, c); n(76, 60, 'closed', 'all pass', 'pbox ok'); n(324, 60, 'open', 'nothing passes', 'pbox err'); n(200, 176, 'half open', 'one test', 'pbox warn'); s.arrow('M142 52H256', 'ar warn'); s.t(199, 42, 'many failures', 'lb'); s.arrow('M310 90L252 146', 'ar'); s.t(300, 134, 'after 30 s', 'lb', 'start'); s.arrow('M148 146L92 92', 'ar on'); s.t(104, 134, 'test is good', 'lb', 'end'); s.arrow('M226 146L280 90', 'ar warn'); s.t(238, 104, 'test fails', 'lb', 'end'); s.t(200, 236, 'like the fuse in your house, but it resets itself', 'nm sm');
  } };
DG.saga = { h: 262, alt: 'Two styles: services react to each other, or one conductor gives orders',
  draw(s) {
    s.t(100, 22, 'dance (choreography)', 'nm sm'); s.t(300, 22, 'conductor (orchestration)', 'nm sm'); s.wire('M200 34V206', 'dash'); [['order', 100, 58], ['payment', 52, 156], ['stock', 148, 156]].forEach(([t, x, y]) => bx(s, x, y, 84, 38, t, null)); s.arrow('M84 80L62 134', 'ar on'); s.arrow('M96 156H104', 'ar on'); s.arrow('M138 134L116 80', 'ar on'); s.t(100, 200, 'each reacts to events', 'lb');
    bx(s, 300, 58, 110, 38, 'conductor', null, 'mbox on'); [['pay', 238], ['stock', 300], ['ship', 362]].forEach(([t, x]) => { bx(s, x, 156, 56, 38, t, null); s.arrow(`M${300 + (x - 300) * .5} 79L${x} 134`, 'ar on'); }); s.t(300, 200, 'one place knows the plan', 'lb'); s.t(200, 236, 'few steps: dance. Many steps: conductor', 'nm sm');
  } };
DG.cqrs = { h: 236, alt: 'One notebook of a wedding feeds four different lists',
  draw(s) {
    s.node(70, 104, 'book-open', 'notebook', 'who said yes', 'chan on', 116, 92); [['seating plan', 'by table'], ['kitchen list', 'by meal'], ['hotel list', 'by night'], ['thank-yous', 'by gift']].forEach(([a, b], i) => { const y = 32 + i * 48; s.box(222, y - 20, 170, 40, null, null, 'pbox'); s.t(234, y + 5, a, 'nm sm', 'start'); s.t(382, y + 5, b, 'lb', 'end'); s.arrow(`M130 104L218 ${y}`, 'ar on'); }); s.t(200, 224, 'write the facts once, sort them many times', 'nm sm');
  } };
DG.claimcheck = { h: 214, alt: 'A scale of record sizes and where they belong',
  draw(s) { s.wire('M42 76H358', 'pipe'); [['1 KB', 'ideal', 'done'], ['100 KB', 'fine', 'done'], ['1 MB', 'the limit', 'block'], ['10 MB', 'S3', 'err'], ['1 GB', 'S3', 'err']].forEach(([a, b, c], i) => { const x = 42 + i * 79; s.tok('', x, 76, c, 15); s.t(x, 44, a, 'mono'); s.t(x, 116, b, 'nm sm'); }); s.t(200, 158, 'many small records: that is what Kafka is built for', 'lb'); s.t(200, 194, 'large things stay outside, the address goes in', 'nm sm'); } };
DG.replay = { h: 238, alt: 'Four points from which a group can start to read',
  draw(s) {
    s.box(8, 78, 384, 46, null, null, 'chan'); for (let k = 0; k < 8; k++) s.item('', 36 + k * 46.5, 101, k < 4 ? 'idle' : 'ready', 36); [['earliest', 'first one', 36, 'start'], ['time', 'Monday, 9:00', 129, 'middle'], ['committed', 'where I was', 222, 'middle'], ['latest', 'only new ones', 388, 'end']].forEach(([a, b, x, an], i) => { s.arrow(`M${x} 58V74`, 'ar on'); s.t(x + (an === 'start' ? -26 : an === 'end' ? 4 : 0), 32, a, 'nm sm', an); s.t(x + (an === 'start' ? -26 : an === 'end' ? 4 : 0), 49, b, 'lb', an); }); s.t(200, 156, 'grey = handled once already', 'lb'); s.t(200, 184, 'stop the group first, then move the mark', 'lb'); s.t(200, 220, 'the log is a tape you can wind back', 'nm sm');
  } };
DG.multiregion = { h: 260, alt: 'Three ways to use two regions',
  draw(s) { cols(s, [['stand-by', 'moon', ['one works,', 'one waits', '', 'simple', 'some data lost'], 'pbox on'], ['both active', 'repeat', ['each region', 'serves its users', '', 'no idle machines', 'conflicts possible']], ['stretched', 'server', ['one cluster over', 'three near regions', '', 'no data lost', 'every write slower']]].map(([a, b, c, d]) => [a, { moon: 'clock' }[b] || b, c, d]), 206); s.t(200, 246, 'most teams start with the first one', 'nm sm'); } };

/* designs */
const T3 = (s, x, y, w, t, p, k = 'chan') => { s.box(x - w / 2, y - 23, w, 46, null, null, k); s.t(x, y - 2, t, 'mono'); s.t(x, y + 14, p, 'lb'); };
DG['design-ride'] = { h: 400, alt: 'Design for live tracking: phones, gateway, a location topic, a short-lived cache, and separate topics for trips',
  draw(s) {
    s.node(60, 50, 'smartphone', '300k riders', 'every 4 s', 'pbox', 104, 80); s.arrow('M114 50H144', 'ar on'); s.node(200, 50, 'server', 'gateway', 'checks', 'pbox', 104, 80); s.arrow('M200 92V120', 'ar on'); T3(s, 200, 146, 240, 'rider-location', 'key: rider id, 60 partitions, 1 hour'); s.arrow('M130 171L84 206', 'ar on'); s.arrow('M200 171V206', 'ar on'); s.arrow('M270 171L316 206', 'ar on');
    s.node(66, 248, 'map-pin', 'live map', 'newest only', 'pbox', 116, 80); s.node(200, 248, 'clock', 'arrival time', 'Streams', 'pbox', 116, 80); s.node(334, 248, 'cloud', 'archive', 'S3 sink', 'pbox', 116, 80); T3(s, 200, 334, 384, 'trip-events', 'key: trip id, 30 partitions, 3 copies, 30 days', 'chan ok'); s.t(200, 384, 'positions may be lost, trips may not', 'nm sm');
  } };
DG['design-pay'] = { h: 400, alt: 'Design for payments: API with outbox, topic, bank worker with unique ids, ledger and dead letter topic',
  draw(s) {
    s.node(60, 50, 'smartphone', 'app', 'payment id', 'pbox', 104, 80); s.arrow('M114 50H144', 'ar on'); s.box(148, 10, 244, 80, 'payment service', null, 'pbox'); s.item('payment', 208, 64, 'done', 78); s.item('outbox', 312, 64, 'hot', 78); s.t(260, 69, '+', 'nm'); s.arrow('M312 92V120', 'ar on'); s.t(302, 111, 'Debezium', 'lb', 'end'); T3(s, 200, 146, 384, 'payments.requested', 'key: account id, acks=all, 3 copies, minimum 2', 'chan ok'); s.arrow('M110 171V204', 'ar on');
    s.node(110, 246, 'landmark', 'bank worker', 'id known? skip', 'pbox on', 150, 80); s.arrow('M187 246H226', 'ar on'); s.box(230, 212, 162, 68, 'payments.done', 'ledger, SMS, fraud', 'chan', { c: 1 }); s.arrow('M110 288V314', 'ar warn'); s.box(16, 318, 188, 40, 'retry, then dead letter', null, 'parkbox warn', { c: 1 }); s.t(304, 330, 'an alarm for', 'lb'); s.t(304, 346, 'every single record', 'lb'); s.arrow('M208 338H240', 'ar warn'); s.t(200, 386, 'better late than twice', 'nm sm');
  } };
DG['design-click'] = { h: 400, alt: 'Design for click statistics: collectors, topic without key, stream counting, dashboard and data lake',
  draw(s) {
    s.node(60, 50, 'globe', 'websites', '500k clicks/s', 'pbox', 104, 80); s.arrow('M114 50H144', 'ar on'); s.node(200, 50, 'server', 'collectors', 'linger 50 ms', 'pbox', 104, 80); s.arrow('M200 92V120', 'ar on'); T3(s, 200, 146, 330, 'clicks.raw', 'no key, 120 partitions, zstd, tiered storage'); s.arrow('M130 171L96 206', 'ar on'); s.arrow('M270 171L304 206', 'ar on'); s.node(96, 248, 'filter', 'clean and count', 'windows, 1 minute', 'mbox', 164, 80); s.node(304, 248, 'cloud', 'data lake', 'S3 sink', 'pbox', 164, 80);
    s.arrow('M96 290V310', 'ar on'); T3(s, 96, 336, 176, 'clicks.minute', 'key: page', 'chan'); s.arrow('M186 336H222', 'ar on'); s.box(226, 312, 166, 48, 'live dashboard', null, 'donebox', { c: 1 }); s.t(200, 388, 'raw data for later, small results for now', 'nm sm');
  } };

/* ---------- second diagram of each topic, shown next to the animation ("x-" + topic id) ---------- */
const foot2 = (s, y, t) => s.t(200, y, t, 'nm sm');

DG['x-log'] = { h: 236, alt: 'The parts of a record: offset, time, key, value and headers',
  draw(s) { s.box(8, 14, 384, 176, 'one record', null, 'lane'); [['offset', '4711', 'given by Kafka', 'vio'], ['time', '10:04:32', 'set by the producer', 'idle'], ['key', 'order-17', 'decides the partition', 'val'], ['value', '{ "total": 500 }', 'your data', 'ready'], ['headers', 'trace-id', 'notes for the way', 'idle']].forEach(([a, b, c, k], i) => { const y = 56 + i * 28; s.t(20, y + 4, a, 'nm sm', 'start'); s.item(b, 160, y, k, 136); s.t(240, y + 4, c, 'lb', 'start'); }); foot2(s, 222, 'an envelope with a stamp, an address and a letter'); } };
DG['x-partitions'] = { h: 226, alt: 'Two partitions with times, showing that order between them is not known',
  draw(s) { [['P0', 'asha', ['ordered', 'paid', 'sent'], 'ready', 50], ['P1', 'ravi', ['ordered', 'cancelled'], 'vio', 124]].forEach(([p, n, L, k, y]) => { s.t(8, y - 28, p + ': everything about ' + n, 'lb', 'start'); s.box(8, y - 19, 384, 40, null, null, 'chan'); L.forEach((l, i) => { s.item(l, 62 + i * 116, y, k, 84); if (i) s.over(s.wire(`M${106 + (i - 1) * 116} ${y}H${134 + (i - 1) * 116}`, 'on')); }); }); s.t(200, 168, 'asha: ordered before paid. Guaranteed.', 'lb'); s.t(200, 186, 'asha paid before ravi cancelled? Nobody knows.', 'lb'); foot2(s, 214, 'most of the time this is all you need'); } };
DG['x-segments'] = { h: 236, alt: 'The folder of one partition with its files',
  draw(s) { s.icon(24, 28, 'files', 24); s.t(44, 33, 'orders-0', 'nm', 'start'); s.wire('M24 46V182'); [['0.log', 'old records', 'chip'], ['1000.log', 'more records', 'chip'], ['2000.log', 'being written now', 'chip on'], ['2000.index', 'offset to byte', 'chan'], ['2000.timeindex', 'time to offset', 'chan']].forEach(([a, b, c], i) => { const y = 66 + i * 29; s.wire(`M24 ${y}H44`); s.box(46, y - 12, 146, 24, null, null, c, { r: 6 }); s.t(56, y + 5, a, 'mono', 'start'); s.t(206, y + 5, b, 'lb', 'start'); }); foot2(s, 224, 'the time index finds "Monday, 9:00" quickly'); } };
DG['x-compaction'] = { h: 214, alt: 'The log has a clean part, a dirty part and an active part',
  draw(s) { [['clean', 'one value per key', 8, 150, 'chan ok'], ['not yet cleaned', 'doubles possible', 162, 132, 'chan warn'], ['active', 'never cleaned', 298, 94, 'chan on']].forEach(([a, b, x, w, k]) => { s.box(x, 40, w, 58, a, b, k, { c: 1 }); }); s.t(8, 28, 'old', 'lb', 'start'); s.t(392, 28, 'new', 'lb', 'end'); s.arrow('M34 24H356'); s.node(222, 144, 'refresh-cw', 'cleaner', null, 'mbox', 84, 54); s.arrow('M196 118L160 102', 'ar on'); foot2(s, 202, 'readers must still expect some doubles'); } };
DG['x-producer'] = { h: 232, alt: 'Two situations: a batch leaves because it is full, or because the time is up',
  draw(s) { const r = (y, t, n, e, k) => { s.t(8, y - 26, t, 'nm sm', 'start'); s.box(8, y - 17, 176, 38, null, null, 'chan ' + k); for (let i = 0; i < n; i++) s.item('', 28 + i * 27, y + 2, 'ready', 20); s.arrow(`M186 ${y + 2}H236`, 'ar on'); s.t(244, y - 2, e[0], 'nm sm', 'start'); s.t(244, y + 15, e[1], 'lb', 'start'); }; r(48, 'busy topic', 6, ['full after 1 ms', 'batch.size decides'], 'on'); r(130, 'quiet topic', 2, ['leaves after 5 ms', 'linger.ms decides'], ''); s.t(200, 184, 'so on a busy topic, waiting costs nothing', 'lb'); foot2(s, 216, 'whichever comes first'); } };
DG['x-acks'] = { h: 214, alt: 'What the producer waits for, drawn as time',
  draw(s) { s.t(100, 22, 'send', 'lb'); s.wire('M100 30V160', 'dash'); [['acks=0', [], 'done'], ['acks=1', [['network', 60, 'ready'], ['leader', 44, 'val']], ''], ['acks=all', [['network', 60, 'ready'], ['leader', 44, 'val'], ['followers', 78, 'vio']], '']].forEach(([a, P], i) => { const y = 54 + i * 42; s.t(8, y + 5, a, 'mono', 'start'); let x = 102; P.forEach(([t, w, k]) => { s.box(x, y - 13, w - 2, 26, null, null, { ready: 'chan', val: 'pbox on', vio: 'mbox' }[k], { r: 5 }); s.t(x + w / 2 - 1, y + 5, t, 'lb'); x += w; }); s.icon(x + 14, y, 'circle-check', 20); s.t(x + 30, y + 5, 'ok', 'nm sm', 'start'); }); s.t(200, 180, 'lengths are only a sketch', 'lb'); foot2(s, 204, 'more certainty needs more time'); } };
DG['x-idempotent'] = { h: 232, alt: 'Three places where doubles are created and what helps against each',
  draw(s) { list(s, [['the producer retries', ['solved: numbers per record'], 'pbox ok', 'circle-check'], ['your code sends twice', ['not solved: give each', 'event an id of its own'], 'pbox warn', 'triangle-alert'], ['the consumer repeats', ['not solved: check whether', 'the id is known already'], 'pbox warn', 'triangle-alert']], { h: 54, x2: 180 }); foot2(s, 220, 'idempotence protects one section of the way'); } };
DG['x-replication'] = { h: 232, alt: 'A follower leaves the in-sync list when it is slow and returns when it has caught up',
  draw(s) { s.box(8, 24, 176, 150, 'in sync (ISR)', null, 'donebox'); s.box(216, 24, 176, 150, 'not in sync', null, 'parkbox'); s.t(96, 84, 'counts for acks=all', 'lb'); s.t(96, 102, 'may become leader', 'lb'); s.t(304, 84, 'does not count', 'lb'); s.t(304, 102, 'keeps copying', 'lb'); s.tok('B3', 40, 142, 'done', 15); s.tok('B3', 360, 142, 'block', 15); s.arrow('M176 60H222', 'ar warn'); s.arrow('M222 142H176', 'ar on'); s.t(200, 194, 'out: 30 seconds behind. In: caught up again', 'lb'); foot2(s, 222, 'a list that changes all the time'); } };
DG['x-failover'] = { h: 214, alt: 'Timeline of a failure: crash, detection after nine seconds, new leader, clients continue',
  draw(s) { s.wire('M30 84H370', 'pipe'); s.over(s.wire('M44 84H190', 'bad')); [['0 s', 'crash', '', 44, 'err'], ['9 s', 'noticed', 'by controller', 190, 'block'], ['+', 'new leader', 'in the list', 284, 'run'], ['+', 'clients', 'go on', 362, 'done']].forEach(([a, b, c, x, k]) => { s.tok('', x, 84, k, 11); s.t(x, 60, a, 'mono'); s.t(x, 116, b, 'nm sm'); s.t(x, 133, c, 'lb'); }); s.t(117, 70, 'nobody knows yet', 'lb'); s.t(200, 170, 'a planned stop is quicker: the leader hands over first', 'lb'); foot2(s, 200, 'most of the time is spent noticing'); } };
DG['x-kraft'] = { h: 212, alt: 'One, three and five controllers and how many may fail',
  draw(s) { [[1, 0], [3, 1], [5, 2]].forEach(([n, f], i) => { const y = 40 + i * 46; s.box(8, y - 19, 384, 38, null, null, 'lane', { r: 9 }); for (let k = 0; k < n; k++) s.tok('', 30 + k * 28, y, k < n - f ? 'vio' : 'err', 10); s.t(188, y + 5, n > 1 ? `${n - f} of ${n} must agree` : 'alone', 'lb', 'start'); s.t(382, y + 5, f ? `${f} may fail` : 'none may fail', 'nm sm', 'end'); }); s.t(200, 176, 'red ones can be missing', 'lb'); foot2(s, 202, 'always an odd number'); } };
DG['x-groups'] = { h: 236, alt: 'A table with the saved position of each group in each partition',
  draw(s) { s.t(8, 24, 'who has read how far?', 'nm sm', 'start'); ['P0', 'P1', 'P2', 'P3'].forEach((p, i) => s.t(150 + i * 66, 54, p, 'mono')); [['end of log', [90, 84, 99, 71], 'lane'], ['billing', [90, 84, 98, 71], 'pbox'], ['e-mail', [42, 40, 51, 38], 'mbox']].forEach(([n, V, k], r) => { const y = 82 + r * 42; s.box(8, y - 18, 384, 36, null, null, k, { r: 9 }); s.t(18, y + 5, n, 'nm sm', 'start'); V.forEach((v, i) => s.t(150 + i * 66, y + 5, v, r === 2 ? 'val' : 'mono')); }); s.t(200, 206, 'billing is up to date, e-mail is far behind', 'lb'); foot2(s, 228, 'one bookmark per group and partition'); } };
DG['x-commit'] = { h: 222, alt: 'How much work is repeated after a crash with different commit habits',
  draw(s) { s.t(392, 22, 'repeated after a crash', 'lb', 'end'); [['each record', 8, '1 record', 'done'], ['each batch', 90, 'up to 500', 'run'], ['every 5 seconds', 200, 'up to 5 s of work', 'block']].forEach(([a, w, t, c], i) => { const y = 54 + i * 44; s.t(8, y + 5, a, 'nm sm', 'start'); s.bar(128, y - 9, w, 18, c); if (w < 180) s.t(136 + w, y + 5, t, 'lb', 'start'); else s.t(128 + w / 2, y + 5, t, 'dark'); }); s.t(200, 180, 'fewer commits: faster. More commits: less repeated', 'lb'); foot2(s, 208, 'once per batch is a good middle'); } };
DG['x-rebalance'] = { h: 238, alt: 'Three methods compared: who stops, and who makes the plan',
  draw(s) { s.t(196, 24, 'who stops?', 'nm sm'); s.t(316, 24, 'who plans?', 'nm sm'); [['eager', 'all of them', 'one consumer', 'pbox err'], ['cooperative', 'moved ones, in rounds', 'one consumer', 'pbox warn'], ['Kafka 4', 'moved ones only', 'the broker', 'pbox ok']].forEach(([a, b, c, k], i) => { const y = 58 + i * 50; s.box(8, y - 21, 384, 42, null, null, k); s.t(18, y + 5, a, 'nm sm', 'start'); s.t(196, y + 5, b, 'lb'); s.t(334, y + 5, c, 'lb'); }); foot2(s, 222, 'each generation stops less'); } };
DG['x-exactlyonce'] = { h: 226, alt: 'The log contains markers that say whether a transaction counts',
  draw(s) { s.box(8, 40, 384, 48, null, null, 'chan'); [['A', 'done', 30], ['A', 'done', 30], ['commit', 'val', 66], ['B', 'err', 30], ['abort', 'err', 58], ['C', 'block', 30], ['C', 'block', 30]].reduce((x, [t, c, w]) => { s.item(t, x + w / 2, 64, c, w); return x + w + 10; }, 22); s.t(84, 26, 'counts', 'nm sm'); s.t(228, 26, 'skipped', 'nm sm'); s.t(330, 26, 'still open', 'nm sm'); s.over(s.wire('M281 34V104', 'on')); s.t(281, 122, 'read_committed readers stop here', 'lb'); s.t(200, 158, 'they wait until C is decided', 'lb'); s.t(200, 176, 'so keep transactions short', 'lb'); foot2(s, 210, 'markers are records, too'); } };
DG['x-sharegroup'] = { h: 246, alt: 'States of a record: available, acquired, done, given up',
  draw(s) { bx(s, 74, 56, 120, 48, 'free', 'available', 'chan'); bx(s, 320, 56, 128, 48, 'locked', 'acquired', 'pbox on'); bx(s, 320, 176, 128, 48, 'done', 'acknowledged', 'donebox ok'); bx(s, 74, 176, 120, 48, 'given up', 'archived', 'chip err'); s.arrow('M136 46H252', 'ar on'); s.t(196, 38, 'taken', 'lb'); s.arrow('M252 68H138', 'ar warn'); s.t(190, 98, 'released or timed out', 'lb'); s.arrow('M320 82V148', 'ar on'); s.t(312, 120, 'accepted', 'lb', 'end'); s.arrow('M296 82L138 162', 'ar warn'); s.t(166, 124, 'rejected, or 5 tries', 'lb', 'end'); foot2(s, 236, 'each record has its own little life'); } };
DG['x-lag'] = { h: 226, alt: 'Three shapes of a lag curve: waves, a rising line and a peak that falls',
  draw(s) { [['waves', 'healthy', t => .28 + .16 * Math.sin(t * 25), 'on', 'pbox ok'], ['always rising', 'too slow', t => .1 + .75 * t, 'bad', 'pbox err'], ['peak, then down', 'catching up', t => t < .25 ? .15 + 2.6 * t : Math.max(.15, .8 - 1.0 * (t - .25)), 'warn', 'pbox warn']].forEach(([a, b, f, c, k], i) => { const x = 8 + i * 131; s.box(x, 14, 122, 160, null, null, k); s.over(s.plot(x + 14, 32, 94, 80, f, { cls: c === 'bad' ? 'warn' : c, n: 60, axes: false }).line); s.t(x + 61, 138, a, 'nm sm'); s.t(x + 61, 158, b, 'lb'); }); foot2(s, 206, 'look at the shape, not only at the number'); } };
DG['x-hotkey'] = { h: 226, alt: 'A salted key is counted in parts, then the parts are added up',
  draw(s) { s.t(66, 24, '1. spread', 'nm sm'); s.t(208, 24, '2. count parts', 'nm sm'); s.t(340, 24, '3. add up', 'nm sm'); [['#0', 20], ['#1', 15], ['#2', 18], ['#3', 17]].forEach(([k, v], i) => { const y = 54 + i * 34; s.item('shop' + k, 66, y, 'ready', 78); s.arrow(`M108 ${y}H172`); s.tok(v, 208, y, 'run', 14); s.arrow(`M226 ${y}L300 ${88 + i * 11}`, 'ar on'); }); s.tok('70', 334, 105, 'done', 26); s.t(200, 186, 'works for sums and counts, not for strict order', 'lb'); foot2(s, 214, 'divide the crowd, then add the results'); } };
DG['x-addpartitions'] = { h: 236, alt: 'Moving to a new topic with more partitions in four steps',
  draw(s) { [['new topic', 'with 12 partitions'], ['producers switch', 'they write only to the new one'], ['finish the old', 'consumers read it to the end'], ['then the new', 'consumers go on there']].forEach(([a, b], i) => { const y = 34 + i * 44; s.tok(i + 1, 28, y, ['ready', 'run', 'block', 'done'][i], 14); s.t(54, y - 2, a, 'nm sm', 'start'); s.t(54, y + 14, b, 'lb', 'start'); if (i < 3) s.wire(`M28 ${y + 14}V${y + 30}`); }); s.box(256, 24, 136, 40, 'orders.v1', null, 'chip', { c: 1 }); s.box(256, 130, 136, 40, 'orders.v2', null, 'chan on', { c: 1 }); s.arrow('M324 66V126', 'ar on'); s.t(334, 100, 'later', 'lb', 'start'); foot2(s, 222, 'each customer stays in order'); } };
DG['x-addbrokers'] = { h: 224, alt: 'A bigger broker compared with more brokers',
  draw(s) { cols(s, [['bigger brokers', 'server', ['no data has to move', 'one restart each', 'there is a largest size', 'first choice for CPU'], 'pbox'], ['more brokers', 'boxes', ['data has to move', 'takes hours', 'nearly no upper limit', 'smaller loss per failure'], 'pbox on']], 176); foot2(s, 214, 'a stronger horse, or more horses'); } };
DG['x-tiered'] = { h: 206, alt: 'The life of a record from memory to disk to S3 to deletion',
  draw(s) { s.wire('M30 70H370', 'pipe'); [['memory', 'seconds', 'run'], ['broker disk', '1 day', 'ready'], ['S3', '30 days', 'idle'], ['gone', 'after that', 'err']].forEach(([a, b, c], i) => { const x = 50 + i * 100; s.tok('', x, 70, c, 14); s.t(x, 40, a, 'nm sm'); s.t(x, 108, b, 'lb'); }); s.t(8, 142, 'fast and expensive', 'lb', 'start'); s.arrow('M130 138H296'); s.t(392, 142, 'slow and cheap', 'lb', 'end'); foot2(s, 188, 'the older, the cheaper the place'); } };
DG['x-keda'] = { h: 230, alt: 'How to choose the lag per pod: speed of one pod times the delay you accept',
  draw(s) { bx(s, 78, 48, 140, 56, '50 per second', 'one pod can do', 'pbox'); s.t(168, 54, '×', 'nm'); bx(s, 256, 48, 140, 56, '20 seconds', 'delay is fine', 'pbox'); s.arrow('M168 80V106', 'ar on'); bx(s, 168, 132, 190, 46, 'lagThreshold: 1,000', null, 'pbox on'); s.t(200, 178, 'too low: pods come and go all the time', 'lb'); s.t(200, 195, 'too high: help comes late', 'lb'); foot2(s, 220, 'think in seconds of delay, not in records'); } };
DG['x-nodes'] = { h: 208, alt: 'From the first record to full speed: where the time goes',
  draw(s) { s.t(8, 24, 'from first record to full speed', 'nm sm', 'start'); [['KEDA', 30, 'mbox'], ['HPA', 15, 'mbox'], ['new machine', 60, 'chip'], ['app start', 25, 'pbox on']].reduce((x, [t, v, k]) => { const w = v * 2.95; s.box(x, 40, w - 3, 44, null, null, k, { r: 7 }); s.t(x + w / 2 - 1, 67, t, 'lb'); s.t(x + w / 2 - 1, 104, v + ' s', 'mono'); return x + w; }, 8); s.t(200, 134, 'typical values, together about two minutes', 'lb'); s.t(200, 152, 'a few spare pods save most of it', 'lb'); foot2(s, 192, 'the machine takes the longest'); } };
DG['x-strimzi'] = { h: 224, alt: 'What happens when a pod, a machine or a zone fails',
  draw(s) { list(s, [['the pod crashes', ['starts again on the same machine'], 'pbox', 'box'], ['the machine dies', ['new machine, same zone and disk'], 'pbox', 'server'], ['the zone is gone', ['two other copies carry on'], 'pbox warn', 'map-pin']], { h: 50, x2: 150 }); foot2(s, 212, 'the disk decides how quickly it is back'); } };
DG['x-lambda'] = { h: 236, alt: 'A batch is sent when one of three limits is reached',
  draw(s) { [['100 records', 'batch size', 'layers'], ['500 ms', 'batch window', 'timer'], ['6 MB', 'largest call', 'hard-drive']].forEach(([a, b, ic], i) => { const y = 40 + i * 54; s.box(8, y - 24, 190, 46, null, null, 'pbox'); s.icon(32, y - 1, ic, 22); s.t(54, y - 3, a, 'nm sm', 'start'); s.t(54, y + 13, b, 'lb', 'start'); s.arrow(`M200 ${y}L272 ${84 + i * 10}`, 'ar on'); }); s.node(330, 94, 'zap', 'your function', null, 'chan on', 118, 74); s.t(330, 152, 'one call', 'lb'); s.t(200, 196, 'first limit reached = the batch leaves', 'lb'); foot2(s, 224, 'the same rule as in the producer'); } };
DG['x-lambdafail'] = { h: 236, alt: 'A batch of six is split until the bad record stands alone',
  draw(s) { const b = (x, y, w, t, k) => s.box(x - w / 2, y - 16, w, 32, t, null, k, { c: 1, r: 9 }); b(200, 32, 150, '1 2 3 4 5 6', 'pbox err'); s.arrow('M164 50L112 80'); s.arrow('M236 50L288 80'); b(100, 98, 100, '1 2 3', 'donebox ok'); b(300, 98, 100, '4 5 6', 'pbox err'); s.arrow('M278 116L240 146'); s.arrow('M322 116L350 146'); b(224, 164, 60, '4', 'pbox err'); b(350, 164, 76, '5 6', 'donebox ok'); s.t(180, 169, 'found', 'nm sm', 'end'); foot2(s, 216, 'three splits instead of endless repeats'); } };
DG['x-retry'] = { h: 208, alt: 'Waiting times grow with every try',
  draw(s) { s.wire('M30 74H370', 'pipe'); [['now', 'try 1', 40, 'run'], ['1 min', 'try 2', 100, 'block'], ['10 min', 'try 3', 210, 'block'], ['', 'a person looks', 340, 'err']].forEach(([a, b, x, c]) => { s.tok('', x, 74, c, 13); s.t(x, 44, a, 'mono'); s.t(x, 110, b, 'nm sm'); }); s.t(200, 146, 'a system that is down needs rest, not more requests', 'lb'); foot2(s, 184, 'knock, wait, knock again later'); } };
DG['x-outbox'] = { h: 244, alt: 'A consumer keeps a list of known ids and ignores repeats',
  draw(s) { s.t(66, 24, 'arrives', 'nm sm'); ['A1', 'A2', 'A1'].forEach((t, i) => s.item(t, 66, 54 + i * 40, i === 2 ? 'hot' : 'ready', 44)); s.box(140, 34, 124, 122, 'known ids', null, 'mbox'); s.t(156, 84, 'A1', 'mono', 'start'); s.t(156, 108, 'A2', 'mono', 'start'); [['work', 54, 'done'], ['work', 94, 'done'], ['ignore', 134, 'err']].forEach(([t, y, c]) => { s.arrow(`M92 ${y}H136`, 'ar on'); s.arrow(`M266 ${y}H302`, c === 'err' ? 'ar warn' : 'ar on'); s.item(t, 340, y, c, 66); }); s.t(200, 186, 'list and work belong in one database transaction', 'lb'); foot2(s, 222, 'the other half of the outbox: the inbox'); } };
DG['x-schema'] = { h: 204, alt: 'The bytes of a record: a marker, the schema number and the data',
  draw(s) { s.t(8, 26, 'what really travels', 'nm sm', 'start'); [['0', 'marker', 52, 'chip'], ['17', 'schema number', 110, 'mbox on'], ['A1 · · · 500', 'the data, very compact', 216, 'chan']].reduce((x, [a, b, w, k]) => { s.box(x, 40, w - 3, 46, null, null, k, { r: 7 }); s.t(x + w / 2, 68, a, 'mono'); s.t(x + w / 2, 106, b, 'lb'); return x + w; }, 10); s.arrow('M118 116V138', 'ar on'); s.t(118, 156, 'look up: id, amount', 'nm sm'); foot2(s, 192, 'the field names do not travel along'); } };
DG['x-slow'] = { h: 214, alt: 'Time for a batch of 500, 300 and 100 slow records against the five minute limit',
  draw(s) { s.over(s.wire('M280 34V158', 'bad')); s.t(280, 26, 'limit 5 min', 'lb'); [['500 records', 300, '8.3 min', 'err'], ['250 records', 150, '4.2 min', 'block'], ['100 records', 60, '1.7 min', 'done']].forEach(([a, w, t, c], i) => { const y = 58 + i * 40; s.t(8, y + 5, a, 'nm sm', 'start'); s.bar(100, y - 10, i ? w * 1.0 : 286, 20, c); s.t(i > 1 ? 108 + w : i ? 175 : 190, y + 5, t, i > 1 ? 'mono' : 'dark', i > 1 ? 'start' : 'middle'); }); s.t(200, 180, 'one second per record', 'lb'); foot2(s, 204, 'keep plenty of distance to the line'); } };

/* added chapters */
DG['x-why'] = { h: 226, alt: 'Three kinds of independence that a log gives',
  draw(s) { list(s, [['who', ['I do not need to know', 'who listens'], 'pbox', 'users'], ['when', ['you may read later,', 'even if you are off now'], 'pbox', 'clock'], ['how fast', ['I write quickly,', 'you read slowly'], 'pbox', 'gauge']], { h: 50, x2: 110 }); foot2(s, 212, 'three ways to be independent'); } };
DG['x-fetch'] = { h: 210, alt: 'Small bites and large bites compared',
  draw(s) { cols(s, [['small bites', 'zap', ['fetch.min.bytes = 1', 'answers at once', 'many requests'], 'pbox on'], ['large bites', 'boxes', ['fetch.min.bytes = 100 KB', 'waits a little', 'few requests'], 'pbox']], 160); foot2(s, 198, 'alerts want small bites, reports large ones'); } };
DG['x-streams'] = { h: 232, alt: 'Two topics can be joined only if matching keys are in the same partition number',
  draw(s) { s.t(80, 22, 'orders', 'nm sm'); s.t(320, 22, 'customers', 'nm sm'); [0, 1, 2].forEach(i => { const y = 52 + i * 42; s.box(8, y - 17, 144, 34, null, null, 'chan'); s.t(18, y + 5, 'P' + i, 'mono', 'start'); s.item(['asha', 'ravi', 'meena'][i], 108, y, 'ready', 54); s.box(248, y - 17, 144, 34, null, null, 'chan'); s.t(258, y + 5, 'P' + i, 'mono', 'start'); s.item(['asha', 'ravi', 'meena'][i], 348, y, 'vio', 54); s.arrow(`M154 ${y}H180`, 'ar on'); s.arrow(`M246 ${y}H222`, 'ar on'); s.tok('T' + (i + 1), 201, y, 'run', 14); }); s.t(200, 184, 'same key, same number of partitions, same hash', 'lb'); foot2(s, 216, 'only then do partners meet in one task'); } };
DG['x-connect'] = { h: 216, alt: 'The parts of Connect: connector, task, worker, converter',
  draw(s) { list(s, [['connector', ['the order: what should be copied'], 'pbox on', 'file-text'], ['task', ['does a part of the copying'], 'pbox', 'wrench'], ['worker', ['the program that tasks run in'], 'pbox', 'server'], ['converter', ['bytes to Avro, JSON and back'], 'pbox', 'shuffle']], { h: 38, g: 7, x2: 112 }); foot2(s, 206, 'four words you will meet'); } };
DG['x-saga'] = { h: 218, alt: 'Every step has a counter-step',
  draw(s) { s.t(100, 22, 'step', 'nm sm'); s.t(300, 22, 'counter-step', 'nm sm'); [['take the money', 'give it back'], ['reserve the goods', 'release them'], ['book the courier', 'cancel the courier']].forEach(([a, b], i) => { const y = 52 + i * 44; bx(s, 100, y, 176, 34, null, null, 'pbox ok'); s.t(100, y + 5, a, 'lb'); s.arrow(`M190 ${y}H208`, 'ar warn'); bx(s, 300, y, 176, 34, null, null, 'pbox warn'); s.t(300, y + 5, b, 'lb'); }); s.t(200, 184, 'a sent e-mail has none: do such things last', 'lb'); foot2(s, 208, 'plan the way back before you start'); } };
DG['x-multiregion'] = { h: 226, alt: 'Two questions: how much data may be lost, and how long may it take',
  draw(s) { s.wire('M20 92H380', 'pipe'); s.tok('', 200, 92, 'err', 15); s.t(200, 64, 'disaster', 'nm sm'); s.tok('', 110, 92, 'ready', 11); s.tok('', 320, 92, 'done', 11); s.t(110, 70, 'last copy', 'lb'); s.t(320, 70, 'back again', 'lb'); s.over(s.wire('M112 116V124H198V116', 'warn')); s.over(s.wire('M202 116V124H318V116', 'on')); s.t(150, 146, 'RPO', 'nm'); s.t(150, 164, 'data lost', 'lb'); s.t(262, 146, 'RTO', 'nm'); s.t(262, 164, 'time down', 'lb'); foot2(s, 206, 'both numbers are a business decision'); } };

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
