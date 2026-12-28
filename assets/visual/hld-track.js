{
const GUIDE = {"key":"guide-hld-delivery-tracking"};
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
  h: 396, alt: 'A map with a kitchen, a rider and a home. The order gets a rider, who brings the food while the customer watches',
  params: [{ k: 'x', label: 'What happens?', opts: ['all goes well', 'a tunnel', 'the rider says no'], def: 'all goes well' }],
  build(s) {
    const x = s.p.x, M = s.box(8, 14, 384, 210, null, null, 'chan'), rd = s.over(s.wire('M30 60H140V130H250V60H370M140 130V200H330V130H250', '')), K = s.tok('K', 140, 130, 'block', 14), H = s.tok('H', 330, 200, 'done', 14), r1 = s.tok('1', 40, 60, 'ready', 12), r2 = s.tok('2', 250, 70, 'vio', 12), P = s.node(62, 292, 'smartphone', 'Asha', null, 'pbox', 82, 64), n = s.t(236, 292, '', 'huge'), nl = s.t(236, 314, '', 'lb'), msg = s.t(200, 250, '', 'nm sm'), foot = s.t(200, 376, '', 'big'); const go = (r, pts, d, at) => { pts.forEach((p, i) => s.mv(r, ...p, d, at + i * d, linear)); };
    s.step('K is the kitchen, H is Asha’s home. Two riders are near. Every four seconds, each phone sends its position.', null, () => { [r1, r2].forEach((r, i) => s.pop(r, .2 + i * .2)); s.txt(n, '25 min', .5); s.txt(nl, 'until it is there', .5); s.w(.9); });
    let R = r1;
    if (x === 'the rider says no') {
      s.step('Rider 1 is nearest and gets the question. For 30 seconds nobody else can ask rider 1. The answer is no.', null, () => { s.cls(r1, 'run', .1); s.pop(r1, .1); s.cls(r1, 'err', .9); s.shake(r1, .9); s.w(1.4); });
      s.step('So rider 2 is asked at once. The food is still cooking, and Asha does not notice anything.', null, () => { s.cls(r1, 'idle', .1); s.cls(r2, 'run', .2); s.pop(r2, .2); s.txt(msg, 'rider 2: yes', .6); s.w(1); }); R = r2;
    } else s.step('The food will be ready in eight minutes. Rider 1 needs five. So rider 1 is asked now, and not when the food is getting cold.', null, () => { s.cls(r1, 'run', .2); s.pop(r1, .2); s.txt(msg, 'rider 1: yes', .7); s.w(1.1); });
    s.step('The rider drives to the kitchen. Asha sees the point move. The app draws the way between two positions by itself.', null, () => { go(R, R === r1 ? [[140, 60], [140, 102]] : [[250, 130], [168, 130]], .7, .1); s.count(n, 25, 14, 1.4, .1, v => Math.round(v) + ' min'); s.txt(msg, 'food is ready', 1.3); s.w(1.7); });
    if (x === 'a tunnel') {
      s.step('Halfway home, the phone loses the network. No position for a whole minute.', null, () => { go(R, [[140, 160], [140, 200], [200, 200]], .4, .1); s.cls(R, 'idle', 1.3); s.txt(msg, 'last seen 60 seconds ago', 1.3); s.w(1.6); });
      s.step('The app does not guess a way. It keeps the last point and says so. The order goes on, because it does not depend on the point.', null, () => { s.pop(msg, .1); s.count(n, 14, 7, .4, .1, v => Math.round(v) + ' min'); s.w(.8); });
      s.step('Behind the tunnel, the phone sends all stored positions. The point catches up, and the food arrives.', null, () => { s.cls(R, 'run', .1); go(R, [[250, 200], [302, 200]], .5, .1); s.cls(R, 'done', 1.1); s.count(n, 7, 0, 1, .1, v => Math.round(v) + ' min'); s.txt(msg, 'delivered', 1.1); s.txt(foot, 'the order and the point are two things', 1.1); s.w(1.5); });
    } else {
      s.step('Now the food is on its way. The time gets shorter with each position, but it does not jump.', null, () => { go(R, [[140, 160], [140, 200], [230, 200]], .5, .1); s.count(n, 14, 5, 1.4, .1, v => Math.round(v) + ' min'); s.txt(msg, 'on the way', .1); s.w(1.7); });
      s.step('Delivered. From now on, nobody may see where the rider is. The positions only belong to the time of the order.', null, () => { go(R, [[302, 200]], .6, .1); s.cls(R, 'done', .8); s.count(n, 5, 0, .6, .1, v => Math.round(v) + ' min'); s.txt(msg, 'delivered', .8); s.txt(foot, 'the point disappears', .9); s.w(1.3); });
    }
  }
};

