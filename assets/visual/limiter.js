{
const GUIDE = {"key":"guide-lld-rate-limiter"};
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
  h: 372, alt: 'A token bucket: requests take tokens, new tokens drip in',
  params: [{ k: 'size', label: 'Bucket size', opts: [2, 4, 6], def: 4 }, { k: 'rate', label: 'New tokens per second', opts: [0.5, 1, 2], def: 1 }],
  build(s) {
    const { size, rate } = s.p, V = [0, .2, .4, .6, .8, 1, 2.8, 3, 4.8, 5, 5.2, 5.4], K = 2, H = 130, base = 226, hx = v => v / size * H, tx = v => 20 + v * 64;
    s.box(140, base - H - 34, 120, H + 42, 'bucket', null, 'chan'); const lv = s.col(200, base, 96, hx(size), 'run'), num = s.t(200, 250, `${size} tokens`, 'val');
    s.t(52, 80, 'requests', 'nm'); const ok = s.t(338, 118, '0', 'huge'), no = s.t(338, 194, '0', 'huge'); s.t(338, 140, 'passed', 'lb'); s.t(338, 216, 'refused', 'lb'); const drip = s.t(200, 34, `+${rate} per second`, 'lb');
    s.wire('M12 316H390'); for (let i = 0; i <= 5; i++) s.t(tx(i), 338, i + ' s', 'lb'); s.t(12, 284, 'every request on the time line', 'lb', 'start');
    let tok = size, last = 0, p = 0, f = 0; const run = (from, to, t0) => { let n0 = 0; V.forEach((v, i) => {
      if (v < from || v >= to) return; const t = (v - t0) * K, was = tok, lvl = Math.min(size, tok + (v - last) * rate); if (lvl > was) { const a0 = last >= from && n0 ? (last - t0) * K + .31 : .01; s.ht(lv, hx(lvl), Math.max(.05, t + .19 - a0), a0); } tok = lvl; last = v; const pass = tok >= 1, r = s.item(i + 1, 24, 140, 'ready', 26); s.hide(r); s.fade(r, 1, .02, t); s.mv(r, 118, 140, .16, t + .02);
      const m = s.tok('', tx(v), 306, pass ? 'done' : 'err', 5); s.hide(m); s.fade(m, 1, .1, t + .2);
      if (pass) { tok -= 1; p++; s.cls(r, 'done', t + .2); s.mv(r, 338, 72, .24, t + .2); s.fade(r, 0, .1, t + .44); s.ht(lv, hx(tok), .1, t + .2); s.txt(ok, p, t + .4); } else { f++; s.cls(r, 'err', t + .2); s.mv(r, 118, 200, .24, t + .2); s.fade(r, 0, .1, t + .44); s.txt(no, f, t + .4); }
      s.txt(num, `${tok.toFixed(1)} tokens`, t + .2); n0++;
    }); };
    s.step(`The bucket starts full with ${size} tokens. A request needs one token to pass.`, null, () => { s.pop(num); s.w(.6); });
    s.step('Six requests come within one second. The first ones use up what was saved. That is a burst, and it is allowed.', null, () => { run(0, 2, 0); s.w(2.6); });
    s.step(`Then it is quiet. New tokens drip in, ${rate} per second, but never more than the bucket can hold.`, null, () => { s.pop(drip); run(2, 4, 1.6); s.w(3.4); });
    s.step('The next requests use what has dripped in since then.', null, () => { run(4, 6, 3.6); s.w(4.2); });
    s.step(`${p} passed and ${f} were refused. The size decides how large a burst may be. The rate decides what is possible in the long run.`, null, () => { s.pop(ok); s.pop(no, .2); s.w(.6); });
  }
};


