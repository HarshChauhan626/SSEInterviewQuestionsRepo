{
const GUIDE = {"key":"guide-ai-visual-guide"};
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
    const st = size + gap, at = (r, c) => [x + c * st + size / 2, y + r * st + size / 2], cells = [], lab = [];
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
      const [px, py] = at(r, c), b = new Obj(this, this.back, px, py, 'sl solid'); mk('rect', { x: -size / 2, y: -size / 2, width: size, height: size, rx: 5 }, b.g);
      const f = new Obj(this, this.mid, px, py, 'hc'); f.ct[0].c = cls; mk('rect', { x: -size / 2, y: -size / 2, width: size, height: size, rx: 5 }, f.g); f.v.o = 0; cells.push(f);
      if (num) lab.push(this.t(px, py + 4.5, '', 'cellnum'));
    }
    const g = { at, cells, w: C * st - gap, h: R * st - gap, cell: (r, c) => cells[r * C + c],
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
/* ---------- shared ---------- */
const softm = (L, t = 1) => { const e = L.map(v => Math.exp(v / t)), k = e.reduce((a, b) => a + b); return e.map(v => v / k); };
const pct = v => Math.round(v) + '%';
/* empty cells of a grid, so a grid can appear later */
const gridOf = (s, ...a) => { const n = s.objs.length, g = s.grid(...a); g.bg = s.objs.slice(n).filter(o => o.base === 'sl solid'); return g; };

/* wires lie under boxes by default; over() lifts one above them */
const over = (s, w) => { s.mid.append(w.g); return w; };

/* ---------- hero: the loop that writes text ---------- */
SC.generate = {
  h: 392, alt: 'A language model writing a sentence one word at a time',
  params: [{ k: 't', label: 'Temperature', opts: [0.2, 1, 2], def: 1 }],
  build(s) {
    const T = s.p.t, start = ['the', 'robot', 'opened', 'the'], R = [
      { w: ['door', 'box', 'letter', 'fridge', 'moon'], L: [3.2, 2.8, 2, 1.2, 0] },
      { w: ['and', 'slowly', 'with', 'to', 'because'], L: [3, 2, 1.7, 1.2, .4] },
      { w: ['found', 'saw', 'heard', 'lost', 'ate'], L: [2.8, 2.5, 1.5, .8, .2] },
      { w: ['nothing', 'snow', 'music', 'cats', 'time'], L: [2.6, 2.3, 1.6, .9, .4] }], pick = T < .5 ? [0, 0, 0, 0] : T < 1.5 ? [1, 0, 1, 1] : [4, 0, 4, 3];
    const all = [...start, ...R.map((r, i) => r.w[pick[i]])], words = s.words(all, 200, 24, { gap: 6, cls: 'ready' }), made = words.slice(4); s.hide(made);
    const wd = 72, lx = i => 44 + i * 78, names = ['numbers', 'layer 1', 'layer 2', '…', 'layer 32'], B = names.map((n, i) => s.box(lx(i) - wd / 2, 92, wd, 42, n, null, i ? 'mbox' : 'chan', { c: 1 }));
    [0, 1, 2, 3].forEach(i => s.wire(`M${lx(i) + 36} 113H${lx(i + 1) - 36}`)); s.wire('M200 76V84'); s.wire('M16 330H384');
    const bx = i => 56 + i * 72, bars = [0, 1, 2, 3, 4].map(i => s.col(bx(i), 330, 44, 0, 'ready')), val = bars.map((_, i) => s.t(bx(i), 320, '', 'mono')), lab = bars.map((_, i) => s.t(bx(i), 350, '', 'nm sm')), foot = s.t(200, 384, 'odds for the next word', 'lb');
    let old = [0, 0, 0, 0, 0];
    const round = (r, at, slow = 1) => {
      const { w, L } = R[r], p = softm(L, T), run = s.tok('', lx(0), 113, 'run', 9); s.hide(run); s.fade(run, 1, .1, at); [1, 2, 3, 4].forEach(i => { s.mv(run, lx(i), 113, .16 * slow, at + .1 + (i - 1) * .18 * slow); });
      B.forEach((b, i) => { s.cls(b, (i ? 'mbox' : 'chan') + ' on', at + i * .18 * slow); s.cls(b, i ? 'mbox' : 'chan', at + i * .18 * slow + .3); }); s.fade(run, 0, .1, at + .8 * slow);
      const b = at + .85 * slow; w.forEach((n, i) => s.txt(lab[i], n, b)); p.forEach((q, i) => { s.cls(bars[i], 'ready', b); s.ht(bars[i], q * 135, .45, b); s.mv(val[i], null, 320 - q * 135, .45, b); s.count(val[i], old[i] * 100, q * 100, .45, b, pct); }); old = p;
      const c = b + .6 * slow, k = pick[r]; s.cls(bars[k], 'run', c); s.pop(lab[k], c); const m = made[r]; m.v.x = bx(k); m.v.y = 345; s.fade(m, 1, .1, c + .2); s.mv(m, m.cx, m.cy, .6, c + .2); s.cls(m, 'val', c + .1); return c + .9;
    };
    s.step('A language model does one job: look at the text so far and give every possible next word a chance.', 'scores = model', () => { words.slice(0, 4).forEach((o, i) => s.pop(o, i * .12)); B.forEach((b, i) => s.pop(b, .6 + i * .1, 1.05)); s.w(1.4); });
    s.step('The words become numbers and pass through every layer. Out come the odds, and one word is drawn. It joins the text.', 'random.choices', () => { s.w(round(0, .1, 1.5)); });
    s.step('Now everything runs again with the longer text. A long answer is this same loop, hundreds of times.', 'tokens = tokens +', () => { let t = 0; for (const r of [1, 2, 3]) t = round(r, t + .1); s.w(t); });
    s.step(T < .5 ? 'Low temperature: the top word nearly always wins. Safe and a bit dull. Try 2 and see what happens.' : T < 1.5 ? 'Temperature 1 uses the odds as they are. Try 0.2 for a careful writer, or 2 for a wild one.' : 'High temperature gives unlikely words a real chance. Creative, but it can slide into nonsense.', 'softmax', () => { made.forEach((o, i) => s.pop(o, i * .12)); s.w(.8); });
  }
};

/* ---------- part 1: how a model learns ---------- */
SC.network = {
  h: 318, alt: 'Numbers flowing through three layers of a small neural network',
  build(s) {
    const X = [70, 200, 330], Y = [[90, 150, 210], [62, 115, 168, 221], [115, 185]], wires = [[], []];
    for (const l of [0, 1]) Y[l].forEach(a => Y[l + 1].forEach(b => wires[l].push(s.wire(`M${X[l] + 17} ${a}L${X[l + 1] - 17} ${b}`))));
    const L = Y.map((ys, l) => ys.map(y => s.tok('', X[l], y, 'idle', 17)));['input', 'hidden', 'output'].forEach((t, i) => s.t(X[i], 30, t, 'nm'));
    ['cat', 'dog'].forEach((t, i) => s.t(356, Y[2][i] + 5, t, 'nm', 'start')); const foot = s.t(200, 294, '', 'big');
    s.step('A network is layers of simple units. Each line is a weight: a number that says how much one unit influences the next.', 'W1 = [[', () => { wires.forEach((w, i) => w.forEach((k, j) => { s.cls(k, 'ready', i * .5 + j * .03); s.cls(k, '', i * .5 + .6 + j * .03); })); s.w(1.6); });
    s.step('The input is just numbers, for example the brightness of three pixels.', 'x = [', () => { ['.8', '.1', '.6'].forEach((v, i) => { s.txt(L[0][i], v, i * .2); s.cls(L[0][i], 'ready', i * .2); s.pop(L[0][i], i * .2); }); s.w(.9); });
    s.step('Each hidden unit multiplies every input by its weight, adds it all up, and turns negative results into 0.', ['total = sum', 'max(0'], () => { wires[0].forEach((k, j) => s.cls(k, 'on', j * .05)); ['.7', '0', '.9', '.2'].forEach((v, i) => { s.txt(L[1][i], v, .5 + i * .2); s.cls(L[1][i], i === 1 ? 'idle' : 'run', .5 + i * .2); s.pop(L[1][i], .5 + i * .2); }); s.txt(foot, 'multiply, add up, cut off', .6); s.w(1.6); });
    s.step('The next layer does the same with those results. The output says: cat 0.9, dog 0.1.', 'layer(hidden', () => { wires[0].forEach(k => s.cls(k, '')); wires[1].forEach((k, j) => s.cls(k, 'on', j * .05)); ['.9', '.1'].forEach((v, i) => { s.txt(L[2][i], v, .6 + i * .2); s.cls(L[2][i], i ? 'idle' : 'done', .6 + i * .2); s.pop(L[2][i], .6 + i * .2); }); s.txt(foot, 'answer: cat', .9); s.w(1.4); });
    s.step('Learning changes only the lines, never the structure. Everything a model knows sits in its weights.', 'W2 = [[', () => { wires.flat().forEach((k, j) => s.cls(k, j % 3 ? 'ready' : 'on', j * .04)); s.txt(foot, 'knowledge = weights'); s.pop(foot); s.w(1.1); });
  }
};

SC.gradient = {
  h: 316, alt: 'A point stepping down a loss curve, then overshooting with a large learning rate',
  build(s) {
    const f = v => .12 + v * v, p = s.plot(34, 34, 340, 196, f, { x0: -1.35, x1: 1.35, y0: 0, y1: 2, cls: 'ready' }); s.t(44, 26, 'error (loss)', 'lb', 'start'); s.t(374, 250, 'weight', 'lb', 'end');
    const go = (d, v0, lr, n, at) => { let v = v0; for (let i = 0; i < n; i++) { v -= lr * 2 * v; if (Math.abs(v) > 1.33) break; const q = p.at(v); s.mv(d, q[0], q[1] - 1, .4, at + i * .5); } return v; };
    const d = s.tok('', ...p.at(-1.25), 'run', 10), foot = s.t(200, 292, '', 'big');
    s.step('Take a model with a single weight. The curve shows how wrong it is for each value of that weight. Lower is better.', 'def loss', () => { s.pop(d, .2, 1.5); s.w(.8); });
    s.step('The gradient is the slope at this point. It tells us which way is uphill, so we step the other way.', 'def grad', () => { s.txt(foot, 'steep slope, big step'); go(d, -1.25, .15, 2, .2); s.w(1.3); });
    s.step('The slope flattens near the bottom, so the steps shrink by themselves. After a few rounds the weight settles.', 'w -= lr', () => { s.txt(foot, 'close to the minimum'); go(d, -1.25 * .49, .15, 6, 0); s.cls(d, 'done', 3); s.w(3.2); });
    s.step('With a learning rate that is too large, each step jumps over the bottom and lands higher on the other side.', 'try lr', () => { s.fade(d, 0, .15); s.mv(d, ...p.at(-.35), .05, .2); s.cls(d, 'err', .2); s.fade(d, 1, .15, .3); s.txt(foot, 'too large: training blows up', .3); go(d, -.35, 1.18, 4, .6); s.shake(d, 2.7); s.w(3.1); });
  }
};

SC.backprop = {
  h: 330, alt: 'Error flowing backwards through two weights and correcting them',
  build(s) {
    const y = 112, x = s.tok('2', 34, y, 'ready', 20), h = s.tok('', 200, y, 'idle', 20), out = s.tok('', 366, y, 'idle', 20); s.t(34, 74, 'input', 'lb'); s.t(200, 74, 'h', 'lb'); s.t(366, 74, 'output', 'lb');
    const wa = s.wire(`M54 ${y}H180`), wb = s.wire(`M220 ${y}H346`), W1 = s.box(82, y - 25, 70, 50, 'w1', '0.500', 'mbox', { c: 1 }), W2 = s.box(248, y - 25, 70, 50, 'w2', '0.800', 'mbox', { c: 1 });
    s.t(8, 30, 'wanted output: 2', 'mono', 'start'); const er = s.t(392, 30, '', 'val', 'end'), g1 = s.t(117, 172, '', 'mono'), g2 = s.t(283, 172, '', 'mono'), gh = s.t(200, 172, '', 'mono'), gy = s.t(366, 172, '', 'mono'), glab = s.t(200, 200, '', 'lb');
    const bar = s.bar(100, 232, 292, 12, 'hot', 292); s.fade(bar, .15, .01); s.t(8, 243, 'error', 'lb', 'start'); const foot = s.t(200, 300, '', 'big');
    s.step('Two weights in a row. The input is multiplied by w1, then by w2. We want 2 to come out.', 'x, target', () => { [x, W1, W2].forEach((o, i) => s.pop(o, i * .25, 1.1)); s.w(1); });
    s.step('Forward: 2 × 0.5 = 1, then 1 × 0.8 = 0.8. Too low. The squared error is 1.44.', ['h = w1', 'y = w2', 'loss ='], () => { s.cls(wa, 'on'); s.flow([[54, y], [180, y]], '2', 'val', .5); s.txt(h, '1', .55); s.cls(h, 'run', .55); s.cls(wb, 'on', .7); s.flow([[220, y], [346, y]], '1', 'val', .5, .7); s.txt(out, '0.8', 1.25); s.cls(out, 'err', 1.25); s.txt(er, 'error 1.44', 1.4); s.fade(bar, 1, .2, 1.4); s.w(1.9); });
    s.step('Backward: start at the error and ask each part, "how would the error change if you changed a little?"', ['dy =', 'dw2 ='], () => { s.cls(wa, ''); s.cls(wb, 'warn'); s.txt(gy, '-2.4', .1); s.flow([[346, 140], [220, 140]], '-2.4', 'hot', .7, .2); s.txt(g2, '-2.40', .7); s.pop(g2, .7); s.txt(gh, '-1.92', 1.1); s.txt(glab, 'gradients: the effect of each part', .3); s.w(1.5); });
    s.step('The answer for h is passed further back and reaches w1. That is the chain rule: multiply the effects along the way.', ['dh =', 'dw1 ='], () => { s.cls(wb, ''); s.cls(wa, 'warn'); s.flow([[180, 140], [54, 140]], '-1.92', 'hot', .8); s.txt(g1, '-3.84', .7); s.pop(g1, .7); s.w(1.2); });
    s.step('Both gradients are negative, so raising the weights lowers the error. Each one moves a small step.', ['w1 -=', 'w2 -='], () => { s.cls(wa, ''); s.cls(W1, 'mbox on'); s.cls(W2, 'mbox on'); s.count(W1.s, .5, .884, .8, .1, v => v.toFixed(3)); s.count(W2.s, .8, 1.04, .8, .1, v => v.toFixed(3)); s.w(1.1); });
    s.step('Forward again: 1.84, almost there after one round. Real models do this for billions of weights at once.', 'y = w2', () => { [gy, g2, gh, g1, glab].forEach(o => s.txt(o, '')); s.cls(wa, 'on'); s.cls(wb, 'on', .4); s.txt(h, '1.77', .4); s.pop(h, .4); s.txt(out, '1.84', .9); s.cls(out, 'done', .9); s.pop(out, .9); s.wd(bar, 6, .7, .9); s.txt(er, 'error 0.026', 1.3); s.txt(foot, 'error down from 1.44 to 0.03', 1.2); s.w(1.7); });
  }
};

/* ---------- part 2: transformers ---------- */
SC.tokens = {
  h: 316, alt: 'Letters merging into frequent pieces, then a real tokenizer splitting strawberry',
  build(s) {
    const W = ['low', 'lower', 'lowest', 'newest', 'widest'], Y = i => 34 + i * 40, x0 = 40, cw = 30, foot = s.t(200, 298, '', 'big');
    const rows = W.map((w, r) => [...w].map((c, i) => ({ t: c, a: i, b: i, o: s.item(c, x0 + i * cw, Y(r), 'ready', 26) }))), every = rows.flat().map(k => k.o), side = s.t(392, 38, '', 'val', 'end'), sid2 = s.t(392, 58, '', 'lb', 'end');
    const merge = (A, B, at) => { let n = 0; rows.forEach((row, r) => { for (let i = 0; i < row.length - 1; i++) if (row[i].t === A && row[i + 1].t === B) { const p = row[i], q = row[i + 1], cx = x0 + (p.a + q.b) / 2 * cw, o = s.item(A + B, cx, Y(r), 'val', (q.b - p.a) * cw + 26); s.hide(o); s.fade(p.o, 0, .2, at + .25); s.fade(q.o, 0, .2, at + .25); s.fade(o, 1, .2, at + .2); s.cls(o, 'ready', at + 1); every.push(o); row.splice(i, 2, { t: A + B, a: p.a, b: q.b, o }); n++; } }); s.txt(side, `${A} + ${B}`, at); s.txt(sid2, `seen ${n} times`, at); s.pop(side, at); };
    s.step('A model cannot read letters. Text is first cut into pieces called tokens. How does it know where to cut?', 'words = [list', () => { rows.forEach((r, i) => r.forEach((k, j) => s.pop(k.o, i * .12 + j * .03))); s.w(1.1); });
    s.step('It learns from example text. Find the two neighbours that occur together most often, and join them everywhere.', ['most_common', 'w[i:i + 2]'], () => { merge('l', 'o', .1); merge('lo', 'w', 1.4); s.w(2.6); });
    s.step('Repeat, and useful pieces appear by themselves: "low" and "est". Real tokenizers do this tens of thousands of times or more.', 'for _ in range(merges)', () => { merge('e', 's', .1); merge('es', 't', 1.4); s.w(2.6); });
    const st = ['st', 'raw', 'berry'], id = ['302', '1618', '19772'], q = st.map((t, i) => s.item(t, [130, 200, 278][i], 90, 'val', [46, 54, 70][i])), qi = id.map((t, i) => s.t([130, 200, 278][i], 150, t, 'mono')), qa = [130, 200, 278].map(x => s.wire(`M${x} 106V134`, 'ar')), big = s.t(200, 46, 'strawberry', 'huge'); s.hide([...q, ...qi, ...qa, big]);
    s.step('A real tokenizer turns "strawberry" into three pieces, and each piece into a number. Only the numbers go into the model.', null, () => { s.txt(side, ''); s.txt(sid2, ''); s.fade(every.filter(o => o.at('o', s.T) > .5), 0, .25); s.show(big, .3); q.forEach((o, i) => { s.show(o, .5 + i * .2); s.show(qa[i], .9 + i * .2); s.show(qi[i], 1 + i * .2); }); s.w(1.8); });
    s.step('This is why models used to stumble over "how many r are in strawberry". The model sees 302, 1618, 19772. There are no letters in that.', null, () => { q.forEach((o, i) => s.fade(o, .25, .3, i * .1)); s.fade(big, .25); qi.forEach((o, i) => s.pop(o, .3 + i * .15, 1.4)); s.txt(foot, 'numbers, not letters', .4); s.w(1.1); });
  }
};

SC.embeddings = {
  h: 376, alt: 'Words placed on a map where similar words are close together',
  build(s) {
    const tok = s.item('cat', 40, 30, 'val', 44), g = s.grid(96, 16, 1, 9, 28, { gap: 4 }), v = [.9, .1, .7, .2, .5, .05, .8, .3, .6]; s.wire('M64 30H90', 'ar');
    s.box(8, 62, 384, 270, null, null, 'lane'); const P = { cat: [80, 120], dog: [118, 142], lion: [66, 158], mango: [272, 104], apple: [342, 118], banana: [306, 152], car: [104, 262], bus: [150, 246], train: [140, 286], king: [250, 218], queen: [346, 218], man: [250, 288], woman: [346, 288] }, O = {}, wd = { banana: 62, mango: 54, apple: 52, woman: 58, queen: 52, train: 50 };
    for (const k in P) { O[k] = s.item(k, ...P[k], 'ready', wd[k] || 44); s.hide(O[k]); } const foot = s.t(200, 360, '', 'big'), rings = [[90, 140, 62], [312, 126, 76], [130, 265, 62]].map(([x, y, r]) => s.drawable(over(s, s.wire(`M${x - r} ${y}A${r} ${r * .72} 0 1 1 ${x + r} ${y}A${r} ${r * .72} 0 1 1 ${x - r} ${y}`, 'vio')), 0));
    s.step('Each token has its own row of numbers, called an embedding. This row stands for "cat". Real ones have thousands of numbers.', '"cat":', () => { s.pop(tok); v.forEach((q, i) => g.set(0, i, q, .25, .3 + i * .08)); s.w(1.3); });
    s.step('Read the numbers as a position on a map. A real map has thousands of directions. Here are two.', null, () => { const m = O.cat; m.v.x = 220; m.v.y = 30; s.fade(m, 1, .15); s.mv(m, ...P.cat, .8, .1); s.cls(m, 'val', .1); s.w(1.1); });
    s.step('Words used in similar ways end up close together. Nobody sorted them. It falls out of training on lots of text.', 'def cosine', () => { ['dog', 'lion', 'mango', 'apple', 'banana', 'car', 'bus', 'train'].forEach((k, i) => { s.fade(O[k], 1, .2, i * .12); s.pop(O[k], i * .12 + .05); }); rings.forEach((r, i) => s.draw1(r, 1, .6, 1.1 + i * .2)); s.txt(foot, 'close = similar meaning', 1.4); s.w(2.2); });
    const a1 = s.drawable(over(s, s.wire('M276 218H316', 'ar')), 0), a2 = s.drawable(over(s, s.wire('M276 288H312', 'ar')), 0); s.hide([a1, a2]);
    s.step('Directions can carry meaning too. The step from "man" to "woman" is roughly the step from "king" to "queen".', null, () => { rings.forEach(r => s.fade(r, .25)); ['king', 'man', 'woman', 'queen'].forEach((k, i) => { s.fade(O[k], 1, .2, i * .2); s.cls(O[k], 'vio'); }); s.show([a2], .9); s.draw1(a2, 1, .5, .9); s.show([a1], 1.5); s.draw1(a1, 1, .5, 1.5); s.pop(O.queen, 2); s.txt(foot, 'same step, same meaning', 1.6); s.w(2.3); });
    s.step('At the start, "bank" gets the same numbers beside a river and in a city. Attention is what adjusts them to the sentence.', null, () => { s.fade([a1, a2], .3); s.txt(tok, 'bank'); s.pop(tok); [.4, .5, .5, .4, .6, .5, .4, .6, .5].forEach((q, i) => g.set(0, i, q, .25, i * .05)); s.txt(foot, 'next: position, then attention', .3); s.w(.9); });
  }
};

SC.position = {
  h: 352, alt: 'Every token turns a clock hand according to its position',
  build(s) {
    const X = i => 50 + i * 75, W = ['dog', 'bites', 'the', 'old', 'man'], y1 = 128, y2 = 234, r = 26, foot = s.t(200, 330, '', 'big');
    const w = W.map((t, i) => s.item(t, X(i), 40, 'ready', 54)), n = W.map((_, i) => s.t(X(i), 74, 'pos ' + i, 'lb')); s.hide(n);
    const ring = (x, y) => s.wire(`M${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}`), at = (x, y, d) => [x + r * Math.sin(d * Math.PI / 180), y - r * Math.cos(d * Math.PI / 180)];
    const c1 = W.map((_, i) => ring(X(i), y1)), c2 = W.map((_, i) => ring(X(i), y2)), h1 = W.map((_, i) => s.tok('', ...at(X(i), y1, 0), 'run', 8)), h2 = W.map((_, i) => s.tok('', ...at(X(i), y2, 0), 'vio', 8)), l1 = s.t(8, 178, '', 'lb', 'start'), l2 = s.t(8, 284, '', 'lb', 'start'); s.hide([...c1, ...c2, ...h1, ...h2]);
    const turn = (o, x, y, deg, t) => { if (!deg) return; const k = Math.ceil(deg / 15); for (let j = 1; j <= k; j++) s.mv(o, ...at(x, y, deg * j / k), .06, t + (j - 1) * .06, linear); };
    s.step('Attention compares all tokens at once, so by itself it cannot see order. "Dog bites man" and "man bites dog" would look the same.', null, () => { s.mv(w[0], X(4), 40, .7, .3); s.mv(w[4], X(0), 40, .7, .3); s.mv(w[0], X(0), 40, .6, 1.4); s.mv(w[4], X(4), 40, .6, 1.4); s.txt(foot, 'same words, other meaning', .6); s.w(2.1); });
    s.step('So each token gets a clock hand, and its position decides how far it turns. This is rotary position encoding, used in many current models.', 'a = position * speed', () => { s.show(n); s.show([...c1, ...h1], .2); h1.forEach((o, i) => turn(o, X(i), y1, i * 40, .6)); s.txt(l1, 'fast clock: 40° per step', .4); s.txt(foot, 'position = angle', .8); s.w(2); });
    s.step('What counts is the difference between two hands. Two steps apart is always 80°, at the start of the text or far into it.', 'def match', () => { [0, 2].forEach(i => { s.pop(h1[i], 0, 1.6); s.cls(c1[i], 'on'); }); [1, 3].forEach(i => { s.pop(h1[i], .8, 1.6); s.cls(c1[i], 'warn', .8); }); s.txt(foot, 'same distance, same difference', .8); s.w(1.5); });
    s.step('One clock soon goes full circle and repeats. So there are many, each at its own speed, like the hands for hours and minutes.', 'speed=', () => { c1.forEach(c => s.cls(c, '')); s.show([...c2, ...h2]); h2.forEach((o, i) => turn(o, X(i), y2, i * 10, .4)); s.txt(l2, 'slow clock: 10° per step', .3); s.txt(foot, 'together they are unique', .8); s.w(1.6); });
  }
};

SC.attention = {
  h: 376, alt: 'Attention weights from the word it to the other words, then the full matrix',
  build(s) {
    const W = ['the', 'cat', 'sat', 'as', 'it', 'slept'], M = [[1], [.4, .6], [.1, .6, .3], [.1, .2, .5, .2], [.05, .7, .1, .05, .1], [.05, .4, .1, .05, .3, .1]].map(r => [...r, ...Array(6 - r.length).fill(0)]);
    const w = s.words(W, 200, 92, { gap: 14 }), score = M[4].map((v, i) => s.t(w[i].cx, 130, '', 'val')), foot = s.t(200, 358, '', 'big');
    const arcs = [0, 1, 2, 3].map(i => s.drawable(s.wire(`M${w[4].cx} 78C${w[4].cx} ${50 - (4 - i) * 7} ${w[i].cx} ${50 - (4 - i) * 7} ${w[i].cx} 78`, i === 1 ? 'on' : 'ready'), 0)), g = gridOf(s, 128, 164, 6, 6, 25), lab = W.map((t, i) => s.t(120, g.at(i, 0)[1] + 4, t, 'lb', 'end')); s.hide([...g.bg, ...lab]);
    const Q = s.t(w[4].cx, 172, '', 'mono'), K = s.t(120, 172, '', 'mono');
    s.step('The model reaches "it". To go on, it has to find out what "it" refers to.', 'def attention', () => { w.forEach((o, i) => s.pop(o, i * .1)); s.cls(w[4], 'val', .7); s.pop(w[4], .7); s.w(1.1); });
    s.step('"it" sends a query: "I am looking for a thing". Each earlier word holds up a key: "this is what I am". The match gives a score.', 'dot(q, k)', () => { arcs.forEach((a, i) => s.draw1(a, 1, .6, (3 - i) * .25)); s.txt(Q, 'query', .2); s.txt(K, 'keys', .8); s.w(1.6); });
    s.step('Softmax turns the scores into shares that add up to 1. "cat" gets 0.70, so most of the information comes from there.', 'w = softmax', () => { s.txt(Q, ''); s.txt(K, ''); score.forEach((t, i) => i < 5 && s.count(t, 0, M[4][i], .8, i * .08, v => v.toFixed(2))); s.cls(w[1], 'val', .8); s.pop(w[1], .8); s.w(1.4); });
    s.step('Now "it" takes a mix of the values: 70% cat, a little of the rest. From here on, "it" carries the meaning of "cat".', 'sum(a * v[d]', () => { s.flow([[w[1].cx, 92], [w[4].cx, 92]], '70% cat', 'hot', .8); s.pop(w[4], .85, 1.35); s.txt(foot, '"it" now means "cat"', .8); s.w(1.3); });
    s.step('All words do this at the same time. That fills a matrix: one row per word, showing where that word looks.', 'for i, q', () => { s.show([...g.bg, ...lab], 0); g.fill(M, .3, .2, .03); s.txt(foot, 'brighter = more attention', .4); s.w(1.6); });
    s.step('The upper right stays blocked. A word may not look at later words, because while writing they do not exist yet.', 'causal', () => { for (let r = 0; r < 6; r++) for (let c = r + 1; c < 6; c++) { s.cls(g.cell(r, c), 'err', c * .05); s.fade(g.cell(r, c), .35, .3, c * .05); } s.txt(foot, 'no peeking ahead'); s.pop(foot); s.w(.9); });
  }
};

SC.multihead = {
  h: 372, alt: 'Three attention heads looking at the same sentence in different ways',
  build(s) {
    const W = ['the', 'cat', 'sat', 'as', 'it', 'slept'], w = s.words(W, 200, 88, { gap: 14 }), col = ['run', 'ready', 'vio'], wc = ['on', 'ready', 'vio'], gx = [22, 150, 278], N = [[4, 1], [1, 0], [5, 1]];
    const mats = [r => r === 4 ? [0, .8, .1, 0, .1] : r === 5 ? [0, .5, 0, 0, .5] : null, r => r ? Array.from({ length: r }, (_, i) => i === r - 1 ? .9 : 0) : [1], r => r === 2 ? [.05, .9] : r === 5 ? [0, .75, .1, 0, .15] : null];
    const g = gx.map((x, h) => gridOf(s, x, 138, 6, 6, 14, { gap: 3, cls: col[h] })), nm = ['who is meant?', 'word before', 'who does it?'].map((t, h) => s.t(gx[h] + 50, 262, t, 'nm sm')), arc = (a, b, h, up = 1) => s.drawable(s.wire(`M${w[a].cx} 74C${w[a].cx} ${74 - Math.abs(a - b) * 13 * up} ${w[b].cx} ${74 - Math.abs(a - b) * 13 * up} ${w[b].cx} 74`, wc[h]), 0);
    const A = [[arc(4, 1, 0, 1.2), arc(5, 4, 0)], [1, 2, 3, 4, 5].map(i => arc(i, i - 1, 1, 1.6)), [arc(5, 1, 2, 1.15), arc(2, 1, 2, 1.4)]]; g.forEach((q, h) => s.hide([...q.bg, nm[h]])); const foot = s.t(200, 354, '', 'big'), parts = gx.map((x, h) => s.bar(x, 288, 0, 20, col[h] === 'ready' ? 'ready' : col[h]));
    const head = (h, at) => { s.show([...g[h].bg, nm[h]], at); A[h].forEach((a, i) => s.draw1(a, 1, .5, at + .1 + i * .1)); for (let r = 0; r < 6; r++) (mats[h](r) || Array(r + 1).fill(1 / (r + 1) * .6)).forEach((v, c) => g[h].set(r, c, v, .2, at + .3 + r * .06)); }, off = (h, at) => A[h].forEach(a => s.fade(a, 0, .2, at));
    s.step('A sentence holds many relations at once. One attention pattern cannot follow them all, so a model runs several side by side: heads.', 'heads', () => { w.forEach((o, i) => s.pop(o, i * .08)); s.w(.9); });
    s.step('This head has learned to connect a pronoun with the thing it stands for.', 'split(WQ)', () => { head(0, 0); s.w(1.3); });
    s.step('Another head always looks at the word just before.', 'split(WQ)', () => { off(0, 0); head(1, .1); s.w(1.4); });
    s.step('A third one links verbs to who is doing them. Nobody assigned these roles. They appear during training.', 'softmax(scores) @ v', () => { off(1, 0); head(2, .1); s.w(1.4); });
    s.step('Each head works on its own slice of the numbers. The slices are joined again and mixed into one result per word.', ['joined =', '@ WO'], () => { off(2, 0); parts.forEach((b, h) => s.wd(b, 100, .5, h * .15)); parts.forEach((b, h) => s.mv(b, 50 + h * 100, 306, .6, 1)); s.txt(foot, 'three views, one result', 1.3); s.w(1.8); });
  }
};

SC.block = {
  h: 392, alt: 'A token passing through attention and a small network, with shortcuts around both',
  build(s) {
    const x = 84; s.wire(`M${x} 34V352`, 'pipe'); s.t(x, 22, 'token', 'nm sm');
    const at = s.box(190, 62, 202, 62, 'Attention', 'words exchange information', 'chan'), ml = s.box(190, 190, 202, 62, 'Small network (MLP)', 'each word on its own', 'mbox'), a1 = s.wire(`M${x} 60C${x} 80 130 93 186 93`), b1 = s.wire(`M290 124C290 152 140 150 ${x + 14} 150`), a2 = s.wire(`M${x} 186C${x} 206 130 221 186 221`), b2 = s.wire(`M290 252C290 280 140 278 ${x + 14} 278`);
    const p1 = s.tok('+', x, 150, 'idle', 14), p2 = s.tok('+', x, 278, 'idle', 14), t = s.tok('', x, 40, 'run', 12), rep = s.box(190, 300, 202, 52, 'layer 1 of 32', null, 'lane', { c: 1 }), foot = s.t(200, 382, '', 'big'); s.hide(rep);
    const pass = (T, k) => { s.mv(t, x, 60, .15 * k, T); s.cls(a1, 'on', T); s.cls(at, 'chan on', T + .3 * k); s.cls(b1, 'on', T + .5 * k); s.mv(t, x, 136, .5 * k, T + .15 * k); s.cls(p1, 'done', T + .65 * k); s.mv(t, x, 186, .3 * k, T + .7 * k); s.cls(a1, '', T + .8 * k); s.cls(b1, '', T + .8 * k); s.cls(at, 'chan', T + .8 * k); s.cls(a2, 'on', T + .85 * k); s.cls(ml, 'mbox on', T + 1.05 * k); s.cls(b2, 'on', T + 1.3 * k); s.mv(t, x, 264, .5 * k, T + 1.05 * k); s.cls(p2, 'done', T + 1.55 * k); s.mv(t, x, 330, .3 * k, T + 1.6 * k); s.cls(a2, '', T + 1.7 * k); s.cls(b2, '', T + 1.7 * k); s.cls(ml, 'mbox', T + 1.7 * k); s.cls(p1, 'idle', T + 1.75 * k); s.cls(p2, 'idle', T + 1.8 * k); return T + 2 * k; };
    s.step('This is one layer of a transformer. Each token travels down its own main road, as a list of numbers.', 'def block', () => { s.pop(t); s.pop(at, .3, 1.04); s.pop(ml, .6, 1.04); s.w(1.1); });
    s.step('First stop: attention. The token looks at the earlier tokens and collects what it needs. This is the only place where words mix.', 'attention(norm', () => { s.cls(a1, 'on'); s.flow([[x, 60], [190, 93]], 'copy', 'ready', .6); s.cls(at, 'chan on', .6); s.pop(at, .6, 1.04); s.w(1.2); });
    s.step('The result is added to what was already there, not put in its place. Nothing gets lost, even after many layers.', 'x = x + attention', () => { s.cls(b1, 'on'); s.flow([[290, 124], [200, 150], [x + 16, 150]], 'news', 'hot', .45); s.mv(t, x, 121, .5, .5); s.cls(p1, 'done', .95); s.pop(p1, .95, 1.4); s.txt(foot, 'old + new', .9); s.w(1.4); });
    s.step('Second stop: a small network that works on each token alone. Much of what a model knows seems to be stored here.', 'mlp(norm', () => { [a1, b1].forEach(q => s.cls(q, '')); s.cls(at, 'chan'); s.mv(t, x, 186, .3); s.cls(a2, 'on', .3); s.cls(ml, 'mbox on', .7); s.cls(b2, 'on', 1.1); s.mv(t, x, 249, .5, .8); s.cls(p2, 'done', 1.4); s.pop(p2, 1.4, 1.4); s.txt(foot, 'collect, then think', .5); s.w(1.8); });
    s.step('Then the next layer does the same with its own weights. A model is this block stacked, for example 32 times.', 'for layer in layers', () => { s.show(rep); s.cls(a2, ''); s.cls(b2, ''); s.cls(ml, 'mbox'); s.cls(p1, 'idle'); s.cls(p2, 'idle'); s.fade(t, 0, .1); let T = .2; for (const n of [2, 3, 4]) { s.mv(t, x, 40, .02, T); s.fade(t, 1, .05, T + .05); s.txt(rep.t, `layer ${n} of 32`, T); T = pass(T + .1, .55); s.fade(t, 0, .05, T); T += .1; } s.count(rep.t, 4, 32, .8, T, v => `layer ${Math.round(v)} of 32`); s.w(T + .9); });
    s.step('After the last layer, the final token is turned into a score for every word in the vocabulary. That is the next-word prediction.', 'to_scores', () => { s.mv(t, x, 330, .02); s.fade(t, 1, .1, .05); s.cls(t, 'done'); s.pop(t, .2, 1.5); s.flow([[x, 330], [290, 326]], 'scores', 'val', .7, .3); s.txt(rep.t, 'next word: "slept" 41%', 1); s.cls(rep, 'lane ok', 1); s.txt(foot, 'and the loop starts again', 1.1); s.w(1.4); });
  }
};

/* ---------- part 3: running a model ---------- */
SC.sampling = {
  h: 316, alt: 'Next-word probabilities changed by temperature, top-k and top-p',
  build(s) {
    const T = ['mat', 'sofa', 'bed', 'roof', 'moon'], L = [3.2, 2.4, 1.9, 1, .2], x = i => 56 + i * 72, cum = (p, l) => { let t = 0; return p.map(v => { const k = t < l; t += v; return k ? v : 0; }); }, ren = p => { const k = p.reduce((a, b) => a + b); return p.map(v => v / k); };
    s.t(200, 26, '"the cat sat on the ___"', 'mono'); s.wire('M16 232H384'); const b = T.map((_, i) => s.col(x(i), 232, 44, 0, 'ready')), v = T.map((_, i) => s.t(x(i), 222, '', 'mono')), n = T.map((t, i) => s.t(x(i), 254, t, 'nm')), foot = s.t(200, 296, 'temperature 1', 'big'); let old = [0, 0, 0, 0, 0];
    const to = (p, at = 0) => { p.forEach((q, i) => { s.ht(b[i], q * 165, .8, at); s.mv(v[i], null, 222 - q * 165, .8, at); s.count(v[i], old[i] * 100, q * 100, .8, at, pct); s.fade([n[i], v[i]], q ? 1 : .3, .3, at); }); old = p; };
    s.step('For the next word the model gives every token a score. Softmax turns the scores into probabilities.', 'def softmax', () => { to(softm(L)); s.w(1.1); });
    s.step('Low temperature sharpens the gap. The top word nearly always wins, so answers become predictable.', 's / temperature', () => { s.txt(foot, 'temperature 0.3'); to(softm(L, .3)); s.w(1.1); });
    s.step('High temperature flattens it. Even "moon" gets a real chance.', 's / temperature', () => { s.txt(foot, 'temperature 2'); to(softm(L, 2)); s.w(1.1); });
    s.step('Top-k is a fixed cut: keep the 3 best words, drop the rest, and share the odds again.', 'def top_k', () => { [3, 4].forEach(i => { s.shake(b[i], .1); }); to(ren(softm(L, 2).map((q, i) => i < 3 ? q : 0)), .5); s.txt(foot, 'top-k = 3', .3); s.w(1.6); });
    s.step('Top-p adapts instead: keep the best words until together they reach 80%. When the model is sure, that may be a single word.', 'def top_p', () => { to(softm(L)); s.txt(foot, 'top-p = 0.8'); to(ren(cum(softm(L), .8)), 1.4); s.w(2.4); });
    s.step('Then one word is drawn at random with these odds. This is why the same question can get two different answers.', 'random.choices', () => { [2, 0, 2, 1].forEach((k, i) => s.pop(b[k], i * .22, 1.08)); s.cls(b[1], 'done', .9); s.txt(foot, 'drawn: sofa', .9); s.pop(foot, .9); s.w(1.3); });
  }
};

SC.kvcache = {
  h: 340, alt: 'Work per new word without and with a key-value cache',
  build(s) {
    const R = 5, C = 7, g1 = s.grid(10, 62, R, C, 22, { gap: 3, cls: 'block' }), g2 = s.grid(218, 62, R, C, 22, { gap: 3, cls: 'run' }); s.t(10, 24, 'Without cache', 'nm', 'start'); s.t(218, 24, 'With cache', 'nm', 'start');
    s.t(10, 46, 'words in the text →', 'lb', 'start'); s.t(218, 46, 'words in the text →', 'lb', 'start'); const c1 = s.t(94, 222, '', 'huge'), c2 = s.t(302, 222, '', 'huge'), u1 = s.t(94, 244, '', 'lb'), u2 = s.t(302, 244, '', 'lb'), foot = s.t(200, 322, '', 'big'), mem = s.bar(100, 272, 0, 10, 'ready', 292), ml = s.t(8, 281, 'cache memory', 'lb', 'start'); s.hide([mem, ml]);
    s.step('For every word, attention needs a key and a value. Computing them means running that word through all layers.', 'def work', () => { [0, 1, 2].forEach(c => { g1.set(0, c, 1, .2, c * .15); g2.set(0, c, 1, .2, c * .15); }); s.txt(u1, 'word computations', .3); s.txt(u2, 'word computations', .3); s.txt(c1, 3, .5); s.txt(c2, 3, .5); s.w(1); });
    s.step('Without a cache, each new word starts from scratch. All earlier words are computed again, every single time.', 'done += length', () => { let n = 3; for (let r = 1; r < R; r++) for (let c = 0; c < 3 + r; c++) { const t = (r - 1) * .55 + c * .05; g1.set(r, c, 1, .12, t); s.txt(c1, ++n, t); } s.w(2.8); });
    s.step('But the earlier words did not change. So keep their keys and values in memory, and compute only the newest word.', 'done += 1', () => { let n = 3; for (let r = 1; r < R; r++) for (let c = 0; c < 3 + r; c++) { const t = (r - 1) * .55 + .1; if (c === 2 + r) { g2.set(r, c, 1, .15, t + .2); s.txt(c2, ++n, t + .2); s.pop(g2.cell(r, c), t + .2, 1.3); } else { s.cls(g2.cell(r, c), 'ready', t); g2.set(r, c, .35, .15, t); } } s.txt(foot, '25 computations against 7', 2.2); s.w(2.6); });
    s.step('This explains what you see in a chat. First a pause, while your whole prompt is processed. Then the words come quickly.', 'step > 0', () => { [0, 1, 2].forEach(c => s.pop(g2.cell(0, c), 0, 1.25)); for (let r = 1; r < R; r++) s.pop(g2.cell(r, 2 + r), .8 + r * .18, 1.3); s.txt(foot, 'slow first word, fast rest', .8); s.w(1.8); });
    s.step('The price is memory, and it grows with every word. For a model like Llama 3 8B, 8,000 words of context take about 1 GB per chat.', 'per_token', () => { s.show([mem, ml]); s.wd(mem, 292, 1.6, .2); s.cls(mem, 'hot', 1.3); s.txt(foot, 'speed paid for with memory', .8); s.w(1.9); });
  }
};

SC.batching = {
  h: 372, alt: 'Static batching with idle gaps compared with continuous batching',
  build(s) {
    const L = [['A', 3], ['B', 8], ['C', 4], ['D', 5], ['E', 3], ['F', 2]], cl = ['run', 'ready', 'vio', 'done', 'hot', 'run'], u = 24, x0 = 60, sp = .24, foot = s.t(200, 354, '', 'big');
    const lanes = y => [0, 1, 2].forEach(i => { s.box(x0 - 2, y + i * 36, 322, 30, null, null, 'lane', { r: 7 }); s.t(50, y + i * 36 + 20, 'slot ' + (i + 1), 'lb', 'end'); });
    s.t(8, 20, 'Wait for the group', 'nm', 'start'); lanes(30); s.t(8, 176, 'Join any time', 'nm', 'start'); lanes(186); const t1 = s.t(392, 20, '', 'val', 'end'), t2 = s.t(392, 176, '', 'val', 'end');
    const job = (k, slot, t, y, at) => { const b = s.bar(x0 + t * u, y + slot * 36 + 3, 0, 24, cl[k]), n = s.t(x0 + (t + L[k][1] / 2) * u, y + slot * 36 + 20, L[k][0], 'dark'); s.hide(n); s.wd(b, L[k][1] * u - 2, L[k][1] * sp, at); s.fade(n, 1, .1, at + .3); return b; };
    s.step('A GPU can write several answers at the same time. Here it has three slots, and six people are waiting for an answer.', 'answers = [', () => { s.txt(foot, 'answer lengths: 3, 8, 4, 5, 3, 2'); s.pop(foot, .3); s.w(.9); });
    s.step('The simple way: take three, and start the next three when all are finished. A is done early, but its slot stays empty until B ends.', 'max(lengths[i', () => { [0, 1, 2].forEach(k => job(k, k, 0, 30, 0)); s.txt(foot, 'empty slots, waiting people', 1.3); s.w(8 * sp + .2); });
    s.step('Only now do D, E and F start. The last answer is ready after 13 rounds.', 'for i in range(0', () => { [3, 4, 5].forEach((k, i) => job(k, i, 8, 30, 0)); s.txt(foot, 'the next group'); s.txt(t1, '13 rounds', 5 * sp); s.pop(t1, 5 * sp); s.w(5 * sp + .4); });
    s.step('Better: check after every single word. When A finishes, D takes its place at once. This is called continuous batching.', 'free[i] += n', () => { const free = [0, 0, 0]; L.forEach(([, n], k) => { const i = free.indexOf(Math.min(...free)), t = free[i]; job(k, i, t, 186, t * sp); free[i] += n; }); s.txt(foot, 'no gaps between answers', 1); s.txt(t2, '9 rounds', 9 * sp); s.pop(t2, 9 * sp); s.w(9 * sp + .4); });
    s.step('Same GPU, same answers, 9 rounds instead of 13. Servers such as vLLM work like this, and it makes each answer cheaper.', 'return max(free)', () => { s.txt(foot, '9 instead of 13 rounds'); s.pop(foot); s.w(.6); });
  }
};

SC.quantize = {
  h: 356, alt: 'Weights snapping to a small set of allowed values, and memory shrinking',
  build(s) {
    const x = v => 200 + v / .9 * 176, y = 96, W = [.734, -.211, .052, -.9, .38, -.55, .61, -.33, .2, -.72, .87, -.12], sc = .9 / 7; s.wire(`M14 ${y}H386`); [-.9, 0, .9].forEach(v => s.t(x(v), y + 40, String(v), 'lb'));
    const tick = Array.from({ length: 15 }, (_, i) => s.wire(`M${x((i - 7) * sc)} ${y - 10}V${y + 10}`, 'warn')), d = W.map(v => s.tok('', x(v), y - 26, 'ready', 7)), one = s.t(200, 30, '', 'mono'); s.hide(tick);
    const bx = [70, 158, 246, 334], H = [32, 16, 8, 4], by = 300, col = H.map((h, i) => s.col(bx[i], by, 52, 0, i ? 'run' : 'idle')), cv = H.map((h, i) => s.t(bx[i], by - 8, '', 'mono')), cl = H.map((h, i) => s.t(bx[i], by + 18, h + ' bit', 'lb')); s.hide(cl); const foot = s.t(200, 346, '', 'big');
    s.step('A model is billions of numbers. Each dot here is one weight. Stored at 16 or 32 bits, they can sit anywhere on the line.', 'weights = [', () => { d.forEach((o, i) => s.pop(o, i * .05, 1.6)); s.txt(one, '0.734 is stored exactly'); s.w(1.1); });
    s.step('With only 4 bits there are 16 possible values. This method uses 15 of them, spread evenly.', 'top = 2 **', () => { tick.forEach((t, i) => s.show(t, i * .05)); s.txt(one, '15 allowed places', .3); s.w(1.1); });
    s.step('Each weight moves to the nearest allowed place. 0.734 becomes 0.771: a small error for each weight.', 'round(w / scale)', () => { d.forEach((o, i) => { s.mv(o, x(Math.round(W[i] / sc) * sc), y, .5, i * .07); s.cls(o, 'run', i * .07 + .4); }); s.txt(one, '0.734 → step 6 → 0.771', .4); s.w(1.5); });
    s.step('In return the model shrinks. 8 billion weights take 32 GB at 32 bits, and 4 GB at 4 bits.', 'gb = 8e9', () => { s.show(cl); H.forEach((h, i) => { s.ht(col[i], h * 3.9, .6, i * .25); s.mv(cv[i], null, by - 8 - h * 3.9, .6, i * .25); s.count(cv[i], 0, h, .6, i * .25, v => Math.round(v) + ' GB'); }); s.w(1.6); });
    s.step('So it fits on a laptop, and runs faster too, since there is less to read from memory. Quality drops a little, more so below 4 bits.', '"GB")', () => { s.cls(col[3], 'done'); s.pop(col[3], 0, 1.06); s.txt(foot, 'an eighth of the memory'); s.pop(foot, .2); s.w(.8); });
  }
};

SC.moe = {
  h: 356, alt: 'A router sends each word to two of eight experts',
  build(s) {
    const X = i => 53 + (i % 4) * 98, Y = i => 190 + Math.floor(i / 4) * 66, R = s.box(130, 84, 140, 44, 'router', null, 'mbox', { c: 1, r: 22 }), E = Array.from({ length: 8 }, (_, i) => s.box(X(i) - 43, Y(i) - 26, 86, 52, 'expert ' + (i + 1), null, 'pbox', { c: 1 }));
    const w = s.words(['print', '(', 'hello', '3.14'], 200, 34, { gap: 12 }), foot = s.t(200, 340, '', 'big'), cnt = s.t(392, 110, '', 'val', 'end'); s.t(392, 126, '', 'lb', 'end');
    const go = (k, a, b, p, at) => { const o = w[k]; s.cls(o, 'val', at); s.mv(o, 200, 106, .4, at); s.cls(R, 'mbox on', at + .35); [[a, p], [b, 100 - p]].forEach(([e, q], j) => { s.flow([[200, 128], [X(e), Y(e)]], q + '%', 'val', .5, at + .5); s.cls(E[e], 'pbox on', at + .95); s.pop(E[e], at + .95, 1.06); s.cls(E[e], 'pbox', at + 1.7); }); s.cls(R, 'mbox', at + 1.1); s.mv(o, o.cx, o.cy, .4, at + 1.2); s.cls(o, 'done', at + 1.2); };
    s.step('Bigger models know more, but every weight costs time on every word. Can a model be large and still quick?', null, () => { w.forEach((o, i) => s.pop(o, i * .1)); E.forEach((e, i) => s.pop(e, .4 + i * .05, 1.04)); s.w(1.1); });
    s.step('Mixture of experts replaces one big network inside a layer with several smaller ones. A tiny router chooses for each word.', 'scores = router', () => { s.pop(R, 0, 1.1); s.w(.6); });
    s.step('The word "print" goes to experts 2 and 7. Their answers are mixed 70 to 30. The other six do nothing.', ['best = sorted', 'share = softmax'], () => { go(0, 1, 6, 70, 0); s.txt(foot, '2 of 8 at work', 1); s.w(1.8); });
    s.step('The next words take other routes. Experts specialise, though rarely in tidy subjects like "maths" or "code".', 'for s, i in zip', () => { go(1, 1, 3, 55, 0); go(2, 4, 7, 80, 1.7); go(3, 0, 5, 60, 3.4); s.txt(foot, 'each word finds its own way', .8); s.w(5.2); });
    s.step('DeepSeek-V3 has 671 billion weights but uses 37 billion for each word. All of them still have to sit in memory.', 'do no work', () => { E.forEach((e, i) => s.fade(e, i === 1 || i === 6 ? 1 : .35, .3)); [1, 6].forEach(i => s.cls(E[i], 'pbox on')); s.txt(foot, '37 of 671 billion: about 1 in 18'); s.pop(foot, .2); s.w(.8); });
  }
};

/* ---------- part 4: building with AI ---------- */
SC.vectorsearch = {
  h: 392, alt: 'A search hopping through layers of a graph towards the query',
  build(s) {
    const P = [[.05, .5], [.16, .22], [.14, .8], [.27, .55], [.34, .2], [.4, .82], [.47, .45], [.56, .18], [.57, .74], [.68, .5], [.74, .22], [.78, .8], [.86, .52], [.95, .28]], q = [.88, .34], lev = [[0, 6], [0, 2, 4, 6, 8, 10], P.map((_, i) => i)], top = [30, 124, 218], hh = [80, 80, 126], nm = ['top layer: 2 points', 'middle: 6 points', 'bottom: all 14 points'];
    const dist = (a, b) => Math.hypot((a[0] - b[0]) * 384, (a[1] - b[1]) * 126), xy = (i, l) => [18 + P[i][0] * 364, top[l] + 10 + P[i][1] * (hh[l] - 16)], qxy = l => [18 + q[0] * 364, top[l] + 10 + q[1] * (hh[l] - 16)], near = lev.map(ids => Object.fromEntries(ids.map(i => [i, ids.filter(j => j !== i).sort((a, b) => dist(P[i], P[a]) - dist(P[i], P[b])).slice(0, 3)]))), D = [], done = new Set(), E = {};
    lev.forEach((ids, l) => { s.box(6, top[l], 388, hh[l], null, null, 'lane'); s.t(12, top[l] - 6, nm[l], 'lb', 'start'); near[l] && ids.forEach(i => near[l][i].forEach(j => { const k = [l, Math.min(i, j), Math.max(i, j)].join(); if (!E[k]) { const a = xy(i, l), b = xy(j, l); E[k] = over(s, s.wire(`M${a}L${b}`)); } })); D[l] = Object.fromEntries(ids.map(i => [i, s.tok('', ...xy(i, l), 'idle', 7)])); });
    const Q = [0, 1, 2].map(l => s.tok('?', ...qxy(l), 'block', 10)), cnt = s.t(392, 22, '', 'val', 'end'), foot = s.t(200, 376, '', 'big'); s.hide(Q);
    s.step('Every document chunk is a point on the meaning map. A question becomes a point as well. Which points are closest?', 'query, start', () => { s.show(Q[2]); s.pop(Q[2], .2, 1.6); s.w(.8); });
    s.step('Comparing with every point works for 14. With 100 million it is too slow for every question.', 'dist(n, query)', () => { lev[2].forEach((i, k) => { s.cls(D[2][i], 'ready', k * .09); s.txt(cnt, `${k + 1} compared`, k * .09); }); s.cls(D[2][12], 'done', 1.4); s.w(1.6); });
    s.step('So the points are linked to their neighbours, and a few of them are copied to sparse upper layers. Search starts at the top.', 'for links in levels', () => { lev[2].forEach(i => s.cls(D[2][i], 'idle')); s.txt(cnt, ''); s.show(Q.slice(0, 2)); s.cls(D[0][0], 'run', .5); s.pop(D[0][0], .5, 1.8); s.w(1.1); });
    let here = 0, n = 0, t = 0; const see = i => { if (!done.has(i)) { done.add(i); n++; } }, walk = (l, at) => { t = at; see(here); s.cls(D[l][here], 'run', t); for (let g = 0; g < 9; g++) { near[l][here].forEach(j => { see(j); }); const b = near[l][here].reduce((a, c) => dist(P[a], q) < dist(P[c], q) ? a : c); s.txt(cnt, `${n} compared`, t + .2); if (dist(P[b], q) >= dist(P[here], q)) break; const k = [l, Math.min(here, b), Math.max(here, b)].join(); s.cls(E[k], 'on', t + .25); s.cls(D[l][b], 'run', t + .45); s.pop(D[l][b], t + .45, 1.7); here = b; t += .6; } if (l < 2) { const a = xy(here, l), b = xy(here, l + 1); const w = s.drawable(over(s, s.wire(`M${a[0]} ${a[1] + 8}L${b[0]} ${b[1] - 8}`, 'vio')), 0); s.draw1(w, 1, .3, t + .3); t += .6; } return t; };
    s.step('Rule: move to whichever neighbour is closer to the question. When none is closer, go down a layer. Upper layers give the big jumps.', ['best = min', 'here = best'], () => { s.w(walk(1, walk(0, 0)) + .2); });
    s.step('At the bottom, a few small hops lead to the nearest point. With millions of points, only a tiny part is ever touched.', 'return here', () => { const e = walk(2, 0); s.cls(D[2][here], 'done', e + .3); s.pop(D[2][here], e + .3, 1.9); s.txt(foot, 'found, without checking all', e + .3); s.w(e + .8); });
    s.step('It may miss the best match now and then, so it is called approximate search. For most uses that is a good trade.', null, () => { s.txt(foot, 'much faster, slightly less exact'); s.w(.5); });
  }
};

SC.rag = {
  h: 392, alt: 'Documents stored as vectors, then searched to answer a question',
  build(s) {
    const n = { d: [50, 56], c: [150, 56], e: [250, 56], v: [350, 56], u: [50, 180], l: [328, 330] }; s.wire('M92 56H108'); s.wire('M192 56H208'); s.wire('M292 56H308');
    const wq = s.wire('M50 143V113H250V94'), wv = s.wire('M350 94V136'), wp = s.wire('M328 258V293'), wa = s.wire('M286 330H50V218');
    const N = { d: s.node(...n.d, 'files', 'documents', null, 'chip', 88), c: s.node(...n.c, 'split', 'split', null, 'pbox'), e: s.node(...n.e, 'binary', 'embed', null, 'mbox'), v: s.node(...n.v, 'database', 'vectors', '0 chunks', 'chan'), u: s.node(...n.u, 'user', 'you', null, 'chip'), l: s.node(...n.l, 'brain', 'model', null, 'mbox') };
    const B = s.box(130, 136, 262, 122, 'prompt', null, 'lane'), rows = ['answer only from these notes', '', '', ''].map((t, i) => s.t(144, 180 + i * 22, i ? t : '', 'mono sm', 'start')), foot = s.t(180, 378, '', 'big'), ans = s.t(168, 320, '', 'nm sm');
    s.step('A model does not know your company’s documents. RAG means: look them up first, then answer. This half happens ahead of time.', 'for doc in docs', () => { ['d', 'c', 'e', 'v'].forEach((k, i) => s.pop(N[k], i * .15, 1.06)); s.w(1); });
    s.step('Documents are split into chunks of a few paragraphs. Each chunk becomes a vector and is stored together with its text.', ['for chunk in split', 'store.add'], () => { s.flow([n.d, n.c], 'file', 'ready', .4); s.pop(N.c, .4, 1.06); [0, 1, 2, 3].forEach(i => { s.flow([n.c, n.e, n.v], '#' + (i + 1), 'ready', .4, .6 + i * .3); s.txt(N.v.s, i + 1 + (i ? ' chunks' : ' chunk'), 1.4 + i * .3); }); s.w(2.6); });
    s.step('Now someone asks. The question goes through the same embedding model, so it lands on the same map as the chunks.', 'embed(question)', () => { s.cls(wq, 'on', .1); s.flow([[50, 136], [70, 113], [250, 113], n.e, n.v], 'refund time?', 'val', .34, .1); s.cls(N.e, 'mbox on', 1); s.cls(N.e, 'mbox', 1.5); s.pop(N.v, 1.45, 1.06); s.w(1.75); });
    s.step('The closest chunks come back. They are pasted into the prompt together with the question.', ['prompt = "Answer', 'join(chunks)'], () => { s.cls(wq, ''); s.cls(wv, 'on'); s.cls(N.v, 'chan on'); s.flow([n.v, [350, 160]], '#2', 'val', .4, .1); s.flow([n.v, [350, 160]], '#4', 'val', .4, .4); s.txt(rows[0], 'answer only from these notes', .1); s.txt(rows[1], '#2 refunds within 7 days', .55); s.txt(rows[2], '#4 how to send items back', .85); s.txt(rows[3], 'question: refund time?', 1.2); s.w(1.6); });
    s.step('The model reads the notes and answers from them. It can also name its source, so you can check.', 'return llm', () => { s.cls(wv, ''); s.cls(N.v, 'chan'); s.cls(wp, 'on'); s.flow([[328, 250], n.l], 'prompt', 'val', .4); s.cls(N.l, 'mbox on', .4); s.cls(wa, 'on', 1); s.flow([[286, 330], [50, 330], [50, 214]], '7 days', 'done', .5, 1); s.txt(ans, '"7 days, see note 2"', 1.4); s.cls(N.u, 'chip ok', 2); s.w(2.2); });
    s.step('If the search brings back the wrong chunks, even the best model answers wrongly. So test the search first, then the prompt.', 'store.search', () => { [wp, wa].forEach(w => s.cls(w, '')); s.cls(N.l, 'mbox'); s.cls(N.v, 'chan warn'); s.pop(N.v, .1, 1.1); s.txt(foot, 'bad search, bad answer', .2); s.w(.9); });
  }
};

SC.agent = {
  h: 388, alt: 'An agent looping between thinking, calling a tool and reading the result',
  build(s) {
    const M = [78, 92], T = [78, 262]; const wd = s.wire('M56 130C30 160 30 194 56 224', 'ar'), wu = s.wire('M100 224C126 194 126 160 100 130', 'ar'); const m = s.node(...M, 'brain', 'model', null, 'mbox', 96), t = s.node(...T, 'wrench', 'weather', 'a tool', 'chan', 96); s.t(20, 180, 'act', 'lb'); s.t(142, 180, 'result', 'lb');
    s.box(172, 12, 220, 318, 'what the model sees', null, 'lane'); const L = Array.from({ length: 7 }, (_, i) => ({ k: s.t(186, 58 + i * 38, '', 'lb', 'start'), v: s.t(186, 74 + i * 38, '', 'mono', 'start') })), foot = s.t(200, 366, '', 'big'), rd = s.t(78, 34, '', 'val');
    let n = 0; const say = (k, v, at) => { const l = L[n++]; s.txt(l.k, k, at); s.txt(l.v, v, at); s.fade([l.k, l.v], 0, .01); s.fade([l.k, l.v], 1, .25, at); }, act = (c, r, at) => { s.cls(m, 'mbox on', at); say('model wants', `weather("${c}")`, at + .3); s.cls(wd, 'ar on', at + .5); s.flow([[56, 130], [36, 177], [56, 224]], c, 'val', .25, at + .5); s.cls(m, 'mbox', at + .7); s.cls(t, 'chan on', at + 1); s.cls(wd, 'ar', at + 1.2); s.cls(wu, 'ar on', at + 1.4); s.flow([[100, 224], [120, 177], [100, 130]], r, 'ready', .25, at + 1.4); s.cls(t, 'chan', at + 1.6); say('tool result', r, at + 1.95); s.cls(wu, 'ar', at + 2.1); };
    s.step('A model alone can only write text. An agent is a model that may also use tools, in a loop, until the job is done.', 'def run', () => { s.pop(m); s.pop(t, .3); say('you', 'Pune warmer than Shimla?', .6); s.w(1.1); });
    s.step('Round 1. The model does not know today’s weather, so it asks for a tool. Your own code runs the tool, not the model.', ['reply = llm', 'tools[reply.tool]'], () => { s.txt(rd, 'round 1'); act('Pune', '27 °C', .1); s.w(2.4); });
    s.step('Round 2. The result was added to the conversation. The model reads everything again and sees that a city is missing.', 'messages.append', () => { s.txt(rd, 'round 2'); act('Shimla', '9 °C', .1); s.w(2.4); });
    s.step('Round 3. It has all it needs, so it writes an answer instead of a tool call. That ends the loop.', 'return reply.text', () => { s.txt(rd, 'round 3'); s.cls(m, 'mbox on'); say('model', 'Yes, 27 °C against 9 °C', .5); s.cls(m, 'mbox ok', .9); s.txt(foot, 'no tool call = finished', .9); s.w(1.3); });
    s.step('Always set a limit on rounds. Every round resends the whole conversation, so a confused agent gets slow and expensive.', 'range(max_steps)', () => { s.txt(rd, 'limit: 10'); s.pop(rd, .1, 1.4); s.txt(foot, 'a limit on rounds, always'); s.w(.7); });
  }
};

SC.contextwindow = {
  h: 392, alt: 'Messages filling the context window until old ones must go',
  build(s) {
    const x = 116, w = 190, y0 = 34, H = 300, u = H / 8, col = { sys: 'mbox', old: 'chan', new: 'pbox', ans: 'donebox', sum: 'parkbox' }; s.box(x - 8, y0 - 8, w + 16, H + 16, null, null, 'ghost'); s.t(x + w / 2, 16, 'context window: 8,000 tokens', 'lb');
    const blk = (t, k, slot, h) => { const b = s.box(x, y0 + slot * u + 2, w, h * u - 4, t, null, col[k], { c: 1, r: 8 }); return b; }, cy = (slot, h) => y0 + (slot + h / 2) * u, sys = blk('instructions', 'sys', 0, .8), ans = blk('room for the answer', 'ans', 6.5, 1.5), h = [1, 2, 3].map((n, i) => blk('message ' + n, 'old', .8 + i * 1.5, 1.5)), q = blk('your question', 'new', 5.3, 1.2); s.hide([...h, q, ans]);
    const foot = s.t(200, 378, '', 'big'), m4 = blk('message 4', 'old', 3.8, 1.5), sum = blk('short summary', 'sum', .8, .8); s.hide([m4, sum]); const side = s.t(324, 146, '', 'nm sm', 'start'), sd2 = s.t(324, 163, '', 'nm sm', 'start');
    s.step('The context window is everything the model can see at once. What is not in here does not exist for it.', 'window, reserve', () => { s.pop(sys, 0, 1.04); s.w(.7); });
    s.step('It has to hold the instructions, the conversation, your question, and also the space for the answer.', ['room = window', 'count(system)'], () => { [...h, q, ans].forEach((b, i) => { s.fade(b, 1, .2, i * .25); s.pop(b, i * .25, 1.04); }); s.w(1.7); });
    s.step('The chat goes on and it is full. A new message fits only if something else leaves. Usually the oldest goes first.', 'reversed(history)', () => { s.fade(m4, 1, .2); m4.v.x = 460; s.mv(h[0], -130, null, .7, .3); s.fade(h[0], 0, .2, .85); s.cls(h[0], 'chan err', .2); [h[1], h[2]].forEach((b, i) => s.mv(b, null, cy(.8 + i * 1.5, 1.5), .5, .8)); s.mv(m4, x + w / 2, cy(3.8, 1.5), .6, 1.1); s.txt(foot, 'message 1 is gone', .9); s.w(1.8); });
    s.step('Now the model truly does not know message 1. It is not "forgetting": the text was simply never sent again.', null, () => { s.pop(foot); s.w(.6); });
    s.step('A better way: replace the old part with a short summary, and keep the latest messages word for word.', 'summarise(old)', () => { s.mv(h[1], -130, null, .6); s.fade(h[1], 0, .2, .5); s.show(sum, .4); s.pop(sum, .5, 1.1); s.mv(h[2], null, cy(1.6, 1.5), .5, .6); s.mv(m4, null, cy(3.1, 1.5), .5, .7); s.txt(foot, 'summary + latest messages', .6); s.w(1.3); });
    s.step('Even inside the window, not every place is equal. Studies found that facts in the middle of a long text are used worst.', '[system, *recent', () => { [sys, q].forEach(b => s.pop(b, .1, 1.05)); [h[2], m4].forEach(b => s.fade(b, .35, .4, .3)); s.txt(side, 'weaker', .4); s.txt(sd2, 'here', .4); s.txt(foot, 'important things: start or end', .4); s.w(1); });
  }
};

SC.lora = {
  h: 340, alt: 'A frozen weight matrix plus the product of two thin matrices',
  build(s) {
    const z = 13, gp = 3, W = s.grid(8, 100, 8, 8, z, { gap: gp, cls: 'ready' }), B = s.grid(166, 100, 8, 2, z, { gap: gp }), D = gridOf(s, 214, 100, 8, 8, z, { gap: gp, cls: 'block' }), A = s.grid(214, 56, 2, 8, z, { gap: gp }), val = (r, c) => .25 + ((r * 5 + c * 3) % 7) / 10, a = (r, c) => .3 + ((r * 3 + c * 5) % 6) / 9, b = (r, c) => .3 + ((r * 5 + c * 2) % 6) / 9; s.hide(D.bg);
    s.t(70, 90, 'W', 'nm'); const lb = s.t(180, 90, 'B', 'nm'), la = s.t(354, 76, 'A', 'nm', 'start'), pl = s.t(149, 168, '+', 'big'), dl = s.t(277, 244, '', 'nm sm'), wl = s.t(70, 244, '', 'nm sm'), foot = s.t(200, 318, '', 'big'), pc = s.t(200, 286, '', 'val'); const Bb = [...B.cells], Aa = [...A.cells];
    s.step('A trained model has large weight matrices. Retraining all of them for one task is expensive and needs a lot of memory.', 'W = rng', () => { W.fill(Array.from({ length: 8 }, (_, r) => Array.from({ length: 8 }, (_, c) => val(r, c))), .2, 0, .012); s.w(1.1); });
    s.step('LoRA leaves them alone. The original weights are frozen: nothing in this block changes any more.', '# frozen', () => { W.cells.forEach(c => s.fade(c, .22, .4)); s.txt(wl, 'frozen'); s.pop(wl, .2); s.w(.8); });
    s.step('Beside it come two thin matrices, A and B. Only these are trained. Here that is 32 numbers next to 64.', ['# trained', 'starts at 0'], () => { A.fill([0, 1].map(r => Array.from({ length: 8 }, (_, c) => a(r, c))), .2, 0, .04); B.fill(Array.from({ length: 8 }, (_, r) => [0, 1].map(c => b(r, c))), .2, .4, .04); s.txt(pc, 'trained: A and B', .3); s.w(1.5); });
    s.step('Multiplied together they give a full-size correction. Two thin strips are enough to describe it, because the change is simple.', 'x @ A.T', () => { s.show(D.bg); for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) D.set(r, c, Math.min(1, (b(r, 0) * a(0, c) + b(r, 1) * a(1, c)) * .8), .2, .2 + (r + c) * .09); s.txt(dl, 'B × A: the change', .3); s.w(1.8); });
    s.step('At real size the difference is dramatic. A 4096 × 4096 matrix has 16.8 million weights. With 8 columns, LoRA trains 65,536.', 'A.size + B.size', () => { s.count(pc, 100, .39, 1.2, .1, v => (v < 1 ? v.toFixed(2) : Math.round(v)) + '% of the weights trained'); s.txt(foot, '16.8 million against 65,536', .8); s.w(1.5); });
    s.step('After training you can add the change into W, or keep it as a small file and swap it: one base model, many specialists.', 'W_merged', () => { D.cells.forEach((c, i) => { const [x, y] = W.at(Math.floor(i / 8), i % 8); s.mv(c, x, y, .7, (i % 8) * .03); }); s.fade([pl, dl], 0, .3); s.txt(wl, 'W + change', .8); s.fade([...D.bg], .3, .3); s.txt(pc, ''); s.txt(foot, 'small file, new skill', .7); s.w(1.3); });
  }
};