SC.pings = {
  h: 372, alt: 'Positions arrive every four seconds. One place keeps the newest, a log keeps all',
  build(s) {
    const pt = Array.from({ length: 9 }, (_, i) => [30 + i * 42, 60 + Math.round(18 * Math.sin(i * 1.1))]), D = pt.map(p => s.tok('', ...p, 'idle', 5)), r = s.tok('3', ...pt[0], 'run', 13), N = s.box(8, 118, 170, 76, 'newest', null, 'chan'), nt = s.t(93, 172, '', 'mono'), L = s.box(196, 118, 196, 76, 'log', null, 'chan'), it = Array.from({ length: 7 }, (_, i) => s.item(String(i + 1), 218 + i * 25.5, 168, 'ready', 22)), DB = s.box(8, 214, 384, 52, 'orders database', null, 'chip'), dt = s.t(376, 246, '', 'mono', 'end'), msg = s.t(200, 304, '', 'nm sm'), foot = s.t(200, 354, '', 'big'); s.hide([...D, ...it]);
    const step = (i, at) => { s.mv(r, ...pt[i], .3, at, linear); s.show(D[i - 1], at + .1); s.txt(nt, `18:04:${String(i * 4).padStart(2, '0')}`, at + .3); s.pop(nt, at + .3); };
    s.step('A rider moves through the city. Every four seconds, the phone sends where it is.', null, () => { [1, 2].forEach((i, k) => step(i, .1 + k * .5)); s.txt(nt, '', 0); s.w(1.3); });
    s.step('100,000 riders make 25,000 positions a second. If each one were a write into the orders database, nothing else would fit.', null, () => { step(3, .1); s.pkt([200, 90], [200, 224], '25,000', 'hot', .5, .3); s.cls(DB, 'chip err', .8); s.shake(DB, .8); s.txt(dt, '25,000 writes / s', .8); s.w(1.3); });
    s.step('But who needs them? The map only wants the newest one. So we keep one place for each rider and write over it.', 'GEOADD north', () => { s.cls(DB, 'chip', .1); s.txt(dt, 'no positions here', .1); s.cls(N, 'chan on', .2); [4, 5].forEach((i, k) => step(i, .3 + k * .5)); s.w(1.5); });
    s.step('If it is lost, nothing bad happens. Four seconds later there is a new one. So it may live in memory.', null, () => { s.txt(nt, '', .1); s.cls(N, 'chan err', .1); s.shake(N, .1); step(6, .8); s.cls(N, 'chan on', 1.1); s.txt(msg, 'old after 4 seconds', .8); s.w(1.5); });
    s.step('Others want all of them, but later: what did the rider really drive, how long does this street take at six? They go into a log, in big packets.', null, () => { s.cls(N, 'chan', .1); s.cls(L, 'chan on', .1); it.forEach((o, i) => s.show(o, .2 + i * .1)); s.txt(msg, 'the log: pay, disputes, learning', .4); s.w(1.2); });
    s.step('One stream, two uses. Ask of each: does somebody wait for it, and what happens if it is lost?', null, () => { s.cls(L, 'chan', .1); step(7, .1); step(8, .6); s.txt(foot, 'newest in memory, all in a log', .4); s.w(1.2); });
  }
};

SC.nearby = {
  h: 380, alt: 'A map of cells. Only the cell of the kitchen and its neighbours are searched',
  build(s) {
    const g = s.grid(24, 36, 6, 9, 36, { cls: 'ready' }), K = [2, 3], P = [[2, 4, 8, -6], [1, 2, -9, 7], [3, 3, 9, 9], [0, 7, 0, 5], [5, 8, -5, 0], [5, 1, 6, -4], [0, 0, 4, 4], [4, 6, -8, 8], [3, 5, -14, 3]], R = P.map(([r, c, a, b], i) => { const [x, y] = g.at(r, c); return s.tok(i + 1, x + a, y + b, 'idle', 10); }), k = s.tok('K', ...g.at(...K), 'block', 14), n = s.t(200, 306, '', 'nm sm'), foot = s.t(200, 362, '', 'big'), B = Object.values({ a: s.box(24 + 2 * 39 - 2, 36 + 1 * 39 - 2, 3 * 39 + 1, 3 * 39 + 1, null, null, 'room', { r: 8 }) }); s.over(B[0]); s.hide(B);
    const near = (r, c) => Math.abs(r - K[0]) <= 1 && Math.abs(c - K[1]) <= 1;
    s.step('The kitchen K needs a rider. There are 100,000 of them in the country, and nine on this map.', null, () => { R.forEach((r, i) => s.pop(r, i * .05)); s.pop(k, .5); s.w(.9); });
    s.step('Calculating the distance to all of them for each order is a waste. Most are in other cities.', null, () => { R.forEach((r, i) => s.cls(r, 'err', .1 + i * .07)); s.txt(n, '100,000 distances for one order', .3); s.w(1); });
    s.step('So the map has cells. Each rider is listed under the cell that he or she is in, and changes the list when crossing a border.', null, () => { s.cls(R, 'idle', .1); s.txt(n, 'cell 2·4 → rider 1', .3); g.set(2, 4, .8, .3, .3); s.w(.9); });
    s.step('The kitchen only looks into its own cell and the eight cells around it. Three riders are left, and only for them we calculate a distance.', null, () => { for (let r = 0; r < 6; r++) for (let c = 0; c < 9; c++) if (near(r, c)) g.set(r, c, .5, .2, .1); s.show(B, .2); P.forEach(([r, c], i) => { if (near(r, c)) { s.cls(R[i], 'run', .5); s.pop(R[i], .5); } }); s.txt(n, '3 distances', .5); s.w(1.1); });
    s.step('Why the neighbours too? Look at rider 1. A different cell, but closer than anyone else. Without the neighbours we would never see this rider.', null, () => { s.pop(R[0], .2, 1.5); s.txt(n, 'just behind the border', .3); s.w(.8); });
    s.step('If nobody is free, take the next ring of cells. In the centre of a city use small cells, in a village large ones.', null, () => { for (let r = 0; r < 5; r++) for (let c = 1; c < 6; c++) if (!near(r, c)) g.set(r, c, .22, .3, .2); s.cls([R[8]], 'run', .5); s.txt(n, 'next ring: rider 9', .5); s.txt(foot, 'look near first, then further', .7); s.w(1.1); });
  }
};

