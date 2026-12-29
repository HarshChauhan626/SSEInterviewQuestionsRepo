{
const GUIDE = {"key":"guide-hld-social-feed"};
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
  h: 392, alt: 'Asha posts. The post is copied into the lists of her followers, or a star is read later. Ravi opens his list',
  params: [{ k: 'x', label: 'Who posts?', opts: ['Asha, 3 followers', 'a star, 50 million'], def: 'Asha, 3 followers' }],
  build(s) {
    const star = s.p.x !== 'Asha, 3 followers', A = s.node(56, 62, star ? 'sparkles' : 'user', star ? 'star' : 'Asha', null, 'pbox', 88, 66), P = s.node(200, 62, 'database', 'posts', null, 'chan', 92, 66), H = s.node(340, 62, 'workflow', 'helper', null, 'mbox', 92, 66), X = [66, 200, 334], N = ['Ravi', 'Tara', 'Omar'], L = X.map((x, i) => s.box(x - 58, 138, 116, 108, null, null, 'lane')), LN = X.map((x, i) => s.t(x, 164, N[i] + '’s list', 'nm sm')), old = X.map((x, i) => [0, 1].map(k => s.item(['71', '64', '70', '66', '69', '58'][i * 2 + k], x, 196 + k * 26, 'idle', 60))), nw = X.map(x => s.hide(s.item('90', x, 196, 'val', 60))), R = s.node(66, 304, 'smartphone', 'Ravi', null, 'chip', 84, 62), msg = s.t(250, 292, '', 'nm sm'), m2 = s.t(250, 314, '', 'lb'), foot = s.t(200, 374, '', 'big');
    s.step('Each person has a finished list with the numbers of posts. Opening the app only means: read my list.', null, () => { L.forEach((l, i) => s.pop(l, i * .1, 1.04)); s.w(.8); });
    s.step(star ? 'A star writes a post. It is stored once, as number 90.' : 'Asha writes a post. It is stored once, as number 90, and she can go on at once.', null, () => { s.cls(A, 'pbox on', .1); GO(s, A, P, '90', 'val', .5, .2); s.cls(P, 'chan on', .7); s.w(1.1); });
    if (!star) {
      s.step('In the background, a helper asks who follows Asha. Three people. It puts the number 90 on top of their three lists.', null, () => { GO(s, P, H, '90', 'val', .5, .1); s.cls(H, 'mbox on', .6); X.forEach((x, i) => { s.pkt([326, 98], [x, 170], '90', 'val', .5, .8 + i * .2); s.fade(old[i][1], 0, .2, 1.2 + i * .2); s.mv(old[i][0], x, 222, .25, 1.2 + i * .2); s.show(nw[i], 1.4 + i * .2); }); s.w(2.3); });
      s.step('Ravi opens the app. His list is ready: one read, and there is Asha on top. The words and the photo are added at the end.', null, () => { s.cls(H, 'mbox', .1); s.cls(L[0], 'lane on', .2); s.pkt([66, 246], [66, 272], '90, 71', 'done', .5, .4); s.cls(R, 'chip ok', .9); s.txt(msg, 'one read, a few milliseconds', .9); s.txt(foot, 'work when writing, rest when reading', 1.1); s.w(1.5); });
      return;
    }
    s.step('The helper asks how many follow this star: 50 million. Fifty million lists would need minutes, and most of these people are asleep. So it does nothing.', null, () => { GO(s, P, H, '90', 'val', .5, .1); s.cls(H, 'mbox warn', .6); s.txt(msg, '50,000,000 lists? No.', .7); s.w(1.3); });
    s.step('Ravi opens the app. He reads his list. In the same moment, the newest posts of the few stars that he follows are read.', null, () => { s.txt(msg, '', .05); s.cls(H, 'mbox', .05); s.cls(L[0], 'lane on', .1); s.pkt([66, 246], [66, 272], '71, 64', 'ready', .5, .3); s.pkt([200, 96], [110, 292], '90', 'val', .7, .3); s.w(1.3); });
    s.step('Both are put together, newest first. Ravi sees no difference. The star was written once, and not 50 million times.', null, () => { s.cls(R, 'chip ok', .2); s.txt(msg, '90, 71, 64', .3); s.txt(m2, 'his list and one star', .3); s.txt(foot, 'few writers are read later', .7); s.w(1); });
  }
};
SC.fan = {
  h: 384, alt: 'A new post is spread in portions of a thousand followers. A crash in the middle goes on from the last portion',
  build(s) {
    const P = s.node(56, 58, 'list-ordered', 'log', null, 'chan', 84, 64), H = [s.node(170, 58, 'workflow', 'helper 1', null, 'mbox', 92, 64), s.node(290, 58, 'workflow', 'helper 2', null, 'mbox', 92, 64)], B = Array.from({ length: 10 }, (_, i) => s.box(14 + (i % 5) * 76, 128 + (i / 5 | 0) * 50, 68, 42, null, null, 'lane')), T = Array.from({ length: 10 }, (_, i) => s.t(48 + (i % 5) * 76, 154 + (i / 5 | 0) * 50, (i + 1) + ',000', 'lb')), last = s.t(200, 254, 'last: 0', 'mono'), msg = s.t(200, 292, '', 'nm sm'), foot = s.t(200, 366, '', 'big');
    s.step('Asha’s cousin has 10,000 followers. The post is in the log, and one helper takes it.', null, () => { GO(s, P, H[0], '90', 'val', .5, .1); s.cls(H[0], 'mbox on', .6); s.w(1); });
    s.step('It takes 1,000 people at a time and writes the number 90 into their lists. After each portion it knows where it is.', 'activeFollowers(post.author, last, 1000)', () => { [0, 1, 2, 3].forEach(i => { s.cls(B[i], 'donebox', .1 + i * .3); s.pop(B[i], .1 + i * .3, 1.05); s.txt(last, `last: ${i + 1},000`, .2 + i * .3); }); s.w(1.6); });
    s.step('The helper crashes. The log has not heard “done” from it, so another helper gets the same post again.', null, () => { s.cls(H[0], 'mbox err', .1); s.shake(H[0], .2); s.pkt([56, 106], [290, 106], '90', 'val', .7, .8); s.cls(H[1], 'mbox on', 1.5); s.txt(last, 'last: 0', 1.5); s.w(1.8); });
    s.step('It begins at the first person. The lists that have 90 already do not change, because a number can only be in a list once.', 'last = people.at(-1)', () => { B.forEach((b, i) => { s.cls(b, 'donebox', .1 + i * .15); s.pop(b, .1 + i * .15, 1.05); s.txt(last, `last: ${i + 1},000`, .15 + i * .15); }); s.w(1.9); });
    s.step('People who have not opened the app for a month are left out. Their list is built when they come back. That saves most of the work.', 'activeFollowers', () => { [2, 5, 6, 9].forEach((i, k) => { s.cls(B[i], 'lane', .1 + k * .12); s.txt(T[i], 'away', .1 + k * .12); }); s.txt(msg, 'no list for people who do not look', .7); s.txt(foot, 'in portions, twice is harmless', .9); s.w(1.3); });
  }
};
SC.stars = {
  h: 380, alt: 'Three sorted lists are merged. In each step the newest of the first numbers is taken',
  build(s) {
    const D = [['my list', [90, 70, 20]], ['star A', [80, 70, 10]], ['star B', [85]]], y = i => 58 + i * 52, I = D.map(([n, l], i) => { s.t(14, y(i) + 5, n, 'nm sm', 'start'); return l.map((v, k) => s.item(v, 138 + k * 68, y(i), i ? 'vio' : 'ready', 56)); }), out = s.box(14, 226, 372, 66, 'my screen', null, 'chan'), foot = s.t(200, 362, '', 'big'), msg = s.t(200, 318, '', 'nm sm');
    s.step('Ravi follows 300 people, and two of them are stars. So there are three lists. Each one is sorted, newest on the left.', null, () => { I.flat().forEach((o, i) => s.pop(o, i * .07)); s.w(1); });
    s.step('Look only at the first number of each list: 90, 80, 85. The newest one goes to the screen.', 'l[at[i]] > lists[best][at[best]]', () => { [I[0][0], I[1][0], I[2][0]].forEach(o => s.pop(o, .1)); s.cls(I[0][0], 'val', .4); s.mv(I[0][0], 56, 270, .5, .6); s.w(1.3); });
    s.step('Again: 70, 80, 85. And again: 70, 80. We never have to sort everything.', null, () => { s.cls(I[2][0], 'val', .1); s.mv(I[2][0], 128, 270, .5, .2); s.cls(I[1][0], 'val', .9); s.mv(I[1][0], 200, 270, .5, 1); s.w(1.7); });
    s.step('Number 70 is in two lists. Somebody became a star last week. It is shown once.', 'out.at(-1) !== id', () => { s.cls(I[0][1], 'val', .1); s.mv(I[0][1], 272, 270, .5, .2); s.shake(I[1][1], .8); s.cls(I[1][1], 'err', .8); s.w(1.3); });
    s.step('Twenty numbers are enough for one screen. Even 21 lists are merged in a small part of a millisecond. The lists of the stars are in memory, because everybody reads them.', null, () => { s.cls(I[0][2], 'val', .1); s.mv(I[0][2], 344, 270, .5, .2); s.txt(msg, 'a few stars, read by everybody', .6); s.txt(foot, 'small lists first, then merge', .8); s.w(1.2); });
  }
};
SC.page = {
  h: 380, alt: 'While Ravi reads, new posts arrive. Page two by counting shows posts again. Page two by the last number does not',
  params: [{ k: 'x', label: 'How to ask for page 2', opts: ['skip 4', 'after 96'], def: 'skip 4' }],
  build(s) {
    const c = s.p.x === 'after 96', x = i => 32 + i * 48, F = [99, 98, 97, 96, 95, 94, 93, 92], I = F.map((v, i) => s.item(v, x(i), 76, 'idle', 42)), N = [101, 100].map((v, i) => s.hide(s.item(v, x(i), 76, 'vio', 42))), s1 = s.box(24, 148, 160, 124, 'page 1', null, 'chip'), s2 = s.box(216, 148, 160, 124, 'page 2', null, 'chip'), p1 = s.t(104, 218, '', 'nm'), p2 = s.t(296, 218, '', 'nm'), q = s.t(200, 34, '', 'mono'), msg = s.t(200, 304, '', 'nm sm'), foot = s.t(200, 362, '', 'big');
    s.step('Ravi sees page one, with four posts: 99, 98, 97 and 96.', null, () => { s.txt(q, 'give me the first 4', .1); I.slice(0, 4).forEach((o, i) => { s.cls(o, 'done', .2 + i * .1); s.pop(o, .2 + i * .1); }); s.txt(p1, '99 98 97 96', .7); s.w(1.1); });
    s.step('While he reads, two friends post something. Everything moves two places to the right.', null, () => { I.forEach((o, i) => { if (i < 6) s.mv(o, x(i + 2), 76, .4, .1); else s.fade(o, 0, .2, .1); }); s.show(N, .5); N.forEach(o => s.pop(o, .5)); s.w(1.1); });
    if (!c) {
      s.step('The app asks: skip 4, then give me 4. But the first four are now other ones.', null, () => { s.txt(q, 'skip 4, give me 4', .1); [2, 3, 4, 5].forEach((i, k) => s.pop(I[i], .4 + k * .1)); [2, 3, 4, 5].forEach(i => s.cls(I[i], i < 4 ? 'err' : 'val', .4)); s.txt(p2, '97 96 95 94', .8); s.w(1.3); });
      s.step('97 and 96 appear a second time. And the database had to walk over all skipped rows. On page 100 that is a long way.', null, () => { s.cls(s2, 'chip err', .1); s.shake(s2, .2); s.txt(msg, 'two posts shown twice', .3); s.txt(foot, 'counting breaks when the list moves', .6); s.w(1.1); });
    } else {
      s.step('The app asks: give me four that are older than 96. It does not matter how many new ones arrived.', 'WHERE p.id < $2', () => { s.txt(q, 'older than 96, give me 4', .1); I.slice(4, 6).forEach((o, k) => { s.cls(o, 'val', .4); s.pop(o, .4 + k * .1); }); s.txt(p2, '95 94 93 92', .8); s.cls(s2, 'chip ok', .8); s.w(1.3); });
      s.step('Nothing twice, nothing missing. And the index jumps straight to 96, on page 2 and on page 200.', 'ORDER BY p.id DESC', () => { s.txt(msg, 'the new ones wait for “pull to refresh”', .2); s.txt(foot, 'remember where, not how many', .5); s.w(.9); });
    }
  }
};

