{
const GUIDE = {"key":"guide-lld-notifications"};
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
  h: 392, alt: 'Three requests become messages on push, SMS and email, depending on the time and the settings',
  params: [{ k: 'time', label: 'It is now', opts: ['3 pm', '11 pm'], def: '11 pm' }, { k: 'offer', label: 'asha wants offers', opts: ['yes', 'no'], def: 'yes' }],
  build(s) {
    const night = s.p.time === '11 pm', want = s.p.offer === 'yes', R = [['login code', 'urgent', 'err'], ['order shipped', 'normal', 'ready'], ['offer', 'normal', 'vio']].map(([a, b, c], i) => ({ b: s.box(8, 48 + i * 74, 122, 56, a, b, 'pbox', { c: 1 }), y: 76 + i * 74, c })), sv = s.node(186, 150, 'bell', 'service', null, 'pbox on', 80, 72), CH = [['push', 'smartphone'], ['SMS', 'message-square'], ['email', 'mail']].map(([n, i], k) => { const y = 48 + k * 74; s.box(262, y, 130, 56, null, null, 'chan'); s.icon(282, y + 16, i, 18); s.t(298, y + 21, n, 'nm sm', 'start'); return { y: y + 41, n: 0 }; }), ck = s.t(200, 24, s.p.time, 'val'), foot = s.t(200, 376, '', 'big'), sub = s.t(200, 304, '', 'mono'), wait = []; let sent = 0;
    const go = (r, chs, late, t0) => { s.cls(R[r].b, 'pbox on', t0); s.pop(R[r].b, t0); chs.forEach((k, j) => { const q = CH[k], x = 288 + q.n++ * 42, o = s.item(late ? '8 am' : 'sent', 186, 150, late ? 'idle' : 'done', 38); s.hide(o); s.show(o, t0 + .5 + j * .3, .1); s.mv(o, x, q.y, .5, t0 + .6 + j * .3); if (late) wait.push(o); else sent++; }); if (!chs.length) s.shake(R[r].b, t0 + .5); s.cls(R[r].b, 'pbox', t0 + 1.2); return t0 + 1.5; };
    s.step('Other services report what happened: a login, an order, an offer. They do not say how asha should be told.', null, () => { R.forEach((q, i) => s.pop(q.b, i * .15)); s.pop(sv, .5); s.w(.9); });
    s.step('The login code goes out by SMS at once. It is urgent, so the time of day does not matter.', null, () => { s.w(go(0, [1], false, .1)); s.txt(sub, 'login code → SMS', -.8); });
    s.step(night ? 'The order goes to push and email. But asha has quiet hours from 10 pm to 8 am, so both messages wait until the morning.' : 'The order goes to push and email. It is afternoon, so both go out at once.', null, () => { s.w(go(1, [0, 2], night, .1)); s.txt(sub, 'order → push, email', -.8); });
    s.step(want ? `The offer goes out by SMS${night ? ', also in the morning' : ''}. asha has not switched offers off.` : 'asha has switched offers off. So no message is made, and nothing has to be stopped later.', null, () => { s.w(go(2, want ? [1] : [], night, .1)); s.txt(sub, want ? 'offer → SMS' : 'offer → nothing', -.8); });
    s.step(night ? 'At 8 am the waiting messages become due and are sent. Change the time and compare.' : 'Everything is sent. Now try 11 pm.', null, () => { s.txt(sub, ''); if (night) { s.txt(ck, '8 am', .2); s.pop(ck, .2); wait.forEach((o, i) => { s.cls(o, 'done', .6 + i * .2); s.pop(o, .6 + i * .2); }); } s.txt(foot, `${sent + wait.length} messages${night ? `, ${wait.length} of them in the morning` : ''}`, night ? 1.3 : .2); s.w(night ? 1.8 : .7); });
  }
};

