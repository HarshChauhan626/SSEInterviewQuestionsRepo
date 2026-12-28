{
const GUIDE = {"key":"guide-hld-live-streaming"};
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
  h: 400, alt: 'A camera, an encoder and an origin feed CDN servers in three cities, which feed many phones',
  params: [{ k: 'x', label: 'What happens?', opts: ['a normal ball', 'a wicket falls', 'a slow phone', 'all go home'], def: 'a normal ball' }],
  build(s) {
    const x = s.p.x, C = s.node(50, 50, 'video', 'camera', null, 'chip', 80, 62), E = s.node(158, 50, 'layers', 'encoder', null, 'mbox', 84, 62), O = s.node(270, 50, 'server', 'origin', null, 'chan', 84, 62), H = s.node(360, 50, 'globe', 'home', null, 'pbox', 62, 62), D = ['Delhi', 'Mumbai', 'Chennai'].map((t, i) => s.node(70 + i * 130, 160, 'cloud', t, null, 'chan', 92, 62)), P = [], foot = s.t(200, 382, '', 'big'), msg = s.t(200, 348, '', 'nm sm'), org = s.t(394, 104, '', 'lb', 'end');
    LINK(s, C, E); LINK(s, E, O); D.forEach(d => { LINK(s, O, d, 'dash'); }); D.forEach((d, i) => { for (let k = 0; k < 10; k++) P.push(s.tok('', 70 + i * 130 - 44 + (k % 5) * 22, 236 + (k / 5 | 0) * 26, 'ready', 8)); }); const first = P.filter((_, i) => i % 10 < 4), late = P.filter((_, i) => i % 10 >= 4); s.hide(late);
    const down = (l, c, at) => { D.forEach((d, i) => { GO(s, O, d, l, c, .5, at); }); D.forEach((d, i) => s.pkt([d.cx, 192], [d.cx, 226], l, c, .4, at + .5)); };
    s.step('The match is cut into pieces of four seconds. Each piece goes from the camera to the CDN in many cities, and from there to the phones.', null, () => { GO(s, C, E, '1', 'val', .4, .1); GO(s, E, O, '1', 'val', .4, .6); down('1', 'val', 1.1); s.cls(first, 'run', 2); s.w(2.3); });
    if (x === 'a normal ball') {
      s.step('Four seconds later, the next piece. Every phone asks for it, but only once per city does the question reach the origin.', null, () => { GO(s, C, E, '2', 'val', .4, .1); GO(s, E, O, '2', 'val', .4, .6); down('2', 'val', 1.1); s.txt(org, '3 questions', 1.2); s.w(2.2); });
      s.step('That is why it works for 25 million people. The origin has the same work for twelve phones as for a whole country.', null, () => { s.show(late, .1); s.cls(late, 'run', .4); s.txt(foot, 'one file, copied close to everyone', .5); s.w(.9); });
    } else if (x === 'a wicket falls') {
      s.step('A wicket! A message goes to millions of phones: “The captain is coming to bat.” Within a minute, the number of viewers doubles.', null, () => { s.txt(msg, 'message sent', .1); late.forEach((t, i) => s.show(t, .3 + (i % 6) * .12)); s.w(1.3); });
      s.step('They all want the same piece. It is already in every city, so the origin does not even notice.', null, () => { D.forEach(d => s.pkt([d.cx, 192], [d.cx, 226], '2', 'val', .4, .2)); s.cls(late, 'run', .7); s.txt(org, 'still 3 questions', .5); s.w(1.2); });
      s.step('The hard part is the login and “may this person watch?”, because that answer is different for everyone. These servers were started before the match.', null, () => { s.txt(msg, 'login, subscription, playlist', .1); s.txt(foot, 'same for all is easy, personal is hard', .6); s.w(1); });
    } else if (x === 'a slow phone') {
      const q = P[12];
      s.step('One phone sits in a train. The last piece took five seconds to load, but it only holds four seconds of cricket.', null, () => { s.cls(q, 'block', .1); s.pop(q, .2); s.txt(msg, 'too slow for 720p', .3); s.w(.9); });
      s.step('The phone decides for itself. For the next piece it asks for the small version. The picture is less sharp, but it does not stop.', null, () => { s.pkt([200, 192], [q.v.x, 228], '240p', 'hot', .5, .2); s.cls(q, 'run', .9); s.txt(msg, 'next piece: 240p', .3); s.w(1.3); });
      s.step('No server has to know. When the train leaves the tunnel, the phone goes up again, one step at a time.', null, () => { s.txt(msg, '240p → 480p → 720p', .2); s.txt(foot, 'the player is the clever part', .6); s.w(1); });
    } else {
      s.step('The star of the team is out. Millions press “back” in the same second, and land on the home page.', null, () => { P.forEach((t, i) => { if (i % 10 < 4) { s.mv(t, 344 + (i % 3) * 16, 104 + (i % 4) * 12, .7, .1 + (i % 7) * .05); s.fade(t, 0, .2, .9 + (i % 7) * .05); } }); s.cls(H, 'pbox err', 1); s.shake(H, 1); s.w(1.6); });
      s.step('A normal home page is made for each person: what you like, where you stopped. That is ten times more work than the match itself.', null, () => { s.txt(msg, 'suggestions, history, banners …', .1); s.w(.8); });
      s.step('So for these minutes, everybody gets the same simple home page from the CDN. Suggestions come back when it is quiet.', null, () => { s.cls(H, 'pbox ok', .2); s.pop(H, .2); s.txt(foot, 'plan for the end, not only for the start', .6); s.w(1); });
    }
  }
};