SC.rank = {
  h: 392, alt: 'Four posts get points for what the reader will probably do. Age makes them smaller. Then the order is mixed',
  build(s) {
    const D = [['cat video', 'cats, 1 h', 150, 'ready'], ['another cat', 'cats, 1 h', 146, 'ready'], ['my sister', 'sister, 6 h', 98, 'vio'], ['advertisement', 'shop, 1 h', 180, 'idle']], y = i => 40 + i * 56, G = D.map(([t, d], i) => [s.box(10, y(i), 380, 48, null, null, 'pbox'), s.t(24, y(i) + 20, t, 'nm sm', 'start'), s.t(24, y(i) + 38, d, 'lb', 'start')]), B = D.map((d, i) => s.bar(150, y(i) + 16, 0, 16, ['ready', 'ready', 'done', 'hot'][i], 224)), msg = s.t(200, 290, '', 'nm sm'), foot = s.t(200, 374, '', 'big');
    s.step('About 500 posts could be shown to Ravi. Which ones first? “Newest first” is honest, but he would miss his sister.', null, () => { G.forEach((g, i) => s.pop(g[0], i * .1, 1.02)); s.w(.9); });
    s.step('For each post, a model guesses what Ravi will do: like it, write a comment, or hide it. This gives points.', '4 * post.pComment', () => { [168, 165, 150, 150].forEach((w, i) => s.wd(B[i], w, .5, .1 + i * .1)); s.w(1); });
    s.step('Hiding costs a lot of points. People hide the advertisement often, so it falls.', '20 * post.pHide', () => { s.wd(B[3], 30, .5, .1); s.cls(B[3], 'err', .1); s.w(.9); });
    s.step('Old posts lose points. But Ravi often writes with his sister, and closeness counts double. She is first, although her post is six hours old.', 'me.close[post.author]', () => { s.wd(B[0], 150, .4, .1); s.wd(B[1], 146, .4, .1); s.wd(B[2], 200, .5, .4); s.txt(msg, 'sister, cat, cat, advertisement', .9); s.w(1.3); });
    s.step('At the end, a simple rule: not twice in a row from the same person. The second cat moves down.', 'p.author !== last', () => { s.txt(msg, 'sister, cat, advertisement, cat', .3); s.pop(msg, .3); s.txt(foot, 'points first, then rules', .7); s.w(1.1); });
  }
};
SC.likes = {
  h: 380, alt: 'Many people like the same post. With one counter they stand in line. With sixteen they do not',
  params: [{ k: 'x', label: 'The counter', opts: ['one row', '16 rows'], def: 'one row' }],
  build(s) {
    const one = s.p.x === 'one row', P = Array.from({ length: 8 }, (_, i) => s.tok('', 34 + i * 47, 48, 'ready', 13)), n = one ? 1 : 8, R = Array.from({ length: n }, (_, i) => s.box(one ? 140 : 12 + i * 47, 150, one ? 120 : 43, 54, null, null, 'chan')), T = R.map((_, i) => s.t(one ? 200 : 33 + i * 47, 183, '0', 'mono')), sum = s.t(200, 246, 'likes: 0', 'nm'), msg = s.t(200, 286, '', 'nm sm'), foot = s.t(200, 362, '', 'big');
    s.step('A goal in the last minute. Thousands of people like the same photo in the same second.', null, () => { P.forEach((p, i) => s.pop(p, i * .06)); s.w(.8); });
    if (one) {
      s.step('All of them want to change one row. The database lets only one in. The others wait.', null, () => { s.mv(P[0], 200, 124, .3, .1); P.slice(1).forEach(p => s.cls(p, 'block', .4)); s.cls(R[0], 'chan on', .4); s.txt(T[0], '1', .6); s.w(1); });
      s.step('One after the other. In our test, 40 people reached about 3,300 likes a second, and the line became longer and longer.', null, () => { P.slice(1, 5).forEach((p, i) => { s.mv(p, 200, 124, .2, .1 + i * .3); s.cls(p, 'run', .1 + i * .3); s.fade(P[i], 0, .1, .1 + i * .3); s.txt(T[0], i + 2, .3 + i * .3); }); s.txt(sum, 'likes: 5', 1.4); s.txt(msg, 'about 3,300 a second', 1.4); s.txt(foot, 'one row is one door', 1.5); s.w(1.9); });
      return;
    }
    s.step('Now the counter has 16 rows. Eight of them are drawn here. Each person goes to the row that fits the number of the person.', 'user_id % 16', () => { P.forEach((p, i) => { s.mv(p, 33 + i * 47, 122, .4, .1); s.cls(p, 'run', .3); s.txt(T[i], '1', .6); s.cls(R[i], 'chan on', .6); }); s.w(1.1); });
    s.step('Nobody has to wait for the others. In our test this was more than three times as fast, about 11,200 a second.', null, () => { [2, 3, 4].forEach((v, k) => T.forEach(t => s.txt(t, v, .1 + k * .25))); s.txt(msg, 'about 11,200 a second', .8); s.w(1.1); });
    s.step('The sum is calculated from time to time and kept in memory. The screen says “32 likes”. A second later it may be 40, and nobody minds.', null, () => { s.txt(sum, 'likes: 32', .2); s.pop(sum, .2); s.txt(foot, 'many doors, one sum', .6); s.w(1); });
  }
};
SC.see = {
  h: 384, alt: 'Five numbers from the list are checked. Deleted, blocked and private posts fall out before the screen',
  build(s) {
    const D = [['15', 'deleted', 0], ['14', 'private', 0], ['13', 'blocked me', 0], ['12', 'private, I follow', 1], ['11', 'fine', 1]], y = i => 40 + i * 42, I = D.map(([n], i) => s.item(n, 46, y(i) + 16, 'ready', 48)), T = D.map(([, t], i) => s.t(96, y(i) + 21, '', 'nm sm', 'start')), V = s.wire('M250 30V250', 'dash'), O = s.box(270, 40, 118, 200, 'screen', null, 'chip'), msg = s.t(200, 292, '', 'nm sm'), foot = s.t(200, 366, '', 'big');
    s.step('Ravi’s list was written over the last days. It only contains numbers. Since then, some things have changed.', null, () => { I.forEach((o, i) => s.pop(o, i * .08)); s.w(.9); });
    s.step('Number 15 was deleted an hour ago. We did not look for it in a million lists. We just notice it now.', 'NOT p.deleted', () => { s.txt(T[0], D[0][1], .1); s.cls(I[0], 'err', .4); s.shake(I[0], .4); s.w(1); });
    s.step('The author of 14 has made her account private, and Ravi does not follow her. The author of 13 has blocked him. Both must not appear.', 'NOT EXISTS', () => { [1, 2].forEach((i, k) => { s.txt(T[i], D[i][1], .1 + k * .5); s.cls(I[i], 'err', .4 + k * .5); s.shake(I[i], .4 + k * .5); }); s.w(1.5); });
    s.step('12 is private too, but Ravi follows this person. 11 is fine. These two go to the screen, in the order of the list.', 'ORDER BY l.place', () => { [3, 4].forEach((i, k) => { s.txt(T[i], D[i][1], .1 + k * .3); s.cls(I[i], 'done', .3 + k * .3); s.mv(I[i], 329, 104 + k * 50, .5, .8 + k * .3); }); s.w(1.8); });
    s.step('We wanted twenty and got fewer? Then take more numbers from the list. So always read some more than you need.', null, () => { s.txt(msg, 'read 30, check, show 20', .1); s.txt(foot, 'the list is a hint, this check decides', .4); s.w(.8); });
  }
};
const FDN = { app: [56, 50, 'smartphone', 'app'], feed: [200, 50, 'server', 'feed', 'merge, check', 'mbox'], red: [344, 50, 'zap', 'lists', 'numbers', 'chan'], post: [56, 162, 'server', 'posts', 'writing', 'mbox'], db: [200, 162, 'database', 'database', 'posts, follows', 'chan', 112], hot: [344, 162, 'sparkles', 'stars', 'in memory', 'chan'], img: [56, 274, 'image', 'photos', 'CDN', 'pbox'], log: [200, 274, 'list-ordered', 'log', null, 'chan'], fan: [344, 274, 'workflow', 'helpers', 'spread', 'mbox'], like: [56, 374, 'chart-line', 'likes', null, 'mbox'], rank: [344, 374, 'brain', 'order', null, 'mbox'] };
SC.grow = GROW('The feed drawing grows from three boxes to eleven', FDN, [
  { cap: 'Three boxes: app, feed, database. “Give me the newest posts of all people I follow.” With a thousand people this is a simple query.', add: ['app', 'feed', 'db'], link: [['app', 'feed'], ['feed', 'db']], go: [['app', 'feed', 'feed?', 'ready'], ['feed', 'db', '300 people', 'ready']], foot: 'correct, but slow for many' },
  { cap: 'Problem: a hundred views for each new post. Asking 300 authors each time is too much. So finished lists wait in memory.', add: ['red'], link: [['feed', 'red']], go: [['feed', 'red', 'my list', 'ready'], ['red', 'feed', '20', 'done']], foot: 'one read instead of 300' },
  { cap: 'Problem: who fills the lists? Writing a post must be quick. So the post goes into a log, and helpers spread it.', add: ['post', 'log', 'fan'], link: [['app', 'post'], ['post', 'db'], ['db', 'log'], ['log', 'fan']], go: [['app', 'post', '90'], ['log', 'fan', '90']], foot: 'the author does not wait' },
  { cap: 'Problem: a star with 50 million followers. Do not spread these posts. Keep them in memory and mix them in when somebody reads.', add: ['hot'], link: [['fan', 'hot'], ['feed', 'hot']], go: [['fan', 'hot', '90'], ['hot', 'feed', '90', 'done']], foot: 'spread the many, read the few' },
  { cap: 'Problem: photos are a thousand times larger than text. They go straight to storage and come back from a CDN.', add: ['img'], link: [['post', 'img']], go: [['post', 'img', 'photo']], foot: 'our servers never see a photo' },
  { cap: 'Problem: people want the best first, and they like a lot. Both get their own service, so the feed stays quick.', add: ['like', 'rank'], link: [['fan', 'rank']], go: [['fan', 'rank', 'points', 'ready']], foot: 'extras must not stop the feed' }]);