SC.model = {
  h: 340, alt: 'A request becomes jobs, jobs wait in queues, workers give them to providers',
  build(s) {
    const B = [['Request', 'what happened', 8, 'pbox'], ['plan', 'who, how, when', 139, 'mbox'], ['Job', 'one message', 270, 'pbox']].map(([a, b, x, c]) => s.box(x, 44, 122, 60, a, b, c, { c: 1 })), C = [['queue', 'waits for its time', 270, 'chan'], ['worker', 'takes and tries', 139, 'mbox'], ['Sender', 'the provider', 8, 'chip']].map(([a, b, x, c]) => s.box(x, 180, 122, 60, a, b, c, { c: 1 })), foot = s.t(200, 320, '', 'big'), sub = s.t(200, 280, '', 'mono'), k = s.item('42', 69, 124, 'run', 40); s.arrow('M131 74H136'); s.arrow('M262 74H267'); s.arrow('M331 106V176'); s.arrow('M268 210H264'); s.arrow('M137 210H133'); s.hide(k);
    const on = (o, c, at = 0) => { s.cls(o, c + ' on', at); s.pop(o, at); };
    s.step('Six small parts. The upper row decides, the lower row sends. Between them there is a queue.', null, () => { [...B, ...C].forEach((q, i) => s.pop(q, i * .12)); s.w(1.1); });
    s.step('A request says what happened, and to whom. It does not contain a text and names no channel. That is our job, not that of the caller.', 'type Request struct', () => { on(B[0], 'pbox'); s.fade(k, 1, .2, .2); s.txt(sub, 'asha, “order shipped”, 42', .2); s.w(.8); });
    s.step('`plan` knows the texts and the settings of the user. It makes one job for each message. It sends nothing.', 'type Job struct', () => { s.cls(B[0], 'pbox'); s.mv(k, 200, 124, .4); on(B[1], 'mbox', .3); s.mv(k, 331, 142, .4, .8); s.cls(B[1], 'mbox', 1); on(B[2], 'pbox', 1); s.txt(sub, 'email: “Hello Asha, order 42 …”', 1); s.w(1.5); });
    s.step('The job goes into a queue, and the caller gets his answer. From here on, nobody waits for a provider.', null, () => { s.cls(B[2], 'pbox'); s.mv(k, 331, 260, .4); on(C[0], 'chan', .3); s.txt(foot, 'Notify is finished here', .4); s.txt(sub, '', 0); s.w(.9); });
    s.step('A worker takes the job and gives it to a sender. Behind this small interface is the real provider for SMS or email.', null, () => { s.txt(foot, ''); s.cls(C[0], 'chan'); s.mv(k, 200, 260, .4); on(C[1], 'mbox', .3); s.mv(k, 69, 260, .4, .8); s.cls(C[1], 'mbox', 1); on(C[2], 'chip', 1); s.cls(k, 'done', 1.2); s.txt(foot, 'sent', 1.3); s.w(1.6); });
  }
};

