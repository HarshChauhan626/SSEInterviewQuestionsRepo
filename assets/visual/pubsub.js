{
const GUIDE = {"key":"guide-lld-pub-sub"};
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
  h: 392, alt: 'Orders go into a topic with partitions, and two groups read them at their own speed',
  params: [{ k: 'n', label: 'Partitions', opts: [1, 2, 3], def: 3 }, { k: 'mail', label: 'The mail group is', opts: ['fast', 'slow'], def: 'slow' }],
  build(s) {
    const n = s.p.n, slow = s.p.mail === 'slow', yp = p => 150 + (p - (n - 1) / 2) * 62, K = [...'ABCABCAB'], part = k => 'ABC'.indexOf(k) % n, cnt = Array(n).fill(0), x = i => 116 + i * 33, pub = s.node(42, 150, 'server', 'shop', null, 'pbox', 68, 64), col = { A: 'ready', B: 'vio', C: 'hot' };
    s.t(236, 22, 'topic “orders”', 'nm sm'); for (let p = 0; p < n; p++) { s.box(92, yp(p) - 18, 300, 36, null, null, 'chan'); }
    const M = K.map((k, i) => { const p = part(k), c = cnt[p]++; return { o: s.item(k + (K.slice(0, i + 1).filter(q => q === k).length), 42, 150, col[k], 28), p, c }; }); s.hide(M.map(m => m.o));
    const G = [['invoice', 'run', 1, 288], ['mail', 'done', slow ? 3 : 1, 344]].map(([t, c, d, y], g) => ({ t: s.t(8, y + 5, t, 'nm sm', 'start'), d, v: s.t(392, y + 5, '0 of 8', 'mono', 'end'), b: s.bar(92, y - 9, 0, 18, c, 210), ar: Array.from({ length: n }, (_, p) => s.tok('', x(0), yp(p) + (g ? 25 : -25), c, 5)) })), foot = s.t(200, 384, '', 'nm sm'); G.forEach(g => s.hide(g.ar)); s.t(8, 254, 'read by', 'lb', 'start');
    s.step(`Orders of three customers: A, B and C. The topic has ${n} partition${n > 1 ? 's' : ''}.`, null, () => { s.pop(pub); s.w(.6); });
    s.step('Each message goes to the end of one partition. The key, here the customer, decides which one. So A1 is always before A2.', null, () => { M.forEach((m, i) => { s.fade(m.o, 1, .1, i * .3); s.mv(m.o, x(m.c), yp(m.p), .4, i * .3 + .05); }); s.w(2.9); });
    const read = (g, k, each, at0) => { const G0 = G[g]; const left = cnt.map(c => c), done = Array(n).fill(0); let tot = G0.tot || 0, t = at0; for (let r = 0; r < k; r++) { let any = 0; for (let p = 0; p < n; p++) { const i = (G0.pos = G0.pos || Array(n).fill(0))[p]; if (i < left[p]) { any = 1; G0.pos[p]++; tot++; s.fade(G0.ar[p], 1, .1, t); s.mv(G0.ar[p], x(i), null, .2, t); } } if (!any) break; s.wd(G0.b, tot / 8 * 210, .2, t + .2); s.txt(G0.v, `${tot} of 8`, t + .3); t += each; } G0.tot = tot; return t; };
    s.step(`Two groups read. Each has its own position. One reader per partition works at the same time${n === 1 ? ', so with one partition only one reader works' : ''}.`, null, () => { const a = read(0, 8 / n + 1 | 0, .45, .1); if (slow) read(1, Math.ceil((a - .1) / 1.35), 1.35, .1); else read(1, 9, .45, .15); s.w(a + .3); });
    s.step(slow ? 'invoice is finished, mail is behind. That is no problem: the messages stay where they are until it catches up.' : 'Both groups are finished. Reading has removed nothing, so a third group could start from the beginning.', null, () => { let e = .5; if (slow) e = read(1, 9, .5, .1); s.txt(foot, `${n} partition${n > 1 ? 's' : ''}: at most ${n} at the same time per group`, e); s.pop(foot, e); s.w(e + .4); });
  }
};