/* ---------- part 5: images ---------- */
SC.diffusion = {
  h: 392, alt: 'A pixel picture of a cat dissolving into noise and appearing again',
  build(s) {
    const pic = ['............', '.#........#.', '.##......##.', '.##########.', '.##########.', '.##o####o##.', '.##########.', '.####oo####.', '.##########.', '..########..', '...######...', '............'], N = 12, px = pic.join('').split('').map(c => c === '#' ? .85 : c === 'o' ? .12 : .1), rnd = i => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); }, noise = px.map((_, i) => .05 + rnd(i) * .9), g = s.grid(62, 34, N, N, 20, { gap: 3 });
    const at = (k, d, t) => g.cells.forEach((c, i) => s.fade(c, px[i] * (1 - k) + noise[i] * k, d, t)), lab = s.t(200, 24, '', 'nm'), bar = s.bar(100, 326, 0, 10, 'hot', 238), foot = s.t(200, 374, '', 'big'); s.t(8, 335, 'noise', 'lb', 'start'); const nv = s.t(392, 335, '0%', 'val', 'end'); let last = 0;
    const lvl = (k, d, t) => { at(k, d, t); s.wd(bar, 238 * k, d, t); s.count(nv, last * 100, k * 100, d, t, pct); last = k; };
    g.cells.forEach((c, i) => { c.v.o = px[i]; });
    s.step('How do you teach a model to draw? Start with a finished picture, and destroy it.', 'def training_example', () => { s.txt(lab, 'a training picture'); s.w(.8); });
    s.step('Random noise is mixed in, a little more each time, until nothing of the picture is left.', '* noise)', () => { s.txt(lab, 'adding noise'); [.3, .6, 1].forEach((k, i) => lvl(k, .6, i * .9)); s.w(2.5); });
    s.step('The model sees the noisy version and has to guess which noise was added. It practises this on huge numbers of pictures.', 'learn to guess', () => { s.txt(lab, 'which part is noise?'); lvl(.6, .6, .1); s.txt(foot, 'guess the noise', .5); s.pop(foot, .5); s.w(1.1); });
    s.step('Now the trick: to make something new, begin with pure noise. There is no picture in here yet.', '# pure noise', () => { s.txt(lab, 'pure noise'); lvl(1, .5, .1); s.txt(foot, 'a new start'); s.w(.9); });
    s.step('Ask the model what looks like noise, take a little of it away, and ask again. Step by step a picture appears.', ['guess = model', 'for t in reversed'], () => { s.txt(lab, 'removing noise'); [.82, .64, .46, .28, .12, 0].forEach((k, i) => { lvl(k, .45, i * .65); s.txt(foot, `step ${i + 1} of 6`, i * .65); }); s.w(4); });
    s.step('Your text guides every step. The model is told "a cat", so it removes whatever does not look like one.', null, () => { s.txt(lab, 'prompt: "a cat"'); s.pop(lab, .1, 1.2); s.txt(foot, 'from noise to picture'); s.w(.8); });
  }
};