SC.plan = {
  h: 380, alt: 'Each channel passes four questions, and only some of them become a job',
  build(s) {
    const X = [150, 246, 342], y = i => 92 + i * 50, Q = ['a text?', 'an address?', 'switched off?', 'quiet hours?'], R = Q.map((q, i) => { const b = s.box(8, y(i) - 21, 384, 42, null, null, 'lane'); s.t(18, y(i) + 5, q, 'nm sm', 'start'); return b; }), c = ['push', 'SMS', 'email'].map((n, i) => s.item(n, X[i], 40, 'ready', 58)), J = s.t(200, 304, '', 'mono'), foot = s.t(200, 360, '', 'big');
    const row = i => { R.forEach((r, k) => s.cls(r, k === i ? 'lane on' : 'lane')); };
    s.step('“Order shipped” for asha. Three channels are possible. Each one has to pass a few simple questions.', null, () => { c.forEach((o, i) => s.pop(o, i * .12)); s.w(.8); });
    s.step('Is there a text for this channel? The team has written one for push and one for email, but none for SMS, because SMS costs money.', 'k.Texts[c]', () => { row(0); c.forEach((o, i) => s.mv(o, X[i], y(0), .4, i * .1)); s.cls(c[1], 'idle', .7); s.fade(c[1], .35, .2, .8); s.w(1.2); });
    s.step('Do we have an address, and has asha switched it off? She has both, and she wants to know about orders.', ['u.Address[c]', 'u.Off[r.Kind]'], () => { row(1); [0, 2].forEach(i => { s.mv(c[i], X[i], y(1), .3); s.mv(c[i], X[i], y(2), .3, .7); }); s.cls(R[1], 'lane', .7); s.cls(R[2], 'lane on', .7); s.w(1.2); });
    s.step('Is it night at her place? It is 11 pm in her time zone. So the jobs are not thrown away. They are due at 8 in the morning.', 'u.awake(now)', () => { row(3); [0, 2].forEach(i => { s.mv(c[i], X[i], y(3), .4); s.cls(c[i], 'hot', .5); }); s.txt(J, 'due: tomorrow, 08:00', .5); s.w(1); });
    s.step('Two jobs come out. The function has read no clock and no database. So every rule is one line in a table of tests.', 'func plan', () => { row(-1); [0, 2].forEach(i => s.cls(c[i], 'done', .1)); s.pop([c[0], c[2]], .2); s.txt(J, '2 jobs: push, email'); s.txt(foot, 'decide first, send later'); s.pop(foot, .2); s.w(.8); });
  }
};

SC.lanes = {
  h: 368, alt: 'With shared workers a slow SMS provider stops the emails, with workers per channel it does not',
  build(s) {
    const lab = s.t(8, 28, '', 'nm', 'start'), W = [0, 1, 2].map(i => s.box(150, 56 + i * 58, 92, 46, 'worker', 'free', 'mbox', { c: 1 })), S = [['SMS', 'very slow', 88], ['email', 'fast', 186]].map(([a, b, y]) => s.box(296, y - 30, 96, 60, a, b, 'chip', { c: 1 })), Q = Array.from({ length: 6 }, (_, i) => s.item(i < 4 ? 'S' : 'E', 116, 0, i < 4 ? 'hot' : 'ready', 19)), cnt = s.t(200, 268, '', 'mono'), foot = s.t(200, 348, '', 'big'); Q.forEach((o, i) => s.mv(o, 122 - i * 21, 135, .01));
    const q1 = s.t(8, 82, 'SMS', 'lb', 'start'), q2 = s.t(8, 180, 'email', 'lb', 'start'); s.hide([q1, q2]);
    s.step('One queue, three workers. S is an SMS, E is an email. The SMS provider has a bad day and needs 30 seconds for each.', null, () => { s.txt(lab, 'one queue for all'); Q.forEach((o, i) => s.pop(o, .1 + i * .08)); s.cls(S[0], 'chip err', .5); s.w(1); });
    s.step('All three workers take an SMS and wait. The email provider is fine, but nobody is left to talk to it.', null, () => { [0, 1, 2].forEach(i => { s.mv(Q[i], 196, 94 + i * 58 + 0, .4, .1 + i * .15); s.fade(Q[i], 0, .1, .5 + i * .15); s.cls(W[i], 'mbox err', .5 + i * .15); s.txt(W[i].s, 'waits: SMS', .5 + i * .15); }); s.txt(cnt, 'emails per minute: 0', 1); s.txt(foot, 'one slow provider stops all', 1); s.w(1.4); });
    s.step('Now each channel gets a queue and workers of its own.', 'map[Channel]*queue', () => { s.txt(lab, 'one queue per channel'); s.txt(foot, ''); s.txt(cnt, ''); W.forEach((w, i) => { s.cls(w, 'mbox'); s.txt(w.s, i < 2 ? 'only SMS' : 'only email'); }); s.show([q1, q2], .1); Q.forEach((o, i) => { s.mv(o, i < 4 ? 118 - i * 21 : 118 - (i - 4) * 21, i < 4 ? 108 : 196, .4, .2); s.fade(o, 1, .1, .3); }); s.w(1); });
    s.step('The SMS workers still wait. The emails go out as if nothing had happened.', 'range s.Workers', () => { [0, 1].forEach(i => { s.mv(Q[i], 196, 94 + i * 58, .3, .1); s.fade(Q[i], 0, .1, .4); s.cls(W[i], 'mbox err', .4); }); [4, 5].forEach((q, i) => { s.via(Q[q], [[196, 195], [344, 186]], .4, .2 + i * .5); s.fade(Q[q], 0, .1, 1 + i * .5); }); s.cls(W[2], 'mbox ok', .5); s.cls(S[1], 'chip ok', 1); s.txt(cnt, 'emails: as fast as always', 1); s.txt(foot, 'trouble stays where it is', 1.1); s.w(1.8); });
    s.step('Ships are built like this. Walls divide the hull, and one hole does not sink the ship. The pattern is called bulkhead.', null, () => { s.pop(W[2]); s.txt(foot, 'bulkhead: walls between the parts'); s.w(.7); });
  }
};

