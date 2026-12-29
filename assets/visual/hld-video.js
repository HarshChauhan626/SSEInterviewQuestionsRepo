{
const GUIDE = {"key":"guide-hld-video-streaming"};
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
  h: 392, alt: 'A player loads pieces of a film. The line gets slow, and the quality goes down instead of the picture stopping',
  params: [{ k: 'x', label: 'The connection', opts: ['good', 'slow in the middle', 'slow, one quality only'], def: 'slow in the middle' }],
  build(s) {
    const x = s.p.x, Q = [1080, 720, 480, 240], y = q => 44 + Q.indexOf(q) * 34, C = s.box(12, 14, 376, 152, null, null, 'chan'), L = Q.map(q => s.t(56, y(q) + 5, q + 'p', 'lb', 'end')), G = Q.map(q => Array.from({ length: 8 }, (_, i) => s.bar(68 + i * 39, y(q) - 9, 34, 18, 'ready'))), bl = s.t(14, 206, 'stored on the phone', 'lb', 'start'), bt = s.t(386, 206, '0 s', 'mono', 'end'), B = s.bar(14, 214, 0, 18, 'done', 372), P = s.node(200, 284, 'smartphone', 'player', null, 'chip', 92, 66), sp = s.t(84, 288, 'line: fast', 'mono'), st = s.t(320, 288, '', 'nm sm'), foot = s.t(200, 374, '', 'big');
    G.flat().forEach(b => s.fade(b, .25, .01, 0));
    const take = (i, q, buf, at) => { const g = G[Q.indexOf(q)][i]; s.fade(g, 1, .1, at); s.cls(g, 'done', at); s.pkt([85 + i * 39, y(q)], [200, 250], '', 'val', .35, at); s.wd(B, buf * 12, .3, at + .3); s.txt(bt, buf + ' s', at + .35); };
    s.step('A film is cut into pieces of four seconds, and each piece exists in four qualities. The player decides for each piece which one it takes.', null, () => { G.forEach((r, i) => s.pop(r, i * .1, 1.1)); s.w(1); });
    s.step('It starts with a small one, so that the picture is there at once. The line is fast, so it goes up.', null, () => { take(0, x === 'slow, one quality only' ? 1080 : 240, 4, .1); s.txt(st, 'plays', .5); take(1, x === 'slow, one quality only' ? 1080 : 720, 12, .6); take(2, 1080, 20, 1.1); s.w(1.7); });
    if (x === 'good') { s.step('The line stays fast. Every piece comes in the best quality, and there are always some seconds in store.', null, () => { [3, 4, 5, 6, 7].forEach((i, k) => take(i, 1080, 24, .1 + k * .3)); s.txt(foot, 'some seconds in store', 1.6); s.w(1.9); }); return; }
    s.step('The train goes into a valley, and the line becomes slow. A piece in the best quality now needs longer than it plays.', null, () => { s.txt(sp, 'line: slow', .1); s.pop(sp, .1); take(3, 1080, 9, .4); s.w(1.1); });
    if (x === 'slow, one quality only') {
      s.step('This player knows only one quality. The store runs empty, and the picture stops. The circle turns.', null, () => { take(4, 1080, 0, .2); s.txt(st, 'stops', .7); s.cls(P, 'chip err', .7); s.shake(P, .8); s.txt(foot, 'sharp, but not moving', 1); s.w(1.4); }); return;
    }
    s.step('The player notices it from the last piece and takes a smaller one. The picture gets softer, but it does not stop.', null, () => { take(4, 480, 10, .1); take(5, 240, 13, .6); s.cls(P, 'chip ok', .8); s.w(1.2); });
    s.step('Behind the valley the line is fast again. First the store fills up, then the quality goes up.', null, () => { s.txt(sp, 'line: fast', .1); take(6, 480, 18, .3); take(7, 1080, 22, .9); s.txt(foot, 'softer is better than stopped', 1.2); s.w(1.5); });
  }
};
SC.parts = {
  h: 384, alt: 'A film is sent in parts. The line breaks. Afterwards only the missing parts are sent',
  build(s) {
    const U = s.node(56, 62, 'smartphone', 'Asha', null, 'pbox', 84, 66), W = s.node(200, 62, 'server', 'we', null, 'mbox', 84, 66), S = s.box(12, 150, 376, 110, 'storage', null, 'chan'), X = i => 40 + (i % 8) * 46, Y = i => 196 + (i / 8 | 0) * 34, I = Array.from({ length: 16 }, (_, i) => s.item(i + 1, X(i), Y(i), 'idle', 36)), msg = s.t(200, 292, '', 'nm sm'), foot = s.t(200, 366, '', 'big'), K = i => { s.pkt([56, 98], [X(i), Y(i) - 14], '', 'val', .35, 0); };
    s.step('Asha wants to send a film of three gigabytes. It does not go through our servers. She only asks for the addresses.', null, () => { GO(s, U, W, 'film, 3 GB', 'val', .5, .1); GO(s, W, U, '192 addresses', 'ready', .5, .8); s.w(1.5); });
    s.step('Each address is valid for one part of the film and for a short time. The parts go straight to the storage, four at once.', 'store.put(i, part)', () => { for (let i = 0; i < 9; i++) { s.pkt([56, 98], [X(i), Y(i) - 14], '', 'val', .35, .1 + i * .16); s.cls(I[i], 'done', .45 + i * .16); } s.w(2.1); });
    s.step('The train goes into a tunnel. With one large file, everything would be lost now.', null, () => { s.cls(U, 'pbox err', .1); s.shake(U, .2); s.txt(msg, 'offline', .3); s.w(.8); });
    s.step('Back again, the app asks: which parts do you have? Nine are there. Only the missing ones are sent.', 'await store.parts()', () => { s.cls(U, 'pbox', .1); s.txt(msg, '9 of 16 are there', .2); for (let i = 9; i < 16; i++) { s.pkt([56, 98], [X(i), Y(i) - 14], '', 'val', .3, .5 + (i - 9) * .14); s.cls(I[i], 'done', .8 + (i - 9) * .14); } s.w(2); });
    s.step('“Done.” The storage joins the parts, and only now do we begin to prepare the film. Asha can close the app.', 'store.finish(n)', () => { GO(s, U, W, 'done', 'done', .5, .1); s.cls(S, 'chan ok', .6); s.txt(msg, 'one file again', .7); s.txt(foot, 'large things go straight to the store', .9); s.w(1.2); });
  }
};
SC.cook = {
  h: 392, alt: 'A film is cut into pieces. Many workers change them into several qualities at the same time. One dies, its piece is done by another',
  build(s) {
    const Q = [240, 480, 1080], X = i => 104 + i * 58, Y = q => 116 + q * 44, F = s.box(76, 34, 290, 34, null, null, 'pbox'), FT = s.t(221, 22, 'the film, 20 seconds', 'nm sm'), L = Q.map((q, k) => s.t(62, Y(k) + 5, q + 'p', 'lb', 'end')), B = Q.map((q, k) => Array.from({ length: 5 }, (_, i) => s.box(X(i) - 26, Y(k) - 16, 52, 34, null, null, 'lane', { r: 8 }))), W = [70, 157, 243, 330].map((x, i) => s.node(x, 278, 'cpu', 'worker ' + (i + 1), null, 'mbox', 80, 60)), msg = s.t(200, 338, '', 'nm sm'), foot = s.t(200, 374, '', 'big'), cut = [1, 2, 3, 4].map(i => s.wire(`M${X(i) - 29} 34V68`, 'bad'));
    s.over && cut.forEach(c => s.over(c)); s.hide(cut);
    const go = (w, k, i, at) => { s.cls(W[w], 'mbox on', at); s.cls(B[k][i], 'lane on', at); s.cls(B[k][i], 'donebox', at + .6); s.pop(B[k][i], at + .6, 1.06); s.cls(W[w], 'mbox', at + .6); };
    s.step('A film of two hours, one computer, four qualities: that would take hours. So first, it is cut into pieces of four seconds.', null, () => { s.show(cut, .3); s.pop(F, .3, 1.02); s.w(1); });
    s.step('Now there are 15 small jobs, five pieces in three qualities. Many workers take one each. The small qualities come first.', 'ORDER BY quality, piece', () => { [0, 1, 2, 3].forEach(w => go(w, 0, w, .1 + w * .1)); go(0, 0, 4, .9); [1, 2, 3].forEach(w => go(w, 1, w - 1, 1 + w * .1)); s.w(2.1); });
    s.step('Worker 3 is switched off in the middle of a piece. It has only borrowed the job for two minutes.', "interval '2 minutes'", () => { s.cls(B[1][3], 'lane on', .1); s.cls(W[2], 'mbox err', .5); s.shake(W[2], .6); s.txt(msg, 'its piece is still open', .8); s.w(1.2); });
    s.step('After two minutes, another worker takes this piece. Nobody has to begin again from the start.', 'taken_till < now()', () => { s.txt(msg, '', .05); go(1, 1, 3, .1); go(3, 1, 4, .3); go(0, 2, 0, .5); go(1, 2, 1, .9); go(3, 2, 2, 1.1); go(0, 2, 3, 1.3); go(1, 2, 4, 1.7); s.w(2.6); });
    s.step('Whoever finishes the last piece notices that nothing is open any more, and sets the film to “ready”. This happens exactly once.', null, () => { s.cls(F, 'donebox', .1); s.txt(msg, '15 of 15', .1); s.txt(foot, 'small pieces, many hands', .5); s.w(.9); });
  }
};