SC.edge = {
  h: 318, alt: 'A fixed window lets ten requests pass within two seconds although the limit is five per minute',
  build(s) {
    s.box(8, 62, 188, 100, '12:00 to 12:01', null, 'chan'); s.box(204, 62, 188, 100, '12:01 to 12:02', null, 'chan'); const c = [s.t(102, 206, '0', 'huge'), s.t(298, 206, '0', 'huge')], foot = s.t(200, 298, '', 'big'); s.t(102, 228, 'count', 'lb'); s.t(298, 228, 'count', 'lb'); s.t(8, 28, 'limit: 5 per minute', 'nm', 'start');
    const r = []; const add = (x, k, n, at, st = 'done') => { const o = s.tok('', x, 40, st, 9); s.hide(o); s.fade(o, 1, .05, at); s.mv(o, x, 122, .25, at); if (st === 'done') s.txt(c[k], n, at + .25); r.push(o); return o; };
    s.step('One number per user and minute. Each request adds one. That is all: tiny memory, very fast.', 'f.count++', () => { [30, 50, 70].forEach((x, i) => add(x, 0, i + 1, i * .35)); s.w(1.3); });
    s.step('At five the door closes. The sixth is refused until the minute is over.', ['f.count < f.limit', 'return false'], () => { [90, 110].forEach((x, i) => add(x, 0, 4 + i, i * .35)); const o = add(134, 0, 0, .9, 'err'); s.shake(o, 1.2); s.txt(foot, 'works as planned', 1.2); s.w(1.7); });
    s.step('At 12:01 the count starts again at zero. Now look at what a clever client does.', 'f.start, f.count = s, 0', () => { s.fade(r.slice(), 0, .3); s.txt(c[0], '0', .3); s.txt(foot, '', .1); s.pop(c[1], .4); s.w(.9); });
    s.step('Five requests in the last second of one minute, five in the first second of the next. All ten pass.', null, () => { for (let i = 0; i < 5; i++) add(108 + i * 19, 0, i + 1, i * .18); for (let i = 0; i < 5; i++) add(216 + i * 19, 1, i + 1, 1.1 + i * .18); s.w(2.3); });
    s.step('Within two seconds it was twice the limit. This is the weak point to name before the interviewer does.', null, () => { const z = s.box(96, 104, 208, 38, null, null, 'room'); s.mid.append(z.g); s.hide(z); s.fade(z, 1, .3); s.txt(foot, '10 in 2 seconds, limit was 5'); s.pop(foot); s.w(.8); });
  }
};

SC.log = {
  h: 316, alt: 'A window that slides over the stored times of the requests',
  build(s) {
    const x = v => 20 + v * 3.6, y = 128, foot = s.t(200, 296, '', 'big'), n = s.t(200, 216, '0', 'huge'); s.t(200, 238, 'times in the window', 'lb'); s.t(8, 28, 'limit: 4 per minute', 'nm', 'start'); s.wire(`M10 ${y}H390`); [0, 20, 40, 60, 80, 100].forEach(v => s.t(x(v), y + 44, v + ' s', 'lb'));
    const w = s.box(x(0) - 3.6 * 60, y - 30, 216, 60, null, null, 'room'), put = (v, st, at) => { const o = s.tok('', x(v), y - 62, st, 9); s.hide(o); s.fade(o, 1, .05, at); s.mv(o, x(v), y, .25, at); return o; }, slide = (v, d, at) => s.mv(w, x(v) - 108 + 6, y, d, at);
    let a, b, c, d, e;
    s.step('Write down the time of every request. The window is always the last 60 seconds, seen from now.', 'times', () => { slide(8, .5, 0); a = put(8, 'done', .5); s.txt(n, 1, .75); slide(20, .4, .9); b = put(20, 'done', 1.3); s.txt(n, 2, 1.55); s.w(1.7); });
    s.step('Two more. Four times are stored, so the budget is used up.', 'append(l.times, now)', () => { slide(38, .5, 0); c = put(38, 'done', .5); s.txt(n, 3, .75); slide(52, .4, .9); d = put(52, 'done', 1.3); s.txt(n, 4, 1.55); s.w(1.7); });
    s.step('At 60 s another one comes. Four are still inside the window, so it is refused. It may come back when the oldest one is too old.', 'return false', () => { slide(60, .4); e = put(60, 'err', .4); s.shake(e, .7); s.fade(e, 0, .3, 1.2); s.txt(foot, 'wait 8 s: until the first one leaves', .6); s.w(1.6); });
    s.step('At 70 s the first time has left the window. It is thrown away, and there is room again.', ['now.Sub(l.times[old]) >= l.window', 'l.times = l.times[old:]'], () => { slide(70, .6); s.cls(a, 'idle', .4); s.fade(a, .3, .3, .4); s.txt(n, 3, .5); const f = put(70, 'done', .8); s.txt(n, 4, 1.05); s.txt(foot, 'passes', .9); s.w(1.3); });
    s.step('Exact at every moment, no trick at the edge. The price is memory: with a limit of 10,000 you keep up to 10,000 times for one user.', null, () => { s.txt(foot, 'exact, but it needs memory'); s.pop(foot); s.w(.6); });
  }
};