/* ---------- still diagrams, one per topic ---------- */
const arrow = (s, d, c = 'ar') => over(s, s.wire(d, c));
const L2 = (s, x, y, a, b, an = 'middle') => { s.t(x, y, a, 'lb', an); if (b) s.t(x, y + 16, b, 'lb', an); };

DG.bigpicture = { h: 440, alt: 'Map of the guide: text becomes tokens and embeddings, passes through transformer blocks and becomes the next word, with training, speed tricks and tools around it',
  draw(s) {
    const x = 128, w = 176; [['your text', null, 30, 'chip'], ['tokens', 'pieces with a number', 88, 'chan'], ['embeddings + position', 'meaning and place', 150, 'chan']].forEach(([a, b, y, c]) => s.box(x - w / 2, y - 21, w, 42, a, b, c, { c: 1 }));
    s.box(x - w / 2 - 6, 192, w + 12, 128, null, null, 'room'); s.box(x - w / 2 + 4, 204, w - 8, 42, 'attention', 'words share information', 'mbox', { c: 1 }); s.box(x - w / 2 + 4, 262, w - 8, 42, 'small network', 'each word thinks', 'mbox', { c: 1 }); s.t(x + w / 2 + 12, 188, '× 32 layers', 'lb', 'end');
    s.box(x - w / 2, 346, w, 34, 'odds for the next word', null, 'chan', { c: 1 }); s.box(x - w / 2, 402, w, 32, 'one word is drawn', null, 'donebox', { c: 1 });
    ['M128 51V63', 'M128 109V125', 'M128 171V188', 'M128 246V258', 'M128 320V342', 'M128 380V398'].forEach(d => arrow(s, d)); arrow(s, 'M40 418H20V30H36', 'ar on');
    const rx = 258, side = (y, h, icon, t, a, b) => { s.box(rx, y, 134, h, null, null, 'pbox'); s.icon(rx + 20, y + 22, icon, 20); s.t(rx + 36, y + 27, t, 'nm sm', 'start'); s.t(rx + 12, y + 50, a, 'lb', 'start'); if (b) s.t(rx + 12, y + 66, b, 'lb', 'start'); };
    side(10, 78, 'files', 'Part 4', 'documents, tools', 'and memory go in'); arrow(s, 'M258 40H220'); side(186, 78, 'target', 'Part 1', 'training sets', 'all the weights'); arrow(s, 'M258 226H226'); side(272, 78, 'gauge', 'Part 3', 'tricks that make', 'it fast and cheap'); arrow(s, 'M258 300H226'); side(100, 78, 'layers', 'Part 2', 'the middle: how', 'a transformer works'); arrow(s, 'M258 146H220'); side(358, 78, 'image', 'Part 5', 'pictures: another', 'method, diffusion');
  } };