SC.near = {
  h: 392, alt: 'Viewers ask the nearest edge. The first miss goes to a middle cache and then to our storage. Later viewers are served near them',
  build(s) {
    const S = s.node(200, 48, 'hard-drive', 'our storage', null, 'chan', 104, 62), M = s.node(200, 142, 'server', 'middle', null, 'mbox', 92, 60), E = [90, 310].map((x, i) => s.node(x, 220, 'globe', ['Delhi', 'Chennai'][i], null, 'pbox', 92, 62)), V = [0, 1].map(k => Array.from({ length: 4 }, (_, i) => s.tok('', [90, 310][k] - 48 + i * 32, 292, 'ready', 11))), c = s.t(326, 52, 'read: 0', 'mono'), msg = s.t(200, 330, '', 'nm sm'), foot = s.t(200, 374, '', 'big');
    LINK(s, S, M, 'dash'); E.forEach(e => LINK(s, M, e, 'dash'));
    s.step('Our storage is in one place. The viewers are everywhere. In between there are edge servers, near the people.', null, () => { s.pop(E, .2); s.w(.8); });
    s.step('The first viewer in Delhi wants piece 1. Delhi does not have it, the middle does not have it. So it comes from our storage, once.', null, () => { s.cls(V[0][0], 'run', .1); s.pkt([42, 280], [90, 252], '1?', 'ready', .3, .1); GO(s, E[0], M, '1?', 'ready', .35, .5); GO(s, M, S, '1?', 'ready', .3, .9); GO(s, S, M, '1', 'val', .3, 1.3); GO(s, M, E[0], '1', 'val', .35, 1.7); s.txt(c, 'read: 1', 1.3); s.cls(E[0], 'pbox ok', 2.1); s.cls(V[0][0], 'done', 2.3); s.w(2.6); });
    s.step('The next thousand viewers in Delhi get it from Delhi. That is a short way, and we notice nothing.', null, () => { V[0].slice(1).forEach((t, i) => { s.pkt([90, 252], [74 + i * 32, 280], '', 'done', .25, .1 + i * .15); s.cls(t, 'done', .35 + i * .15); }); s.w(1); });
    s.step('Chennai asks for the first time. Now the middle already has the piece. Our storage is still at one read.', null, () => { GO(s, E[1], M, '1?', 'ready', .35, .1); GO(s, M, E[1], '1', 'val', .35, .6); s.cls(E[1], 'pbox ok', 1); V[1].forEach((t, i) => s.cls(t, 'done', 1.1 + i * .1)); s.w(1.6); });
    s.step('We know which film starts tonight. So it is sent to the edges at night, when the lines are empty. At eight o’clock there is not even a first miss.', null, () => { E.forEach((e, i) => GO(s, M, e, 'tonight', 'vio', .5, .1 + i * .2)); s.txt(msg, 'filled at 4 in the morning', .7); s.txt(foot, 'the film is there before the viewers', 1); s.w(1.4); });
  }
};
SC.key = {
  h: 384, alt: 'The film is encrypted in the CDN. The key comes separately, for this device, after checking the plan',
  params: [{ k: 'x', label: 'Who presses play?', opts: ['Asha, on her TV', 'a third screen', 'a copied link'], def: 'Asha, on her TV' }],
  build(s) {
    const x = s.p.x, U = s.node(56, 70, 'monitor', x === 'a copied link' ? 'stranger' : x === 'a third screen' ? 'tablet' : 'TV', null, 'chip', 88, 66), P = s.node(200, 70, 'server', 'play', null, 'mbox', 88, 66), K = s.node(344, 70, 'key-round', 'keys', null, 'pbox', 88, 66), C = s.node(200, 196, 'globe', 'CDN', null, 'chan', 92, 66), lk = s.item('locked', 200, 252, 'err', 74), scr = s.t(200, 126, x === 'a third screen' ? 'screens: 2 of 2' : 'screens: 0 of 2', 'mono'), msg = s.t(200, 300, '', 'nm sm'), foot = s.t(200, 366, '', 'big');
    if (x === 'a copied link') {
      s.step('A stranger has copied the address of the film from the browser of a friend.', null, () => { GO(s, U, C, 'address', 'err', .6, .1); s.w(.9); });
      s.step('The CDN checks the signature. This address ended an hour ago. And even with a valid one, he would only get locked pieces, because the key is given to a device and not to an address.', 'now > till', () => { s.cls(C, 'chan err', .1); s.shake(C, .2); s.pop(lk, .5); s.txt(msg, 'too late, and still locked', .6); s.txt(foot, 'two locks, not one', .9); s.w(1.3); }); return;
    }
    s.step('Play. Our server asks four things: who is it, which plan, which country, and how many screens are playing?', null, () => { GO(s, U, P, 'play', 'val', .5, .1); s.cls(P, 'mbox on', .6); s.pop(scr, .7); s.w(1.1); });
    if (x === 'a third screen') { s.step('Two screens of this account were seen in the last 90 seconds. So the answer is no, with a clear text: “Stop another device first.”', null, () => { s.cls(P, 'mbox err', .1); s.shake(P, .2); GO(s, P, U, '429', 'err', .5, .5); s.txt(msg, 'the phone and the TV are playing', .6); s.w(1.3); }); s.step('If the TV is switched off, it stops telling us “I am playing”. After 90 seconds its place is free.', null, () => { s.txt(scr, 'screens: 1 of 2', .4); s.pop(scr, .4); s.cls(P, 'mbox ok', .5); s.txt(foot, 'a place ends by itself', .7); s.w(1.1); }); return; }
    s.step('All fine. The TV gets a list of the pieces, with a signature that is valid for some hours.', null, () => { s.txt(scr, 'screens: 1 of 2', .1); GO(s, P, U, 'list', 'ready', .5, .2); s.w(.9); });
    s.step('The pieces come from the CDN. They are locked. Whoever steals them has nothing.', null, () => { GO(s, C, U, 'pieces', 'err', .7, .1); s.pop(lk, .3); s.w(1); });
    s.step('The key comes from another server, packed for this TV only. The film is unlocked in a protected part of the device, and not even the app can read it.', null, () => { s.pkt([344, 36], [56, 36], 'key', 'vio', .8, .1); s.cls(K, 'pbox on', .1); s.cls(U, 'chip ok', 1); s.txt(foot, 'pieces for all, keys for one', 1.1); s.w(1.5); });
  }
};
SC.resume = {
  h: 372, alt: 'Phone and TV report their position. An old message arrives late and must not win',
  build(s) {
    const T = s.node(64, 62, 'monitor', 'TV', null, 'chip', 84, 64), P = s.node(64, 178, 'smartphone', 'phone', null, 'chip', 84, 64), D = s.box(222, 84, 166, 92, 'watched', null, 'chan'), v = s.t(305, 136, 'nothing', 'nm'), v2 = s.t(305, 158, '', 'lb'), film = s.bar(20, 256, 0, 16, 'done', 360), fl = s.t(20, 246, 'the film', 'lb', 'start'), foot = s.t(200, 350, '', 'big'), msg = s.t(200, 302, '', 'nm sm');
    s.step('While the film plays, the TV sends its position every 30 seconds. That is all we need for “continue watching”.', null, () => { s.pkt([108, 62], [220, 116], '21:30', 'val', .5, .1); s.txt(v, 'minute 21', .7); s.txt(v2, 'said at 20:00', .7); s.wd(film, 126, .5, .7); s.w(1.3); });
    s.step('The TV loses its connection. The film plays on from the store, up to minute 25. The message cannot be sent and waits.', null, () => { s.cls(T, 'chip warn', .1); s.shake(T, .2); s.txt(msg, 'waiting on the TV: minute 25, at 20:10', .4); s.w(1); });
    s.step('At nine, Ravi begins again on his phone, because he fell asleep. Now minute 5 is right.', null, () => { s.pkt([108, 178], [220, 144], '5:00', 'val', .5, .1); s.txt(v, 'minute 5', .7); s.txt(v2, 'said at 21:00', .7); s.wd(film, 30, .4, .7); s.w(1.2); });
    s.step('Then the TV is online again and sends its old message: minute 25. It arrives last. But it is older than what we have.', 'EXCLUDED.told_at > watched.told_at', () => { s.cls(T, 'chip', .1); s.pkt([108, 62], [220, 116], '25:00', 'err', .5, .2); s.shake(D, .8); s.pop(v, .9); s.w(1.3); });
    s.step('So we compare when it happened, not when it arrived. Minute 5 stays.', null, () => { s.txt(msg, '20:10 is before 21:00', .1); s.txt(foot, 'the newest event wins, not the last mail', .4); s.w(.8); });
  }
};
const VN = { cre: [56, 50, 'user', 'creator'], up: [200, 50, 'server', 'uploads', null, 'mbox'], raw: [344, 50, 'hard-drive', 'storage', 'originals', 'chan'], db: [56, 162, 'database', 'database', 'films, plans', 'chan', 100], log: [200, 162, 'list-ordered', 'jobs', null, 'chan'], enc: [344, 162, 'cpu', 'workers', 'cut, change', 'mbox'], play: [56, 274, 'server', 'play', 'rights', 'mbox'], key: [200, 274, 'key-round', 'keys', null, 'pbox'], out: [344, 274, 'hard-drive', 'storage', 'pieces', 'chan'], tv: [56, 374, 'monitor', 'viewer'], cdn: [344, 374, 'globe', 'CDN', null, 'pbox'] };
SC.grow = GROW('The video drawing grows from four boxes to eleven', VN, [
  { cap: 'Four boxes: somebody sends a film, it lies in a storage, somebody watches it. For ten friends this is enough.', add: ['cre', 'up', 'raw'], link: [['cre', 'up'], ['up', 'raw']], go: [['cre', 'up', 'film'], ['up', 'raw', 'film']], foot: 'the file goes straight to the storage' },
  { cap: 'Problem: no phone can play every format, and the original is far too large. Workers cut it and change it into several qualities.', add: ['log', 'enc', 'out'], link: [['raw', 'enc'], ['log', 'enc'], ['enc', 'out']], go: [['log', 'enc', 'piece'], ['enc', 'out', '4 qualities', 'done']], foot: 'slow work, nobody waits for it' },
  { cap: 'Problem: millions of viewers, all over the country. The pieces go to a CDN, near the people.', add: ['cdn', 'tv'], link: [['out', 'cdn'], ['cdn', 'tv']], go: [['out', 'cdn', 'pieces'], ['cdn', 'tv', 'pieces', 'done']], foot: 'nearly all data flows here' },
  { cap: 'Problem: who may watch what? The play service checks plan, country and screens, and gives out the list of pieces.', add: ['play', 'db'], link: [['tv', 'play'], ['play', 'db']], go: [['tv', 'play', 'play'], ['play', 'db', 'plan?', 'ready']], foot: 'small answers, large effect' },
  { cap: 'Problem: films from studios must not be copied. The pieces are locked, and the key goes to one device.', add: ['key'], link: [['play', 'key']], go: [['play', 'key', 'may he?', 'ready']], foot: 'only for films that need it' }]);