SC.counter = {
  h: 344, alt: 'Two counters and a window that covers half of the previous minute',
  build(s) {
    const base = 196, k = 10, a = s.col(105, base, 110, 0, 'ready'), b = s.col(295, base, 110, 0, 'run'); s.wire(`M10 ${base}H390`); s.t(105, base + 20, 'last minute', 'nm sm'); s.t(295, base + 20, 'this minute', 'nm sm'); const na = s.t(76, base - 90, '', 'val'), nb = s.t(326, base - 14, '', 'val'), f1 = s.t(200, 268, '', 'mono'), foot = s.t(200, 324, '', 'big'); s.t(8, 28, 'limit: 10 per minute', 'nm', 'start');
    const w = s.arrow(`M105 52H295V${base}H105Z`, 'on'); s.hide(w); const half = s.t(152, 72, '', 'lb'), h2 = s.t(248, 72, '', 'lb'); s.over(s.wire('M200 44V230', 'dash'));
    s.step('Keep only two numbers: how many passed in the last minute, and how many so far in this one. Here 8 and 5.', ['prev, cur', 'type SlidingCounter'], () => { s.ht(a, 8 * k, .6); s.txt(na, '8', .5); s.ht(b, 5 * k, .5, .5); s.mv(nb, 326, base - 58, .4, .5); s.txt(nb, '5', .9); s.w(1.1); });
    s.step('We are in the middle of this minute. So the last 60 seconds cover half of the old minute.', 'left := 1', () => { s.mv(w, -95, 0, .01); s.fade(w, 1, .3, .02); s.mv(w, 0, 0, .8, .4); s.txt(half, 'last 60', 1.1); s.txt(h2, 'seconds', 1.1); s.txt(foot, 'half of the old minute counts', .8); s.w(1.2); });
    s.step('Take half of the old number and add the new one: 4 + 5 = 9. One more still fits, so the request passes.', 'used := float64(c.prev)*left', () => { s.txt(f1, '8 × 0.5 + 5 = 9'); s.pop(f1); s.ht(b, 6 * k, .3, .7); s.mv(nb, 326, base - 68, .3, .7); s.txt(nb, '6', .8); s.txt(foot, 'passes', .7); s.w(1.1); });
    s.step('Now it is 4 + 6 = 10. The next one would make 11, so it is refused.', 'used+1 <= float64(c.limit)', () => { s.txt(f1, '8 × 0.5 + 6 = 10'); s.pop(f1); const o = s.tok('', 372, 40, 'err', 10); s.hide(o); s.fade(o, 1, .1, .3); s.shake(o, .4); s.txt(foot, 'refused', .4); s.w(.9); });
    s.step('It is an estimate: it assumes that the old requests were spread evenly. In return it needs two numbers instead of thousands of times.', null, () => { s.txt(foot, 'nearly exact, tiny memory'); s.pop(foot); s.w(.6); });
  }
};

