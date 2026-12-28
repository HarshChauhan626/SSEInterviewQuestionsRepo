{
const GUIDE = {"key":"guide-hld-ad-clicks"};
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
  h: 396, alt: 'A click goes to a small service, into a log, and is counted into minutes',
  params: [{ k: 'x', label: 'What happens?', opts: ['a normal click', 'the same click twice', 'a bot', 'the counter crashes'], def: 'a normal click' }],
  build(s) {
    const x = s.p.x, P = s.node(48, 56, 'smartphone', 'Asha', null, 'pbox', 80, 64), D = s.node(164, 56, 'server', 'door', null, 'mbox', 80, 64), Sh = s.node(344, 56, 'shopping-cart', 'the shop', null, 'chip', 92, 64), L = s.box(8, 132, 384, 56, 'log', null, 'chan'), it = [1, 2, 3].map(i => s.item(i, 70 + (i - 1) * 40, 165, 'ready', 32)), C = s.node(56, 250, 'sigma', 'counter', null, 'mbox', 92, 66), T = s.box(130, 214, 262, 72, null, null, 'chan'), tt = [s.t(146, 240, '20:15', 'mono', 'start'), s.t(146, 268, 'ad 7', 'nm sm', 'start')], n = s.t(376, 262, '1,203', 'huge', 'end'), msg = s.t(200, 320, '', 'nm sm'), foot = s.t(200, 374, '', 'big'); LINK(s, P, D); s.wire('M206 56H294', 'dash'); s.wire('M164 90V128', 'ar'); s.wire('M56 190V213', 'ar'); s.wire('M104 250H126', 'ar'); s.cls(it, 'idle', 0);
    const nw = s.item(4, 190, 165, x === 'a bot' ? 'vio' : 'val', 32); s.hide(nw);
    s.step(x === 'a bot' ? 'A program clicks on an advert, forty times in a minute, to cost a rival money.' : 'Asha taps on an advert for a phone. She wants to see the shop, not to wait for our statistics.', null, () => { s.pop(P, .1); GO(s, P, D, 'click', x === 'a bot' ? 'vio' : 'val', .5, .4); s.w(1.1); });
    s.step('The door only does two things: write one line into the log, and send her on to the shop. That takes a few milliseconds.', null, () => { s.pkt([164, 88], [190, 158], '4', x === 'a bot' ? 'vio' : 'val', .4, .1); s.show(nw, .5); s.pkt([206, 56], [296, 56], 'go', 'done', .5, .3); s.cls(Sh, 'chip ok', .9); s.w(1.3); });
    if (x === 'the same click twice') {
      const d = s.item(4, 230, 165, 'hot', 32); s.hide(d);
      s.step('The network was shaky, and her phone sends the same click again. It has the same number, 4. The log takes everything, it does not think.', null, () => { GO(s, P, D, 'click', 'hot', .4, .1); s.show(d, .7); s.w(1.1); });
      s.step('The counter thinks. It remembers the numbers of the last hour. The first 4 counts, the second one is thrown away.', null, () => { s.cls(nw, 'done', .1); s.txt(n, '1,204', .3); s.pop(n, .3); s.cls(d, 'err', .6); s.shake(d, .6); s.txt(foot, 'collect everything, count once', .9); s.w(1.3); }); return;
    }
    if (x === 'a bot') {
      s.step('We count it. But forty clicks in a minute from one device are not a person. So they are marked: seen, but not to be paid for.', null, () => { s.txt(n, '1,243', .2); s.pop(n, .2); s.txt(msg, 'clicks 1,243, to pay 1,203', .5); s.w(1); });
      s.step('We keep both numbers. The customer sees what was removed and why. If the rule was wrong, we can count again from the log.', null, () => { s.txt(foot, 'mark it, do not delete it', .3); s.pop(msg, .2); s.w(.8); }); return;
    }
    s.step('A little later, the counter reads the line and adds one to the minute 20:15.', null, () => { s.cls(nw, 'done', .3); s.pkt([190, 178], [70, 220], '+1', 'val', .5, .1); s.txt(n, '1,204', .9); s.pop(n, .9); s.w(1.3); });
    if (x === 'the counter crashes') {
      s.step('Then the counter dies. For the clicks, this does not matter. They still go into the log, and Asha still gets to the shop.', null, () => { s.cls(C, 'mbox err', .1); s.shake(C, .1); const q = [5, 6].map((k, i) => s.item(k, 230 + i * 40, 165, 'val', 32)); s.hide(q); q.forEach((o, i) => s.show(o, .5 + i * .3)); s.txt(msg, 'two clicks wait in the log', 1); s.w(1.4); });
      s.step('A new counter starts, reads how far the old one had come, and goes on from there. Nothing is lost, and nothing is counted twice.', null, () => { s.cls(C, 'mbox ok', .2); s.txt(n, '1,206', .8); s.pop(n, .8); s.txt(msg, 'go on after number 4', .3); s.txt(foot, 'the log remembers, the counter may die', .9); s.w(1.3); });
    } else s.step('Some seconds behind is fine. Nobody looks at an advert report with a stopwatch. But in the evening, the number must be right, because it is money.', null, () => { s.txt(foot, 'answer at once, count later, bill exactly', .3); s.w(.8); });
  }
};