SC.fails = FAILS('A part of the video system fails, and watching, starting a film and uploading keep working or stop', { play: [60, 50, 'server', 'play', null, 'mbox'], key: [204, 50, 'key-round', 'keys', null, 'pbox'], cdn: [344, 50, 'globe', 'CDN', null, 'pbox'], db: [60, 164, 'database', 'database', null, 'chan', 100], enc: [204, 164, 'cpu', 'workers', null, 'mbox'], out: [344, 164, 'hard-drive', 'pieces', null, 'chan'] },
  [['play', 'key'], ['play', 'db'], ['enc', 'out'], ['out', 'cdn']], ['go on watching', 'start a film', 'new films'], {
  'one CDN': [
    { cap: 'The CDN has a problem in the south. Players there wait for the next piece. They still have about 20 seconds in store.', dead: ['cdn'], rows: ['20 seconds', 'stops', 'works'], foot: 'the store gives us time' },
    { cap: 'The list contains addresses of a second CDN. The player tries it by itself. Most viewers notice nothing.', back: ['cdn'], rows: ['works', 'works', 'works'], foot: 'two companies, one player' }],
  'the play service': [
    { cap: 'Nobody can start a film. But those who are watching have their list, their key and the CDN. They notice nothing.', dead: ['play'], rows: ['works', 'stops', 'works'], foot: 'the film does not come from us' },
    { cap: 'It runs on many machines, so this is rare. If the counting of screens is the problem, we let people watch and count later.', back: ['play'], rows: ['works', 'works', 'works'], foot: 'in doubt, be friendly to the customer' }],
  'the workers': [
    { cap: 'No film is prepared any more. Uploads still arrive and wait in the storage.', dead: ['enc'], rows: ['works', 'works', 'wait'], foot: 'viewers never meet the workers' },
    { cap: 'New machines start and take the open pieces. What was finished stays finished.', back: ['enc'], go: [['enc', 'out', 'pieces', 'done']], rows: ['works', 'works', 'works'], foot: 'cheap machines that may disappear are fine' }],
  'the keys': [
    { cap: 'No new keys. Whoever has one can go on. Free films without a lock can still be started.', dead: ['key'], rows: ['works', 'only free', 'works'], foot: 'so lock only what must be locked' },
    { cap: 'Keys can be valid for some hours, and for downloads for some days. Then a short break does not matter.', back: ['key'], rows: ['works', 'works', 'works'], foot: 'long keys: calm, short keys: safe' }] });