SC.refill = {
  h: 336, alt: 'Tokens are calculated from the time that has passed when a request comes',
  build(s) {
    const foot = s.t(200, 316, '', 'big'), H = 120, base = 214, h = v => v / 5 * H; s.box(16, base - H - 34, 108, H + 42, 'bucket', null, 'chan'); const lv = s.col(70, base, 84, h(.5), 'run'), nt = s.t(70, 242, '0.5', 'val'); s.t(70, 260, 'tokens', 'lb'); s.t(200, 26, 'size 5, 1 token per second', 'nm');
    const st = s.box(150, 62, 242, 62, 'what we store', 'tokens 0.5, last 12:00:00', 'pbox'), f = s.t(271, 166, '', 'mono'), g = s.t(271, 192, '', 'mono'), clock = s.t(271, 236, '12:00:00', 'val'); s.t(271, 254, 'clock', 'lb');
    s.step('A first idea: a timer adds a token every second. With a million users that is a million additions per second, mostly for people who are asleep.', null, () => { const T = [0, 1, 2, 3, 4, 5].map(i => s.icon(172 + i * 40, 172, 'timer', 24)); s.hide(T); T.forEach((o, i) => { s.fade(o, 1, .1, i * .08); s.shake(o, .7 + i * .05); }); s.fade(T, 0, .3, 1.6); s.txt(foot, 'do not run a timer per user', .6); s.w(2); });
    s.step('Better: store two values, the tokens and the time when that was true. Between requests nothing runs at all.', ['tokens float64', 'last   time.Time'], () => { s.cls(st, 'pbox on'); s.pop(st); s.txt(foot, 'just two values'); s.w(.7); });
    s.step('A request comes 3 seconds later. Now calculate: 0.5 + 3 seconds × 1 = 3.5 tokens.', ['b.refill(now)', 'passed*b.perSec'], () => { s.txt(clock, '12:00:03'); s.pop(clock); s.txt(f, '0.5 + 3 × 1 = 3.5', .3); s.ht(lv, h(3.5), .6, .4); s.count(nt, .5, 3.5, .6, .4, v => v.toFixed(1)); s.txt(st.s, 'tokens 3.5, last 12:00:03', 1); s.txt(foot, 'the past is calculated, not lived', .6); s.w(1.3); });
    s.step('The request takes one token and passes.', 'b.tokens--', () => { s.ht(lv, h(2.5), .3); s.count(nt, 3.5, 2.5, .3, 0, v => v.toFixed(1)); s.txt(st.s, 'tokens 2.5, last 12:00:03', .3); s.txt(f, ''); s.txt(foot, 'passes'); s.w(.6); });
    s.step('Next request: ten hours later. The sum says 36,002.5, but the bucket holds only 5. The rest runs over.', 'min(b.size', () => { s.txt(clock, '22:00:03'); s.pop(clock); s.txt(f, '2.5 + 36000 × 1', .2); s.txt(g, 'min(5, 36002.5) = 5', .5); s.ht(lv, h(5), .5, .5); s.count(nt, 2.5, 5, .5, .5, v => v.toFixed(1)); s.txt(st.s, 'tokens 5.0, last 22:00:03', .9); s.txt(foot, 'never more than the size', .6); s.w(1.2); });
    s.step('And if less than one token is left, we know exactly how long to wait: the missing part divided by the rate.', 'missing := 1 - b.tokens', () => { s.ht(lv, h(.25), .3); s.txt(nt, '0.2'); s.txt(nt, '0.25', .3); s.txt(st.s, 'tokens 0.25'); s.txt(clock, 'later'); s.txt(f, '(1 - 0.25) / 1', .2); s.txt(g, 'wait 0.75 s', .3); s.pop(g, .3); s.txt(foot, 'a useful answer for the caller', .4); s.w(.9); });
  }
};

SC.users = {
  h: 344, alt: 'A map from user to bucket, with a short lock for the map and one lock per user',
  build(s) {
    const m = s.box(8, 84, 384, 60, 'map: user to bucket', null, 'chan'), X = [70, 200, 330], names = ['asha', 'ravi', 'meera'], foot = s.t(200, 324, '', 'big'); s.icon(374, 102, 'lock', 18);
    const u = names.map((n, i) => { const b = s.box(X[i] - 58, 176, 116, 96, n, null, 'pbox'); return { b, c: s.col(X[i], 262, 84, 48, 'run'), n: s.t(X[i], 124, i < 2 ? n : '', 'mono') }; }); s.hide([u[2].b, u[2].c]);
    const come = (i, at, cls = 'ready') => { const o = s.item(names[i], X[i], 28, cls, 60); s.hide(o); s.fade(o, 1, .1, at); return o; };
    s.step('The bucket is for one user. So keep a map from user to bucket. A user can be an account, an API key or an IP address.', ['users map[string]*user'], () => { s.pop(m); u.slice(0, 2).forEach((q, i) => s.pop(q.b, .2 + i * .15)); s.w(.8); });
    s.step('asha sends a request. The map is locked for a moment, only to find her bucket.', ['l.mu.Lock()', 'l.users[key]'], () => { const o = come(0, 0); s.cls(m, 'chan on', .4); s.mv(o, X[0], 58, .3, .1); s.cls(m, 'chan', .9); s.cls(u[0].b, 'pbox on', 1); s.fade(o, 0, .2, .9); s.txt(foot, 'map lock: very short', .4); s.w(1.3); });
    s.step('Then only her own bucket is locked while it calculates. ravi can go through at the same time.', 'guards rule', () => { s.ht(u[0].c, 32, .4); const o = come(1, .1); s.mv(o, X[1], 58, .3, .2); s.fade(o, 0, .2, .5); s.cls(u[1].b, 'pbox on', .6); s.ht(u[1].c, 32, .4, .8); s.cls(u[0].b, 'pbox ok', 1.2); s.cls(u[1].b, 'pbox ok', 1.2); s.txt(foot, 'users do not wait for each other', .7); s.w(1.5); });
    s.step('meera is new. She gets a full bucket on her first request. Nobody has to register.', ['u = &user{rule: l.newRule()}', 'if !ok'], () => { s.cls([u[0].b, u[1].b], 'pbox'); const o = come(2, 0); s.mv(o, X[2], 58, .3, .1); s.fade(o, 0, .2, .5); s.txt(u[2].n, 'meera', .5); s.fade([u[2].b, u[2].c], 1, .3, .6); s.pop(u[2].b, .9); s.txt(foot, 'created on first use', .6); s.w(1.3); });
  }
};