SC.segments = {
  h: 376, alt: 'A video as a table of pieces: time to the right, quality upwards. The player picks one cell in each column',
  build(s) {
    const g = s.grid(62, 44, 4, 8, 38, { cls: 'ready' }), R = ['1080p', '720p', '480p', '240p'], L = R.map((t, i) => s.t(54, 68 + i * 41, t, 'lb', 'end')), T = Array.from({ length: 8 }, (_, i) => s.t(81 + i * 41, 226, i * 4 + ' s', 'lb')), pick = [2, 1, 1, 0, 2, 3, 3, 2], me = s.tok('', ...g.at(2, 0), 'run', 9), sp = [5, 6, 6, 9, 3, .9, 1.2, 4], C = sp.map((v, i) => s.col(81 + i * 41, 310, 22, 0, v < 2 ? 'err' : 'run')), cl = s.t(12, 262, 'speed of the network', 'lb', 'start'), foot = s.t(200, 358, '', 'big'), msg = s.t(200, 24, '', 'nm sm'); s.hide([me, cl]);
    s.step('A live match has no end, so we cannot send it as one file. We cut it into pieces of four seconds.', null, () => { for (let c = 0; c < 8; c++) g.set(0, c, .9, .2, .1 + c * .1); s.txt(msg, 'time →', .2); s.w(1.1); });
    s.step('The encoder makes every piece four times: from very sharp to very small. All four begin at the same moment.', null, () => { [1, 2, 3].forEach(r => { for (let c = 0; c < 8; c++) g.set(r, c, .9 - r * .2, .2, .1 + (r - 1) * .25 + c * .03); }); s.txt(msg, 'the same four seconds, four sizes', .3); s.w(1.2); });
    s.step('The player reads a small list with the names of the newest pieces. It begins in the middle.', null, () => { s.txt(msg, '', .1); s.show(me, .2); s.pop(me, .4); g.set(2, 0, 1, .2, .4); s.w(.8); });
    s.step('For each new piece, it looks at how fast the last ones arrived. The network is good, so it goes up.', null, () => { s.show(cl, .1); [0, 1, 2, 3].forEach(i => s.ht(C[i], sp[i] * 5, .3, .1 + i * .4)); [1, 2, 3].forEach(i => s.mv(me, ...g.at(pick[i], i), .3, .2 + i * .4)); s.w(1.9); });
    s.step('Now the bus drives through a tunnel. The player goes down at once. A small picture is better than a wheel that turns.', null, () => { [4, 5, 6].forEach((i, k) => { s.ht(C[i], sp[i] * 5, .3, .1 + k * .4); s.mv(me, ...g.at(pick[i], i), .3, .2 + k * .4); }); s.w(1.6); });
    s.step('Behind the tunnel it goes up again, but carefully. Going down is fast, going up is slow. So the picture does not jump up and down.', null, () => { s.ht(C[7], 20, .3, .1); s.mv(me, ...g.at(2, 7), .4, .3); s.txt(foot, 'down at once, up one step', .7); s.w(1.1); });
  }
};