DG.bigpicture = PLAN([['0', 'Ask and count', 'own films, or from everybody?', 'message-square'], ['8', 'Draw', 'one way in, one way out', 'boxes'], ['18', 'Go deep', 'parts, pieces, qualities, keys', 'layers'], ['35', 'Harder questions', 'a premiere, a bad film, costs', 'triangle-alert'], ['42', 'Close', 'what can still go wrong', 'circle-check']]);
DG.picture = ARCH(446, 'Creator and storage on top, workers in the middle, CDN and viewer below, play service and keys on the left', VN, [['cre', 'up', 1], ['up', 'raw', 2], ['raw', 'enc', 3], ['log', 'enc'], ['enc', 'out', 4], ['out', 'cdn', 5], ['tv', 'play', 6], ['play', 'db'], ['play', 'key', 7], ['cdn', 'tv', 8]], 'above: slow and careful. Below: fast');
DG.parts = { h: 226, alt: 'The film through our servers, or straight to the storage',
  draw(s) { const n = (x, y, i, t, k) => s.node(x, y, i, t, null, k, 84, 60); n(52, 44, 'smartphone', 'phone', 'pbox'); n(200, 44, 'server', 'we', 'pbox err'); n(344, 44, 'hard-drive', 'storage', 'chan'); s.arrow('M98 44H153', 'bad'); s.arrow('M246 44H297', 'bad'); s.t(126, 32, '3 GB', 'lb'); s.t(272, 32, '3 GB', 'lb'); n(52, 144, 'smartphone', 'phone', 'pbox'); n(200, 144, 'server', 'we', 'pbox ok'); n(344, 144, 'hard-drive', 'storage', 'chan'); s.arrow('M98 134H153'); s.arrow('M52 178V192H344V179', 'ar on'); s.t(126, 124, 'address?', 'lb'); s.t(200, 214, 'we give out addresses, not bandwidth', 'nm sm'); } };