SC.model = {
  h: 352, alt: 'A queue forgets a message after reading, a log keeps it and each group remembers its position',
  build(s) {
    const lab = s.t(8, 28, '', 'nm', 'start'), x = i => 60 + i * 56, y = 100; s.slots(x(0), y, 6, 56, 50, 40); const o = [0, 1, 2, 3, 4].map(i => s.item(i, x(i), y, 'ready', 40)), A = s.item('invoice', x(0), 176, 'run', 66), B = s.item('mail', x(0), 214, 'done', 50), C = s.item('stats', x(0), 252, 'vio', 56), nw = s.item(5, x(5), y, 'ready', 40), foot = s.t(200, 332, '', 'big'), up = [A, B, C].map((q, i) => s.wire(`M${x(0)} ${162 + i * 38}V124`, 'dash')); s.hide([C, nw, ...up]); s.t(200, 64, 'topic', 'lb');
    s.step('Two services want the same messages: invoice and mail. Where does the broker keep what each one has seen?', null, () => { o.forEach((q, i) => s.pop(q, i * .08)); s.w(.8); });
    s.step('A queue removes a message when it is read. Now mail will never see number 0. Every service would need a copy of the queue.', null, () => { s.txt(lab, 'as a queue'); s.mv(o[0], x(0), 142, .4, .2); s.fade(o[0], 0, .2, .7); s.shake(B, .9); s.txt(foot, 'read once, then gone', .9); s.w(1.3); });
    s.step('A log removes nothing. New messages go to the end, and each group only has a number: read up to here.', 'messages []Message', () => { s.txt(lab, 'as a log'); s.txt(foot, ''); s.mv(o[0], x(0), y, .1, .1); s.fade(o[0], 1, .2, .2); s.mv(A, x(3), 176, .7, .4); s.mv(B, x(1), 214, .7, .4); s.txt(foot, 'invoice: 3, mail: 1', 1); s.w(1.4); });
    s.step('Publishing is only “write at the end”. It does not matter how many groups there are or how fast they are.', null, () => { s.fade(nw, 1, .2, .2); s.pop(nw, .3); s.mv(A, x(4), 176, .4, .6); s.txt(foot, 'invoice: 4, mail: 1', .7); s.w(1.1); });
    s.step('Next week a new service comes. It starts at 0 and reads the whole past. With a queue, that would be impossible.', 'Offset    int64', () => { s.fade(C, 1, .2); s.pop(C, .2); s.mv(C, x(2), 252, 1, .5); s.txt(foot, 'one more number, nothing else', .6); s.w(1.6); });
  }
};