SC.fails = FAILS('A part of the feed system fails, and reading, posting and the numbers of likes keep working or stop', { feed: [60, 50, 'server', 'feed', null, 'mbox'], red: [204, 50, 'zap', 'lists', null, 'chan'], rank: [344, 50, 'brain', 'order', null, 'mbox'], post: [60, 164, 'server', 'posts', null, 'mbox'], db: [204, 164, 'database', 'database', null, 'chan', 100], fan: [344, 164, 'workflow', 'helpers', null, 'mbox'] },
  [['feed', 'red'], ['red', 'rank', 'dash'], ['post', 'db'], ['db', 'fan'], ['feed', 'db', 'dash']], ['open the feed', 'write a post', 'see new posts'], {
  'the lists in memory': [
    { cap: 'One part of Redis is gone, and with it the lists of some people. They are only copies, so nothing is lost.', dead: ['red'], rows: ['slower', 'works', 'works'], foot: 'a list can be built again' },
    { cap: 'Whoever opens the app gets a new list from the database: the newest posts of everybody that this person follows.', hot: ['feed'], go: [['feed', 'db', '300 people', 'ready']], rows: ['slower', 'works', 'works'], foot: 'not all at once: limit how many we build' },
    { cap: 'The lists are filling again. The helpers write new posts into them as before.', back: ['red'], rows: ['works', 'works', 'works'], foot: 'people who are away do not need one' }],
  'the helpers': [
    { cap: 'Nobody spreads new posts. Everybody can read and write, but the feed stands still.', dead: ['fan'], rows: ['works', 'works', 'waits'], foot: 'the posts wait in the log' },
    { cap: 'The author must at least see the own post. The app adds it by itself.', hot: ['post'], rows: ['works', 'works', 'waits'], foot: 'read your own writing' },
    { cap: 'The helpers are back and work through the log. After some minutes everything is up to date.', back: ['fan'], rows: ['works', 'works', 'works'], foot: 'late, but complete' }],
  'the order': [
    { cap: 'The service that gives points does not answer within a tenth of a second.', dead: ['rank'], rows: ['simpler', 'works', 'works'], foot: 'do not wait for it' },
    { cap: 'Then we show the newest first. Few people notice, and nobody sees an empty screen.', hot: ['feed'], rows: ['simpler', 'works', 'works'], foot: 'a simple answer is better than none' },
    { cap: 'The points are back, and the next page is sorted well again.', back: ['rank'], rows: ['works', 'works', 'works'], foot: 'no restart, no alarm at night' }] });