DG.network = { h: 262, alt: 'One unit: three inputs times their weights, added up',
  draw(s) {
    const y = [46, 116, 186], m = [77, 116, 155]; [['0.8', '× 0.9 = 0.72'], ['0.1', '× 0.2 = 0.02'], ['0.6', '× −0.1 = −0.06']].forEach(([a, b], i) => { s.tok(a, 34, y[i], 'ready', 20); s.wire(`M54 ${y[i]}L232 116`, i < 1 ? 'on' : i < 2 ? '' : 'bad'); s.box(72, m[i] - 15, 128, 30, b, null, 'mbox', { c: 1, r: 8 }); });
    s.box(232, 84, 72, 64, 'add up', '0.68', 'pbox on', { c: 1 }); arrow(s, 'M304 116H342'); s.tok('.7', 366, 116, 'run', 20); L2(s, 34, 226, 'inputs'); L2(s, 136, 200, 'times the weight'); L2(s, 268, 172, 'below 0?', 'then use 0'); L2(s, 366, 158, 'result'); s.t(200, 254, 'one single unit, seen up close', 'nm sm');
  } };

DG.gradient = { h: 290, alt: 'The training loop: guess, measure the error, find the slope, take a step, repeat',
  draw(s) {
    const n = [[104, 62, 'sparkles', 'guess', 'the model tries'], [296, 62, 'target', 'measure', 'how wrong was it?'], [296, 206, 'chart-line', 'find the slope', 'which way is better?'], [104, 206, 'sliders', 'small step', 'nudge the weights']]; n.forEach(([x, y, i, t, b], k) => s.node(x, y, i === 'sliders' ? 'settings' : i, t, b, ['pbox', 'pbox err', 'pbox', 'pbox on'][k], 136, 80));
    arrow(s, 'M172 62H224'); arrow(s, 'M296 102V162'); arrow(s, 'M228 206H176'); arrow(s, 'M104 166V106'); s.t(200, 130, 'repeat', 'big'); s.t(200, 148, 'many thousand times', 'lb'); s.t(200, 278, 'each round the error gets a little smaller', 'nm sm');
  } };