SC.race = {
  h: 352, alt: 'Two requests see the same last token. Without a lock both pass',
  build(s) {
    const y = 60, box = s.box(140, 14, 120, 76, 'tokens', null, 'chan'), v = s.t(200, 70, '1', 'huge'), g = [84, 316].map((x, i) => s.box(x - 76, 152, 152, 118, 'request ' + (i + 1), null, 'mbox')), a = [84, 316].map(x => s.t(x, 212, '', 'mono')), b = [84, 316].map(x => s.t(x, 242, '', 'mono')), foot = s.t(200, 332, '', 'big'), lk = s.item('lock', 200, 122, 'idle', 54); s.hide(lk);
    const read = (i, at, d = .4) => { s.flow([[200, 80], [i ? 316 : 84, 152]], '1', 'ready', d, at); };
    s.step('One token is left, and two requests of the same user arrive at the same moment.', null, () => { s.pop(v); g.forEach((q, i) => s.pop(q, .2 + i * .1)); s.w(.8); });
    s.step('Both read the number. Both see 1.', 'b.tokens >= 1', () => { read(0, 0); read(1, .1); s.txt(a[0], 'sees 1', .4); s.txt(a[1], 'sees 1', .5); s.w(.8); });
    s.step('Both decide to pass, and both write back zero. Two went through on one token.', 'b.tokens--', () => { s.txt(b[0], 'pass', .1); s.txt(b[1], 'pass', .2); s.txt(v, '0', .5); s.cls(box, 'chan err', .5); s.cls(g[1], 'mbox err', .5); s.txt(foot, '1 token, 2 passed', .5); s.pop(foot, .5); s.w(.9); });
    s.step('The check and the subtraction belong together. So lock before the check and unlock after the write.', ['u.mu.Lock()', 'defer u.mu.Unlock()'], () => { s.txt(v, '1'); s.cls(box, 'chan'); s.cls(g[1], 'mbox'); a.concat(b).forEach(t => s.txt(t, '')); s.txt(foot, ''); s.fade(lk, 1, .2); s.cls(lk, 'run', .4); s.mv(lk, 84, 122, .4, .3); s.txt(a[0], 'sees 1', .9); s.txt(a[1], 'waits', .7); s.txt(b[0], 'pass', 1.2); s.txt(v, '0', 1.3); s.w(1.5); });
    s.step('The second request gets the lock now and sees the truth: no token left.', 'return u.rule.Allow', () => { s.mv(lk, 316, 122, .4); s.txt(a[1], 'sees 0', .5); s.txt(b[1], 'refused', .8); s.cls(g[0], 'mbox ok'); s.cls(g[1], 'mbox ok', .8); s.cls(lk, 'idle', 1); s.txt(foot, '1 token, 1 passed', .8); s.w(1.2); });
  }
};

SC.sweep = {
  h: 330, alt: 'Buckets of quiet users pile up in memory until a sweep removes them',
  build(s) {
    const N = 24, at = i => [38 + (i % 8) * 46.3, 78 + Math.floor(i / 8) * 44], o = Array.from({ length: N }, (_, i) => s.item('u' + (i + 1), ...at(i), 'ready', 38)), n = s.t(392, 28, '4', 'val', 'end'), foot = s.t(200, 310, '', 'big'); s.box(8, 48, 384, 148, null, null, 'chan'); s.t(8, 28, 'users in the map', 'nm', 'start'); s.hide(o.slice(4)); const busy = [1, 6, 11, 17];
    s.step('Every new user adds a bucket. Nobody ever takes one away.', null, () => { for (let i = 4; i < 12; i++) { s.fade(o[i], 1, .1, (i - 4) * .12); s.txt(n, i + 1, (i - 4) * .12); } s.w(1.2); });
    s.step('An attacker who sends a new name or IP address each time fills your memory, although every single request is counted correctly.', null, () => { for (let i = 12; i < N; i++) { s.fade(o[i], 1, .05, (i - 12) * .08); s.cls(o[i], 'err', (i - 12) * .08); s.txt(n, i < N - 1 ? i + 1 : '24 …', (i - 12) * .08); } s.txt(foot, 'the limiter itself becomes the weak point', .6); s.w(1.3); });
    s.step('A full bucket holds no information. If a user was quiet long enough to be full again, a new bucket would be just the same.', null, () => { o.forEach((q, i) => s.cls(q, busy.includes(i) ? 'run' : 'idle', .1)); s.txt(foot, 'quiet = full = can be forgotten', .2); s.w(.8); });
    s.step('So a background job removes everyone who was quiet that long. With size 5 and 1 token per second, that is 5 seconds.', ['l.now().Sub(u.seen) >= idle', 'delete(l.users, key)'], () => { let k = N; o.forEach((q, i) => { if (busy.includes(i)) return; k--; const t = .1 + i * .05; s.fade(q, 0, .15, t); s.txt(n, k, t); }); busy.forEach((i, j) => s.mv(o[i], ...at(j), .5, 1.5)); s.txt(foot, 'only active users stay', 1.4); s.w(2.1); });
  }
};