SC.assign = {
  h: 384, alt: 'Timeline of cooking and driving. The rider is asked so that both are ready together',
  build(s) {
    const X = m => 92 + m * 18.4, row = (y, t) => s.t(84, y + 5, t, 'nm sm', 'end'), lab = [row(70, 'kitchen'), row(112, 'rider A'), row(154, 'rider B')], B = [s.bar(X(0), 60, 0, 20, 'hot'), s.bar(X(0), 102, 0, 20, 'ready'), s.bar(X(0), 144, 0, 20, 'vio')], W = s.bar(X(4), 102, 0, 20, 'idle'), ticks = [0, 4, 8, 12, 16].map(m => s.t(X(m), 40, m ? m : '0 min', 'lb')), rdy = s.over(s.wire(`M${X(12)} 50V176`, 'dash')), msg = s.t(200, 214, '', 'nm sm'), Z = [s.box(8, 240, 184, 70, 'zone north', null, 'pbox'), s.box(208, 240, 184, 70, 'zone south', null, 'pbox')], r5 = s.tok('5', 200, 288, 'ready', 13), zt = [s.t(24, 294, '', 'mono', 'start'), s.t(376, 294, '', 'mono', 'end')], foot = s.t(200, 366, '', 'big'); s.hide([rdy, ...Z, r5]);
    s.step('A biryani needs twelve minutes. Rider A is four minutes away from the kitchen.', null, () => { s.wd(B[0], 12 * 18.4, .8, .1); s.show(rdy, .7); s.w(1.1); });
    s.step('If A is asked at once, A is there after four minutes and waits for eight. During this time, A could have brought another order.', null, () => { s.wd(B[1], 4 * 18.4, .5, .1); s.wd(W, 8 * 18.4, .7, .7); s.txt(msg, '8 minutes of waiting', .9); s.w(1.6); });
    s.step('If we ask only when the food is ready, it stands there and gets cold for four minutes.', null, () => { s.wd(W, 0, .1, 0); s.wd(B[1], 0, .1, 0); s.mv(B[1], X(12), null, .01, .15); s.wd(B[1], 4 * 18.4, .5, .3); s.txt(msg, '4 minutes in a cold bag', .5); s.w(1); });
    s.step('Better: ask so that the rider arrives with the food. B needs seven minutes, so B is asked after five. The order waits for its best moment.', null, () => { s.wd(B[1], 0, .1, 0); s.mv(B[2], X(5), null, .01, .1); s.wd(B[2], 7 * 18.4, .8, .3); s.pop(rdy, 1.1, 1.03); s.txt(msg, 'both at minute 12', 1); s.w(1.5); });
    s.step('Orders are assigned zone by zone, every few seconds, one program for each zone. Rider 5 stands exactly on the border, and both zones want 5.', null, () => { s.txt(msg, ''); s.show([...Z, r5], .1); s.pop(r5, .3); s.w(.8); });
    s.step('The database decides: “asked” is only set if the rider is free. North is first. South changes no row and takes its second choice.', "AND (state = 'free'", () => { s.txt(zt[0], '1 row: mine', .3); s.mv(r5, 156, 288, .4, .4); s.cls(r5, 'run', .5); s.cls(Z[0], 'pbox ok', .5); s.txt(zt[1], '0 rows: next one', .8); s.cls(Z[1], 'pbox warn', .8); s.txt(foot, 'the right moment, and one owner', 1); s.w(1.4); });
  }
};

SC.push = {
  h: 380, alt: 'Many connection servers, one message. The channel of the order finds the right server',
  build(s) {
    const R = s.node(48, 60, 'route', 'rider 3', null, 'chip', 78, 64), C = s.box(120, 26, 96, 200, 'channels', null, 'chan'), ch = ['order 7', 'order 8', 'order 9'].map((t, i) => s.item(t, 168, 78 + i * 54, i ? 'idle' : 'ready', 78)), G = [0, 1, 2].map(i => s.box(244, 26 + i * 70, 64, 60, 'S' + (i + 1), null, 'mbox', { c: 1 })), P = [0, 1, 2].map(i => s.node(358, 56 + i * 70, 'smartphone', ['Ravi', 'Asha', 'Meera'][i], null, 'pbox', 68, 60)), msg = s.t(200, 268, '', 'nm sm'), m2 = s.t(200, 294, '', 'lb'), foot = s.t(200, 362, '', 'big'); G.forEach((g, i) => LINK(s, g, P[i], '')); LINK(s, R, { cx: 168, cy: 126, w: 96, h: 200 }, 'dash');
    const sub = s.over(s.wire(`M${168 + 39} 78L242 126`, 'on')); s.drawable(sub, 0);
    s.step('Asha wants to see the point move. Her app keeps a connection open, so that we can send without being asked.', null, () => { s.pop(P[1], .2); s.cls(P[1], 'pbox on', .2); s.w(.7); });
    s.step('80,000 people are watching, on many servers. Asha’s connection is on server S2. How does the position of rider 3 find S2?', null, () => { s.cls(G[1], 'mbox on', .3); s.pop(G[1], .3); s.txt(msg, 'rider 3 → order 7 → Asha → S2 ?', .3); s.w(.9); });
    s.step('When Asha opens the order, S2 says: I want to hear about order 7. That is a channel. Nobody needs a list of all people.', null, () => { s.draw1(sub, 1, .6, .2); s.cls(ch[0], 'run', .7); s.txt(msg, 'S2 listens to “order 7”', .4); s.w(1.1); });
    s.step('Now a position arrives. It is put into the channel of the order, and only the servers that listen will get it.', null, () => { s.flow([[88, 60], [129, 78]], '•', 'val', .5, .1); s.pkt([207, 78], [242, 126], '•', 'val', .4, .7); s.pkt([308, 126], [324, 126], '•', 'val', .3, 1.2); s.pop(P[1], 1.5); s.w(1.8); });
    s.step('S2 crashes. Asha’s app connects again and lands on S3. S3 listens to the channel, and first she gets the newest position from memory.', null, () => { s.cls(G[1], 'mbox err', .1); s.shake(G[1], .1); s.fade(sub, 0, .2, .3); const w = s.over(s.wire('M207 82L242 196', 'on')); s.drawable(w, 0); s.draw1(w, 1, .4, .7); s.cls(G[2], 'mbox on', 1); s.pkt([324, 126], [308, 190], 'hello', 'ready', .4, .5); s.txt(msg, 'new connection, same channel', .7); s.w(1.5); });
    s.step('A lost message is no problem here. Four seconds later there is a new one. So we do not store and repeat, we just send.', null, () => { s.txt(m2, 'if the app is closed: nobody listens, nothing is sent', .2); s.txt(foot, 'newest wins, old ones are worthless', .5); s.w(.9); });
  }
};