SC.cdn = {
  h: 384, alt: 'Nine phones ask for the same piece. Three city servers pass on one question each, the shield passes on only one',
  build(s) {
    const O = s.node(200, 40, 'server', 'origin', null, 'chan', 92, 58), M = s.node(200, 138, 'shield-check', 'middle', null, 'chan', 92, 58), E = [66, 200, 334].map((x, i) => s.node(x, 236, 'cloud', ['Delhi', 'Mumbai', 'Chennai'][i], null, 'chan', 100, 58)), P = [], n = [[s.t(292, 44, '', 'nm', 'start')], [s.t(292, 142, '', 'nm', 'start')]].flat(), foot = s.t(200, 368, '', 'big'); LINK(s, M, O, 'dash'); E.forEach(e => LINK(s, e, M, 'dash')); E.forEach(e => [-34, 0, 34].forEach(d => { s.wire(`M${e.cx + d} 296V268`, 'dash'); P.push(s.tok('', e.cx + d, 306, 'ready', 10)); })); const m2 = s.t(200, 342, '', 'nm sm');
    s.step('Nine phones stand for 25 million. Piece 7 is new. Nobody has it yet, except the origin.', null, () => { P.forEach((p, i) => s.pop(p, i * .04)); s.cls(O, 'chan on', .4); s.w(.8); });
    s.step('All nine ask at the same moment. In Delhi, three questions arrive together. The server sends only one of them on, and lets the others wait a moment.', null, () => { P.forEach((p, i) => s.pkt([p.v.x, 300], [p.v.x, 268], '7?', 'ready', .35, .1 + (i % 3) * .08)); E.forEach(e => { s.cls(e, 'chan warn', .5); GO(s, e, M, '7?', 'val', .5, .8); }); s.txt(m2, '9 questions become 3', .9); s.w(1.6); });
    s.step('The server in the middle does the same with the three cities. The origin gets exactly one question.', null, () => { s.cls(M, 'chan warn', .1); GO(s, M, O, '7?', 'val', .5, .3); s.txt(n[0], '1 question', .8); s.txt(n[1], '3 questions', .5); s.txt(m2, '3 become 1', .5); s.w(1.2); });
    s.step('The answer goes down, and everybody on the way keeps a copy.', null, () => { GO(s, O, M, '7', 'done', .4, .1); s.cls(M, 'chan ok', .5); E.forEach(e => { GO(s, M, e, '7', 'done', .4, .6); s.cls(e, 'chan ok', 1); }); P.forEach(p => { s.pkt([p.v.x, 268], [p.v.x, 298], '7', 'done', .3, 1.1); s.cls(p, 'done', 1.4); }); s.w(1.7); });
    s.step('If ten more phones come in Delhi, they get the copy. More viewers do not mean more work for the origin.', null, () => { [32, 66, 100].forEach((x, i) => s.pkt([x, 268], [x, 298], '7', 'done', .3, .1 + i * .15)); s.txt(foot, 'the origin sees files, not people', .4); s.w(.9); });
    s.step('A piece never changes, so a copy is always right. Only the small list is new every four seconds. It may be one or two seconds old, not more.', null, () => { s.txt(m2, 'piece: keep it. List: 1 second', .2); s.w(.8); });
  }
};

SC.counter = {
  h: 380, alt: 'Phones send a beat every thirty seconds. Each server counts its own and sends one number',
  build(s) {
    const P = Array.from({ length: 9 }, (_, i) => s.tok('', 44 + i * 39, 48, 'ready', 13)), S = [0, 1, 2].map(i => s.box(24 + i * 124, 112, 104, 64, 'server ' + (i + 1), null, 'pbox')), c = [0, 1, 2].map(i => s.t(76 + i * 124, 164, '', 'val')), T = s.box(120, 222, 160, 58, null, null, 'chan'), tl = s.t(200, 242, 'watching now', 'lb'), n = s.t(200, 270, '', 'huge'), msg = s.t(200, 316, '', 'nm sm'), foot = s.t(200, 362, '', 'big'), beat = (l, at, k = 'run') => l.forEach((i, j) => { s.pkt([44 + i * 39, 62], [76 + (i / 3 | 0) * 124 + (i % 3 - 1) * 24, 108], '♥', k === 'run' ? 'val' : 'ready', .4, at + j * .03); }); S.forEach(b => s.wire(`M${b.cx} 178V200H200V218`, 'dash'));
    s.step('Nine people are watching. The interviewer wants a number on the screen. The first idea: plus one when somebody starts, minus one when somebody stops.', null, () => { P.forEach((p, i) => { s.cls(p, 'run', i * .06); }); s.count(n, 0, 9, .6, .2); s.w(1); });
    s.step('Three phones lose the network or run out of battery. They never say goodbye. The number stays at nine, and in the evening it is far too high.', null, () => { s.cls([P[2], P[5], P[8]], 'idle', .2); s.cls(T, 'chan err', .6); s.shake(T, .6); s.txt(msg, 'really watching: 6', .6); s.w(1.2); });
    s.step('So turn it around. Every phone that is watching says “I am here” every 30 seconds. Whoever is silent for a minute no longer counts.', 'Beat(session', () => { s.cls(T, 'chan', .1); s.txt(n, '', .1); s.txt(msg, '', .1); beat([0, 1, 3, 4, 6, 7], .2); [0, 1, 2].forEach(i => s.txt(c[i], '2', .8)); s.pop(S, .8); s.w(1.3); });
    s.step('25 million phones make 830,000 beats a second. We do not add them up in one place. Each server counts its own phones, and sends one number every ten seconds.', 'Watching(now', () => { S.forEach(b => s.flow([[b.cx, 178], [b.cx, 200], [200, 200], [200, 224]], '2', 'val', .25, .2)); s.txt(n, '6', 1.1); s.pop(T, 1.1); s.txt(msg, '830,000 beats → a few hundred numbers', .4); s.w(1.5); });
    s.step('The way back is even bigger: everybody wants to see it. But it is the same for all, so it is a tiny file in the CDN, renewed every ten seconds.', null, () => { P.forEach((p, i) => i % 3 < 2 && s.pkt([200, 224], [44 + i * 39, 66], '6', 'done', .5, .1 + i * .04)); s.txt(msg, 'stats.json, 10 seconds old', .3); s.w(1); });
    s.step('And ask which number they mean. “Watching now” is six. “Have watched” is nine, and it can only grow. Both are often called viewers.', null, () => { s.cls(tl, 'nm sm', .1); s.txt(msg, 'have watched since the start: 9', .2); s.txt(foot, 'two numbers with the same name', .5); s.w(1); });
  }
};