SC.redis = {
  h: 366, alt: 'Three servers with their own counts let too many through. With Redis they share one budget',
  build(s) {
    const X = [70, 200, 330], sv = X.map((x, i) => s.node(x, 116, 'server', 'server ' + (i + 1), '5 tokens', 'pbox', 108, 80)), us = s.item('one user', 200, 28, 'ready', 84), red = s.node(200, 264, 'database', 'Redis', 'one bucket', 'chan', 120, 80), foot = s.t(200, 346, '', 'big'), W = X.map(x => s.wire(`M${x} 156L${200 + (x - 200) * .3} 224`)); s.hide([red, ...W]);
    s.step('In production there are several servers. Each one has its own map, so each one gives this user five tokens.', null, () => { X.forEach((x, i) => s.flow([[200, 40], [x, 76]], '', 'ready', .4, i * .15)); sv.forEach((q, i) => s.pop(q, .4 + i * .15)); s.w(1); });
    s.step('The load balancer spreads the requests. The user gets 15 through instead of 5.', null, () => { for (let r = 0; r < 5; r++) X.forEach((x, i) => { s.flow([[200, 40], [x, 76]], '', 'val', .25, r * .3 + i * .08); s.txt(sv[i].s, `${4 - r} tokens`, r * .3 + i * .08 + .25); }); sv.forEach(q => s.cls(q, 'pbox err', 1.7)); s.txt(foot, '15 passed, the limit was 5', 1.7); s.w(2); });
    s.step('So put the bucket in one place that all servers can reach, for example Redis.', null, () => { s.fade([red, ...W], 1, .3); s.pop(red, .3); sv.forEach(q => { s.cls(q, 'pbox'); s.txt(q.s, 'asks Redis'); }); s.txt(foot, 'one budget for all'); s.w(.8); });
    s.step('But reading and then writing from outside is the same race as before, only over the network.', null, () => { s.flow([[200, 224], [70, 156]], '1', 'hot', .5); s.flow([[200, 224], [330, 156]], '1', 'hot', .5, .1); s.cls(W[0], 'warn'); s.cls(W[2], 'warn'); s.txt(sv[0].s, 'sees 1', .5); s.txt(sv[2].s, 'sees 1', .6); s.txt(foot, 'both see the last token', .6); s.w(1); });
    s.step('Send a small script instead. Redis runs it from start to end without anything in between: refill, check, take, store.', ["redis.call('HMGET'", 'if n >= 1', "redis.call('HSET'"], () => { s.cls([W[0], W[2]], 'on'); s.flow([[70, 156], [200, 224]], 'script', 'val', .5); s.txt(red.s, '1 token → 0', .6); s.pop(red, .6); s.flow([[200, 224], [70, 156]], 'yes', 'val', .4, .8); s.flow([[330, 156], [200, 224]], 'script', 'val', .5, .7); s.flow([[200, 224], [330, 156]], 'no', 'hot', .4, 1.4); s.txt(sv[0].s, 'pass', 1.2); s.txt(sv[2].s, 'refuse', 1.8); s.txt(foot, 'all or nothing, one after the other', 1); s.w(2); });
    s.step('If Redis is down, decide on purpose: let requests pass, or fall back to a local limit. For a login page you may prefer to refuse.', null, () => { s.cls(red, 'chan err'); s.shake(red); s.txt(red.s, 'not reachable'); s.cls([W[0], W[2]], ''); sv.forEach(q => s.txt(q.s, 'local limit', .5)); s.txt(foot, 'have a plan for this', .5); s.w(.9); });
  }
};