DG.cook = { h: 236, alt: 'From one file to many: cut, change, check, list',
  draw(s) { [['original', 'any format', 'chip'], ['pieces', '4 s each', 'pbox'], ['4 qualities', 'together', 'mbox'], ['list', 'of all pieces', 'pbox ok']].forEach(([a, b, c], i) => { const x = 6 + i * 99; s.box(x, 26, 90, 84, null, null, c); s.t(x + 45, 64, a, 'nm sm'); s.t(x + 45, 86, b, 'lb'); if (i < 3) s.arrow(`M${x + 90} 68H${x + 98}`); }); s.t(200, 144, 'also on the way: sound, subtitles,', 'lb'); s.t(200, 164, 'small pictures, a check for forbidden content', 'lb'); s.t(200, 206, '“ready” when 720p is there, 4K may follow', 'nm sm'); } };
DG.near = { h: 232, alt: 'Of a hundred requests, 95 end at the edge, 4 in the middle and 1 in our storage. Example figures',
  draw(s) { [['95 of 100', 'edge, near the viewer', 340, 'pbox ok'], ['4', 'middle, one for each region', 220, 'mbox'], ['1', 'our storage', 120, 'chan']].forEach(([a, b, w, c], i) => { const y = 10 + i * 58; s.box(200 - w / 2, y, w, 48, null, null, c); s.t(200, y + 21, a, 'nm sm'); s.t(200, y + 39, b, 'lb'); }); s.t(200, 216, 'example figures. Old, rare films go deeper', 'nm sm'); } };