SC.window = {
  h: 384, alt: 'Clicks are sorted into minutes by the time they happened. A waiting time lets late clicks arrive',
  build(s) {
    const X = t => 20 + t * 2.9, B = [0, 1].map(m => s.box(X(m * 60) + 1, 44, 172, 92, m ? '20:16' : '20:15', null, 'lane')), C = [[5, 'a'], [20, 'b'], [68, 'c'], [57, 'd'], [82, 'e'], [44, 'f'], [95, 'g'], [35, 'h']], T = C.map(([t, l]) => s.tok(l, 40, 184, 'ready', 11)), wl = s.over(s.wire('M20 76V146', 'warn')), wt = s.t(20, 160, '', 'lb'), n = [0, 1].map(m => s.t(X(m * 60) + 160, 62, '', 'val', 'end')), al = s.t(12, 218, 'they arrive in this order', 'lb', 'start'), msg = s.t(200, 262, '', 'nm sm'), m2 = s.t(200, 290, '', 'lb'), foot = s.t(200, 366, '', 'big'), R = s.box(110, 306, 180, 36, null, null, 'chan'), rt = s.t(200, 329, '20:15 → 4 clicks', 'mono'); s.hide([wl, wt, R, rt]); C.forEach(([t], i) => { T[i].v.x = 34 + i * 47; });
    const put = (i, at) => s.mv(T[i], X(C[i][0]), 104, .5, at);
    s.step('Eight clicks in the order in which they reach us. The advertiser wants to know: how many in each minute?', null, () => { T.forEach((t, i) => s.pop(t, i * .06)); s.w(.9); });
    s.step('Each click brings its own time. a and b happened in the first minute, c in the second one.', 'Math.floor(at / 60)', () => { [0, 1, 2].forEach((i, k) => put(i, .1 + k * .4)); s.txt(n[0], '2', .8); s.txt(n[1], '1', 1.3); s.w(1.5); });
    s.step('Now d comes. It arrives after c, but it happened before: at 20:15:57. The phone was slow. If we had closed the minute already, d would be lost.', null, () => { put(3, .2); s.cls(T[3], 'block', .2); s.txt(n[0], '3', .7); s.pop(n[0], .7); s.txt(msg, 'arrival is not the same as time', .5); s.w(1.2); });
    s.step('So we wait. The line shows how far we are sure: the newest click, minus 30 seconds. A minute is finished only when the line has passed its end.', 'this.wait', () => { s.show([wl, wt], .1); s.txt(wt, 'sure until here', .1); [[4, .3], [5, .8]].forEach(([i, t]) => put(i, t)); s.mv(wl, X(52) - 20, null, .5, .3); s.mv(wt, X(52), null, .5, .3); s.txt(n[1], '2', .8); s.txt(n[0], '4', 1.3); s.txt(msg, '', .1); s.w(1.6); });
    s.step('g happened at second 95. The line moves to 65, over the border. The first minute is finished: four clicks.', 'finished()', () => { put(6, .1); s.mv(wl, X(65) - 20, null, .5, .5); s.mv(wt, X(65), null, .5, .5); s.txt(n[1], '3', .6); s.cls(B[0], 'lane on', 1); s.show([R, rt], 1.1); s.w(1.5); });
    s.step('And h? It is from second 35 and comes very late. It is not lost. It stands in the log, and tonight we count everything once more.', 'this.late.push', () => { s.cls(T[7], 'err', .1); s.shake(T[7], .2); s.txt(msg, 'too late for now, right tonight', .3); s.txt(m2, 'wait longer: more complete, but later', .5); s.w(1.1); });
  }
};