DG.bigpicture = PLAN([['0', 'Ask and count', 'who follows how many?', 'message-square'], ['8', 'Draw', 'write a post, open the feed', 'boxes'], ['18', 'Go deep', 'spread, stars, pages, order', 'layers'], ['35', 'Harder questions', 'groups, deleted posts, a viral one', 'triangle-alert'], ['42', 'Close', 'what can still go wrong', 'circle-check']]);
DG.picture = ARCH(446, 'App to feed service and lists on top, writing on the left, log and helpers below', FDN, [['app', 'post', 1], ['post', 'db', 2], ['db', 'log', 3], ['log', 'fan', 4], ['fan', 'hot'], ['app', 'feed', 5], ['feed', 'red', 6], ['feed', 'hot', 7], ['feed', 'db', 8], ['post', 'img'], ['fan', 'rank']], 'write below, read above');
DG.fan = { h: 250, alt: 'Comparison: spread when writing, collect when reading',
  draw(s) { [['spread when writing', ['1 post = 200 writes', 'reading: 1 step', 'good for most people'], 100, 'ok'], ['collect when reading', ['1 post = 1 write', 'reading: 300 steps', 'good for stars'], 300, 'warn']].forEach(([t, L, x, c]) => { s.box(x - 94, 12, 188, 156, null, null, 'pbox ' + c); s.t(x, 42, t, 'nm sm'); L.forEach((l, i) => s.t(x, 80 + i * 32, l, 'lb')); }); s.t(200, 202, 'a post is read 100 times more', 'nm sm'); s.t(200, 224, 'than it is written. So pay early', 'nm sm'); } };
