{
const GUIDE = {"key":"guide-lld-key-value-store"};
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
/* A layer: a box with a name on the left and entries on the right */
const layerBox = (s, x, y, w, name, sub, cls = 'pbox') => { const b = s.box(x, y, w, 52, null, null, cls), t = s.t(x + 12, y + (sub ? 23 : 31), name, 'nm sm', 'start'), u = s.t(x + 12, y + 41, sub, 'lb', 'start'); return { b, t, u, all: [b, t, u], y: y + 26 }; };

SC.play = {
  h: 392, alt: 'Commands on the left change a stack of layers on the right',
  params: [{ k: 'inner', label: 'The inner one ends with', opts: ['commit', 'rollback'], def: 'commit' }, { k: 'outer', label: 'The outer one ends with', opts: ['commit', 'rollback'], def: 'commit' }],
  build(s) {
    const ci = s.p.inner === 'commit', co = s.p.outer === 'commit', X = 158, W = 234, L = [layerBox(s, X, 272, W, 'data', 'the truth', 'chan'), layerBox(s, X, 206, W, 'layer 1', 'outer', 'pbox'), layerBox(s, X, 140, W, 'layer 2', 'inner', 'pbox')], xa = 278, xb = 344, it = (t, x, l, c) => { const o = s.item(t, x, L[l].y, c, 56); s.hide(o); return o; };
    const a0 = it('a = 1', xa, 0, 'done'), a1 = it('a = 2', xa, 1, 'run'), b1 = it('b = 5', xb, 1, 'run'), a2 = it('a = ✕', xa, 2, 'vio'); s.hide([...L[1].all, ...L[2].all]); s.t(8, 22, 'commands', 'nm sm', 'start'); s.t(X, 22, 'what is stored', 'nm sm', 'start');
    const C = ['SET a 1', 'BEGIN', 'SET a 2', 'SET b 5', 'BEGIN', 'DELETE a', 'GET a', ci ? 'COMMIT' : 'ROLLBACK', 'GET a', co ? 'COMMIT' : 'ROLLBACK', 'GET a'].map((t, i) => { const o = s.t(8, 52 + i * 25, t, 'mono', 'start'); s.hide(o); return o; }), ans = s.t(200, 372, '', 'big'); let k = 0; const cmd = at => { s.fade(C[k], 1, .15, at); s.pop(C[k], at); k++; }, put = (o, at) => { s.fade(o, 1, .15, at); s.pop(o, at + .05); };
    s.step('Without a transaction, a command changes the data directly.', null, () => { cmd(0); put(a0, .4); s.w(.9); });
    s.step('BEGIN puts an empty layer on top. From now on all changes go there. The data below does not move.', null, () => { cmd(0); s.fade(L[1].all, 1, .25, .2); cmd(.9); put(a1, 1.2); cmd(1.8); put(b1, 2.1); s.w(2.6); });
    s.step('A second BEGIN, a second layer. DELETE writes a marker. GET looks from the top and finds the marker first: not found.', null, () => { cmd(0); s.fade(L[2].all, 1, .25, .2); cmd(.9); put(a2, 1.2); cmd(2); s.pop(a2, 2.2); s.txt(ans, 'GET a → not found', 2.3); s.pop(ans, 2.3); s.w(2.8); });
    s.step(ci ? 'COMMIT moves the inner layer one level down. The marker replaces the 2. The data still has a = 1.' : 'ROLLBACK throws the inner layer away. The 2 of the outer layer is visible again.', null, () => { cmd(0); s.txt(ans, '', 0); if (ci) { s.fade(a1, 0, .2, .5); s.mv(a2, xa, L[1].y, .5, .3); } else s.fade(a2, 0, .25, .3); s.fade(L[2].all, 0, .3, .6); cmd(1.2); s.pop(ci ? a2 : a1, 1.4); s.txt(ans, ci ? 'GET a → not found' : 'GET a → 2', 1.5); s.pop(ans, 1.5); s.w(2); });
    s.step(co ? 'The outer COMMIT reaches the data. Only now did something really change.' : 'The outer ROLLBACK removes everything since the first BEGIN, even what the inner one had committed.', null, () => { cmd(0); s.txt(ans, '', 0); const top = ci ? a2 : a1; if (co) { s.fade(a0, 0, .2, .5); s.mv(b1, xb, L[0].y, .5, .3); s.cls(b1, 'done', .8); s.mv(top, xa, L[0].y, .5, .3); if (ci) s.fade(top, 0, .2, .9); else s.cls(top, 'done', .8); } else s.fade([top, b1], 0, .25, .3); s.fade(L[1].all, 0, .3, .9); cmd(1.4); s.txt(ans, co ? (ci ? 'GET a → not found' : 'GET a → 2') : 'GET a → 1', 1.7); s.pop(ans, 1.7); s.w(2.2); });
  }
};

SC.choice = {
  h: 350, alt: 'Copy everything, write down old values, or put changes in a layer',
  build(s) {
    const T = ['copy', 'undo list', 'layers'].map((t, i) => s.box(8 + i * 131, 8, 122, 40, t, null, 'pbox', { c: 1 })), foot = s.t(200, 332, '', 'big'), l1 = s.t(104, 82, 'data', 'nm sm'), l2 = s.t(296, 82, '', 'nm sm'), A = Array.from({ length: 12 }, (_, i) => s.item(['a 1', 'b 5', 'c 7'][i] || '·', 44 + (i % 3) * 60, 116 + (i / 3 | 0) * 38, 'ready', 48)), B = A.map((_, i) => s.item(['a 1', 'b 5', 'c 7'][i] || '·', 236 + (i % 3) * 60, 116 + (i / 3 | 0) * 38, 'run', 48)), a2 = s.item('a 2', 44, 116, 'hot', 48), n1 = s.item('a was 1', 296, 116, 'vio', 90), n2 = s.item('a = 2', 296, 116, 'run', 90), res = s.t(200, 294, '', 'lb'); s.hide([...B, a2, n1, n2]);
    const tab = i => T.forEach((t, j) => s.cls(t, j === i ? 'pbox on' : 'pbox'));
    s.step('BEGIN must make it possible to go back. There are three ways to do that.', null, () => { T.forEach((t, i) => s.pop(t, i * .15)); s.w(.8); });
    s.step('Copy all data at BEGIN. It is easy, but with a million keys every BEGIN copies a million entries.', null, () => { tab(0); s.txt(l2, 'copy'); s.show(B, .2, .2); B.forEach((o, i) => s.pop(o, .3 + i * .06)); s.txt(res, 'BEGIN is slow, memory doubles', 1.1); s.txt(foot, 'fine for a first test, not for the answer', 1.1); s.w(1.5); });
    s.step('Change the data directly and write down the old value. ROLLBACK goes through the list from the end and puts the old values back.', null, () => { tab(1); s.fade(B, 0, .2); s.txt(l2, 'undo list', .2); s.txt(res, ''); s.txt(foot, ''); s.fade(A[0], 0, .1, .5); s.fade(a2, 1, .15, .5); s.pop(a2, .5); s.fade(n1, 1, .15, .8); s.pop(n1, .8); s.txt(res, 'the data already shows the unfinished 2', 1.2); s.txt(foot, 'COMMIT is free, others see too much', 1.2); s.w(1.6); });
    s.step('Leave the data alone and put changes in a layer above it. ROLLBACK throws the layer away. COMMIT writes it into the data.', null, () => { tab(2); s.fade(a2, 0, .1); s.fade(A[0], 1, .15); s.fade(n1, 0, .15); s.txt(l2, 'layer 1', .1); s.fade(n2, 1, .15, .4); s.pop(n2, .4); s.txt(res, 'the data stays as it was', .8); s.txt(foot, 'ROLLBACK is free, nobody sees half', .8); s.w(1.2); });
    s.step('Both good ways work for one client. Choose layers, because the next question is “and with many clients?”. Private changes are half of the answer.', null, () => { s.cls(T[2], 'pbox ok'); s.pop(T[2]); s.txt(foot, 'layers: ready for the next question', .2); s.w(.8); });
  }
};

SC.layers = {
  h: 350, alt: 'Get looks in the top layer first and goes down until it finds the key',
  build(s) {
    const L = [layerBox(s, 8, 236, 330, 'data', '', 'chan'), layerBox(s, 8, 164, 330, 'layer 1', '', 'pbox'), layerBox(s, 8, 92, 330, 'layer 2', '', 'pbox')], x = { a: 134, b: 206, c: 278 }, it = (k, v, l, c) => s.item(`${k} = ${v}`, x[k], L[l].y, c, 60), o = { a0: it('a', 1, 0, 'done'), b0: it('b', 5, 0, 'done'), c0: it('c', 7, 0, 'done'), a1: it('a', 2, 1, 'run'), b1: it('b', 6, 1, 'run'), a2: it('a', 3, 2, 'run') }, eye = s.icon(368, 40, 'search', 26), q = s.t(8, 46, '', 'nm', 'start'), foot = s.t(200, 330, '', 'big');
    const find = (key, stop, ans, hit) => { s.txt(q, `GET ${key}`); s.pop(q); s.txt(foot, ''); s.mv(eye, 368, 40, .1); let t = .3; for (let l = 2; l >= stop; l--) { s.mv(eye, 368, L[l].y, .35, t); s.cls(L[l].b, l === stop && hit ? 'pbox ok' : 'pbox on', t + .3); t += .6; } if (hit) s.pop(o[hit], t - .1); s.txt(foot, ans, t); s.w(t + .4); }, rest = () => { s.cls(L[0].b, 'chan'); s.cls([L[1].b, L[2].b], 'pbox'); };
    s.step('Two transactions are open, one inside the other. Each layer holds only what was changed in it.', null, () => { L.forEach((l, i) => s.pop(l.b, i * .2)); s.w(.9); });
    s.step('GET a: the top layer knows it. The answer is 3, and the older values below are never looked at.', ['i := len(d.layers) - 1', 'return c.value, !c.deleted'], () => find('a', 2, 'a → 3', 'a2'));
    s.step('GET b: the top layer has nothing, so look one below. There is a 6.', 'd.layers[i].changes[key]; ok', () => { rest(); find('b', 1, 'b → 6', 'b1'); });
    s.step('GET c: no layer has changed it. The answer comes from the data.', 'v, ok := d.data[key]', () => { rest(); find('c', 0, 'c → 7', 'c0'); });
    s.step('GET d: nobody has it. The second result is false. Without it, “not there” and “empty text” would look the same.', 'return v, ok', () => { rest(); find('d', 0, 'd → not found', null); });
  }
};

SC.hide = {
  h: 330, alt: 'Without a marker, a deleted key comes back from the layer below',
  build(s) {
    const lab = s.t(8, 28, '', 'nm', 'start'), L = [layerBox(s, 60, 172, 280, 'data', '', 'chan'), layerBox(s, 60, 98, 280, 'layer 1', '', 'pbox')], a0 = s.item('a = 1', 250, L[0].y, 'done', 66), a1 = s.item('a = 2', 250, L[1].y, 'run', 66), m = s.item('a = ✕', 250, L[1].y, 'vio', 66), q = s.t(200, 264, '', 'mono'), foot = s.t(200, 310, '', 'big'), eye = s.icon(372, 60, 'search', 24); s.hide([m, eye]);
    s.step('A transaction is open and has set a to 2. The data below still says 1.', null, () => { s.pop(a1); s.w(.6); });
    s.step('DELETE a. The obvious way: remove the entry from the layer.', null, () => { s.txt(lab, 'just remove it'); s.txt(q, 'DELETE a'); s.fade(a1, 0, .3, .4); s.w(.9); });
    s.step('GET a now finds nothing in the layer and looks below. There it is again, with an old value. The deleted key is back.', null, () => { s.txt(q, 'GET a → 1', 1.3); s.fade(eye, 1, .15); s.mv(eye, 372, L[1].y, .3, .2); s.mv(eye, 372, L[0].y, .4, .8); s.cls(a0, 'err', 1.3); s.shake(a0, 1.3); s.txt(foot, 'risen from the dead', 1.3); s.w(1.8); });
    s.step('Instead, write a marker: “this key is deleted here”. It is an entry like any other.', ['deleted bool', 'change{deleted: true}'], () => { s.txt(lab, 'write a marker'); s.cls(a0, 'done'); s.fade(eye, 0, .15); s.txt(foot, ''); s.txt(q, 'DELETE a'); s.fade(m, 1, .15, .3); s.pop(m, .3); s.w(.9); });
    s.step('GET a finds the marker first and stops. The answer is “not found”, and that is correct.', null, () => { s.mv(eye, 372, 60, .05); s.fade(eye, 1, .15, .1); s.mv(eye, 372, L[1].y, .3, .3); s.pop(m, .7); s.txt(q, 'GET a → not found', .8); s.cls(L[1].b, 'pbox ok', .8); s.txt(foot, 'the marker hides what is below', .8); s.w(1.3); });
    s.step('At the last COMMIT, the marker reaches the data. There it is not stored. It really deletes the key.', 'delete(d.data, key)', () => { s.fade(eye, 0, .1); s.txt(q, 'COMMIT'); s.mv(m, 250, L[0].y, .5, .2); s.fade([a0, m], 0, .25, .8); s.fade(L[1].all, 0, .3, .8); s.txt(foot, 'gone for good', .9); s.w(1.3); });
  }
};

SC.merge = {
  h: 360, alt: 'Commit moves a layer one level down, rollback removes it',
  build(s) {
    const Y = [250, 178, 106], L = [layerBox(s, 8, Y[0], 384, 'data', '', 'chan'), layerBox(s, 8, Y[1], 384, 'layer 1', '', 'pbox'), layerBox(s, 8, Y[2], 384, 'layer 2', '', 'pbox')], x = { a: 142, b: 232, c: 322 }, it = (k, v, l, c) => s.item(`${k} = ${v}`, x[k], L[l].y, c, 72), a0 = it('a', 1, 0, 'done'), b0 = it('b', 5, 0, 'done'), a1 = it('a', 2, 1, 'run'), a2 = it('a', 3, 2, 'hot'), c2 = it('c', 7, 2, 'hot'), q = s.t(200, 50, '', 'huge'), foot = s.t(200, 340, '', 'big');
    s.step('Two layers are open. The inner one has changed a and added c.', null, () => { s.pop([a2, c2]); s.w(.6); });
    s.step('COMMIT of the inner one. Its entries move one level down and win over older ones there. The data does not change.', ['d.pop()', 'd.put(key, c)'], () => { s.txt(q, 'COMMIT'); s.pop(q); s.fade(a1, 0, .2, .7); s.mv(a2, x.a, L[1].y, .5, .4); s.mv(c2, x.c, L[1].y, .5, .5); s.cls([a2, c2], 'run', 1); s.fade(L[2].all, 0, .3, 1); s.txt(foot, 'one level, not to the bottom', 1); s.w(1.5); });
    s.step('Why only one level? The outer one is still open and may change its mind. Then the inner changes must go too.', null, () => { s.pop(L[1].b); s.txt(foot, 'the outer one has the last word'); s.w(.7); });
    s.step('ROLLBACK. The layer is thrown away with everything in it. There is nothing to repair.', 'func (d *DB) Rollback', () => { s.txt(q, 'ROLLBACK'); s.pop(q); s.fade([a2, c2, ...L[1].all], 0, .35, .4); s.txt(foot, 'the data was never touched', .8); s.pop([a0, b0], .8); s.w(1.3); });
    s.step('No layer is left. A COMMIT or ROLLBACK now is a mistake of the caller. Say so with an error, and do not stop the program.', 'ErrNoTx', () => { s.txt(q, 'COMMIT'); s.shake(q, .3); s.txt(foot, 'no transaction is open', .3); s.w(.9); });
  }
};

SC.count = {
  h: 372, alt: 'A second map counts the values, and each layer keeps only the difference',
  build(s) {
    const K = ['a', 'b', 'c', 'd'], V = ['red', 'red', 'blue', 'green'], x = i => 56 + i * 96, o = K.map((k, i) => s.item(`${k} ${V[i]}`, x(i), 58, 'ready', 84)), new2 = s.item('c red', x(2), 104, 'run', 84), foot = s.t(200, 354, '', 'big'), C = ['red', 'blue', 'green'], cx = i => 170 + i * 82, base = s.box(8, 252, 384, 56, null, null, 'chan'), top = s.box(8, 182, 384, 56, null, null, 'pbox'), n = [2, 1, 1].map((v, i) => s.t(cx(i), 286, v, 'val')), d = ['+1', '-1', '0'].map((v, i) => s.t(cx(i), 216, v, 'val')), eye = s.icon(20, 28, 'search', 22), tl = s.t(20, 214, 'layer 1', 'nm sm', 'start'), bl = s.t(20, 284, 'counts', 'nm sm', 'start'), q = s.t(200, 24, '', 'mono'); const ct = C.map((c, i) => s.t(cx(i), 170, c, 'lb')); s.hide([...ct, new2, top, tl, ...d, base, bl, ...n, eye]);
    s.step('Often there is one more command: COUNT red. How many keys have this value?', null, () => { s.txt(q, 'COUNT red'); s.pop(q); s.w(.6); });
    s.step('The simple way looks at every key. With a million keys, that is a million looks per question.', null, () => { s.fade(eye, 1, .15); K.forEach((_, i) => { s.mv(eye, x(i), 28, .25, .2 + i * .35); s.pop(o[i], .4 + i * .35); }); s.txt(q, ''); s.txt(foot, 'O(n) for each question', 1.6); s.w(2); });
    s.step('So keep a second map: value to number of keys. Each SET and DELETE updates it, and COUNT is one lookup.', 'n := d.counts[value]', () => { s.fade(eye, 0, .15); s.show([base, bl, ...n, ...ct], .2); s.pop(n, .4); s.txt(foot, 'red → 2', .6); s.w(1.1); });
    s.step('In a transaction, c changes from blue to red. The layer does not store new totals. It stores the difference: red plus one, blue minus one.', ['counts[old]--', 'counts[c.value]++'], () => { s.show([top, tl], 0); s.fade(new2, 1, .2, .3); s.pop(new2, .3); s.show([d[0], d[1]], .8); s.pop([d[0], d[1]], .9); s.txt(foot, ''); s.w(1.4); });
    s.step('COUNT red adds the numbers from bottom to top: 2 + 1 = 3. COMMIT adds the differences to the level below, and ROLLBACK forgets them.', 'n += l.counts[value]', () => { s.pop(n[0]); s.pop(d[0], .4); s.txt(foot, 'red → 2 + 1 = 3', .7); s.pop(foot, .7); s.w(1.2); });
  }
};

SC.conflict = {
  h: 372, alt: 'Two clients read the same number. Versions make sure that no change is lost',
  build(s) {
    const st = s.box(120, 36, 160, 74, null, null, 'chan'), sv = s.t(200, 70, 'views = 10', 'nm'), ver = s.t(200, 94, '', 'mono'), P = ['asha', 'ravi'].map((n, i) => { const x = i ? 228 : 12, b = s.box(x, 196, 160, 98, n, null, 'mbox'); return { b, x: x + 80, l: s.t(x + 80, 242, '', 'mono'), m: s.t(x + 80, 268, '', 'mono') }; }), foot = s.t(200, 352, '', 'big'), lab = s.t(8, 22, '', 'nm sm', 'start');
    const rd = (i, l, at) => s.flow([[i ? 240 : 160, 112], [P[i].x, 194]], l, 'ready', .5, at), wr = (i, l, at) => s.flow([[P[i].x, 194], [i ? 240 : 160, 112]], l, 'run', .5, at);
    s.step('Two clients want to count one more view. Both read the number 10.', null, () => { [0, 1].forEach(i => { rd(i, '10', i * .25); s.txt(P[i].l, 'read 10', .55 + i * .25); }); s.w(1.1); });
    s.step('Both add one and write 11. Two people looked, but the counter went up by one. One change is lost.', null, () => { s.txt(lab, 'without versions'); [0, 1].forEach(i => { s.txt(P[i].m, 'write 11', .1 + i * .6); wr(i, '11', .2 + i * .6); }); s.txt(sv, 'views = 11', .75); s.cls(st, 'chan err', 1.5); s.txt(foot, '10 + 1 + 1 = 11 ?', 1.5); s.pop(foot, 1.5); s.w(1.9); });
    s.step('Again, with versions. Each value carries the number of the commit that wrote it, and a transaction remembers what it has seen.', 'range t.reads', () => { s.txt(lab, 'with versions'); s.cls(st, 'chan'); s.txt(sv, 'views = 10'); s.txt(ver, 'version 7'); s.txt(foot, ''); P.forEach(p => s.txt(p.m, '')); [0, 1].forEach(i => { rd(i, '10', .3 + i * .2); s.txt(P[i].l, 'read 10, v7', .85 + i * .2); }); s.w(1.4); });
    s.step('asha commits first. She has seen version 7, and it is still version 7. Her write goes through and becomes version 8.', ['!= seen', 's.version++'], () => { s.txt(P[0].m, 'write 11'); wr(0, '11', .2); s.txt(sv, 'views = 11', .75); s.txt(ver, 'version 8', .75); s.cls(P[0].b, 'mbox ok', .8); s.txt(foot, 'seen 7, is 7: fine', .8); s.w(1.2); });
    s.step('ravi commits. He has seen 7, but now it is 8. So someone was faster. Nothing is written, and he is told.', 'return ErrConflict', () => { s.txt(P[1].m, 'write 11'); wr(1, '11', .2); s.shake(st, .8); s.cls(P[1].b, 'mbox err', .8); s.txt(foot, 'seen 7, is 8: conflict', .8); s.w(1.3); });
    s.step('`Update` simply starts again: read 11, write 12. Now both views count.', 'err != ErrConflict', () => { s.cls(P[1].b, 'mbox'); s.txt(P[1].m, ''); rd(1, '11', .1); s.txt(P[1].l, 'read 11, v8', .65); s.txt(P[1].m, 'write 12', .9); wr(1, '12', 1); s.txt(sv, 'views = 12', 1.55); s.txt(ver, 'version 9', 1.55); s.cls(P[1].b, 'mbox ok', 1.6); s.txt(foot, '10 + 1 + 1 = 12', 1.6); s.pop(foot, 1.6); s.w(2.1); });
  }
};

SC.log = {
  h: 372, alt: 'Each commit is written to a file first. After a crash the file is read from the start',
  build(s) {
    const mem = s.box(8, 48, 150, 176, 'memory', null, 'mbox'), dk = s.box(196, 48, 196, 176, 'log on the disk', null, 'chip'), M = ['a = 1', 'b = 2', 'a = 3'].map((t, i) => s.item(t, 83, [108, 148, 108][i], 'run', 70)), G = ['1  set a 1', '2  set b 2', '3  set a 3', '4  set b'].map((t, i) => s.t(212, 100 + i * 30, t, 'mono', 'start')), foot = s.t(200, 352, '', 'big'), q = s.t(200, 268, '', 'nm sm'), bang = s.icon(134, 72, 'zap', 24), scis = s.wire('M208 178H380', 'bad'); s.over(scis); s.hide([M[2], ...G, bang, scis]);
    s.step('Everything is in memory. That is fast. But when the program stops, everything is gone.', null, () => { s.fade(bang, 1, .1, .4); s.cls(mem, 'mbox err', .5); s.fade([M[0], M[1]], 0, .3, .5); s.txt(foot, 'restart: empty', .8); s.w(1.2); });
    s.step('So each commit first writes one line at the end of a file. Only when the line is on the disk is the memory changed.', ['s.log.Write', 's.log.Sync()'], () => { s.fade(bang, 0, .1); s.cls(mem, 'mbox'); s.txt(foot, ''); [0, 1].forEach(i => { s.show(G[i], .2 + i * .9, .2); s.pop(G[i], .3 + i * .9); s.fade(M[i], 1, .2, .7 + i * .9); s.pop(M[i], .8 + i * .9); }); s.txt(q, '1. disk   2. memory   3. “ok”', .3); s.w(2.2); });
    s.step('A crash right between the two. Line 3 is in the file, but the memory is lost.', null, () => { s.show(G[2], .1, .2); s.pop(G[2], .2); s.fade(bang, 1, .1, .7); s.cls(mem, 'mbox err', .8); s.fade([M[0], M[1]], 0, .3, .8); s.txt(foot, 'who is right? the file', 1.1); s.w(1.5); });
    s.step('At the start, the file is read from the top and every line is applied again. The memory is back, line 3 included.', 's.items[key] = item{', () => { s.fade(bang, 0, .1); s.cls(mem, 'mbox'); s.txt(q, 'read from the top'); [0, 1, 2].forEach(i => { s.pop(G[i], .2 + i * .5); if (i === 2) s.fade(M[0], 0, .1, .3 + i * .5); s.fade(M[i], 1, .15, .3 + i * .5); }); s.txt(foot, 'a = 3, b = 2', 1.6); s.pop(foot, 1.6); s.w(2); });
    s.step('What if the crash cuts a line in half? Nobody was told “ok” for it. So the start removes the half line, and all or nothing still holds.', null, () => { s.show(G[3], .1, .2); s.cls(G[3], 'mono', .1); s.fade(scis, 1, .2, .7); s.fade(G[3], .25, .3, .9); s.txt(q, ''); s.txt(foot, 'half a line does not count', .9); s.w(1.4); });
  }
};

DG.bigpicture = { h: 420, alt: 'The 45 minutes of the interview: ask, choose, write, extend, close',
  draw(s) {
    s.wire('M40 34V392', 'pipe'); [['0', 'Ask', 'nested? one client? what is “not found”?', 'message-square', ''], ['5', 'Choose', 'copy, undo list or layers', 'layers', ''], ['10', 'Write', 'get, set, delete, commit, rollback', 'code', ' on'], ['28', 'Extend', 'count, clients, expiry, restart', 'database', ''], ['42', 'Close', 'say what you would do next', 'circle-check', '']].forEach(([m, a, b, i, c], k) => { const y = 44 + k * 82; s.tok(m, 40, y, k === 2 ? 'run' : 'ready', 20); s.box(80, y - 30, 312, 60, null, null, 'pbox' + c); s.icon(108, y, i, 24); s.t(136, y - 4, a, 'nm', 'start'); s.t(136, y + 15, b, 'lb', 'start'); });
  } };

DG.choice = { h: 262, alt: 'What copying, an undo list and layers cost for each command',
  draw(s) {
    const X = [150, 246, 342]; ['copy', 'undo list', 'layers'].forEach((t, i) => s.t(X[i], 28, t, 'nm sm')); s.box(296, 42, 92, 172, null, null, 'pbox ok'); [['BEGIN', 'all keys', 'nothing', 'nothing'], ['GET', '1 look', '1 look', '1 per layer'], ['COMMIT', 'nothing', 'nothing', 'changes'], ['ROLLBACK', 'nothing', 'changes', 'nothing'], ['half visible?', 'yes', 'yes', 'no']].forEach((r, k) => { const y = 66 + k * 33; s.t(12, y, r[0], 'nm sm', 'start'); r.slice(1).forEach((t, i) => s.t(X[i], y, t, 'lb')); }); s.t(200, 244, '“changes” means: as many steps as keys were changed', 'lb');
  } };

DG.layers = { h: 246, alt: 'More open layers make reading slower, but only a little',
  draw(s) {
    s.t(8, 26, 'one GET that has to look at every layer', 'nm sm', 'start'); [['no transaction', 6.9, 'done'], ['10 layers', 30, 'run'], ['100 layers', 162, 'hot']].forEach(([t, v, c], i) => { const y = 52 + i * 48; s.t(8, y + 14, t, 'lb', 'start'); s.bar(112, y, Math.max(8, v * 1.25), 20, c, 206); s.t(392, y + 15, v + ' ns', 'mono', 'end'); }); s.t(200, 214, 'nobody opens 100 levels, so this is fine', 'nm sm'); s.t(200, 236, 'measured on a small cloud machine', 'lb');
  } };

DG.hide = { h: 226, alt: 'Three answers a layer can give for a key',
  draw(s) {
    [['nothing written', 'I do not know. Look below', 'a ?', 'idle', 'pbox'], ['a value', 'Here it is. Stop', 'a = 2', 'run', 'pbox on'], ['the marker', 'It is deleted. Stop', 'a = ✕', 'vio', 'pbox']].forEach(([a, b, k, c, bx], i) => { const y = 12 + i * 60; s.box(8, y, 384, 52, null, null, bx); s.item(k, 58, y + 26, c, 72); s.t(112, y + 22, a, 'nm sm', 'start'); s.t(112, y + 41, b, 'lb', 'start'); }); s.t(200, 212, 'a layer has three answers, not two', 'nm sm');
  } };

DG.merge = { h: 250, alt: 'Commit and rollback of the inner and the outer transaction and what remains',
  draw(s) {
    s.t(200, 26, 'inner', 'nm sm'); s.t(300, 26, 'outer', 'nm sm'); s.t(8, 26, 'what stays?', 'nm sm', 'start'); [['both changes', 'commit', 'commit', 'pbox ok'], ['only the outer ones', 'rollback', 'commit', 'pbox'], ['nothing', 'commit', 'rollback', 'pbox err'], ['nothing', 'rollback', 'rollback', 'pbox']].forEach(([r, a, b, c], i) => { const y = 42 + i * 42; s.box(8, y, 384, 36, null, null, c); s.t(22, y + 23, r, 'nm sm', 'start'); s.t(200, y + 23, a, 'mono'); s.t(300, y + 23, b, 'mono'); }); s.t(200, 236, 'the outer one always has the last word', 'nm sm');
  } };

DG.count = { h: 232, alt: 'Counting at every question or keeping the number up to date',
  draw(s) {
    [['count when asked', ['SET: nothing extra', 'COUNT: all keys', 'no second map'], 'pbox', 100], ['keep the number', ['SET: two small changes', 'COUNT: one look per layer', 'one more map'], 'pbox ok', 300]].forEach(([t, L, c, x]) => { s.t(x, 26, t, 'nm sm'); s.box(x - 94, 40, 188, 112, null, null, c); L.forEach((l, i) => s.t(x, 72 + i * 28, l, 'lb')); }); s.t(200, 186, 'work once at each change,', 'nm sm'); s.t(200, 206, 'or every time someone asks', 'nm sm');
  } };

DG.conflict = { h: 246, alt: 'Lock first and wait, or try and check at the end',
  draw(s) {
    [['lock first', 'lock', ['others wait', 'never has to repeat', 'deadlock is possible'], 'good when many want', 'the same key', 'pbox', 100], ['check at the end', 'scale', ['nobody waits', 'sometimes repeats', 'no deadlock'], 'good when conflicts', 'are rare', 'pbox on', 300]].forEach(([t, i, L, f, g, c, x]) => { s.box(x - 94, 10, 188, 160, null, null, c); s.icon(x, 34, i, 24); s.t(x, 68, t, 'nm sm'); L.forEach((l, k) => s.t(x, 98 + k * 24, l, 'lb')); s.t(x, 198, f, 'nm sm'); s.t(x, 217, g, 'nm sm'); });
  } };

DG.log = { h: 236, alt: 'If the memory is changed first, a crash can lose a confirmed commit',
  draw(s) {
    [['memory first', ['memory', 'crash', 'disk'], 'readers saw it, now it is gone', 'err', 70], ['disk first', ['disk', 'crash', 'memory'], 'the start repeats the line', 'ok', 168]].forEach(([t, L, f, c, y]) => { s.t(8, y - 34, t, 'nm sm', 'start'); L.forEach((l, i) => { s.box(8 + i * 134, y - 22, 116, 38, l, null, i === 1 ? 'pbox warn' : 'pbox', { c: 1 }); if (i) s.arrow(`M${-8 + i * 134} ${y - 3}H${4 + i * 134}`); }); s.t(8, y + 38, f, 'lb', 'start'); s.icon(380, y + 33, c === 'ok' ? 'circle-check' : 'circle-x', 20); }); s.t(200, 228, 'write it down before you do it', 'nm sm');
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