DG.backprop = { h: 258, alt: 'Forward pass on top, error sent back below',
  draw(s) {
    const X = [48, 146, 244, 348]; ['input', 'layer 1', 'layer 2', 'answer'].forEach((t, i) => s.box(X[i] - 40, 96, 80, 50, t, null, i === 0 ? 'chan' : i === 3 ? 'pbox err' : 'mbox', { c: 1 })); [0, 1, 2].forEach(i => { arrow(s, `M${X[i]} 92C${X[i]} 60 ${X[i + 1]} 60 ${X[i + 1]} 90`, 'ar on'); });
    [2, 1].forEach(i => arrow(s, `M${X[i + 1]} 150C${X[i + 1]} 186 ${X[i]} 186 ${X[i]} 152`, 'ar warn')); s.t(200, 40, '1. forward: make a guess', 'nm sm'); s.t(248, 200, '2. backward: who caused the error?', 'nm sm'); s.t(134, 224, '“a lot”', 'val'); s.t(248, 224, '“a little”', 'val'); s.t(200, 250, '3. every weight gets its own correction', 'nm sm');
  } };

DG.tokens = { h: 270, alt: 'A sentence cut into six tokens, each with a number',
  draw(s) {
    s.box(50, 12, 300, 40, 'The cat sat on the mat', null, 'chip', { c: 1 }); arrow(s, 'M200 54V72'); s.t(214, 68, 'cut into pieces', 'lb', 'start'); const w = s.words(['The', 'cat', 'sat', 'on', 'the', 'mat'], 200, 96, { gap: 18, cls: 'ready' }); const id = [976, 9059, 10139, 402, 290, 2450];
    w.forEach((o, i) => { arrow(s, `M${o.cx} 112V134`); s.t(o.cx, 152, String(id[i]), 'mono'); }); arrow(s, 'M200 164V186'); s.t(214, 180, 'look up each number', 'lb', 'start'); s.node(200, 222, 'brain', 'model', 'sees only numbers', 'mbox', 150, 70);
  } };