SC.wait = {
  h: 356, alt: 'Waiting readers are woken when a channel is closed',
  build(s) {
    const lab = s.t(8, 28, '', 'nm', 'start'), R = ['reader 1', 'reader 2', 'reader 3'].map((n, i) => s.box(8 + i * 131, 196, 122, 60, n, 'at offset 3', 'mbox', { c: 1 })), x = i => 74 + i * 52; s.slots(x(0), 80, 4, 52, 46, 38); const o = [0, 1, 2].map(i => s.item(i, x(i), 80, 'ready', 38)), nw = s.item(3, x(3), 80, 'run', 38), ch = s.box(286, 58, 106, 44, 'news', 'open', 'chan', { c: 1 }), foot = s.t(200, 336, '', 'big'), W = [69, 200, 331].map(q => s.arrow(`M${q} 194L${312 + (q - 200) / 6} 106`, 'ar')), cnt = s.t(200, 290, '', 'mono'); s.hide([nw, ch, ...W]);
    s.step('Three readers have read everything. Message 3 does not exist yet. What do they do in the meantime?', null, () => { R.forEach((q, i) => s.pop(q, i * .15)); s.w(.8); });
    s.step('Ask again and again? With a short pause, the processor is busy with nothing. With a long one, messages arrive late.', null, () => { s.txt(lab, 'ask again and again'); s.count(cnt, 0, 3000, 1.2, .2, v => `asked ${Math.round(v)} times`); s.cls(R, 'mbox warn', .4); s.txt(foot, 'busy or late, never good', 1); s.w(1.6); });
    s.step('Better: all of them wait for the same channel. It is empty, and nothing will ever be sent through it.', 'case <-news:', () => { s.txt(lab, 'wait for a signal'); s.txt(cnt, ''); s.cls(R, 'mbox'); s.txt(foot, 'they sleep and cost nothing', .5); s.show(ch, .1); s.show(W, .3); R.forEach(q => s.txt(q.s, 'sleeps', .4)); s.w(1); });
    s.step('A message arrives, and the channel is closed. In Go, a closed channel wakes everybody who waits for it, at once.', 'close(l.news)', () => { s.show(nw, .1); s.pop(nw, .2); s.txt(ch.s, 'closed', .5); s.cls(ch, 'chan on', .5); R.forEach((q, i) => { s.cls(q, 'mbox ok', .7); s.txt(q.s, 'awake', .7); }); s.txt(foot, 'one close, three awake', .7); s.w(1.2); });
    s.step('For the next time, a new channel is made. Both happen under the lock. So nobody can fall asleep between “nothing there” and “wake up”.', ['l.news = make(chan struct{})', 'news := l.news'], () => { s.txt(ch.s, 'open, new'); s.cls(ch, 'chan'); s.pop(ch); R.forEach(q => { s.cls(q, 'mbox', .2); s.txt(q.s, 'at offset 4', .2); }); s.txt(foot, 'no signal is ever missed', .2); s.w(.8); });
  }
};

SC.slow = {
  h: 368, alt: 'With a channel per subscriber a slow one loses messages or stops everyone, with a log it only falls behind',
  build(s) {
    const lab = s.t(8, 28, '', 'nm', 'start'), pb = s.node(46, 120, 'server', 'shop', null, 'pbox', 72, 64), Y = [78, 162], S = ['fast', 'slow'].map((n, i) => s.box(312, Y[i] - 24, 80, 48, n, null, 'mbox', { c: 1 })), sl = Y.map(y => s.slots(156, y, 3, 44, 38, 34)), q = [0, 1, 2].map(i => s.item(i, 244 - i * 44, Y[1], 'ready', 32)), f = s.item(3, 156, Y[0], 'ready', 32), v = s.item(3, 100, Y[1], 'err', 32), log = [0, 1, 2, 3, 4, 5].map(i => s.item(i, 116 + i * 34, 120, 'ready', 28)), P = [s.item('fast', 286, 78, 'run', 44), s.item('slow', 150, 162, 'hot', 44)], foot = s.t(200, 348, '', 'big'), sub = s.t(200, 236, '', 'mono'); s.hide([...q, f, v, ...log, ...P]);
    s.step('The first idea of most people: each subscriber gets a channel, and the broker sends every message into all of them.', null, () => { s.txt(lab, 'a channel each'); S.forEach((o, i) => s.pop(o, i * .2)); s.w(.8); });
    s.step('One subscriber is slow. Its channel is full. Now the broker has only two choices, and both are bad.', null, () => { q.forEach((o, i) => { s.show(o, i * .2, .15); }); s.cls(S[1], 'mbox warn', .6); s.txt(sub, 'channel full: 3 of 3', .7); s.w(1.1); });
    s.step('Wait for the slow one: then the fast one waits too. Do not wait: then the slow one loses message 3 for ever.', null, () => { s.show(v, .1); s.shake(v, .3); s.show(f, .2); s.fade(v, 0, .3, 1); s.txt(foot, 'stop everyone, or lose something', .6); s.w(1.4); });
    s.step('With a log, nobody sends anything to anybody. Each group fetches from its own position.', null, () => { s.txt(lab, 'a log'); s.txt(sub, ''); s.txt(foot, ''); s.fade([...q, f, ...sl.flat()], 0, .2); s.fade([S[0], S[1]], 0, .2); s.show(log, .2); s.show(P, .5); s.pop(P, .6); s.w(1.1); });
    s.step('The slow group falls behind and loses nothing. Its distance to the end is called lag. Watch this number: if it grows all the time, you need more readers.', null, () => { s.mv(P[1], 184, 162, .8, .2); s.txt(sub, 'lag: fast 0, slow 3', .3); s.txt(foot, 'slow is allowed, unnoticed is not', .6); s.w(1.2); });
  }
};