SC.urgent = {
  h: 350, alt: 'A login code goes to the front of the queue instead of waiting behind offers',
  build(s) {
    const lab = s.t(8, 28, '', 'nm', 'start'), x = i => 270 - i * 46, o = [0, 1, 2, 3, 4].map(i => s.item('offer', x(i), 96, 'vio', 42)), code = s.item('code', x(5), 96, 'err', 42), wk = s.box(306, 68, 86, 56, 'worker', '1 per second', 'mbox', { c: 1 }), clk = s.t(200, 168, '', 'huge'), sub = s.t(200, 194, '', 'lb'), foot = s.t(200, 330, '', 'big'), H = s.box(60, 216, 280, 68, null, null, 'chan'), h1 = s.t(200, 244, 'urgent first', 'nm'), h2 = s.t(200, 268, 'then the older one', 'lb'); s.hide([code, H, h1, h2]);
    s.step('Marketing sends an offer to a hundred thousand people. The queue is long.', null, () => { o.forEach((q, i) => s.pop(q, i * .1)); s.txt(sub, '100,000 jobs in the queue', .4); s.w(.9); });
    s.step('Now ravi wants to log in and needs his code. It stands at the end of the line.', null, () => { s.txt(lab, 'first come, first served'); s.show(code, .1); s.pop(code, .3); s.w(.8); });
    s.step('With one message per second, he waits more than a day. His code was valid for five minutes.', null, () => { s.count(clk, 0, 28, 1.2, .1, v => Math.round(v) + ' h'); s.txt(sub, '100,000 seconds', 1); s.shake(code, 1.3); s.txt(foot, 'correct order, useless result', 1.3); s.w(1.8); });
    s.step('The queue should not ask who came first, but who is more important. Only among equals does the older one win.', 'a.Urgent != b.Urgent', () => { s.txt(lab, 'by importance'); s.txt(foot, ''); s.txt(clk, ''); s.txt(sub, ''); s.show([H, h1, h2], .1); s.pop(H, .3); s.w(.8); });
    s.step('A heap with this rule puts the code on top. It is the next job. The offers move on by one second, and nobody notices.', 'a.number < b.number', () => { s.via(code, [[x(5), 146], [x(0), 146], [x(0), 96]], .3, .1); o.forEach((q, i) => s.mv(q, x(i + 1), 96, .4, .6)); s.txt(foot, 'the code waits one second', 1.1); s.pop(code, 1.1); s.w(1.5); });
  }
};