DG.embeddings = { h: 268, alt: 'Table of words with scores for animal, food and vehicle',
  draw(s) {
    const R = [['cat', .9, .1, 0], ['dog', .8, .2, .1], ['mango', .1, .9, 0], ['bus', 0, .1, .9]], C = ['animal?', 'food?', 'vehicle?'], g = s.grid(100, 44, 4, 3, 42, { gap: 5 }); C.forEach((c, i) => s.t(g.at(0, i)[0], 34, c, 'lb')); R.forEach((r, i) => { s.t(90, g.at(i, 0)[1] + 5, r[0], 'nm', 'end'); r.slice(1).forEach((v, c) => { g.cell(i, c).v.o = Math.max(.06, v); }); }); R.forEach((r, i) => r.slice(1).forEach((v, c) => s.t(g.at(i, c)[0], g.at(i, c)[1] + 4.5, v.toFixed(1), v > .5 ? 'dark' : 'mono')));
    over(s, s.wire('M250 48H262V134H250', 'on')); s.t(272, 86, 'similar rows:', 'nm sm', 'start'); s.t(272, 104, 'similar meaning', 'lb', 'start'); over(s, s.wire('M250 192H262V228H250', 'warn')); s.t(272, 206, 'different row:', 'nm sm', 'start'); s.t(272, 224, 'another world', 'lb', 'start'); s.t(200, 258, 'one row of numbers per word', 'nm sm');
  } };