SC.order = {
  h: 372, alt: 'Three workers on one list mix up the order of an order. With partitions by key each customer stays in order',
  build(s) {
    const lab = s.t(8, 28, '', 'nm', 'start'), M = [['A1', 'ready', 'pay'], ['B1', 'vio', 'pay'], ['A2', 'ready', 'cancel'], ['B2', 'vio', 'cancel']], y = [92, 158], X = i => 60 + i * 52, o = M.map(([k, c], i) => s.item(k, X(i), 125, c, 38)), W = [0, 1].map(i => s.box(262, y[i] - 26, 130, 52, 'worker ' + (i + 1), 'free', 'mbox', { c: 1 })), ln = y.map(v => s.box(12, v - 22, 232, 44, null, null, 'chan')), res = s.t(200, 234, '', 'mono'), res2 = s.t(200, 262, '', 'mono'), foot = s.t(200, 352, '', 'big'); s.hide(ln);
    s.step('Customer A pays an order and then cancels it. Customer B does the same. A1 must be handled before A2, and B1 before B2.', null, () => { s.txt(lab, 'one list, two workers'); o.forEach((q, i) => s.pop(q, i * .1)); s.txt(res, '1 = pay, 2 = cancel'); s.w(.8); });
    s.step('Both workers take from the same list. Worker 1 gets A1, and it is slow today. Worker 2 is fast and takes B1 and then A2.', null, () => { s.txt(W[0].s, 'A1 …', .3); s.cls(W[0], 'mbox warn', .3); s.fade(o[0], .3, .2, .3); s.txt(W[1].s, 'B1', .5); s.fade(o[1], .3, .2, .5); s.txt(W[1].s, 'A2', 1.2); s.fade(o[2], .3, .2, 1.2); s.w(1.6); });
    s.step('A2 is finished before A1. The order is cancelled first and paid afterwards. The customer pays for nothing.', null, () => { s.txt(res, 'A: cancel, then pay'); s.cls(W, 'mbox err', .2); s.shake(o[2], .3); s.txt(foot, 'wrong order', .3); s.pop(foot, .3); s.w(.9); });
    s.step('So split the topic into partitions. The key decides where a message goes: all of A here, all of B there.', '% uint32(len(t.logs))', () => { s.txt(lab, 'a partition per key'); s.txt(res, 'hash(A) % 2 = 0'); s.txt(res2, 'hash(B) % 2 = 1'); s.txt(foot, ''); s.cls(W, 'mbox'); W.forEach(w => s.txt(w.s, 'free')); s.fade(o, 1, .15); s.show(ln, .1); [[0, 0, 0], [1, 1, 0], [2, 0, 1], [3, 1, 1]].forEach(([i, p, c]) => s.mv(o[i], 46 + c * 52, y[p], .5, .3 + i * .15)); s.w(1.4); });
    s.step('Each partition has exactly one worker. The two work at the same time, but A2 can never overtake A1.', 'logs []*Log', () => { [0, 1].forEach(p => { s.cls(W[p], 'mbox ok', .2); s.txt(W[p].s, 'AB'[p] + '1', .2); s.fade(o[p], .3, .2, .2); s.txt(W[p].s, 'AB'[p] + '2', 1); s.fade(o[p + 2], .3, .2, 1); }); s.txt(res, 'A: pay, then cancel', 1); s.txt(res2, 'B: pay, then cancel', 1); s.txt(foot, 'fast, and in order where it matters', 1.1); s.w(1.5); });
  }
};