SC.retry = {
  h: 384, alt: 'A worker that sleeps between tries is wasted. A job that goes back into the queue is not',
  build(s) {
    const lab = s.t(8, 28, '', 'nm', 'start'), X = t => 70 + t * 38, y = [80, 136], nm = ['worker', 'job 7'].map((n, i) => s.t(8, y[i] + 5, n, 'nm sm', 'start')); y.forEach(v => s.wire(`M70 ${v}H392`)); [0, 2, 4, 6, 8].forEach(t => s.t(X(t), 172, t + ' s', 'lb'));
    const tr = [0, 1, 3, 7].map(t => s.item('✕', X(t) + 10, y[1], 'err', 20)), sl = [[.5, .5], [1.5, 1.5], [3.5, 3.5]].map(([a, w]) => s.bar(X(a), y[0] - 9, 0, 18, 'hot')), ot = [.6, 1.7, 2.3, 3.6, 4.3, 5, 5.7, 6.4].map(t => s.item('', X(t) + 9, y[0], 'done', 18)), foot = s.t(200, 364, '', 'big'), sub = s.t(200, 214, '', 'mono'), C = Array.from({ length: 12 }, (_, i) => s.tok('', 167.5 + (i % 6) * 13, 261 + (i / 6 | 0) * 14, 'ready', 6)), cl = s.t(200, 312, '', 'lb'); s.hide([...tr, ...ot, ...C]);
    s.step('The provider says: busy, try later. So we try again, with pauses of 1, 2 and 4 seconds. But where does the job wait?', null, () => { tr.forEach((t, i) => { s.show(t, .1 + i * .3, .1); }); s.w(1.4); });
    s.step('If the worker sleeps, it does nothing for seven seconds. When many jobs fail, all workers are asleep and nothing goes out.', null, () => { s.txt(lab, 'the worker sleeps'); sl.forEach((b, i) => s.wd(b, [19, 57, 133][i], .4, .1 + i * .4)); s.txt(foot, '7 seconds asleep', 1.3); s.w(1.6); });
    s.step('Better: the job goes back into the queue and gets a time. The worker is free at once and sends others in the meantime.', ['j.Due = time.Now()', 'q.push(j)'], () => { s.txt(lab, 'the job waits'); s.txt(foot, ''); sl.forEach(b => s.wd(b, 0, .1)); ot.forEach((o, i) => { s.show(o, .3 + i * .12, .1); }); s.txt(sub, 'due = now + pause', .3); s.txt(foot, 'eight others in the same time', 1.3); s.w(1.6); });
    s.step('Some errors never go away. A number that does not exist will not exist in a minute either. Then stop at once.', 'errors.Is(err, ErrNever)', () => { s.fade(tr.slice(1), 0, .2); s.txt(sub, 'no such number → failed'); s.pop(tr[0], .2); s.txt(foot, 'try again only if it can help', .2); s.w(.8); });
    s.step('One more trap. A thousand jobs fail at the same second. Without chance, all come back at the same second, and the provider falls over again.', null, () => { s.txt(sub, 'pause = 1 s for all'); s.txt(foot, ''); C.forEach(c => { s.show(c, .1, .1); s.pop(c, .3); }); s.txt(cl, 'all at once', .3); s.w(.9); });
    s.step('With a random part in the pause, they come back spread over time.', 'rand.N(full/2+1)', () => { C.forEach((c, i) => s.mv(c, 60 + ((i * 7) % 12) * 25.5, null, .5, .1)); s.txt(sub, 'pause = 0.5 to 1 s'); s.txt(cl, 'spread out', .5); s.txt(foot, 'a little chance is good for everyone', .6); s.w(1.1); });
  }
};