SC.hotad = {
  h: 372, alt: 'One famous advert fills a single queue. Spread over several keys, all counters work, and a second step adds up',
  build(s) {
    const X = i => 62 + i * 92, base = 206, C = [0, 1, 2, 3].map(i => s.col(X(i), base, 54, 0, 'ready')), H = [0, 1, 2, 3].map(i => s.col(X(i), base, 54, 0, 'run')), nm = [0, 1, 2, 3].map(i => s.t(X(i), base + 22, 'counter ' + (i + 1), 'lb')), cap = s.over(s.wire('M20 110H380', 'bad')), cl = s.t(380, 102, 'a counter can do this much', 'lb', 'end'), leg = s.t(20, 34, '', 'nm sm', 'start'), keys = [0, 1, 2, 3].map(i => s.t(X(i), base + 44, '', 'mono')), sum = s.box(120, 272, 160, 40, null, null, 'chan'), st = s.t(200, 297, '', 'nm'), foot = s.t(200, 354, '', 'big'); s.hide([sum]); const base4 = [26, 30, 24, 28];
    s.step('The log is divided into queues, and each counter reads one of them. The name of the advert decides which queue. So one advert is always counted in one place.', null, () => { C.forEach((c, i) => s.ht(c, base4[i], .4, .1 + i * .1)); keys.forEach((k, i) => s.txt(k, ['ad 7', 'ad 3', 'ad 5', 'ad 8'][i], .3)); s.w(1); });
    s.step('In the last over, one advert is shown to everybody: number 7. Two million people tap on it.', null, () => { s.txt(leg, 'ad 7: 2,000,000 clicks', .1); s.mv(H[0], null, base - 26, .01, 0); s.ht(H[0], 142, .9, .2); s.cls(H[0], 'err', .9); s.shake(H[0], 1.1); s.w(1.6); });
    s.step('Counter 1 falls behind, and with it every other advert in this queue. The others have nothing to do. More counters do not help.', null, () => { s.pop([C[1], C[2], C[3]], .2, 1.06); s.txt(st, '', .1); s.w(.9); });
    s.step('So a famous advert gets several keys: 7#0, 7#1, 7#2, 7#3. The number of the click decides which one.', 'return fmt.Sprintf', () => { s.ht(H[0], 36, .7, .2); s.cls(H[0], 'run', .5); [1, 2, 3].forEach(i => { s.mv(H[i], null, base - base4[i], .01, .05); s.ht(H[i], 36, .7, .2); }); keys.forEach((k, i) => s.txt(k, '7#' + i, .3)); s.w(1.1); });
    s.step('Now each of them knows a part. A second, small step adds up four numbers each minute. That is no work at all.', null, () => { s.show(sum, .1); [0, 1, 2, 3].forEach(i => s.pkt([X(i), 258], [200, 280], '½ M', 'val', .4, .2 + i * .1)); s.txt(st, 'ad 7: 2 million', .9); s.pop(st, .9); s.w(1.3); });
    s.step('We tried it with 100,000 clicks, 8 queues and 40 percent for one advert. The longest queue went from 47,000 down to 15,000.', 'hot[ad]', () => { s.txt(leg, 'only for famous ones, decided by a list', .2); s.txt(foot, 'divide the famous one, then add up', .5); s.w(.9); });
  }
};