DG.position = { h: 262, alt: 'Without positions two sentences look the same, with positions they differ',
  draw(s) {
    const row = (y, W, n) => W.forEach((t, i) => { s.item(t, 60 + i * 66, y, n ? 'val' : 'ready', 56); if (n) s.t(60 + i * 66, y + 27, 'place ' + (i + 1), 'lb'); });
    s.t(8, 22, 'Without position', 'nm', 'start'); row(48, ['dog', 'bites', 'man'], 0); row(80, ['man', 'bites', 'dog'], 0); over(s, s.wire('M232 38H244V92H232', 'bad')); s.t(256, 60, 'same three words:', 'nm sm', 'start'); s.t(256, 78, 'no difference', 'lb', 'start');
    s.t(8, 134, 'With position', 'nm', 'start'); row(162, ['dog', 'bites', 'man'], 1); row(214, ['man', 'bites', 'dog'], 1); over(s, s.wire('M232 152H244V240H232', 'on')); s.t(256, 192, 'different places:', 'nm sm', 'start'); s.t(256, 210, 'different meaning', 'lb', 'start');
  } };

DG.attention = { h: 322, alt: 'A query compared with the keys of earlier words, giving shares of their values',
  draw(s) {
    s.box(8, 112, 98, 64, '"it" asks', 'which thing?', 'pbox on', { c: 1 }); s.t(57, 100, 'query', 'lb'); s.t(192, 22, 'key: what I am', 'lb'); s.t(298, 22, 'match', 'lb'); s.t(362, 22, 'value', 'lb');
    [['cat', 'an animal', '70%', 176, 'on'], ['sat', 'an action', '10%', 40, ''], ['the', 'a small word', '5%', 22, '']].forEach(([w, k, p, b, c], i) => { const y = 64 + i * 74; s.box(140, y - 26, 104, 52, w, k, 'chan' + (i ? '' : ' on'), { c: 1 }); s.wire(`M106 144L140 ${y}`, c); s.t(298, y + 5, p, i ? 'mono' : 'val'); s.wire(`M244 ${y}H274`, c); s.wire(`M320 ${y}H340`, c); s.item(w, 362, y, i ? 'idle' : 'val', 44); });
    arrow(s, 'M362 78V256', 'ar on'); s.box(96, 258, 296, 40, 'new "it" = 70% cat + a little of the rest', null, 'donebox', { c: 1 }); s.t(200, 316, 'the rest (15%): "as" and "it" itself', 'lb');
  } };

DG.multihead = { h: 262, alt: 'A sentence read by three heads whose notes are joined',
  draw(s) {
    s.box(60, 10, 280, 38, 'the cat sat as it slept', null, 'chip', { c: 1 }); const X = [70, 200, 330]; [['head 1', 'who is "it"?', 'user'], ['head 2', 'what came before?', 'route'], ['head 3', 'who does what?', 'eye']].forEach(([a, b, i], k) => { arrow(s, `M200 50C200 70 ${X[k]} 62 ${X[k]} 82`); s.node(X[k], 124, i, a, b, ['pbox on', 'chan', 'mbox'][k], 122, 78); arrow(s, `M${X[k]} 164C${X[k]} 186 200 178 200 198`); });
    s.box(80, 202, 240, 42, 'notes joined into one', 'a fuller picture of every word', 'donebox', { c: 1 });
  } };