SC.eta = {
  h: 384, alt: 'The arrival time is the longer of cooking and driving to the kitchen, plus the way home. The shown number moves calmly',
  build(s) {
    const X = m => 116 + m * 12, row = (y, t) => s.t(108, y + 14, t, 'nm sm', 'end'), a = [row(36, 'cooking'), row(68, 'to kitchen'), row(100, 'handing over'), row(132, 'way home')], B = [s.bar(X(0), 36, 0, 20, 'hot'), s.bar(X(0), 68, 0, 20, 'ready'), s.bar(X(8), 100, 0, 20, 'vio'), s.bar(X(9), 132, 0, 20, '')], n = s.t(200, 204, '', 'huge'), nl = s.t(200, 226, '', 'lb'), T = [22, 21, 23, 20, 28, 27, 14, 13], sh = [22, 22, 22, 20, 28, 28, 26, 24], cx = i => 60 + i * 40, cy = v => 330 - v * 3, tr = T.map((v, i) => s.tok('', cx(i) - 11, cy(v), 'idle', 4)), st = sh.map((v, i) => s.tok('', cx(i), cy(v), 'run', 6)), k1 = s.t(60, 338, 'calculated', 'lb', 'start'), k2 = s.t(340, 338, 'shown', 'val', 'end'), foot = s.t(200, 368, '', 'big'); s.hide([...tr, ...st, k1, k2]);
    s.step('“When will it be here?” is a sum, but not of everything. The kitchen needs eight minutes. The rider needs five to get there.', null, () => { s.wd(B[0], 96, .5, .1); s.wd(B[1], 60, .4, .3); s.w(.9); });
    s.step('Both happen at the same time. So the longer one counts: eight, not thirteen.', 'Math.max(cooking', () => { s.cls(B[0], 'hot', .1); s.pop(B[0], .2, 1.04); s.count(n, 0, 8, .4, .2, v => Math.round(v) + ' min'); s.txt(nl, 'food and rider are ready', .2); s.w(.9); });
    s.step('Then a minute to hand it over, and twelve minutes home: ten by the map, times 1.2 for the traffic at this hour.', 'ride * traffic', () => { s.wd(B[2], 12, .2, .1); s.wd(B[3], 144, .6, .4); s.count(n, 8, 21, .8, .2, v => Math.round(v) + ' min'); s.txt(nl, '8 + 1 + 12', .6); s.w(1.3); });
    s.step('Each new position changes the result a little. If we show it as it is, the number jumps: 21, 23, 20. People stop believing it.', null, () => { s.show([k1], .1); tr.slice(0, 4).forEach((t, i) => s.show(t, .1 + i * .15)); s.w(1); });
    s.step('So the shown number is calm. Small changes are ignored. If it gets much later, we say so at once.', 'return now;', () => { s.show([k2], .1); tr.slice(4, 6).forEach((t, i) => s.show(t, .1 + i * .15)); st.slice(0, 6).forEach((t, i) => s.show(t, .3 + i * .12)); s.w(1.3); });
    s.step('If it suddenly gets much earlier, we go down slowly. Coming before the promised time makes people happy. Coming after it does not.', 'Math.min(2, -diff)', () => { tr.slice(6).forEach((t, i) => s.show(t, .1 + i * .15)); st.slice(6).forEach((t, i) => s.show(t, .3 + i * .2)); s.txt(foot, 'bad news at once, good news slowly', .6); s.w(1.1); });
  }
};
const TN = { rid: [56, 50, 'smartphone', 'rider app'], pos: [200, 50, 'server', 'positions', null, 'mbox'], log: [344, 50, 'inbox', 'event log', null, 'chan'], mat: [56, 164, 'workflow', 'matching', 'by zone', 'mbox'], red: [200, 164, 'zap', 'newest', 'memory', 'chan'], his: [344, 164, 'chart-line', 'history'], ord: [56, 272, 'shopping-cart', 'orders', 'database', 'chan'], eta: [200, 272, 'clock', 'arrival time', null, 'mbox', 100], ch: [344, 272, 'list-ordered', 'channels', 'by order', 'chan'], gw: [344, 376, 'network', 'connections', null, 'mbox', 100], cus: [200, 376, 'user', 'customer'] };
SC.grow = GROW('The tracking drawing grows from three boxes to eleven', TN, [
  { cap: 'Start with the decision. An order needs a rider. The matching reserves one in the database and asks on the phone.', add: ['ord', 'mat', 'rid'], link: [['mat', 'ord'], ['mat', 'rid']], go: [['mat', 'ord', 'reserve'], ['mat', 'rid', 'offer']], foot: 'who gets which order?' },
  { cap: 'Problem: who is near? The phones send their positions. A service checks them and keeps only the newest of each rider in memory.', add: ['pos', 'red'], link: [['rid', 'pos'], ['pos', 'red'], ['red', 'mat']], go: [['rid', 'pos', 'here'], ['pos', 'red', 'newest'], ['red', 'mat', '3, 5', 'ready']], foot: '25,000 a second, and none in SQL' },
  { cap: 'Problem: pay and disputes need the whole way, but later. So the same service also writes each position into a log.', add: ['log', 'his'], link: [['pos', 'log'], ['log', 'his']], go: [['pos', 'log', 'all']], foot: 'nobody waits for this path' },
  { cap: 'Problem: the customer asks “how long still?”. The position, the kitchen and the traffic give a time.', add: ['eta'], link: [['red', 'eta']], go: [['red', 'eta', 'position', 'ready']], foot: 'the longer of cooking and driving counts' },
  { cap: 'Problem: which of many servers holds the line to this customer? Nobody needs to know. The news goes to the channel of the order.', add: ['ch', 'gw', 'cus'], link: [['eta', 'ch'], ['ch', 'gw'], ['gw', 'cus']], go: [['eta', 'ch', 'order 7'], ['ch', 'gw', 'order 7'], ['gw', 'cus', '9 min', 'ready']], foot: 'whoever listens gets it' }]);