SC.commit = {
  h: 352, alt: 'Committing before the work can lose a message, committing after it can repeat one',
  build(s) {
    const lab = s.t(8, 28, '', 'nm', 'start'), x = i => 60 + i * 56, o = [0, 1, 2, 3, 4].map(i => s.item(i, x(i), 82, 'ready', 40)), pos = s.item('position', x(2), 126, 'run', 76), wk = s.box(110, 170, 180, 64, 'worker', 'mails the invoice', 'mbox', { c: 1 }), bang = s.icon(268, 190, 'zap', 24), did = s.t(200, 268, '', 'mono'), foot = s.t(200, 332, '', 'big'); s.hide(bang);
    s.step('Next is message 2. There are two things to do: the work, and moving the position on. A crash can come between the two.', null, () => { s.pop(o[2]); s.pop(pos, .3); s.w(.7); });
    s.step('First the position, then the work. The crash comes in the middle. After the restart, the worker goes on with number 3.', null, () => { s.txt(lab, 'commit first'); s.mv(pos, x(3), 126, .4, .2); s.fade(bang, 1, .1, .8); s.cls(wk, 'mbox err', .8); s.txt(wk.s, 'crash', .8); s.w(1.2); });
    s.step('Nobody will ever send invoice 2, and nobody notices. This is called “at most once”.', null, () => { s.fade(bang, 0, .1); s.cls(wk, 'mbox'); s.txt(wk.s, 'goes on with 3'); s.cls(o[2], 'err', .3); s.shake(o[2], .3); s.txt(did, 'sent: 0 1 3 4', .4); s.txt(foot, 'one message is lost', .4); s.w(.9); });
    s.step('First the work, then the position. Now the crash comes after the mail was sent, but before the position moved.', 'g.Seek(p, m.Offset+1)', () => { s.txt(lab, 'commit last'); s.cls(o[2], 'ready'); s.mv(pos, x(2), 126, .2); s.txt(did, 'sent: 0 1 2', .5); s.txt(foot, ''); s.txt(wk.s, 'mails the invoice'); s.fade(bang, 1, .1, .9); s.cls(wk, 'mbox err', .9); s.txt(wk.s, 'crash', .9); s.w(1.3); });
    s.step('The worker starts at 2 again. Invoice 2 goes out twice. That is annoying, but nothing is lost: “at least once”.', null, () => { s.fade(bang, 0, .1); s.cls(wk, 'mbox ok'); s.txt(wk.s, 'again: 2'); s.pop(o[2], .2); s.txt(did, 'sent: 0 1 2 2 3 4', .4); s.mv(pos, x(4), 126, .6, .5); s.txt(foot, 'twice is better than never', .5); s.w(1.3); });
    s.step('So make the second time harmless. The worker writes down which numbers it has done, or it does something that can be repeated.', null, () => { s.txt(wk.s, '2 is done, skip'); s.pop(wk); s.txt(did, 'sent: 0 1 2 3 4'); s.txt(foot, 'at least once + harmless = once'); s.pop(foot, .2); s.w(.8); });
  }
};