DG.stars = { h: 246, alt: 'Few people have very many followers. They would cause most of the writes',
  draw(s) { [['nearly everybody', 'under 1,000 followers', 34, 'done', 'spread'], ['known people', 'up to 100,000', 130, 'ready', 'spread, slowly'], ['stars', '50,000,000', 330, 'err', 'read later']].forEach(([a, b, w, c, d], i) => { const y = 14 + i * 64; s.t(14, y + 14, a, 'nm sm', 'start'); s.t(386, y + 14, b, 'lb', 'end'); s.bar(14, y + 22, w, 14, c, 372); s.t(14, y + 52, d, 'lb', 'start'); }); s.t(200, 230, 'very few people, most of the work', 'nm sm'); } };
DG.page = { h: 206, alt: 'The cursor is a bookmark at the last post that was seen',
  draw(s) { for (let i = 0; i < 8; i++) s.item(99 - i, 34 + i * 47, 74, i < 4 ? 'done' : 'val', 42); s.wire('M198 40V108', 'bad'); s.t(198, 28, 'bookmark: 96', 'nm sm'); s.t(104, 126, 'seen', 'lb'); s.t(292, 126, 'next page', 'lb'); s.t(200, 166, 'new posts come in on the left', 'nm sm'); s.t(200, 188, 'and do not move the bookmark', 'nm sm'); } };