SC.fails = FAILS('A part of the tracking system fails, and three things go on, wait or stop', { rid: [56, 50, 'smartphone', 'rider app'], pos: [200, 50, 'server', 'positions', null, 'mbox'], red: [344, 50, 'zap', 'newest', null, 'chan'], ord: [56, 164, 'database', 'orders', null, 'chan'], mat: [200, 164, 'workflow', 'matching', null, 'mbox'], gw: [344, 164, 'network', 'connections', null, 'mbox', 100] },
  [['rid', 'pos'], ['pos', 'red'], ['red', 'mat'], ['mat', 'ord'], ['red', 'gw']], ['see the point on the map', 'find a rider', 'bring open orders'], {
  'the positions': [
    { cap: 'The memory with all positions is gone. The point stands still, and the matching pauses. Riders with an order go on, because the address is on their phone.', dead: ['red'], rows: ['old', 'waits', 'works'], foot: 'nothing here has to be restored' },
    { cap: 'Start an empty one. Riders with an order send again within 4 seconds, free riders within 15. Then the matching goes on.', back: ['red'], go: [['rid', 'pos', 'here'], ['pos', 'red', 'here']], rows: ['works', 'works', 'works'], foot: 'only keep things here that may be lost' }],
  'the orders database': [
    { cap: 'No rider can be reserved, because reserving is a change in the database. The point still moves, and open orders are brought.', dead: ['ord'], rows: ['works', 'stops', 'works'], foot: 'no reservation, no offer' },
    { cap: 'The copy takes over. Riders who were asked in the last moment may be asked again. After 30 seconds, each old reservation ends by itself.', back: ['ord'], go: [['mat', 'ord', 'reserve']], rows: ['works', 'works', 'works'], foot: 'an end time repairs a lot' }],
  'a connection server': [
    { cap: 'One of many connection servers dies. Its customers see the point stand still. Orders and riders do not notice.', dead: ['gw'], rows: ['old', 'works', 'works'], foot: 'a view is broken, not a delivery' },
    { cap: 'The apps connect again after a random wait, so not all at once. The new server listens to the channel and first sends the newest position.', back: ['gw'], go: [['red', 'gw', 'newest', 'ready']], rows: ['works', 'works', 'works'], foot: 'no server remembers anything important' }] });
SC.two = { h: 402, alt: 'One rider, one kitchen, two homes. Two routes are compared, and the one that delays nobody by more than five minutes wins',
  build(s) {
    const K = [60, 62], A = [340, 62], B = [244, 164], w1 = s.wire(`M${K}L${A}`, 'pipe'), w2 = s.wire(`M${K}L${B}`, 'pipe'), w3 = s.wire(`M${A}L${B}`, 'pipe'), on = [w1, w2, w3].map((_, i) => s.wire([`M${K}L${A}`, `M${K}L${B}`, `M${B}L${A}`][i], 'on')); s.hide(on);
    const k = s.node(K[0], K[1], 'timer', 'kitchen', null, 'pbox warn', 84, 64), a = s.node(A[0], A[1], 'user', 'Asha', null, 'pbox', 84, 64), b = s.node(B[0], B[1], 'user', 'Ravi', null, 'pbox', 84, 64), R = s.tok('R', 60, 116, 'ready', 13); s.t(200, 52, '8 min', 'lb'); s.t(134, 124, '6 min', 'lb', 'end'); s.t(272, 108, '4 min', 'lb', 'end');
    const rows = [0, 1].map(i => { const y = 220 + i * 62, bx = s.box(12, y, 376, 52, null, null, 'lane'); return [bx, s.t(26, y + 31, ['Asha first', 'Ravi first'][i], 'nm sm', 'start'), s.t(228, y + 23, '', 'mono', 'end'), s.t(228, y + 43, '', 'mono', 'end'), s.t(374, y + 31, '', 'nm sm', 'end')]; }); s.hide(rows.flat()); const foot = s.t(200, 382, '', 'nm');
    s.step('Asha’s food is ready now. Two minutes later, the same kitchen has food for Ravi, who lives almost on the way. One rider or two?', null, () => { s.pop(k, .1, 1.06); s.pop(R, .4); s.w(.9); });
    s.step('With a rider of their own, Asha would wait 8 minutes, and Ravi 2 plus 6, also 8. That is what we compare with.', 'const alone', () => { s.pop(a, .1, 1.08); s.pop(b, .4, 1.08); s.txt(foot, 'alone: 8 and 8 minutes', .4); s.w(.9); });
    s.step('First route: wait two minutes, then Asha, then Ravi. Asha gets hers after 10, Ravi after 14. That is 6 minutes later for him. Too much.', "first: 'asha'", () => { s.txt(foot, '', .1); s.show(rows[0], .1); s.show([on[0], on[2]], .3); s.txt(rows[0][2], 'Asha 10  (+2)', .5); s.txt(rows[0][3], 'Ravi 14  (+6)', .7); s.txt(rows[0][4], 'over 5: no', 1); s.cls(rows[0][0], 'lane err', 1); s.w(1.4); });
    s.step('Second route: Ravi first, then Asha. He gets his after 8, she gets hers after 12. That is only 4 minutes later for her.', "first: 'ravi'", () => { s.fade([on[0], on[2]], 0, .3, .1); s.show(rows[1], .1); s.show([on[1], on[2]], .45); s.txt(rows[1][2], 'Ravi  8  (+0)', .6); s.txt(rows[1][3], 'Asha 12  (+4)', .8); s.txt(rows[1][4], 'fine', 1.1); s.cls(rows[1][0], 'lane ok', 1.1); s.w(1.5); });
    s.step('So the rider takes both and goes to Ravi first. Asha’s app says so: “One more stop before you.”', null, () => { s.cls(R, 'run', .1); s.via(R, [[K[0], K[1] + 54], [B[0] - 60, B[1] - 4]], .7, .2); s.mv(R, A[0], A[1] + 54, .8, 1.8); s.cls(b, 'pbox ok', 1.7); s.cls(a, 'pbox ok', 2.6); s.txt(foot, 'one way, two happy customers', 2.6); s.w(2.9); });
    s.step('If Ravi’s food needed six minutes, both routes would be too late for Asha. Then two riders are the right answer.', 'null', () => { s.fade([...on.slice(1)], 0, .3, .1); s.mv(R, 60, 116, .01, .1); s.cls(R, 'ready', .1); s.cls([a, b], 'pbox', .1); s.cls([rows[0][0], rows[1][0]], 'lane err', .3); s.txt(rows[0][2], 'Asha 14  (+6)', .3); s.txt(rows[0][3], 'Ravi 18  (+6)', .3); s.txt(rows[1][2], 'Ravi 12  (+0)', .3); s.txt(rows[1][3], 'Asha 16  (+8)', .3); s.txt(rows[1][4], 'over 5: no', .3); s.txt(foot, 'never let one customer pay for another', .7); s.w(1.2); });
  } };