DG.bigpicture = { h: 420, alt: 'The 45 minutes of the interview: ask, compare, write, extend, close',
  draw(s) {
    s.wire('M40 34V392', 'pipe'); [['0', 'Ask', 'who, how much, bursts, servers', 'message-square', ''], ['5', 'Compare', 'four algorithms, then choose one', 'scale', ''], ['14', 'Write', 'token bucket, map of users, locks', 'code', ' on'], ['28', 'Extend', 'memory, several servers, HTTP', 'layers', ''], ['42', 'Close', 'say what you would do next', 'circle-check', '']].forEach(([m, a, b, i, c], k) => { const y = 44 + k * 82; s.tok(m, 40, y, k === 2 ? 'run' : 'ready', 20); s.box(80, y - 30, 312, 60, null, null, 'pbox' + c); s.icon(108, y, i, 24); s.t(136, y - 4, a, 'nm', 'start'); s.t(136, y + 15, b, 'lb', 'start'); });
  } };

DG.edge = { h: 210, alt: 'Two minutes side by side, with a busy moment around the border',
  draw(s) {
    s.box(8, 40, 188, 70, 'minute 1', null, 'chan'); s.box(204, 40, 188, 70, 'minute 2', null, 'chan'); [128, 143, 158, 173, 186].forEach(x => s.tok('', x, 88, 'done', 6)); [214, 227, 242, 257, 272].forEach(x => s.tok('', x, 88, 'done', 6)); s.t(200, 24, 'each minute is fine on its own', 'nm sm'); s.arrow('M200 158V118', 'ar on'); s.t(200, 176, 'but together, here, it is twice the limit', 'nm sm'); s.t(200, 198, 'the clock decides, not the user', 'lb');
  } };

DG.log = { h: 226, alt: 'A list of times for one user, multiplied by many users',
  draw(s) {
    s.t(100, 24, 'one user', 'nm sm'); s.box(14, 38, 172, 130, null, null, 'chan'); ['12:00:08', '12:00:20', '12:00:38', '12:00:52'].forEach((t, i) => s.t(100, 64 + i * 26, t, 'mono')); s.t(222, 106, '×', 'huge'); s.t(320, 24, 'all users', 'nm sm'); [0, 1, 2].forEach(i => s.box(258 + i * 12, 48 + i * 16, 110, 74, null, null, 'chan')); s.t(337, 122, '10,000', 'nm'); s.t(337, 140, 'times each?', 'lb'); s.t(200, 206, 'memory grows with the limit', 'nm sm');
  } };

DG.counter = { h: 214, alt: 'An even spread of requests against a burst at the start: the estimate is right for the first only',
  draw(s) {
    [['spread evenly', [0, 1, 2, 3, 4, 5, 6, 7].map(i => 22 + i * 21), 'estimate 4, really 4', 'pbox ok', 8], ['all at the start', [0, 1, 2, 3, 4, 5, 6, 7].map(i => 18 + i * 9), 'estimate 4, really 0', 'pbox warn', 204]].forEach(([t, X, r, c, x0]) => { s.box(x0, 36, 188, 92, t, null, c); X.forEach(x => s.tok('', x0 + x, 88, 'ready', 4)); s.arrow(`M${x0 + 94} 116V70`, 'dash'); s.t(x0 + 94, 152, r, 'nm sm'); }); s.t(200, 22, '8 requests in the last minute, right half counts', 'lb'); s.t(200, 196, 'usually close enough', 'nm sm');
  } };

DG.refill = { h: 256, alt: 'A piggy bank that is only counted when someone opens it',
  draw(s) {
    s.t(100, 24, 'timer', 'nm sm'); s.t(300, 24, 'on demand', 'nm sm'); s.wire('M200 12V206', 'dash'); [0, 1, 2, 3, 4].forEach(i => { s.icon(38, 52 + i * 32, 'timer', 20); s.arrow(`M56 ${52 + i * 32}H122`); s.t(130, 57 + i * 32, '+1', 'mono', 'start'); }); s.icon(300, 56, 'user', 26); s.arrow('M300 74V104', 'ar on'); s.box(214, 108, 172, 60, 'time passed × rate', 'one calculation', 'pbox ok', { c: 1 }); s.t(100, 226, 'work all the time', 'lb'); s.t(300, 226, 'work only when needed', 'lb'); s.t(200, 248, 'the result is the same', 'nm sm');
  } };