SC.once = {
  h: 384, alt: 'A counter crashes between saving the result and saving its position. Saved together, nothing is counted twice',
  build(s) {
    const L = Array.from({ length: 9 }, (_, i) => s.item(i + 1, 34 + i * 41, 52, 'ready', 34)), mk = s.tok('', 14, 86, 'run', 7), ml = s.t(14, 108, 'read until here', 'lb', 'start'), C = s.node(66, 178, 'sigma', 'counter', null, 'mbox', 96, 70), D = s.box(150, 134, 242, 92, 'database', null, 'chan'), r = [s.t(166, 184, 'clicks', 'nm sm', 'start'), s.t(376, 184, '0', 'val', 'end'), s.t(166, 212, 'position', 'nm sm', 'start'), s.t(376, 212, '0', 'val', 'end')], G = s.box(158, 164, 226, 56, null, null, 'room', { r: 8 }), msg = s.t(200, 268, '', 'nm sm'), foot = s.t(200, 366, '', 'big'), m2 = s.t(200, 296, '', 'mono'); s.hide(G); s.over(G); r.forEach(o => s.over(o)); const pos = (n, at) => { s.mv(mk, n ? 34 + (n - 1) * 41 + 20 : 14, null, .4, at); };
    s.step('Nine clicks in the log. The counter reads some, adds them up, and saves two things: the result, and how far it has read.', null, () => { s.cls(L.slice(0, 3), 'done', .3); pos(3, .3); s.txt(r[1], '3', .8); s.pop(r[1], .8); s.txt(r[3], '3', 1.1); s.pop(r[3], 1.1); s.w(1.5); });
    s.step('It reads three more. It saves the result, six. And then it crashes, before it can save the position.', null, () => { s.cls(L.slice(3, 6), 'done', .2); pos(6, .2); s.txt(r[1], '6', .8); s.pop(r[1], .8); s.cls(C, 'mbox err', 1.2); s.shake(C, 1.2); s.w(1.6); });
    s.step('The new counter asks: how far have we come? The database says three. So it counts 4, 5 and 6 once more.', null, () => { s.cls(C, 'mbox', .1); pos(3, .2); s.cls(L.slice(3, 6), 'block', .6); pos(6, .9); s.txt(r[1], '9', 1.3); s.cls(D, 'chan err', 1.4); s.txt(r[3], '6', 1.5); s.txt(msg, '6 clicks, but we say 9', 1.4); s.w(1.9); });
    s.step('The other order is no better. If we save the position first and then crash, three clicks are never counted.', null, () => { s.txt(m2, 'result first: twice.  position first: never', .2); s.w(.8); });
    s.step('So both are saved in one step. Either result and position are new, or both are old. There is nothing in between any more.', 'BEGIN;', () => { s.cls(D, 'chan', .1); s.show(G, .2); s.txt(r[1], '6', .3); s.txt(r[3], '6', .3); s.cls(L.slice(3, 6), 'done', .3); s.txt(msg, 'one transaction', .3); s.txt(m2, '', .1); s.w(.9); });
    s.step('Crash again, start again: position six, so go on with seven. And if two counters run by mistake, the condition on the old position lets only one win.', 'AND next_offset = 1000', () => { s.cls(C, 'mbox err', .1); s.shake(C, .1); s.cls(C, 'mbox ok', .8); s.cls(L.slice(6), 'done', 1); pos(9, 1); s.txt(r[1], '9', 1.5); s.txt(r[3], '9', 1.5); s.txt(foot, 'result and position belong together', 1.5); s.w(1.9); });
  }
};

SC.dedupe = {
  h: 388, alt: 'Three filters: is the click real, have we seen it, does it look like a person',
  build(s) {
    const Y = [104, 176, 248], F = [['shield-check', 'signature', 'did we show this advert?'], ['hash', 'number', 'seen in the last hour?'], ['user', 'behaviour', 'clicks like a person?']].map(([i, a, b], k) => ({ b: s.box(96, Y[k] - 28, 208, 56, null, null, 'pbox'), i: s.icon(118, Y[k], i, 22), a: s.t(142, Y[k] - 4, a, 'nm sm', 'start'), c: s.t(142, Y[k] + 15, b, 'lb', 'start') })), T = [['4', 'ready'], ['x', 'ready'], ['4', 'ready'], ['5', 'ready'], ['b', 'ready']].map(([l, c], i) => s.tok(l, 136 + i * 32, 38, c, 13)), bin = Y.map(y => s.t(352, y + 26, '', 'lb')), ok = s.box(96, 292, 208, 36, null, null, 'donebox'), ot = s.t(112, 315, 'to pay for', 'nm sm', 'start'), n = s.t(52, 315, '', 'val'), foot = s.t(200, 370, '', 'big');
    s.step('Five clicks arrive. Not all of them are worth money. They go through three questions, the cheapest one first.', null, () => { T.forEach((t, i) => s.pop(t, i * .08)); s.w(.8); });
    s.step('When we showed the advert, we signed the link: advert, time, a number. Click x has a wrong signature. Somebody has made it up.', null, () => { s.cls(F[0].b, 'pbox on', .1); s.mv(T[1], 200, 62, .3, .1); s.mv(T[1], 352, 104, .4, .5); s.cls(T[1], 'err', .5); s.txt(bin[0], 'made up', .9); s.w(1.2); });
    s.step('Two clicks have the number 4. The first one is written down for one hour, with its place in the log. The second one finds it, but at another place. So the click was sent twice.', null, () => { s.cls(F[0].b, 'pbox', .1); s.cls(F[1].b, 'pbox on', .1); s.mv(T[2], 324, 62, .25, .1); s.mv(T[2], 352, 176, .5, .4); s.cls(T[2], 'err', .5); s.txt(bin[1], 'seen before', .9); s.w(1.2); });
    s.step('Click b has a good signature and a new number. But this device has clicked forty times in the last minute. No person does that.', null, () => { s.cls(F[1].b, 'pbox', .1); s.cls(F[2].b, 'pbox on', .1); s.mv(T[4], 330, 62, .25, .1); s.mv(T[4], 352, 248, .6, .4); s.cls(T[4], 'vio', .5); s.txt(bin[2], 'not to pay', 1); s.w(1.3); });
    s.step('4 and 5 are fine. All five are in the log, and two are on the bill.', null, () => { s.cls(F[2].b, 'pbox', .1); [0, 3].forEach((i, k) => { s.via(T[i], [[60 + k * 4, 62], [60 + k * 4, 300]], .3, .1 + k * .2); s.mv(T[i], 224 + k * 40, 310, .3, .8 + k * .2); s.cls(T[i], 'done', 1 + k * .2); }); s.txt(n, '2', 1.3); s.w(1.6); });
    s.step('The first two questions are answered at once. The third one gets better with time, so it is asked again at night, with the whole day in view.', null, () => { s.pop([F[2].b], .2, 1.05); s.txt(foot, 'cheap questions first, hard ones at night', .4); s.w(.8); });
  }
};