DG.key = { h: 236, alt: 'Three questions and who answers them',
  draw(s) { [['May he watch?', 'our play service: plan, country, screens', 'mbox'], ['Is this address still good?', 'the CDN: signature and time', 'chan'], ['May this device unlock?', 'the key server: one device, some hours', 'pbox on']].forEach(([a, b, c], i) => { const y = 8 + i * 62; s.box(8, y, 384, 52, null, null, c); s.t(22, y + 22, a, 'nm sm', 'start'); s.t(22, y + 41, b, 'lb', 'start'); }); s.t(200, 218, 'free clips need only the second one', 'nm sm'); } };
DG.choose = { h: 240, alt: 'How the player decides: nearly empty means small, calm and fast means larger',
  draw(s) { [['store nearly empty', 'take the smallest', 'pbox err'], ['line got slower', 'one or two steps down', 'pbox warn'], ['line faster, store small', 'stay, fill up first', 'pbox'], ['line faster, store full', 'go up', 'pbox ok']].forEach(([a, b, c], i) => { const y = 8 + i * 48; s.box(8, y, 384, 40, null, null, c); s.t(22, y + 25, a, 'nm sm', 'start'); s.t(378, y + 25, b, 'lb', 'end'); }); s.t(200, 224, 'down at once, up slowly', 'nm sm'); } };
DG.resume = { h: 190, alt: 'Order of events compared with order of arrival',
  draw(s) { s.t(14, 30, 'happened', 'lb', 'start'); s.wire('M90 26H388', 'ar'); s.t(14, 100, 'arrived', 'lb', 'start'); s.wire('M90 96H388', 'ar'); s.item('21', 130, 26, 'ready', 40); s.item('25', 210, 26, 'err', 40); s.item('5', 310, 26, 'done', 40); s.item('21', 130, 96, 'ready', 40); s.item('5', 240, 96, 'done', 40); s.item('25', 340, 96, 'err', 40); s.t(200, 144, 'the last one to arrive is not the newest', 'nm sm'); s.t(200, 168, 'so each message carries its own time', 'nm sm'); } };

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