DG.bigpicture = PLAN([['0', 'Ask and count', 'how often? who may see it?', 'message-square'], ['8', 'Draw', 'phones, stream, map, matching', 'boxes'], ['18', 'Go deep', 'positions, nearby, the right moment', 'layers'], ['35', 'Harder questions', 'rain, fake positions, batteries', 'triangle-alert'], ['42', 'Close', 'what can still go wrong', 'circle-check']]);
DG.picture = ARCH(446, 'Rider app to position service, which writes the newest to memory and all to the log. Matching and arrival time read the memory', {
  rid: [56, 50, 'smartphone', 'rider app'], pos: [200, 50, 'server', 'positions', null, 'mbox'], log: [344, 50, 'inbox', 'event log', null, 'chan'],
  mat: [56, 164, 'workflow', 'matching', 'by zone', 'mbox'], red: [200, 164, 'zap', 'newest', 'memory', 'chan'], his: [344, 164, 'chart-line', 'history'],
  ord: [56, 272, 'shopping-cart', 'orders', 'database', 'chan'], eta: [200, 272, 'clock', 'arrival time', null, 'mbox', 100], ch: [344, 272, 'list-ordered', 'channels', 'by order', 'chan'], gw: [344, 376, 'network', 'connections', null, 'mbox', 100], cus: [200, 376, 'user', 'customer'] },
  [['rid', 'pos', 1], ['pos', 'red', 2], ['pos', 'log', 3], ['red', 'mat', 4], ['mat', 'ord', 5], ['mat', 'rid', 6], ['log', 'his'], ['red', 'eta'], ['eta', 'ch', 7], ['ch', 'gw', 8], ['gw', 'cus']], 'positions never touch the orders database');
DG.pings = { h: 246, alt: 'Who needs which positions and how fresh',
  draw(s) {
    [['map of the customer', 'newest', '4 s old', 'run'], ['finding a rider', 'newest', '10 s old', 'run'], ['pay for kilometres', 'all', 'tonight', 'ready'], ['learn the traffic', 'all', 'tomorrow', 'ready'], ['a complaint', 'all, one order', '30 days', 'ready']].forEach(([a, b, c, k], i) => { const y = 32 + i * 38; s.tok('', 18, y - 5, k, 6); s.t(34, y, a, 'nm sm', 'start'); s.t(236, y, b, 'lb', 'start'); s.t(388, y, c, 'mono', 'end'); }); s.t(200, 230, 'yellow: memory. Blue: log', 'nm sm');
  } };
DG.nearby = { h: 250, alt: 'Cells of different size for city and village',
  draw(s) {
    s.t(100, 24, 'city centre', 'nm sm'); s.t(300, 24, 'village', 'nm sm'); s.grid(22, 36, 4, 4, 36, { cls: 'ready' }); s.box(224, 36, 74, 74, null, null, 'lane', { r: 5 }); s.box(301, 36, 74, 74, null, null, 'lane', { r: 5 }); s.box(224, 113, 74, 74, null, null, 'lane', { r: 5 }); s.box(301, 113, 74, 74, null, null, 'lane', { r: 5 }); [[38, 52], [80, 60], [116, 50], [160, 58], [46, 96], [90, 90], [128, 100], [44, 140], [82, 128], [120, 136], [158, 130], [60, 172], [140, 168]].forEach(([x, y]) => s.tok('', x, y, 'run', 6)); [[250, 60], [340, 150]].forEach(([x, y]) => s.tok('', x, y, 'run', 6)); s.t(200, 212, 'a cell is good if it holds some riders,', 'nm sm'); s.t(200, 232, 'not zero and not a thousand', 'nm sm');
  } };