DG.rank = { h: 262, alt: 'From many posts to twenty in three steps',
  draw(s) { [['about 500 posts', 'my list, stars, some new things', 372, 'chan'], ['points for each one', 'like, comment, hide, age, closeness', 290, 'mbox'], ['rules', 'mixed, not twice, nothing forbidden', 220, 'pbox warn'], ['20 posts', 'my screen', 130, 'pbox ok']].forEach(([a, b, w, c], i) => { const y = 8 + i * 58; s.box(200 - w / 2, y, w, 48, null, null, c); s.t(200, y + 21, a, 'nm sm'); s.t(200, y + 39, b, 'lb'); }); s.t(200, 252, 'much choice, then less and less', 'nm sm'); } };
DG.likes = { h: 236, alt: 'Two tables: who liked it, and how many',
  draw(s) { s.box(8, 12, 186, 140, 'who?', null, 'chan'); ['900  Asha', '900  Ravi', '900  Tara'].forEach((t, i) => s.t(28, 66 + i * 28, t, 'mono', 'start')); s.box(206, 12, 186, 140, 'how many?', null, 'chan'); ['900  row 0   41', '900  row 1   38', '900  row 2   44'].forEach((t, i) => s.t(222, 66 + i * 28, t, 'mono', 'start')); s.t(100, 176, 'exact: my heart is red', 'lb'); s.t(300, 176, 'fast: “1.2 million”', 'lb'); s.t(200, 214, 'two questions, two tables', 'nm sm'); } };
DG.see = { h: 232, alt: 'What is written into lists and what is checked when reading',
  draw(s) { [['in the list', 'only numbers, perhaps old', 'chan'], ['asked when reading', 'deleted? blocked? private?', 'pbox on'], ['added at the end', 'words, photo, name, likes', 'pbox ok']].forEach(([a, b, c], i) => { const y = 10 + i * 60; s.box(8, y, 384, 50, null, null, c); s.t(22, y + 21, a, 'nm sm', 'start'); s.t(22, y + 39, b, 'lb', 'start'); if (i < 2) s.arrow(`M200 ${y + 50}V${y + 59}`); }); s.t(200, 214, 'so “delete” is one change, not a million', 'nm sm'); } };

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