DG.block = { h: 250, alt: 'Tokens pass through a stack of identical blocks and end as odds for the next word',
  draw(s) {
    s.box(8, 76, 76, 64, 'words', 'as numbers', 'chan', { c: 1 }); arrow(s, 'M84 108H98'); [0, 1, 2].forEach(i => s.box(102 + i * 58, 58, 52, 100, i < 2 ? 'block' : '…', i < 2 ? String(i + 1) : '', 'mbox', { c: 1 })); s.box(276, 58, 52, 100, 'block', '32', 'mbox', { c: 1 }); arrow(s, 'M328 108H340'); s.box(344, 76, 48, 64, 'odds', null, 'donebox', { c: 1 });
    over(s, s.wire('M102 48V40H328V48')); s.t(215, 30, 'same design, different weights', 'nm sm'); s.t(8, 208, 'early: word forms, grammar', 'lb', 'start'); s.t(8, 224, 'middle: meaning and facts', 'lb', 'start'); s.t(8, 240, 'late: choosing the next word', 'lb', 'start'); s.t(392, 240, 'a rough picture', 'lb', 'end');
  } };

DG.sampling = { h: 214, alt: 'A scale of temperatures with fitting tasks',
  draw(s) {
    [['0', 'code'], ['0.3', 'facts'], ['0.7', 'e-mails'], ['1', 'stories'], ['1.5+', 'wild ideas']].forEach(([a, b], i) => { const x = 42 + i * 79; s.tok(a, x, 96, ['ready', 'ready', 'done', 'run', 'block'][i], 20); s.t(x, 140, b, 'nm sm'); }); s.wire('M42 96H358', 'pipe'); s.icon(42, 44, 'target', 26); s.icon(200, 44, 'scale', 26); s.icon(358, 44, 'shuffle', 26); s.t(8, 172, 'careful, always similar', 'lb', 'start'); s.t(392, 172, 'surprising, more mistakes', 'lb', 'end'); s.t(200, 204, 'temperature: rough starting points', 'nm sm');
  } };

DG.kvcache = { h: 214, alt: 'A long first phase reading the prompt, then short steps for each word',
  draw(s) {
    s.t(94, 26, '1. read your question', 'nm sm'); s.t(298, 26, '2. write the answer', 'nm sm'); s.box(8, 42, 172, 62, 'whole prompt at once', 'one big job', 'parkbox', { c: 1 }); [0, 1, 2, 3, 4, 5, 6].forEach(i => { s.box(188 + i * 29, 42, 25, 62, null, null, 'pbox on', { r: 6 }); s.t(200.5 + i * 29, 78, 'w' + (i + 1), 'lb'); });
    over(s, s.wire('M8 114V122H180V114', 'warn')); over(s, s.wire('M188 114V122H387V114', 'on')); s.t(94, 142, 'you wait here', 'lb'); s.t(288, 142, 'words appear one by one', 'lb'); s.box(8, 160, 384, 40, 'KV cache: notes, so nothing is read twice', null, 'chan', { c: 1 });
  } };

DG.batching = { h: 262, alt: 'People waiting for a free seat on a GPU; when one leaves, the next gets in',
  draw(s) {
    s.t(56, 24, 'waiting', 'nm sm'); [0, 1, 2].forEach(i => s.tok(['D', 'E', 'F'][i], 56, 60 + i * 52, 'ready', 18)); s.box(140, 12, 130, 208, 'one GPU', null, 'mbox'); [['A', 'done now', 'done'], ['B', 'still writing', 'run'], ['C', 'still writing', 'run']].forEach(([a, b, c], i) => { s.slots(172, 76 + i * 54, 1, 0, 42, 42, 'round'); s.tok(a, 172, 76 + i * 54, c, 17); s.t(198, 80 + i * 54, b, 'lb', 'start'); });
    arrow(s, 'M76 60C110 60 112 76 146 76', 'ar on'); s.t(110, 44, 'gets in', 'lb'); arrow(s, 'M272 76H316', 'ar on'); s.t(294, 64, 'leaves', 'lb'); s.node(354, 76, 'user', 'A', 'finished', 'donebox', 76, 76); s.t(200, 250, 'no seat stays empty while someone waits', 'nm sm');
  } };

DG.quantize = { h: 286, alt: 'A fine ruler and a coarse ruler measuring the same length',
  draw(s) {
    const ruler = (y, n, t, v, c) => { s.box(20, y, 360, 34, null, null, 'chip', { r: 6 }); for (let i = 0; i <= n; i++) over(s, s.wire(`M${28 + i * 344 / n} ${y}V${y + (n < 20 ? 18 : i % 10 ? 9 : 18)}`)); s.t(20, y - 34, t, 'nm sm', 'start'); s.t(380, y - 34, v, 'val', 'end'); };
    ruler(64, 100, 'fine ruler: many bits', '7.34', 'on'); s.bar(28, 48, 252.5, 9, 'ready'); ruler(190, 10, 'coarse ruler: few bits', '7', 'on'); s.bar(28, 174, 240.8, 9, 'run'); s.t(20, 122, 'exact, but every value needs a lot of space', 'lb', 'start'); s.t(20, 248, 'close enough, and takes far less space', 'lb', 'start'); s.t(200, 276, 'same length, simpler number', 'nm sm');
  } };

DG.moe = { h: 262, alt: 'A dense model uses all parts for each word, a mixture of experts uses two of eight',
  draw(s) {
    const half = (x, t, on, a, b) => { s.t(x + 88, 24, t, 'nm'); s.item('word', x + 88, 52, 'ready', 56); for (let i = 0; i < 8; i++) { const cx = x + 25 + (i % 4) * 42, cy = 112 + Math.floor(i / 4) * 42, k = on.includes(i); s.wire(`M${x + 88} 66L${cx} ${cy - 15}`, k ? 'on' : ''); s.box(cx - 17, cy - 15, 34, 30, null, null, k ? 'pbox on' : 'pbox', { r: 8 }); s.tok('', cx, cy, k ? 'run' : 'idle', 6); } s.t(x + 88, 200, a, 'nm sm'); s.t(x + 88, 218, b, 'lb'); };
    half(12, 'normal model', [0, 1, 2, 3, 4, 5, 6, 7], 'everyone works', 'slow for its size'); half(212, 'mixture of experts', [1, 6], 'two of eight work', 'quick for its size'); s.wire('M200 14V224', 'dash'); s.t(200, 252, 'both need all eight in memory', 'nm sm');
  } };

DG.vectorsearch = { h: 222, alt: 'Searching like a journey: flight, train, walk',
  draw(s) {
    [['globe', 'by plane', 'few points', 'the right region'], ['map-pin', 'by train', 'more points', 'the right town'], ['search', 'on foot', 'all points', 'the right door']].forEach(([i, a, b, c], k) => { const x = 66 + k * 134; s.node(x, 70, i, a, b, ['chan', 'chan', 'chan on'][k], 122, 84); s.t(x, 136, ['top layer', 'middle layer', 'bottom layer'][k], 'nm sm'); s.t(x, 154, c, 'lb'); if (k < 2) arrow(s, `M${x + 61} 70H${x + 71}`, 'ar on'); });
    s.box(40, 176, 320, 34, 'big jumps first, small steps last', null, 'donebox', { c: 1 });
  } };

DG.rag = { h: 290, alt: 'Without RAG the model answers from memory, with RAG it reads documents first',
  draw(s) {
    s.t(8, 22, 'Closed-book exam (no RAG)', 'nm', 'start'); s.node(52, 74, 'user', 'question', null, 'chip', 84, 64); arrow(s, 'M94 74H154'); s.node(198, 74, 'brain', 'model', null, 'mbox', 84, 64); arrow(s, 'M240 74H292', 'ar warn'); s.box(296, 48, 96, 52, 'a guess', 'from memory', 'parkbox warn', { c: 1 });
    s.t(8, 142, 'Open-book exam (RAG)', 'nm', 'start'); s.node(52, 194, 'user', 'question', null, 'chip', 84, 64); arrow(s, 'M94 194H108'); s.node(152, 194, 'search', 'search', null, 'chan', 80, 64); arrow(s, 'M192 194H208'); s.node(250, 194, 'brain', 'model', null, 'mbox', 78, 64); arrow(s, 'M289 194H300', 'ar on'); s.box(304, 168, 88, 52, 'answer', 'with source', 'donebox ok', { c: 1 }); s.box(84, 246, 136, 34, 'your documents', null, 'chip', { c: 1 }); arrow(s, 'M152 246V228', 'ar on');
  } };

DG.agent = { h: 282, alt: 'Your code sits between the model and the tools',
  draw(s) {
    s.node(200, 44, 'user', 'you', 'give the goal', 'chip', 110, 70); arrow(s, 'M200 80V110'); s.box(130, 114, 140, 72, 'your code', 'runs the loop,', 'pbox on', { c: 1 }); s.t(200, 178, 'checks permission', 'lb'); s.node(56, 150, 'brain', 'model', 'decides', 'mbox', 92, 76); s.node(344, 150, 'wrench', 'tools', 'do the work', 'chan', 92, 76);
    arrow(s, 'M126 136H106'); arrow(s, 'M104 164H126', 'ar on'); arrow(s, 'M272 136H294', 'ar on'); arrow(s, 'M296 164H274'); s.t(8, 206, 'reads the chat,', 'lb', 'start'); s.t(8, 222, 'asks for a tool', 'lb', 'start'); s.t(392, 206, 'web, database,', 'lb', 'end'); s.t(392, 222, 'e-mail, files', 'lb', 'end'); s.t(200, 246, 'the model never touches a tool itself', 'nm sm'); s.t(200, 268, 'every request goes through your code', 'lb');
  } };

DG.contextwindow = { h: 272, alt: 'A desk with a few papers and a cupboard with everything else',
  draw(s) {
    s.box(8, 34, 132, 190, 'cupboard', null, 'chip'); [['old chats', 'message-square'], ['documents', 'files'], ['database', 'database'], ['the web', 'globe']].forEach(([t, i], k) => { s.icon(32, 82 + k * 36, i, 20); s.t(50, 87 + k * 36, t, 'lb', 'start'); }); s.box(224, 34, 168, 190, 'desk: the context', null, 'room on'); ['instructions', 'last messages', 'two documents', 'your question'].forEach((t, k) => s.box(238, 66 + k * 38, 140, 30, t, null, ['mbox', 'chan', 'chan', 'pbox'][k], { c: 1, r: 8 }));
    arrow(s, 'M142 128H220', 'ar on'); s.t(182, 104, 'only what is', 'lb'); s.t(182, 118, 'laid out', 'lb'); s.t(8, 244, 'invisible to the model', 'lb', 'start'); s.t(308, 244, 'the model reads this', 'lb'); s.t(200, 266, 'the desk has a fixed size', 'nm sm');
  } };

DG.lora = { h: 262, alt: 'One frozen base model with small exchangeable add-ons',
  draw(s) {
    s.box(20, 26, 170, 178, null, null, 'chan'); s.icon(105, 78, 'lock', 32); s.t(105, 122, 'base model', 'nm'); s.t(105, 142, 'frozen', 'lb'); s.t(105, 160, 'many GB', 'val'); s.t(208, 120, '+', 'big'); [['customer support', 'message-square', 1], ['legal texts', 'file-text', 0], ['your writing style', 'book-open', 0]].forEach(([t, i, on], k) => { s.box(226, 26 + k * 62, 166, 54, null, null, on ? 'pbox on' : 'pbox'); s.icon(248, 53 + k * 62, i, 22); s.t(268, 50 + k * 62, t, 'nm sm', 'start'); s.t(268, 67 + k * 62, on ? 'in use now' : 'on the shelf', 'lb', 'start'); });
    s.t(309, 224, 'small files, often under 1 GB', 'lb'); s.t(200, 252, 'swap the add-on, keep the model', 'nm sm');
  } };

DG.diffusion = { h: 252, alt: 'Picture to noise for training, noise to picture for drawing',
  draw(s) {
    const P = ['........', '.#....#.', '.######.', '.#o##o#.', '.######.', '.##oo##.', '..####..', '........'].join('').split('').map(c => c === '#' ? .85 : .1), rnd = i => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); }; [0, .55, 1].forEach((k, j) => { const g = s.grid(12 + j * 136, 74, 8, 8, 11, { gap: 2.2 }); g.cells.forEach((c, i) => { c.v.o = P[i] * (1 - k) + (.05 + rnd(i) * .9) * k; }); });
    arrow(s, 'M20 44H378', 'ar warn'); s.t(200, 32, 'learning: add noise, guess what was added', 'nm sm'); arrow(s, 'M378 204H22', 'ar on'); s.t(200, 228, 'drawing: start with noise, take it away', 'nm sm'); s.t(200, 246, 'your text says what should appear', 'lb');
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