SC.fix = {
  h: 376, alt: 'The quick count is shown during the day. At night, everything is counted again from the log, and the bill uses that number',
  build(s) {
    const h = ['18', '19', '20', '21', '22'], q = [60, 84, 150, 118, 70], e = [59, 82, 141, 117, 70], X = i => 66 + i * 68, base = 196, A = q.map((v, i) => s.col(X(i) - 12, base, 20, 0, 'ready')), B = e.map((v, i) => s.col(X(i) + 12, base, 20, 0, 'done')), hl = h.map((t, i) => s.t(X(i), base + 20, t + ' h', 'lb')), k = [s.t(20, 28, 'blue: quick', 'nm sm', 'start'), s.t(380, 28, '', 'nm sm', 'end')], n = [s.t(110, 268, '', 'huge'), s.t(290, 268, '', 'huge')], nl = [s.t(110, 292, 'quick count', 'lb'), s.t(290, 292, '', 'lb')], foot = s.t(200, 358, '', 'big'), msg = s.t(200, 324, '', 'nm sm'); s.wire(`M20 ${base}H380`);
    s.step('All day long, the quick count shows how an advert is doing. It is some seconds behind and nearly right.', null, () => { A.forEach((c, i) => s.ht(c, q[i], .4, .1 + i * .15)); s.count(n[0], 0, 482, 1, .1, v => Math.round(v)); s.w(1.3); });
    s.step('Nearly: some clicks came too late. A program was found out only in the evening. And at 20 h, a rule had a mistake for ten minutes.', null, () => { s.cls(A[2], 'hot', .2); s.shake(A[2], .3); s.txt(msg, 'too much at 20 h', .4); s.w(.9); });
    s.step('The log still has every single click. So at night we count the whole day once more, slowly and with all we know now.', null, () => { s.txt(msg, '', .1); s.txt(k[1], 'green: exact', .2); B.forEach((c, i) => s.ht(c, e[i], .4, .2 + i * .15)); s.count(n[1], 0, 469, 1, .2, v => Math.round(v)); s.txt(nl[1], 'counted again at 2:00', .2); s.w(1.5); });
    s.step('The exact number replaces the quick one. It does not add to it, because it is the whole result for this hour.', null, () => { A.forEach((c, i) => { s.ht(c, 0, .4, .1 + i * .05); }); B.forEach((c, i) => s.mv(c, X(i), null, .4, .2)); s.fade([n[0], nl[0]], .25, .3, .2); s.w(.9); });
    s.step('The customer pays for the exact number. During the day, the screen says “preliminary”. Nobody is surprised.', null, () => { s.pop(n[1], .1); s.txt(nl[1], 'on the bill', .1); s.txt(msg, 'today: preliminary. Yesterday: final', .3); s.w(.8); });
    s.step('And if somebody finds a mistake in the rules next week, we can do the same again. That is the real worth of a log.', null, () => { s.txt(foot, 'quick for the eyes, exact for the money', .3); s.w(.7); });
  }
};
const CN = { app: [56, 50, 'smartphone', 'app'], door: [200, 50, 'server', 'door', 'many', 'mbox'], shop: [344, 50, 'shopping-cart', 'the shop'], log: [200, 164, 'inbox', 'log', 'kept 90 days', 'chan', 104], quick: [56, 164, 'zap', 'quick count', null, 'mbox', 96], night: [344, 164, 'clock', 'night count', null, 'mbox', 96], part: [56, 272, 'sigma', 'add parts', null, 'mbox'], res: [200, 272, 'database', 'minutes', null, 'chan'], bill: [344, 272, 'credit-card', 'bills'], q: [200, 376, 'chart-line', 'reports'], cap: [56, 376, 'gauge', 'budget'] };
SC.grow = GROW('The ad click drawing grows from four boxes to eleven', CN, [
  { cap: 'The first idea: the person goes to the shop, and we add one to a row in the database. This works for a small website.', add: ['app', 'door', 'shop', 'res'], link: [['app', 'door'], ['door', 'shop'], ['door', 'res']], go: [['app', 'door', 'click'], ['door', 'shop', 'go'], ['door', 'res', '+1']], foot: 'one row for each advert' },
  { cap: 'Problem: 50,000 clicks a second for a few rows. And a mistake can never be repaired. So first write each click into a log.', add: ['log'], cut: [['door', 'res']], link: [['door', 'log']], go: [['door', 'log', 'c_81f3']], foot: 'everything else can be made from this' },
  { cap: 'Counters read the log and sort the clicks into minutes. Problem: one advert gets half of all clicks. So it is counted in parts and added up.', add: ['quick', 'part'], link: [['log', 'quick'], ['quick', 'part'], ['part', 'res']], go: [['log', 'quick', 'clicks', 'ready'], ['quick', 'part', '32 parts'], ['part', 'res', '1,204']], foot: 'millions become one number a minute' },
  { cap: 'Now the numbers are used: a live chart for the advertiser, and a budget that stops an advert when its money is gone.', add: ['q', 'cap'], link: [['res', 'q'], ['part', 'cap']], go: [['res', 'q', '1,204', 'ready'], ['part', 'cap', '1,204', 'ready']], foot: 'quick, and nearly right' },
  { cap: 'Problem: some clicks are late, and some bots are found only in the evening. So count the whole day again at night. Bills come only from this.', add: ['night', 'bill'], link: [['log', 'night'], ['night', 'bill']], go: [['log', 'night', 'all day', 'ready'], ['night', 'bill', '1,169', 'done']], foot: 'exact, and it can be repeated' }]);