SC.surge = {
  h: 388, alt: 'Viewers over the evening against prepared capacity. Automatic scaling comes too late, prepared steps stay ahead',
  build(s) {
    const V = [[0, .06], [.12, .1], [.16, .34], [.4, .4], [.44, .74], [.7, .8], [.73, .97], [.8, .95], [.82, .2], [1, .1]], f = p => { for (let i = 1; i < V.length; i++) if (p <= V[i][0]) { const [a, b] = [V[i - 1], V[i]], k = (p - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * (k * k * (3 - 2 * k)); } return .1; }, late = p => p < .19 ? .16 : p < .47 ? .46 : p < .77 ? .84 : 1.02, pre = p => p < .1 ? .3 : p < .38 ? .55 : p < .66 ? .92 : 1.1;
    const p = s.plot(24, 36, 352, 180, f, { y1: 1.15, hidden: true, n: 160 }), a = s.plot(24, 36, 352, 180, late, { y1: 1.15, cls: 'warn', axes: false, hidden: true, n: 260 }), b = s.plot(24, 36, 352, 180, pre, { y1: 1.15, cls: 'ready', axes: false, hidden: true, n: 260 }), lab = [['toss', .14], ['first ball', .42], ['last overs', .7]].map(([t, x]) => s.t(p.px(x), 234, t, 'lb')), e = s.t(376, 234, 'over', 'lb', 'end'), k1 = s.t(30, 26, 'viewers', 'val', 'start'), k2 = s.t(374, 26, '', 'lb', 'end'), hot = [.155, .43].map(v => s.tok('!', ...[p.px(v), p.py(f(v) + .1)], 'err', 10)), H = s.box(24, 254, 352, 54, null, null, 'pbox'), ht = s.t(40, 286, 'home page', 'nm sm', 'start'), hb = s.bar(132, 274, 0, 14, 'done', 232), foot = s.t(200, 370, '', 'big'), msg = s.t(200, 334, '', 'nm sm'); s.hide([...hot, H, ht, hb]); [p, a, b].forEach(q => s.over(q.line));
    s.step('The number of viewers does not climb like a hill. It jumps: at the toss, at the first ball, in the last overs.', null, () => { s.draw1(p.line, 1, 1.6, .1); s.w(1.8); });
    s.step('Adding servers automatically reacts to the past. New servers need some minutes. At each jump there is a gap, and in this gap people get errors.', null, () => { s.draw1(a.line, 1, 1.2, .1); s.txt(k2, 'servers, added automatically', .2); s.show(hot, 1.1); s.pop(hot, 1.3); s.w(1.6); });
    s.step('But we know the plan of the match. So we add servers by a table: at 6 million viewers, prepare for 10 million. Always one step ahead.', null, () => { s.fade([a.line, ...hot], 0, .3, .1); s.draw1(b.line, 1, 1.2, .3); s.txt(k2, 'servers, one step ahead', .3); s.w(1.6); });
    s.step('Then the favourite player is out, or the match is over. The video needs little now. But all these people are still in the app.', null, () => { s.pop(e, .1); s.show([H, ht, hb], .2); s.cls(hb, 'err', .4); s.wd(hb, 232, .5, .5); s.txt(msg, 'everybody lands here in one minute', .6); s.w(1.2); });
    s.step('If the home page is made for each person, this is the biggest wave of the evening. So there is a switch: now everybody gets the same page.', null, () => { s.wd(hb, 40, .5, .3); s.cls(hb, 'done', .5); s.txt(msg, 'no suggestions for ten minutes', .3); s.w(1); });
    s.step('Make a list before the match: what may be switched off, and in which order? First suggestions, then the number of viewers, last of all the video.', null, () => { s.txt(msg, 'suggestions → chat → counter → sharp picture', .1); s.txt(foot, 'the video is the last thing to go', .4); s.w(.8); });
  }
};

SC.delay = {
  h: 372, alt: 'Where thirty seconds of delay come from, and how shorter pieces reduce them',
  build(s) {
    const N = [['stadium to encoder', 2, 2, 2], ['encoding', 5, 4, 2], ['finish the piece', 4, 2, .7], ['CDN', 2, 1.5, .8], ['waiting in the player', 12, 6, 2]], K = 7.6, X0 = 152, lab = N.map(([t], i) => s.t(144, 58 + i * 36, t, 'lb', 'end')), xs = v => { let q = X0; return N.map(r => { const o = q; q += r[v] * K; return o; }); }, cl = ['ready', 'vio', 'hot', 'ready', ''], B = N.map((r, i) => s.bar(xs(1)[i], 44 + i * 36, 0, 20, cl[i])), sum = s.t(388, 246, '', 'huge', 'end'), sl = s.t(12, 242, 'behind the stadium', 'nm sm', 'start'), msg = s.t(200, 294, '', 'nm sm'), foot = s.t(200, 354, '', 'big');
    const go = (v, d, at) => B.forEach((b, i) => { s.mv(b, xs(v)[i], null, d, at); s.wd(b, N[i][v] * K, d, at); }), tot = v => N.reduce((a, r) => a + r[v], 0);
    s.step('Your neighbour has a TV and already shouts “six!”. On your phone, the bowler is still running. Where do these seconds come from?', null, () => { s.pop(sl, .2); s.w(.7); });
    s.step('Each part of the way takes a little. A piece must be complete before anybody can load it: four seconds.', null, () => { B.forEach((b, i) => s.wd(b, N[i][1] * K, .3, .1 + i * .25)); s.count(sum, 0, tot(1), 1.3, .1, v => Math.round(v) + ' s'); s.w(1.6); });
    s.step('The biggest part is on purpose. The player keeps three pieces in reserve, so that a short gap in the network does not stop the picture.', null, () => { s.pop(B[4], .1, 1.05); s.txt(msg, '3 pieces × 4 seconds = 12 seconds', .2); s.w(.7); });
    s.step('Pieces of two seconds: everything that counts in pieces is halved. But now there are twice as many requests, and the reserve is smaller.', null, () => { go(2, .7, .1); s.count(sum, tot(1), tot(2), .7, .1, v => Math.round(v) + ' s'); s.txt(msg, '2 seconds: twice the requests', .3); s.w(1.1); });
    s.step('It goes further: send each piece in small parts while it is still being made. That needs support from encoder, CDN and player.', null, () => { go(3, .7, .1); s.count(sum, tot(2), tot(3), .7, .1, v => Math.round(v) + ' s'); s.txt(msg, 'low latency: parts of a third of a second', .3); s.w(1.1); });
    s.step('Is it worth it? For cricket with 25 million people, a calm picture is worth more than ten seconds. For a live quiz or an auction it is the other way round.', null, () => { s.txt(msg, 'ask: who suffers from the delay?', .1); s.txt(foot, 'close to live, or never stopping', .5); s.w(.9); });
  }
};
const LIVEN = { cam: [56, 50, 'video', 'camera'], enc: [200, 50, 'layers', 'encoder', 'two of them', 'mbox', 96], org: [344, 50, 'server', 'origin', null, 'chan'], cdn: [344, 160, 'cloud', 'CDN', 'several', 'chan'], app: [200, 160, 'smartphone', 'player', null, 'pbox'], api: [56, 160, 'shield-check', 'play API', null, 'mbox'], beat: [200, 270, 'timer', 'beats', null, 'mbox'], cnt: [344, 270, 'sigma', 'counter'], usr: [56, 270, 'users', 'accounts', null, 'chan'], log: [200, 376, 'inbox', 'event log', null, 'chan'], rep: [344, 376, 'chart-line', 'quality'] };
SC.grow = GROW('The live streaming drawing grows from four boxes to eleven', LIVEN, [
  { cap: 'Start with the way of the picture: a camera, two equal encoders, a place that keeps the files, and the player.', add: ['cam', 'enc', 'org', 'app'], link: [['cam', 'enc'], ['enc', 'org'], ['org', 'app']], go: [['enc', 'org', 'piece 7'], ['org', 'app', 'piece 7', 'ready']], foot: 'good for a thousand viewers' },
  { cap: 'Problem: six million requests a second for pieces. The CDN answers them from its copies. The origin gives each piece only once or twice.', add: ['cdn'], cut: [['org', 'app']], link: [['org', 'cdn'], ['cdn', 'app']], go: [['org', 'cdn', '1'], ['cdn', 'app', 'copy', 'ready'], ['cdn', 'app', 'copy', 'ready']], foot: 'the same file for everybody' },
  { cap: 'Problem: only paying people may watch. One call at the start checks it and returns a signed link. The CDN can check the signature by itself.', add: ['api', 'usr'], link: [['app', 'api'], ['api', 'usr']], go: [['app', 'api', 'play'], ['api', 'app', 'link', 'ready']], foot: 'once at the start, not for each piece' },
  { cap: 'Problem: how many are watching? Phones do not say goodbye. So each one sends a beat, and a counter adds them up.', add: ['beat', 'cnt'], link: [['app', 'beat'], ['beat', 'cnt'], ['cnt', 'cdn']], go: [['app', 'beat', 'here'], ['beat', 'cnt', '41,300'], ['cnt', 'cdn', 'sum', 'ready']], foot: 'the number goes back as a file' },
  { cap: 'Problem: is the picture bad in one city? The beats also carry quality and stops. They go into a log and are grouped by city.', add: ['log', 'rep'], link: [['beat', 'log'], ['log', 'rep']], go: [['beat', 'log', '2 stops']], foot: 'you see trouble before people write to you' }]);
SC.fails = FAILS('A part of the streaming system fails, and three things viewers do keep working or stop', { usr: [56, 50, 'users', 'accounts', null, 'chan'], api: [200, 50, 'shield-check', 'play API', null, 'mbox'], app: [344, 50, 'smartphone', 'player'], enc: [56, 164, 'layers', 'encoder', 'and a second', 'mbox', 96], cdn: [200, 164, 'cloud', 'CDN', null, 'chan'], cnt: [344, 164, 'sigma', 'counter'] },
  [['app', 'api'], ['api', 'usr'], ['enc', 'cdn'], ['cdn', 'app'], ['app', 'cnt'], ['cnt', 'cdn']], ['keep watching', 'start watching', 'see the viewer count'], {
  'the accounts': [
    { cap: 'Nobody can check who has paid. Whoever is watching goes on, because their signed link is still valid. But nobody new can start.', dead: ['usr'], go: [['cdn', 'app', 'piece', 'ready']], rows: ['works', 'stops', 'works'], foot: 'pieces need no login' },
    { cap: 'Now a decision that the business made before: let people in without the check, with a link for a short time.', hot: ['api'], go: [['app', 'api', 'play'], ['api', 'app', 'link', 'ready']], rows: ['works', 'works', 'works'], foot: 'a free over costs less than a dark screen' }],
  'the encoder': [
    { cap: 'The first encoder stops, so no new pieces come. The players have about 12 seconds in reserve. After that, the picture would stand still.', dead: ['enc'], rows: ['stops', 'stops', 'works'], foot: 'the reserve buys 12 seconds' },
    { cap: 'But a second encoder in another place made the same pieces all the time. The player takes the second playlist address and goes on.', back: ['enc'], go: [['enc', 'cdn', 'piece 8'], ['cdn', 'app', 'piece 8', 'ready']], rows: ['works', 'works', 'works'], foot: 'same numbers, so nothing is missed' }],
  'the counter': [
    { cap: 'The counter dies. The beats go nowhere, and the file with the number is not renewed. The match does not notice.', dead: ['cnt'], go: [['cdn', 'app', 'piece', 'ready']], rows: ['works', 'works', 'old'], foot: 'the match never waits for a number' },
    { cap: 'The file also has a time. If the number is older than a minute, the app hides it. No number is better than a wrong one.', rows: ['works', 'works', 'hidden'], foot: 'after a restart it is right within a minute' }] });
SC.switch = { h: 404, alt: 'Three CDNs share the viewers. One fails, the players move to the other two, which have room for them',
  build(s) {
    const X = [72, 200, 328], N = ['A', 'B', 'C'].map((t, i) => s.node(X[i], 50, 'cloud', 'CDN ' + t, null, 'chan', 100, 66)), L = X.map((x, i) => s.bar(x - 50, 112, 60, 14, 'ready', 100)), T = X.map(x => s.t(x, 148, '60 of 100', 'mono')), P = X.flatMap((x, i) => [0, 1, 2, 3].map(j => { const t = s.tok('', x - 42 + j * 28, 212, 'ready', 11); t.k = i; return t; })), pl = s.t(200, 246, 'players', 'lb'), msg = s.t(200, 292, '', 'nm sm'), m2 = s.t(200, 320, '', 'mono'), foot = s.t(200, 384, '', 'nm');
    s.step('Three CDNs share the viewers. Each one uses 60 of 100 parts of what it can do. That looks wasteful.', null, () => { N.forEach((n, i) => s.pop(n, i * .12, 1.06)); s.w(.8); });
    s.step('CDN A begins to fail. The players notice it first: piece 8 does not come. They still have some seconds in reserve, so the picture runs on.', null, () => { s.cls(N[0], 'chan err', .1); s.shake(N[0], .2); s.cls(P.slice(0, 4), 'block', .5); s.txt(msg, 'piece 8 does not come', .5); s.txt(m2, 'reserve: 12 seconds', .7); s.w(1.3); });
    s.step('Each player asks for the same piece 8 at the next address. Half of them land on B, half on C.', null, () => { [[0, 200 - 14, 184], [1, 200 + 14, 184], [2, 328 - 14, 184], [3, 328 + 14, 184]].forEach(([i, x, y], k) => { s.mv(P[i], x, y, .6, .1 + k * .1); s.cls(P[i], 'run', .7 + k * .1); }); s.wd(L[0], 0, .6, .4); s.txt(T[0], '0', .9); [1, 2].forEach(i => { s.wd(L[i], 90, .7, .5); s.txt(T[i], '90 of 100', 1.2); s.cls(L[i], 'hot', 1.2); }); s.txt(msg, 'the same piece, another address', .1); s.txt(m2, '', .1); s.w(1.6); });
    s.step('B and C now carry 90 each. It is tight, but it works, because there was room.', null, () => { s.txt(msg, '3 × 60 = 180 = 2 × 90', .1); s.pop(msg, .2); s.w(.7); });
    s.step('At the same time, the start call stops giving out A. New viewers never meet the problem.', null, () => { const n = s.tok('', 72, 212, 'run', 11); s.hide(n); s.show(n, .1); s.mv(n, 200, 156 + 28, .01, .1); s.mv(n, 200, 212 - 56, .01, .11); s.fade(n, 0, .3, .5); s.txt(msg, 'new viewers: only B and C', .1); s.w(.9); });
    s.step('With 70 each, the other two would need 105. They would fall as well. So with three CDNs, never fill one above two thirds.', null, () => { s.txt(msg, '3 × 70 = 210 = 2 × 105', .1); s.txt(foot, 'the free room is the plan', .5); s.pop(foot, .6); s.w(1); });
    s.step('When A is back, its copies are missing. It gets a few viewers first, and more every minute.', null, () => { s.cls(N[0], 'chan ok', .1); s.wd(L[0], 10, .6, .3); s.txt(T[0], '10 of 100', .7); [1, 2].forEach(i => { s.wd(L[i], 85, .6, .3); s.txt(T[i], '85 of 100', .7); }); s.mv(P[0], X[0] - 14, 212, .6, .3); s.cls(P[0], 'ready', .8); s.txt(msg, 'slowly back', .1); s.w(1.2); });
  } };
SC.ads = { h: 412, alt: 'Three phones fetch their adverts before the break, show different ones and come back to the same piece',
  build(s) {
    const S = s.node(66, 50, 'server', 'advert service', null, 'mbox', 116, 66), C = s.node(334, 50, 'cloud', 'CDN', null, 'chan', 116, 66), load = s.t(200, 46, '', 'mono'), l2 = s.t(200, 68, '', 'lb'), Y = [150, 206, 262], who = ['Asha', 'Ravi', 'Tara'], row = Y.map((y, i) => { s.t(12, y + 5, who[i], 'nm sm', 'start'); return ['5', '6', '', '', '9'].map((t, k) => { const o = s.item(t, 98 + k * 66, y, t ? 'ready' : '', 58); if (!t) s.hide(o); return o; }); }), bx = s.hide(s.box(196, 124, 136, 166, null, null, 'parkbox')), bt = s.hide(s.t(264, 312, 'the break', 'lb')), msg = s.t(200, 346, '', 'nm sm'), foot = s.t(200, 392, '', 'nm');
    s.step('An over ends, and a break begins. Everybody watches the same pieces, but each person should see another advert.', null, () => { s.show([bx, bt], .3); s.pop(bx, .4, 1.04); s.w(.9); });
    s.step('The simple way: when the break begins, all players ask for their advert. That is 25 million questions in one second.', null, () => { for (let i = 0; i < 5; i++) s.pkt([98 + (i % 3) * 60, 124], [80, 86], '?', 'err', .4, .1 + i * .12); s.txt(load, '25,000,000', .5); s.txt(l2, 'questions at once', .5); s.cls(S, 'mbox err', .8); s.shake(S, .8); s.txt(msg, 'too late and all together', .8); s.w(1.5); });
    s.step('Better: ask minutes before, each player at a random moment. Spread over two minutes, that is about 200,000 a second.', null, () => { s.cls(S, 'mbox on', .1); s.txt(load, '≈ 208,000 / s', .2); s.txt(l2, 'spread over two minutes', .2); Y.forEach((y, i) => { s.pkt([66, 88], [66, y - 14], ['car', 'tea', 'shoe'][i], 'val', .5, .3 + i * .4); }); s.txt(msg, 'each player already knows its advert', .5); s.w(1.8); });
    s.step('Now the break begins. The player puts in its own advert. The advert itself is a normal file from the CDN, shared by many people.', null, () => { s.cls(S, 'mbox', .1); s.cls(C, 'chan on', .1); s.txt(load, '', .1); s.txt(l2, '', .1); [['car', 'bank'], ['tea', 'car']].forEach((a, i) => a.forEach((t, k) => { s.txt(row[i][2 + k], t, .02); s.cls(row[i][2 + k], 'val', .02); s.show(row[i][2 + k], .5 + i * .3 + k * .15); })); s.txt(msg, 'different adverts, shared files', .4); s.w(1.6); });
    s.step('Tara’s question got no answer. So she sees the standard advert, which every player has loaded at the start.', null, () => { s.cls(C, 'chan', .1); ['shop', 'shop'].forEach((t, k) => { s.txt(row[2][2 + k], t, .02); s.cls(row[2][2 + k], 'block', .02); s.show(row[2][2 + k], .3 + k * .15); }); s.txt(msg, 'never a dark screen', .3); s.w(1); });
    s.step('All adverts together are exactly as long as the break. So everybody is back at piece 9 at the same time.', null, () => { row.forEach(r => { s.cls(r[4], 'run', .2); s.pop(r[4], .3); }); s.txt(msg, 'piece 9 for all', .2); s.txt(foot, 'decide early, fetch shared files', .6); s.w(1); });
  } };

DG.bigpicture = PLAN([['0', 'Ask and count', 'how many at once? how much delay?', 'message-square'], ['8', 'Draw', 'camera, encoder, CDN, player', 'boxes'], ['18', 'Go deep', 'pieces, copies, the counter, jumps', 'layers'], ['35', 'Harder questions', 'adverts, sharing, a CDN fails', 'triangle-alert'], ['42', 'Close', 'what can still go wrong', 'circle-check']]);
DG.picture = ARCH(446, 'Two paths: video from camera to player, and small personal requests to our services', {
  cam: [56, 50, 'video', 'camera'], enc: [200, 50, 'layers', 'encoder', 'two of them', 'mbox', 96], org: [344, 50, 'server', 'origin', null, 'chan'],
  cdn: [344, 160, 'cloud', 'CDN', 'several', 'chan'], app: [200, 160, 'smartphone', 'player', null, 'pbox on'], api: [56, 160, 'shield-check', 'play API', null, 'mbox'],
  beat: [200, 270, 'timer', 'beats', null, 'mbox'], cnt: [344, 270, 'sigma', 'counter'], usr: [56, 270, 'users', 'accounts', null, 'chan'],
  log: [200, 376, 'inbox', 'event log', null, 'chan'], rep: [344, 376, 'chart-line', 'quality'] },
  [['cam', 'enc', 1], ['enc', 'org', 2], ['org', 'cdn', 3], ['cdn', 'app', 4], ['app', 'api', 5], ['api', 'usr'], ['app', 'beat', 6], ['beat', 'cnt'], ['cnt', 'cdn', 7], ['beat', 'log'], ['log', 'rep', 8]], 'top: same for all. Left: personal');
DG.segments = { h: 236, alt: 'Sizes of a four second piece in four qualities',
  draw(s) {
    [['1080p', 5.5, 'TV at home'], ['720p', 2.8, 'good 4G, 5G'], ['480p', 1.2, 'normal 4G'], ['240p', .4, 'train, village']].forEach(([a, m, b], i) => { const y = 16 + i * 46; s.t(12, y + 15, a, 'nm sm', 'start'); s.bar(66, y + 2, m * 26, 16, 'ready', 143); s.t(224, y + 15, (m * 4 / 8).toFixed(1) + ' MB', 'mono', 'start'); s.t(388, y + 15, b, 'lb', 'end'); }); s.t(200, 220, 'four seconds of the same ball', 'nm sm');
  } };
DG.cdn = { h: 246, alt: 'Questions per second at each level for 25 million viewers',
  draw(s) {
    [['phones', '6.3 million a second', 376, 'ready'], ['cities', 'a few thousand', 150, 'ready'], ['middle', 'some dozen', 56, 'ready'], ['origin', 'about one', 14, '']].forEach(([a, b, w, c], i) => { const y = 18 + i * 48; s.t(12, y + 6, a, 'nm sm', 'start'); s.t(388, y + 6, b, 'lb', 'end'); s.bar(12, y + 14, w, 12, c, 376); }); s.t(200, 230, 'the same piece, asked for at each level', 'nm sm');
  } };
DG.counter = { h: 252, alt: 'Watching now and have watched, two different numbers',
  draw(s) {
    s.wire('M30 20V150H380'); const f = p => p < .8 ? .15 + .75 * Math.sin(p * 1.9) ** 2 : .15 + .75 * Math.sin(1.52) ** 2 * (1 - (p - .8) * 4.2), g = s.plot(30, 24, 350, 126, p => Math.max(.05, f(p) * .62), { axes: false, cls: 'on' }), h = s.plot(30, 24, 350, 126, p => .95 * (1 - Math.exp(-p * 2.6)), { axes: false, cls: 'vio' }); [g, h].forEach(q => s.over(q.line)); s.t(372, 24, 'have watched', 'nm sm', 'end'); s.t(250, 138, 'watching now', 'nm sm'); s.t(200, 184, 'one goes up and down, one only grows', 'nm sm'); s.t(200, 212, 'the first needs beats, the second needs', 'lb'); s.t(200, 230, 'every person once (HyperLogLog)', 'lb');
  } };
DG.surge = { h: 262, alt: 'Table of steps: at this many viewers, have this ready',
  draw(s) {
    s.t(100, 26, 'viewers now', 'nm sm'); s.t(300, 26, 'have ready for', 'nm sm'); [[3, 6], [6, 10], [10, 20], [20, 30]].forEach(([a, b], i) => { const y = 46 + i * 42; s.box(8, y - 4, 384, 36, null, null, i === 1 ? 'pbox on' : 'pbox'); s.t(100, y + 19, a + ' million', 'mono'); s.arrow(`M168 ${y + 14}H226`); s.t(300, y + 19, b + ' million', 'mono'); }); s.t(200, 238, 'always one step ahead of the crowd', 'nm sm');
  } };
DG.delay = { h: 214, alt: 'Scale from a video call to normal streaming',
  draw(s) {
    s.wire('M20 92H380', 'pipe'); [['0.3 s', 'video call', 40, 'run'], ['3 to 8 s', 'low latency', 146, 'ready'], ['15 s', 'short pieces', 250, 'ready'], ['30 s', 'safe', 352, 'done']].forEach(([a, b, x, c], i) => { s.tok('', x, 92, c, 11); s.t(x, 70, a, 'nm sm'); s.t(x, 124, b, 'lb'); }); s.t(20, 32, 'expensive, fragile', 'lb', 'start'); s.t(380, 32, 'cheap, calm', 'lb', 'end'); s.t(200, 176, 'choose by the use, not by the wish', 'nm sm');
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