DG.users = { h: 230, alt: 'Three ways to lock: one for all, one per user, and what each means',
  draw(s) {
    [['one lock for all', 'simple', 'everyone waits', 'pbox'], ['map + one per user', 'our choice', 'only the same user waits', 'pbox ok'], ['shards of maps', 'for very high load', 'more code', 'pbox']].forEach(([a, b, c, k], i) => { const y = 14 + i * 62; s.box(8, y, 384, 52, null, null, k); s.icon(32, y + 26, 'lock', 20); s.t(56, y + 23, a, 'nm sm', 'start'); s.t(56, y + 41, b, 'lb', 'start'); s.t(380, y + 32, c, 'lb', 'end'); }); s.t(200, 220, 'choose the middle one and say why', 'nm sm');
  } };

DG.race = { h: 238, alt: 'Time line of two requests: check and take overlap without a lock, and follow each other with a lock',
  draw(s) {
    [['without a lock', 60, [[70, 'check', 'ready'], [190, 'take', 'hot']], [[100, 'check', 'ready'], [220, 'take', 'hot']]], ['with a lock', 160, [[70, 'check', 'ready'], [130, 'take', 'done']], [[250, 'check', 'ready'], [310, 'take', 'done']]]].forEach(([t, y, a, b]) => { s.t(8, y - 24, t, 'nm sm', 'start'); [a, b].forEach((r, j) => { s.t(8, y + 5 + j * 30, 'R' + (j + 1), 'mono', 'start'); s.wire(`M34 ${y + j * 30}H392`); r.forEach(([x, l, c]) => s.item(l, x, y + j * 30, c, 52)); }); }); s.t(200, 228, 'nobody may look between check and take', 'nm sm');
  } };

DG.sweep = { h: 220, alt: 'Which users may be forgotten: only those with a full bucket',
  draw(s) {
    [['2 of 5', 'came just now', 'keep', 48, 'pbox on'], ['4 of 5', 'came 2 s ago', 'keep', 96, 'pbox'], ['5 of 5', 'quiet for 5 s', 'forget', 120, 'pbox err']].forEach(([a, b, c, h, k], i) => { const x = 72 + i * 128; s.box(x - 58, 14, 116, 136, null, null, k); s.col(x, 142, 90, h * .72, i === 2 ? 'done' : 'run'); s.t(x, 36, a, 'nm sm'); s.t(x, 170, b, 'lb'); s.t(x, 188, c, 'nm sm'); }); s.t(200, 212, 'a full bucket is the same as no bucket', 'nm sm');
  } };

DG.redis = { h: 250, alt: 'Where the limit can live, from the edge of the network to the service',
  draw(s) {
    [['route', 'gateway', 'per IP, rough', 'chip'], ['server', 'service', 'per user, exact rules', 'pbox on'], ['database', 'Redis', 'the shared numbers', 'chan']].forEach(([i, a, b, c], k) => s.node(68 + k * 132, 80, i, a, null, c, 108, 84)); s.arrow('M124 80H142', 'ar on'); s.arrow('M256 80H274', 'ar on'); ['per IP, rough', 'per user, exact', 'shared numbers'].forEach((t, k) => s.t(68 + k * 132, 142, t, 'lb')); s.box(28, 166, 344, 40, 'Redis down? pass, or use a local limit', null, 'parkbox warn', { c: 1 }); s.t(200, 236, 'large systems use more than one layer', 'nm sm');
  } };

/* ---------- page ---------- */
DG.leaky = { h: 268, alt: 'Ten requests at once. The token bucket lets five pass at once and refuses the rest. The leaky bucket lets one out after the other',
  draw(s) {
    [['token bucket', 'five pass at once, five get a no', 0], ['leaky bucket', 'all pass, one each second', 1]].forEach(([t, d, k]) => { const y = 14 + k * 112; s.box(8, y, 384, 100, null, null, k ? 'chan' : 'pbox on'); s.t(22, y + 24, t, 'nm sm', 'start'); s.t(378, y + 24, d, 'lb', 'end'); s.wire(`M84 ${y + 80}H380`, 'ar'); s.t(22, y + 66, 'after it', 'lb', 'start');
      if (k) for (let i = 0; i < 10; i++) s.tok('', 98 + i * 28, y + 58, 'done', 9); else { for (let i = 0; i < 5; i++) s.tok('', 98 + i * 12, y + 58, 'done', 9); for (let i = 0; i < 5; i++) s.tok('', 190 + i * 12, y + 58, 'err', 9); } });
    s.t(200, 254, 'friendly to the caller, or to the system behind', 'nm sm');
  } };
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