SC.fails = FAILS('A part of the click system fails. People still reach the shop, the chart gets old, the bill stays right', { app: [56, 50, 'smartphone', 'app'], door: [200, 50, 'server', 'door', null, 'mbox'], log: [344, 50, 'inbox', 'log', null, 'chan'], night: [56, 164, 'clock', 'night count', null, 'mbox', 96], res: [200, 164, 'database', 'minutes', null, 'chan'], quick: [344, 164, 'sigma', 'a counter', null, 'mbox'] },
  [['app', 'door'], ['door', 'log'], ['log', 'quick'], ['quick', 'res'], ['night', 'res']], ['get to the shop', 'see the live chart', 'get the right bill'], {
  'the log': [
    { cap: 'The log takes nothing. The doors keep the clicks on their own disks, and people still get to the shop. The chart stands still.', dead: ['log'], rows: ['works', 'old', 'waits'], foot: 'nobody waits for statistics' },
    { cap: 'The log is back, and the doors send what they have kept. Each click has its own time, so the night count puts it into the right minute.', back: ['log'], go: [['door', 'log', 'kept'], ['door', 'log', 'kept']], rows: ['works', 'works', 'works'], foot: 'only a door that dies now loses clicks' }],
  'a counter': [
    { cap: 'A counter crashes. Its part of the log is not read for some seconds. Nothing is lost, because the log waits.', dead: ['quick'], rows: ['works', 'old', 'works'], foot: 'the log is the memory, not the counter' },
    { cap: 'Another one takes over and begins at the saved position. It reads some clicks a second time. But their result had not been saved before.', back: ['quick'], go: [['log', 'quick', 'again', 'ready'], ['quick', 'res', 'saved']], rows: ['works', 'works', 'works'], foot: 'read twice, counted once' }],
  'the minutes database': [
    { cap: 'The counters cannot save. They stop and try again, and the log grows. The chart shows its last state, with the time.', dead: ['res'], rows: ['works', 'old', 'waits'], foot: 'stop, do not throw away' },
    { cap: 'The copy takes over. Perhaps its last second is missing. But result and position are in the same database, so they still fit together, and we go on from there.', back: ['res'], go: [['log', 'quick', 'clicks', 'ready'], ['quick', 'res', 'saved']], rows: ['works', 'works', 'works'], foot: 'that is why they are saved together' }] });