DG.assign = { h: 236, alt: 'States of a rider: free, asked, busy, off',
  draw(s) {
    const B = [['off', 46, 'pbox'], ['free', 148, 'pbox ok'], ['asked', 250, 'pbox on'], ['busy', 352, 'pbox warn']]; B.forEach(([n, x, c]) => s.box(x - 38, 60, 76, 46, n, null, c, { c: 1 })); s.arrow('M86 83H106'); s.arrow('M188 83H208'); s.arrow('M290 83H310'); s.arrow('M240 58C222 24 176 24 158 56'); s.arrow('M350 110C330 160 170 160 150 110'); s.t(199, 24, 'no, or 30 seconds', 'lb'); s.t(250, 168, 'delivered', 'lb'); s.t(200, 200, 'each arrow is one UPDATE with a condition,', 'nm sm'); s.t(200, 220, 'so two zones cannot win together', 'nm sm');
  } };
DG.push = { h: 236, alt: 'Three ways to get news to the phone',
  draw(s) {
    [['ask again and again', 'simple, every 5 s, many empty answers', 'pbox'], ['stream from the server (SSE)', 'one direction, plain HTTP', 'pbox'], ['WebSocket', 'both directions, one open line', 'pbox on']].forEach(([a, b, c], i) => { const y = 10 + i * 62; s.box(8, y, 384, 54, null, null, c); s.t(22, y + 23, a, 'nm sm', 'start'); s.t(22, y + 42, b, 'lb', 'start'); }); s.t(200, 220, 'all three need the channel behind them', 'nm sm');
  } };
DG.eta = { h: 224, alt: 'Exact number or a range',
  draw(s) {
    [['“21 minutes”', 'sounds exact, is often wrong', 'err', 100], ['“18 to 23 minutes”', 'honest, and still useful', 'ok', 300]].forEach(([a, b, c, x]) => { s.box(x - 94, 16, 188, 86, null, null, 'pbox ' + c); s.t(x, 52, a, 'nm'); s.t(x, 80, b, 'lb'); }); s.t(200, 140, 'before the order: a range', 'nm sm'); s.t(200, 164, 'food on the way: one number', 'nm sm'); s.t(200, 188, 'last 300 metres: “arriving now”', 'nm sm'); 
  } };