SC.retry = {
  h: 352, alt: 'A message that always fails would stop the partition. After three tries it goes to a side topic',
  build(s) {
    const x = i => 44 + i * 50, o = ['0', '1', 'bad', '3', '4'].map((t, i) => s.item(t, x(i), 84, i === 2 ? 'hot' : 'ready', 40)), wk = s.box(272, 54, 120, 60, 'worker', 'free', 'mbox', { c: 1 }), dl = s.box(212, 176, 180, 66, 'orders.dead', 'someone will look at it', 'chan', { c: 1 }), T = [0, 1, 2].map(i => s.item(['try 1', 'try 2', 'try 3'][i], 50 + i * 62, 208, 'err', 54)), tm = s.t(112, 248, '', 'mono'), foot = s.t(200, 332, '', 'big'), pos = s.wire(`M${x(2)} 128V112`, 'on'); s.hide([...T, dl]);
    s.step('Message 2 cannot be handled. Perhaps the bank is down for a moment, or the message itself is broken. The worker cannot know.', null, () => { s.txt(wk.s, 'handles 2'); s.pop(o[2]); s.shake(o[2], .4); s.w(.8); });
    s.step('Skip it at once? Then a short problem loses an order. Try for ever? Then 3 and 4 never get their turn.', null, () => { s.cls([o[3], o[4]], 'idle', .3); s.txt(foot, 'one bad message can stop a partition', .4); s.w(.9); });
    s.step('So try a few times, with longer pauses: 100, then 200 milliseconds. A short problem is over by then.', ['time.After(wait)', 'wait *= 2'], () => { s.txt(foot, ''); T.forEach((t, i) => { const at = [.1, .8, 1.9][i]; s.fade(t, 1, .1, at); s.pop(t, at); s.shake(o[2], at + .1); }); s.txt(tm, 'pause 100 ms', .3); s.txt(tm, 'pause 200 ms', 1); s.txt(tm, '', 1.9); s.w(2.4); });
    s.step('Still broken after three tries. Then it goes into a side topic, the dead letters. Nothing is lost, and the way is free.', 'g.Dead.Publish', () => { s.show(dl, .1); s.mv(o[2], 302, 262, .6, .4); s.cls(o[2], 'err', .9); s.txt(foot, 'put aside, not thrown away', .8); s.w(1.2); });
    s.step('Messages 3 and 4 go on as normal. An alarm tells a person that something is waiting in the side topic.', 'return true // put aside', () => { s.fade(T, 0, .2); s.cls([o[3], o[4]], 'ready'); s.txt(wk.s, 'handles 3', .2); s.cls(wk, 'mbox ok', .2); s.fade(o[3], .3, .2, .5); s.txt(wk.s, 'handles 4', .8); s.fade(o[4], .3, .2, 1.1); s.w(1.5); });
  }
};

SC.trim = {
  h: 336, alt: 'Old messages are deleted after a time, whether they were read or not',
  build(s) {
    const x = i => 40 + i * 53, o = [0, 1, 2, 3, 4, 5, 6].map(i => s.item(i, x(i), 92, 'ready', 40)), nw = s.item(7, x(6), 92, 'ready', 40), A = s.item('fast', x(6), 140, 'run', 46), B = s.item('slow', x(1), 140, 'hot', 46), day = ['mon', 'mon', 'tue', 'wed', 'wed', 'thu', 'fri'].map((d, i) => s.t(x(i), 58, d, 'lb')), first = s.t(8, 200, 'first = 0', 'mono', 'start'), foot = s.t(200, 316, '', 'big'), cut = s.wire(`M${x(2) + 26} 44V170`, 'bad'), sub = s.t(200, 244, '', 'mono'); s.hide([nw, cut]);
    s.step('If nothing is ever removed, the memory fills up. But who decides what may go?', null, () => { o.forEach((q, i) => s.pop(q, i * .06)); s.w(.8); });
    s.step('Wait until all groups have read it? Then one forgotten group keeps everything for ever.', null, () => { s.pop(B); s.cls(B, 'err', .3); s.txt(foot, 'one sleeper blocks the cleaning', .3); s.w(.8); });
    s.step('Simpler: a time limit. Whatever is older than the limit goes, read or not. This is a promise that everybody knows.', 'At.Before(t)', () => { s.cls(B, 'hot'); s.fade(cut, 1, .2, .1); s.fade([o[0], o[1], o[2], ...day.slice(0, 3)], 0, .3, .6); s.txt(foot, 'keep two days', .4); s.w(1.1); });
    s.step('The numbers stay as they were. Message 3 is still number 3, only the list now starts there. So all positions remain correct.', ['l.first += int64(n)', 'l.messages[n:]'], () => { s.fade(cut, 0, .2); s.txt(first, 'first = 3', .2); s.pop(first, .2); s.txt(sub, 'place in the list = offset - first', .3); s.txt(foot, 'numbers never change', .3); s.w(.9); });
    s.step('The slow group wanted number 1, which is gone. It goes on with the oldest one that is left. It has missed two messages, and that deserves an alarm.', null, () => { s.mv(B, x(3), 140, .6, .2); s.txt(sub, 'wanted 1, continues at 3', .3); s.txt(foot, 'so watch the lag', .7); s.w(1.2); });
  }
};