SC.twice = {
  h: 362, alt: 'The request ID stops a repeated request, and the job ID stops a repeated message at the provider',
  build(s) {
    const N = [['shop', 'server', 50], ['service', 'bell', 200], ['provider', 'globe', 350]].map(([n, i, x]) => s.node(x, 90, i, n, null, 'pbox', 84, 74)), a1 = s.wire('M94 90H156'), a2 = s.wire('M244 90H306'), i1 = s.t(125, 72, '', 'mono'), i2 = s.t(275, 72, '', 'mono'), phone = s.box(286, 172, 106, 62, 'phone', '0 messages', 'chan', { c: 1 }), seen = s.box(108, 172, 160, 62, 'seen', 'no request yet', 'chan', { c: 1 }), foot = s.t(200, 342, '', 'big'), sub = s.t(200, 286, '', 'mono');
    const go = (a, b, l, c, at) => s.flow([[a, 118], [b, 118]], l, c, .5, at);
    s.step('A message can be doubled in two places: between the shop and us, and between us and the provider.', null, () => { N.forEach((q, i) => s.pop(q, i * .15)); s.w(.8); });
    s.step('The shop sends a request and gets no answer in time. So it sends the request again. It is the same event, so it has the same ID.', 's.seen[r.ID] = true', () => { go(94, 156, 'r9', 'ready', .1); s.txt(seen.s, 'r9', .6); s.pop(seen, .6); go(94, 156, 'r9', 'ready', 1.2); s.w(2.05); });
    s.step('We know r9 already. The answer is “fine”, and nothing else happens.', 'if s.seen[r.ID]', () => { s.cls(seen, 'chan on'); s.pop(seen); go(156, 94, 'ok', 'done', .4); s.txt(foot, 'the first gap is closed', .5); s.w(1.1); });
    s.step('The second gap. We send, the provider delivers, but its answer gets lost. We only see a timeout. Was it sent or not? We cannot know.', null, () => { s.cls(seen, 'chan'); s.txt(foot, ''); go(244, 306, 'r9/sms', 'ready', .1); s.txt(phone.s, '1 message', .7); s.cls(N[2], 'pbox warn', .9); s.txt(sub, 'timeout: sent, or not?', .9); s.w(1.4); });
    s.step('We try again and send the same job ID. A good provider sees that it has done this one and does not deliver it a second time.', null, () => { go(244, 306, 'r9/sms', 'ready', .1); s.cls(N[2], 'pbox ok', .7); go(306, 244, 'ok', 'done', .8); s.txt(sub, 'same ID → known', .7); s.txt(foot, 'still 1 message', 1); s.pop(phone, 1); s.w(1.5); });
    s.step('Some providers cannot do this. Then decide: a login code twice is all right, a missing one is not. For an offer it is the other way round.', null, () => { s.txt(sub, ''); s.txt(foot, 'code: rather twice. Offer: rather never'); s.pop(foot); s.w(.7); });
  }
};

SC.fallback = {
  h: 360, alt: 'When the first provider fails, the second one is used and the first gets a rest',
  build(s) {
    const lab = s.t(8, 28, '', 'nm', 'start'), wk = s.node(52, 150, 'message-square', 'SMS', 'worker', 'mbox', 86, 84), A = s.box(248, 62, 144, 64, 'provider A', 'cheap', 'chip', { c: 1 }), B = s.box(248, 176, 144, 64, 'provider B', 'a bit more expensive', 'chip', { c: 1 }), t = s.t(140, 150, '', 'val'), wa = s.arrow('M98 134L244 98'), wb = s.arrow('M98 166L244 206'), foot = s.t(200, 340, '', 'big'), sub = s.t(200, 286, '', 'mono');
    const snd = (up, l, c, at, d = .4) => s.flow([[98, up ? 134 : 166], [244, up ? 98 : 206]], l, c, d, at);
    s.step('Every provider has a bad day at some time. For login codes, that means: nobody can log in. So there is a second one.', null, () => { s.pop(A); s.pop(B, .2); s.w(.7); });
    s.step('A does not answer. After 2 seconds we give up and send through B. The code arrives a little late.', ['context.WithTimeout', 's.Send(each, j)'], () => { snd(1, '1', 'ready', .1); s.count(t, 0, 2, .9, .5, v => v.toFixed(0) + ' s'); s.cls(A, 'chip err', 1.4); snd(0, '1', 'done', 1.5); s.cls(B, 'chip ok', 1.9); s.txt(foot, 'late, but there', 2); s.w(2.4); });
    s.step('Without more thought, each message would first wait 2 seconds for A. With 10,000 messages, this makes a very long queue.', null, () => { s.txt(sub, '10,000 × 2 s'); s.txt(foot, 'do not ask the sick one again and again', .3); s.shake(A, .3); s.w(.8); });
    s.step('So A gets a rest of one minute. In this time all messages go to B directly.', ['f.rest(i)', 'f.resting(i)'], () => { s.txt(A.s, 'rests until 10:06'); s.cls(A, 'chip', .1); s.fade([A, wa], .45, .2, .1); s.txt(t, ''); s.txt(sub, ''); [2, 3, 4].forEach((n, i) => snd(0, String(n), 'done', .2 + i * .35)); s.txt(foot, 'no waiting', .5); s.w(1.5); });
    s.step('After the minute, one message tries A again. If it works, we are back at the cheap one, without a person doing anything.', null, () => { s.fade([A, wa], 1, .2); s.txt(A.s, 'one more try'); snd(1, '5', 'done', .3); s.cls(A, 'chip ok', .8); s.txt(A.s, 'cheap, works again', .8); s.cls(B, 'chip', .8); s.txt(foot, 'it heals by itself', .9); s.w(1.3); });
    s.step('A wrong number is another matter. It is wrong at B too. So this error is returned at once, and A gets no rest for it.', 'errors.Is(err, ErrNever)', () => { snd(1, '6', 'err', .1); s.txt(sub, 'no such number → stop', .5); s.txt(foot, 'not the fault of A', .5); s.w(1); });
  }
};