SC.top = { h: 412, alt: 'Three counters each send their best adverts. The parts of the famous advert must be added up first, otherwise it is missing from the list',
  build(s) {
    const X = [72, 200, 328], box = ['A', 'B', 'C'].map((t, i) => s.box(X[i] - 60, 14, 120, 146, 'counter ' + t, null, 'chan')), data = [[[1, 90], [4, 40], [8, 38], ['7a', 35]], [[2, 75], [5, 60], ['7b', 30]], [[3, 55], ['7c', 28], [6, 20]]], T = data.map((l, i) => l.map(([a, n], k) => [s.t(X[i] - 46, 62 + k * 26, 'ad ' + a, 'nm sm', 'start'), s.t(X[i] + 46, 62 + k * 26, n, 'mono', 'end')])), R = s.box(60, 196, 280, 118, 'the best three', null, 'mbox'), rows = [0, 1, 2].map(k => [s.t(84, 246 + k * 26, '', 'nm sm', 'start'), s.t(316, 246 + k * 26, '', 'mono', 'end')]), msg = s.t(200, 346, '', 'nm sm'), foot = s.t(200, 394, '', 'nm'), set = (L, at) => L.forEach(([a, n], k) => { s.txt(rows[k][0], `${k + 1}.  ad ${a}`, at + k * .15); s.txt(rows[k][1], n, at + k * .15); }), send = at => X.forEach((x, i) => s.pkt([x, 162], [130 + i * 70, 194], 'top 3', 'ready', .5, at + i * .12)); X.forEach((x, i) => LINK(s, box[i], R, 'ar'));
    s.step('Which three adverts had the most clicks in the last hour? Each advert lives in one counter. Only the famous number 7 is spread over all three.', null, () => { T.flat().filter(([a]) => /7/.test(a.v.t)).forEach(p => s.cls(p, 'warn', .3)); s.w(1); });
    s.step('Every minute, each counter adds the new minute and takes away the one that is now too old. Advert 5: plus 9, minus 4.', null, () => { s.txt(T[1][1][1], '+9 −4', .2); s.txt(T[1][1][1], '65', 1.1); s.pop(T[1][1][1], 1.1); s.w(1.5); });
    s.step('Now each counter sends its best three, and we take the best three of all. That looks right. But where is number 7?', null, () => { send(.1); set([[1, 90], [2, 75], [5, 65]], .9); s.cls(R, 'mbox err', 1.4); s.txt(msg, 'the most famous one is missing', 1.4); s.w(1.8); });
    s.step('Its parts look small: 35, 30 and 28. Counter A did not even send its part, because three others were bigger there.', null, () => { [T[0][3], T[1][2], T[2][1]].forEach((p, i) => s.pop(p, .2 + i * .25)); s.txt(msg, '35 + 30 + 28 = 93', .9); s.pop(msg, 1); s.w(1.4); });
    s.step('So the parts of spread adverts are always sent, however small they are. They are added up first, and only then we sort.', 'spread.has(ad))]', () => { send(.1); s.cls(R, 'mbox ok', .9); set([[7, 93], [1, 90], [2, 75]], .9); s.w(1.6); });
    s.step('This list is exact. Each counter sent only a few numbers, although it may know a hundred thousand adverts.', 'lists.flat()', () => { s.txt(msg, '', .1); s.pop(rows[0], .2, 1.1); s.txt(foot, 'first add up, then sort', .3); s.w(.9); });
  } };

DG.bigpicture = PLAN([['0', 'Ask and count', 'who pays for what? how fresh?', 'message-square'], ['8', 'Draw', 'door, log, counter, store', 'boxes'], ['18', 'Go deep', 'minutes, a famous ad, once', 'layers'], ['35', 'Harder questions', 'top ten, views, a wrong rule', 'triangle-alert'], ['42', 'Close', 'what can still go wrong', 'circle-check']]);
DG.picture = ARCH(446, 'Click to door to log. A quick path counts minutes, an exact path counts at night', {
  app: [56, 50, 'smartphone', 'app'], door: [200, 50, 'server', 'door', 'many', 'mbox'], shop: [344, 50, 'shopping-cart', 'the shop'],
  log: [200, 164, 'inbox', 'log', 'kept 90 days', 'pbox on', 104], quick: [56, 164, 'zap', 'quick count', null, 'mbox', 96], night: [344, 164, 'clock', 'night count', null, 'mbox', 96],
  part: [56, 272, 'sigma', 'add parts', null, 'mbox'], res: [200, 272, 'database', 'minutes', null, 'chan'], bill: [344, 272, 'credit-card', 'bills'], q: [200, 376, 'chart-line', 'reports'], cap: [56, 376, 'gauge', 'budget'] },
  [['app', 'door', 1], ['door', 'shop', 2], ['door', 'log', 3], ['log', 'quick', 4], ['quick', 'part', 5], ['part', 'res', 6], ['log', 'night', 7], ['night', 'bill', 8], ['res', 'q'], ['part', 'cap']], 'left: quick. Right: exact');