DG.bigpicture = { h: 420, alt: 'The 45 minutes of the interview: ask, model, write, extend, close',
  draw(s) {
    s.wire('M40 34V392', 'pipe'); [['0', 'Ask', 'lost or twice? order? replay?', 'message-square', ''], ['6', 'Model', 'topic as a log, group with a position', 'boxes', ''], ['14', 'Write', 'publish, wait, read, commit', 'code', ' on'], ['28', 'Extend', 'partitions, retries, old messages', 'layers', ''], ['42', 'Close', 'say what you would do next', 'circle-check', '']].forEach(([m, a, b, i, c], k) => { const y = 44 + k * 82; s.tok(m, 40, y, k === 2 ? 'run' : 'ready', 20); s.box(80, y - 30, 312, 60, null, null, 'pbox' + c); s.icon(108, y, i, 24); s.t(136, y - 4, a, 'nm', 'start'); s.t(136, y + 15, b, 'lb', 'start'); });
  } };

DG.model = { h: 252, alt: 'Topic, partition, group and position in one picture',
  draw(s) {
    s.box(130, 26, 262, 136, 'topic “orders”', null, 'pbox'); [0, 1].forEach(p => { const y = 84 + p * 46; s.t(142, y + 5, 'part ' + p, 'lb', 'start'); [0, 1, 2, 3].forEach(i => s.item(i, 206 + i * 44, y, 'ready', 34)); }); s.box(8, 66, 92, 56, 'publisher', null, 'chip', { c: 1 }); s.arrow('M102 94H126', 'ar on'); [['invoice', 'part 0: 3   part 1: 2', 'run', 192], ['mail', 'part 0: 1   part 1: 1', 'done', 222]].forEach(([a, b, c, y]) => { s.item(a, 70, y, c, 72); s.t(130, y + 5, b, 'mono', 'start'); }); s.t(300, 207, 'two groups,', 'lb', 'start'); s.t(300, 225, 'four numbers', 'lb', 'start');
  } };

DG.wait = { h: 238, alt: 'Three ways to wait for something new',
  draw(s) {
    [['ask again and again', 'busy, or late', 'circle-x', 'pbox err'], ['sync.Cond', 'wakes all, but cannot be cancelled', 'bell', 'pbox'], ['close a channel', 'wakes all, works with select', 'circle-check', 'pbox ok']].forEach(([a, b, i, c], k) => { const y = 12 + k * 62; s.box(8, y, 384, 54, null, null, c); s.icon(36, y + 27, i, 24); s.t(66, y + 24, a, 'nm sm', 'start'); s.t(66, y + 42, b, 'lb', 'start'); }); s.t(200, 222, 'select also listens to “please stop”', 'nm sm');
  } };