DG.bigpicture = { h: 420, alt: 'The 45 minutes of the interview: ask, model, write, extend, close',
  draw(s) {
    s.wire('M40 34V392', 'pipe'); [['0', 'Ask', 'channels, urgent, lost or twice?', 'message-square', ''], ['5', 'Model', 'request, plan, job, sender', 'boxes', ''], ['13', 'Write', 'the plan, the queue, the workers', 'code', ' on'], ['28', 'Extend', 'retries, twice, second provider', 'layers', ''], ['42', 'Close', 'say what you would do next', 'circle-check', '']].forEach(([m, a, b, i, c], k) => { const y = 44 + k * 82; s.tok(m, 40, y, k === 2 ? 'run' : 'ready', 20); s.box(80, y - 30, 312, 60, null, null, 'pbox' + c); s.icon(108, y, i, 24); s.t(136, y - 4, a, 'nm', 'start'); s.t(136, y + 15, b, 'lb', 'start'); });
  } };

DG.model = { h: 240, alt: 'What the caller knows and what the service knows',
  draw(s) {
    [['the caller knows', ['what happened', 'to whom', 'order 42'], 'pbox', 100], ['the service knows', ['the text and the language', 'the wishes of the user', 'providers and errors'], 'pbox on', 300]].forEach(([t, L, c, x]) => { s.t(x, 26, t, 'nm sm'); s.box(x - 94, 40, 188, 106, null, null, c); L.forEach((l, i) => s.t(x, 70 + i * 28, l, 'lb')); }); s.t(200, 182, 'the caller says “order shipped”,', 'nm sm'); s.t(200, 202, 'and never “send an SMS”', 'nm sm'); s.t(200, 226, 'so a new channel changes only one service', 'lb');
  } };

DG.plan = { h: 250, alt: 'Two times for the same moment in two time zones, and what quiet hours mean',
  draw(s) {
    s.t(8, 26, 'the same moment, two people', 'nm sm', 'start'); [['asha, Delhi', '11 pm', 'waits until 8 am', 'hot', 56], ['tom, London', '5:30 pm', 'sent now', 'done', 120]].forEach(([a, b, c, k, y]) => { s.box(8, y - 16, 384, 54, null, null, 'pbox'); s.t(22, y + 16, a, 'nm sm', 'start'); s.item(b, 196, y + 11, k, 76); s.t(378, y + 16, c, 'lb', 'end'); }); s.t(200, 198, 'quiet hours belong to the user,', 'nm sm'); s.t(200, 218, 'not to the server', 'nm sm'); s.t(200, 240, 'winter time in London', 'lb');
  } };