DG.window = { h: 224, alt: 'How long to wait against how many are missing',
  draw(s) {
    s.t(12, 26, 'wait after the end of a minute', 'nm sm', 'start'); s.t(388, 26, 'still missing', 'nm sm', 'end'); [['5 s', 5, 90], ['30 s', 30, 22], ['5 min', 120, 5]].forEach(([a, w, m], i) => { const y = 44 + i * 42; s.t(12, y + 14, a, 'mono', 'start'); s.bar(70, y, w, 18, i === 1 ? '' : 'ready'); s.bar(388 - m, y, m, 18, 'hot'); }); s.t(200, 190, 'choose the middle, and correct the rest at night', 'nm sm'); s.t(200, 212, 'lengths are examples', 'lb');
  } };
DG.hotad = { h: 236, alt: 'Two levels of adding',
  draw(s) {
    const P = [44, 122, 200, 278, 356]; s.t(12, 24, 'level 1: every second', 'lb', 'start'); P.slice(0, 4).forEach((x, i) => s.box(x - 34, 36, 68, 44, '7#' + i, null, 'pbox on', { c: 1 })); s.box(P[4] - 34, 36, 68, 44, 'ad 3', null, 'pbox', { c: 1 }); s.t(10, 156, 'level 2:', 'lb', 'start'); s.t(10, 173, 'each minute', 'lb', 'start'); s.box(87, 136, 146, 46, 'ad 7', null, 'chan', { c: 1 }); s.box(P[4] - 34, 136, 68, 46, 'ad 3', null, 'chan', { c: 1 }); P.slice(0, 4).forEach(x => s.arrow(`M${x} 82L${160 + (x - 160) * .4} 132`)); s.arrow(`M${P[4]} 82V132`); s.t(200, 216, 'two million become four, four become one', 'nm sm');
  } };
DG.once = { h: 222, alt: 'At most once, at least once, exactly once in effect',
  draw(s) {
    [['save the position first', 'some are missing', 'at most once', 'pbox err'], ['save the result first', 'some count twice', 'at least once', 'pbox warn'], ['save both together', 'right after each crash', 'once, in effect', 'pbox ok']].forEach(([a, b, c, k], i) => { const y = 8 + i * 60; s.box(8, y, 384, 52, null, null, k); s.t(22, y + 23, a, 'nm sm', 'start'); s.t(22, y + 42, b, 'lb', 'start'); s.t(378, y + 32, c, 'nm sm', 'end'); }); s.t(200, 210, 'the log is read again, but the effect is single', 'nm sm');
  } };
DG.dedupe = { h: 214, alt: 'What is stored and what is billed',
  draw(s) {
    [['in the log', 100, 'ready', 'everything'], ['counted', 91, 'ready', 'signed, and only once'], ['to pay', 84, 'done', 'like a person']].forEach(([a, w, c, b], i) => { const y = 20 + i * 50; s.t(12, y + 14, a, 'nm sm', 'start'); s.bar(92, y, w * 1.5, 20, c, 150); s.t(388, y + 14, b, 'lb', 'end'); }); s.t(200, 180, 'show the customer all three', 'nm sm'); s.t(200, 202, 'lengths are examples', 'lb');
  } };
DG.fix = { h: 232, alt: 'Two ways to run quick and exact',
  draw(s) {
    [['two programs', ['quick one: stream', 'exact one: every night', 'the rules exist twice'], 'pbox', 100], ['one program', ['runs all the time', 'for a repair: start it', 'again on the old log'], 'pbox on', 300]].forEach(([t, L, c, x]) => { s.box(x - 94, 12, 188, 134, null, null, c); s.t(x, 38, t, 'nm sm'); L.forEach((l, i) => s.t(x, 72 + i * 26, l, 'lb')); }); s.t(100, 170, '“Lambda”', 'mono'); s.t(300, 170, '“Kappa”', 'mono'); s.t(200, 206, 'both need the complete log', 'nm sm');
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