SC.kitchens = {
  h: 392, alt: 'The map is divided into cells. The cell of the customer knows its kitchens. Closed and busy ones fall out, the rest is sorted',
  build(s) {
    const g = 40, X0 = 14, Y0 = 34, cell = (c, r) => [X0 + c * g + g / 2, Y0 + r * g + g / 2], C = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) C.push(s.box(X0 + c * g + 1, Y0 + r * g + 1, g - 2, g - 2, null, null, 'lane', { r: 5 }));
    const me = s.tok('me', ...cell(1, 2), 'run', 13), K = [['A', 0, 1], ['B', 2, 2], ['C', 1, 0], ['D', 3, 3], ['E', 3, 0]].map(([n, c, r]) => s.tok(n, ...cell(c, r), 'ready', 12)), T = s.box(194, 34, 194, 160, 'kitchens for my cell', null, 'chan'), rows = [['A Dosa', '20 min'], ['B Biryani', '31 min'], ['C Rolls', 'closed'], ['D Thali', 'too busy']], R = rows.map(([a, b], i) => s.hide([s.t(208, 82 + i * 30, a, 'nm sm', 'start'), s.t(376, 82 + i * 30, b, 'mono', 'end')])), msg = s.t(200, 232, '', 'nm sm'), O = [0, 1].map(i => s.hide([s.box(60, 252 + i * 42, 280, 34, null, null, 'pbox ok'), s.t(76, 274 + i * 42, ['1  Dosa Corner', '2  Biryani House'][i], 'nm sm', 'start'), s.t(326, 274 + i * 42, ['★ 4.6, 20 min', '★ 4.4, 31 min'][i], 'mono', 'end')])), foot = s.t(200, 370, '', 'big');
    s.step('A hungry person opens the app. Which kitchens bring food here? Riders move all day. Kitchens do not, and that makes it much easier.', null, () => { s.pop(me, .1); K.forEach((k, i) => s.pop(k, .3 + i * .1)); s.w(1); });
    s.step('For each cell of the map, the list of kitchens is ready. It was calculated when a kitchen opened or changed its area. So one lookup is enough.', 'WHERE s.cell = $1', () => { s.cls(C[9], 'lane on', .1); R.forEach((r, i) => s.show(r, .4 + i * .15)); s.cls(K[4], 'idle', .5); s.txt(msg, 'E is across the river: not in the list', .8); s.w(1.3); });
    s.step('Now the things that change by the minute. C opens in the evening. D has too many orders and has pressed “pause”.', 'AND NOT k.busy', () => { s.txt(msg, '', .05); [2, 3].forEach(i => { s.cls(K[i], 'idle', .2); s.fade(R[i], .35, .3, .2 + (i - 2) * .3); }); s.w(1); });
    s.step('What is left is sorted. The stars help, and every minute of waiting costs points. Old favourites can be moved up as well.', 'ORDER BY', () => { O.forEach((o, i) => s.show(o, .1 + i * .3)); s.w(.9); });
    s.step('The first 20 go to the phone. Whoever types “dosa” gets the same list, filtered by a search index for words.', 'LIMIT 20', () => { s.txt(msg, 'near, open, not busy, then good', .1); s.txt(foot, 'prepare what does not move', .4); s.w(.8); });
  }
};
SC.trip = {
  h: 392, alt: 'A taxi trip goes through its states. The price is fixed in the beginning and checked at the end',
  params: [{ k: 'x', label: 'What happens?', opts: ['a normal trip', 'a long detour', 'no signal at the end'], def: 'a normal trip' }],
  build(s) {
    const x = s.p.x, N = ['coming', 'waiting', 'riding', 'ended', 'paid'], X = i => 42 + i * 79, B = N.map((n, i) => s.box(X(i) - 36, 32, 72, 40, n, null, 'pbox', { c: 1, r: 10 })); N.slice(1).forEach((_, i) => s.wire(`M${X(i) + 37} 52H${X(i + 1) - 38}`)); const road = s.wire('M40 190H360', 'pipe'), det = s.hide(s.wire('M180 190V130H290V190', 'pipe')), a = s.t(40, 218, 'pickup', 'lb'), b = s.t(360, 218, 'goal', 'lb'), car = s.tok('car', 40, 190, 'run', 15), F = s.box(60, 240, 280, 48, null, null, 'chip'), f = s.t(200, 270, 'offer: ₹180 for 9 km', 'nm'), msg = s.t(200, 318, '', 'nm sm'), foot = s.t(200, 370, '', 'big');
    const st = (i, at) => { if (i) s.cls(B[i - 1], 'pbox ok', at); s.cls(B[i], 'pbox on', at); s.pop(B[i], at, 1.06); };
    s.step('The passenger has seen the price before booking: ₹180. The driver is coming. The trip has a row in the database, with a state.', null, () => { st(0, .1); s.pop(f, .4); s.w(.9); });
    s.step('The driver arrives and waits. The passenger tells a code of four digits, so that nobody gets into the wrong car. Only then does the trip begin.', null, () => { st(1, .1); s.txt(msg, 'code 4 7 1 2', .5); st(2, 1.1); s.txt(msg, '', 1.3); s.w(1.5); });
    if (x === 'a long detour') {
      s.step('A road is closed, and the way becomes 13.5 instead of 9 kilometres. The positions in the log show it.', null, () => { s.show(det, .1); s.via(car, [[180, 190], [180, 130], [290, 130], [290, 190], [360, 190]], .35, .3); s.txt(msg, 'driven: 13.5 km, planned: 9 km', 1.5); s.w(2.2); });
      s.step('That is more than a fifth longer. So the rule from the offer applies: ₹270. The passenger sees the reason and can complain with one tap.', 'offer_paise::numeric', () => { st(3, .1); s.txt(f, '180 × 13.5 ÷ 9 = ₹270', .3); s.cls(F, 'parkbox on', .3); s.txt(foot, 'explain it, or do not charge it', .8); s.w(1.2); });
    } else if (x === 'no signal at the end') {
      s.step('In a garage under the house, the phone of the driver has no network. He presses “end”, and nothing arrives.', null, () => { s.mv(car, 360, 190, 1, .1); s.cls(car, 'block', 1.1); s.txt(msg, 'stored on the phone, with its time', 1.2); s.w(1.6); });
      s.step('Outside, the phone sends it again and again. The first one ends the trip. The others change nothing, because it is not “riding” any more.', "state = 'riding'", () => { st(3, .3); s.cls(car, 'done', .3); s.txt(msg, 'sent three times, ended once', .6); s.txt(foot, 'the phone may repeat itself', .8); s.w(1.2); });
    } else {
      s.step('On the way, the positions go to the map and into the log, as before. The database only hears about changes of the state.', null, () => { s.mv(car, 360, 190, 1.4, .1); s.w(1.7); });
      s.step('At the goal the trip ends, once. It was 9.4 kilometres, nearly as planned, so the price stays ₹180.', 'THEN offer_paise', () => { st(3, .1); s.cls(car, 'done', .2); s.txt(msg, '9.4 km: less than a fifth more', .4); s.w(.9); });
    }
    s.step('The payment gets a key made of the trip. So even after a crash, there is one trip and one payment. The driver is paid later, in one sum.', "'trip:'", () => { st(4, .1); s.cls(B[4], 'pbox ok', .6); s.txt(msg, 'key: trip:t_1', .3); s.txt(foot, 'one trip, one payment', .7); s.w(1.1); });
  }
};

DG.kitchens = { h: 262, alt: 'What is calculated before, what is looked up, and what is asked at the end',
  draw(s) {
    [['once, when a kitchen changes', 'which cells it serves, minutes to each', 'chip'], ['every minute', 'open, busy, popular right now', 'chan'], ['with each search', 'one cell, filter, sort, 20 rows', 'pbox on'], ['when ordering', 'still open? this address? what price?', 'pbox ok']].forEach(([a, b, c], i) => { const y = 8 + i * 56; s.box(8, y, 384, 48, null, null, c); s.t(22, y + 20, a, 'nm sm', 'start'); s.t(22, y + 38, b, 'lb', 'start'); }); s.t(200, 250, 'the more often it runs, the less it does', 'nm sm');
  } };
DG.trip = { h: 240, alt: 'What the driver, the passenger and the database see in each state',
  draw(s) {
    const H = ['coming', 'riding', 'ended']; H.forEach((h, i) => s.box(100 + i * 98, 10, 92, 34, h, null, i === 2 ? 'pbox ok' : 'pbox on', { c: 1, r: 9 })); [['passenger', 'car, code', 'way, share', 'bill, stars']  , ['driver', 'pickup', 'way', 'next trip'], ['map', 'visible', 'visible', 'off'], ['phone', 'masked', 'masked', 'closed']].forEach((r, i) => { const y = 72 + i * 32; s.t(12, y, r[0], 'nm sm', 'start'); r.slice(1).forEach((t, k) => s.t(146 + k * 98, y, t, 'lb')); }); s.t(200, 204, 'after the end, nobody sees the other any more', 'nm sm'); s.t(200, 226, 'masked: a number that only works for this trip', 'lb');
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