DG.slow = { h: 246, alt: 'Pushing messages against letting readers fetch them',
  draw(s) {
    [['push', ['the broker sends', 'at its own speed', 'must know every reader', 'needs a buffer for each'], 'pbox', 100], ['pull', ['the reader fetches', 'at its own speed', 'the broker knows nobody', 'one list for all'], 'pbox on', 300]].forEach(([t, L, c, x]) => { s.t(x, 26, t, 'nm sm'); s.box(x - 94, 40, 188, 128, null, null, c); L.forEach((l, i) => s.t(x, 68 + i * 26, l, 'lb')); }); s.t(200, 200, 'push: a phone call. Pull: a letter box', 'nm sm'); s.t(200, 224, 'Kafka readers pull. Many simple brokers push', 'lb');
  } };

DG.order = { h: 240, alt: 'Partitions limit how many workers can help',
  draw(s) {
    [['1 partition, 3 workers', [1, 0, 0]], ['3 partitions, 3 workers', [1, 1, 1]], ['3 partitions, 5 workers', [1, 1, 1, 0, 0]]].forEach(([t, L], i) => { const y = 34 + i * 54; s.t(8, y + 5, t, 'nm sm', 'start'); L.forEach((v, k) => s.tok(v ? 'w' : '–', 216 + k * 40, y, v ? 'done' : 'idle', 15)); }); s.t(200, 186, 'more workers than partitions do not help', 'nm sm'); s.t(200, 208, 'green works, grey has nothing to do', 'lb'); s.t(200, 230, 'so choose the number with room to grow', 'lb');
  } };

DG.commit = { h: 238, alt: 'At most once, at least once and effectively once',
  draw(s) {
    [['at most once', 'commit, then work', 'may be lost', 'pbox', 'a counter for a chart'], ['at least once', 'work, then commit', 'may come twice', 'pbox on', 'nearly everything'], ['once, in effect', 'at least once + skip known ones', 'neither', 'pbox ok', 'money']].forEach(([a, b, c, k, u], i) => { const y = 10 + i * 64; s.box(8, y, 384, 56, null, null, k); s.t(20, y + 24, a, 'nm sm', 'start'); s.t(20, y + 43, b, 'lb', 'start'); s.t(380, y + 24, c, 'nm sm', 'end'); s.t(380, y + 43, u, 'lb', 'end'); }); s.t(200, 224, 'there is no “exactly once” for free', 'nm sm');
  } };

DG.retry = { h: 232, alt: 'Two kinds of failure and what helps against each',
  draw(s) {
    [['a short problem', ['bank is down', 'network hiccup', 'too many requests'], 'try again, with pauses', 'pbox', 100], ['a broken message', ['cannot be read', 'order does not exist', 'bug in the code'], 'put aside, tell a person', 'pbox warn', 300]].forEach(([t, L, f, c, x]) => { s.t(x, 26, t, 'nm sm'); s.box(x - 94, 40, 188, 102, null, null, c); L.forEach((l, i) => s.t(x, 68 + i * 26, l, 'lb')); s.t(x, 170, f, 'nm sm'); }); s.t(200, 210, 'you cannot always tell, so do both', 'nm sm');
  } };

DG.trim = { h: 226, alt: 'Offset and place in the list after deleting old messages',
  draw(s) {
    const x = i => 60 + i * 56; s.t(8, 26, 'offset, for ever', 'nm sm', 'start'); [0, 1, 2, 3, 4, 5].forEach(i => s.item(i, x(i), 58, i < 3 ? 'idle' : 'ready', 40)); s.t(x(1), 94, 'deleted', 'lb'); s.t(8, 130, 'place in the list, changes', 'nm sm', 'start'); [0, 1, 2].forEach(i => { s.item(i, x(i + 3), 160, 'run', 40); s.wire(`M${x(i + 3)} 74V144`, 'dash'); }); s.t(x(1), 165, 'offset - 3', 'mono'); s.t(200, 210, 'readers know offsets, only the log knows places', 'nm sm');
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