DG.lanes = { h: 238, alt: 'Three places where walls can be built',
  draw(s) {
    [['per channel', 'a slow SMS does not stop email', 'pbox on'], ['per provider', 'A may be down while B works', 'pbox'], ['per urgency', 'offers can never use all workers', 'pbox']].forEach(([a, b, c], i) => { const y = 12 + i * 60; s.box(8, y, 384, 52, null, null, c); s.t(22, y + 23, a, 'nm sm', 'start'); s.t(22, y + 41, b, 'lb', 'start'); s.icon(368, y + 26, 'split', 20); }); s.t(200, 214, 'ask: who may never wait for whom?', 'nm sm');
  } };

DG.urgent = { h: 250, alt: 'A job first waits for its time and then for its turn',
  draw(s) {
    s.box(8, 40, 170, 110, 'waiting', null, 'pbox'); s.t(93, 92, 'ordered by time', 'lb'); s.item('8:00', 56, 124, 'idle', 56); s.item('8:05', 126, 124, 'idle', 56); s.box(222, 40, 170, 110, 'ready', null, 'pbox on'); s.t(307, 92, 'ordered by importance', 'lb'); s.item('code', 268, 124, 'err', 56); s.item('offer', 340, 124, 'vio', 56); s.arrow('M182 96H218', 'ar on'); s.t(200, 26, 'when its time has come', 'lb'); s.t(200, 188, 'two questions, two heaps:', 'nm sm'); s.t(200, 208, '“may it go?” and “who goes first?”', 'nm sm'); s.t(200, 234, 'one heap cannot answer both', 'lb');
  } };

DG.retry = { h: 244, alt: 'Which errors deserve another try',
  draw(s) {
    [['try again', ['timeout', 'busy (429)', 'server error (500)'], 'time helps', 'pbox ok', 100], ['stop at once', ['no such number', 'user has blocked us', 'text is too long'], 'time does not help', 'pbox err', 300]].forEach(([t, L, f, c, x]) => { s.t(x, 26, t, 'nm sm'); s.box(x - 94, 40, 188, 106, null, null, c); L.forEach((l, i) => s.t(x, 70 + i * 28, l, 'lb')); s.t(x, 174, f, 'nm sm'); }); s.t(200, 214, 'the sender knows the difference,', 'nm sm'); s.t(200, 234, 'so it returns ErrNever', 'nm sm');
  } };

DG.twice = { h: 232, alt: 'Which ID protects which gap',
  draw(s) {
    [['shop', 50], ['service', 200], ['provider', 350]].forEach(([n, x]) => s.box(x - 42, 28, 84, 48, n, null, 'pbox', { c: 1 })); s.arrow('M94 52H154', 'ar on'); s.arrow('M244 52H304', 'ar on'); s.item('r9', 124, 104, 'ready', 40); s.item('r9/sms', 274, 104, 'vio', 66); s.t(124, 136, 'request ID', 'nm sm'); s.t(124, 154, 'made by the shop', 'lb'); s.t(274, 136, 'job ID', 'nm sm'); s.t(274, 154, 'request + channel', 'lb'); s.t(200, 192, 'two gaps, two IDs', 'nm sm'); s.t(200, 216, 'both are the same at every try', 'lb');
  } };

DG.fallback = { h: 244, alt: 'The three states of a circuit breaker',
  draw(s) {
    [['works', 'use it', 70, 'pbox ok'], ['rests', 'skip it', 200, 'pbox err'], ['one try', 'ask once', 330, 'pbox warn']].forEach(([a, b, x, c]) => s.box(x - 54, 62, 108, 60, a, b, c, { c: 1 })); s.arrow('M126 92H142'); s.arrow('M256 92H272'); s.arrow('M330 124C310 176 90 176 72 128'); s.arrow('M318 60C300 28 230 28 212 58'); s.t(134, 50, 'fails', 'lb'); s.t(264, 144, 'time is over', 'lb'); s.t(160, 182, 'it works again', 'lb'); s.t(336, 32, 'still broken', 'lb'); s.t(200, 214, 'the name for this is circuit breaker', 'nm sm'); s.t(200, 236, 'real ones wait for several failures first', 'lb');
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
