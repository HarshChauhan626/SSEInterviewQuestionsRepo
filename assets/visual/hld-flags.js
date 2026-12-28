{
const GUIDE = {"key":"guide-hld-feature-flags"};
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
  h: 392, alt: 'A user passes a list of rules from top to bottom. The first rule that fits decides',
  params: [{ k: 'x', label: 'Who comes?', opts: ['Tara, tester', 'Asha, India', 'Ravi, India', 'John, USA', 'switch is off'], def: 'Asha, India' }],
  build(s) {
    const x = s.p.x, off = x === 'switch is off', who = off ? 'Asha' : x.split(',')[0], U = s.tok(who[0], 42, 44, 'ready', 17), un = s.t(68, 49, off ? 'Asha, India' : x, 'nm', 'start'), R = [['is the flag on?', off ? 'no' : 'yes'], ['group is “testers”', 'on'], ['country is India', '10 of 100'], ['everybody else', 'off']], B = R.map(([a], i) => s.box(86, 82 + i * 52, 226, 42, null, null, 'pbox')), T = R.map(([a, b], i) => [s.t(100, 108 + i * 52, a, 'nm sm', 'start'), s.t(300, 108 + i * 52, b, 'mono', 'end')]), out = s.box(324, 180, 68, 60, null, null, 'chip'), ot = s.t(358, 215, '?', 'nm'), ln = Array.from({ length: 20 }, (_, i) => s.item('', 24 + i * 18.5, 312, i < 2 ? 'done' : 'idle', 15)), lt = s.t(200, 342, '', 'lb'), foot = s.t(200, 376, '', 'big'), dot = s.tok('', 24, 290, 'run', 6); s.hide([...ln, dot]);
    const at = (i, t, ok) => { s.mv(U, 42, 103 + i * 52, .4, t); s.cls(B[i], ok === true ? 'pbox on' : 'pbox warn', t + .4); }, res = (v, i, t) => { s.pkt([312, 103 + i * 52], [330, 210], v, v === 'ON' ? 'done' : 'idle', .4, t); s.txt(ot, v, t + .4); s.cls(out, v === 'ON' ? 'chip ok' : 'chip err', t + .4); s.pop(ot, t + .4); };
    s.step('The new checkout is hidden behind a flag. The flag has a list of rules, and they are read from top to bottom.', null, () => { B.forEach((b, i) => s.pop(b, i * .1, 1.05)); s.w(.8); });
    if (off) { s.step('First of all: is the flag on at all? No. So nobody gets the new checkout, whatever the other rules say.', null, () => { at(0, .1, true); res('OFF', 0, .7); s.w(1.3); });
      s.step('This is the switch for bad days. One click, and a few seconds later everybody is back on the old checkout, without a new release.', null, () => { s.txt(foot, 'off beats every rule', .2); s.w(.7); }); return; }
    s.step('The flag is on, so we go on to the rules. Is this user a tester?', null, () => { at(0, .1, true); at(1, .8, who === 'Tara'); if (who === 'Tara') res('ON', 1, 1.4); s.w(1.9); });
    if (who === 'Tara') { s.step('Yes. The first rule that fits decides, and the others are not read any more. Tara sees the new checkout everywhere in the world.', null, () => { s.fade([B[2], ...T[2], B[3], ...T[3]], .3, .3, .1); s.txt(foot, 'the first match wins', .4); s.w(.8); }); return; }
    if (who === 'John') { s.step('Not a tester, and not in India. So the last line counts: off. John does not notice that something new exists.', null, () => { at(2, .1, false); at(3, .8, true); res('OFF', 3, 1.4); s.txt(foot, 'the first match wins', 1.8); s.w(2); }); return; }
    const p = who === 'Asha' ? 1 : 13;
    s.step('Not a tester, but in India. Here the new checkout is for 10 of 100 people. Do we throw a dice?', null, () => { at(2, .1, true); s.show(ln, .6); s.txt(lt, 'places 0 to 99, green gets it', .7); s.w(1.2); });
    s.step(who === 'Asha' ? 'No dice. A calculation turns the user number into a place, and it is always the same. Asha’s place is 7, so she gets it, today and tomorrow.' : 'No dice. A calculation turns the user number into a place, and it is always the same. Ravi’s place is 68, so he does not get it yet.', null, () => { s.show(dot, .1); s.mv(dot, 24 + p * 18.5, 290, .7, .2); s.pop(ln[p], 1); s.txt(lt, who === 'Asha' ? 'place 7 is below 10' : 'place 68 is not below 10', .9); res(who === 'Asha' ? 'ON' : 'OFF', 2, 1.1); s.txt(foot, 'same person, same answer', 1.4); s.w(1.7); });
  }
};

SC.local = {
  h: 362, alt: 'Asking a flag service thirty times takes sixty milliseconds, reading from memory takes almost nothing',
  build(s) {
    const S = s.box(8, 34, 172, 116, 'checkout service', null, 'pbox'), F = s.node(330, 92, 'settings', 'flag service', null, 'mbox', 108, 74), M = s.box(24, 82, 140, 52, null, null, 'chan'), mt = s.t(94, 113, 'all flags, 1 MB', 'nm sm'), lab = [s.t(12, 196, 'ask each time', 'nm sm', 'start'), s.t(12, 244, 'read from memory', 'nm sm', 'start')], tk = Array.from({ length: 30 }, (_, i) => s.bar(12 + i * 11, 206, 0, 16, 'hot')), b2 = s.bar(12, 254, 0, 16, 'done'), v = [s.t(388, 219, '', 'mono', 'end'), s.t(388, 267, '', 'mono', 'end')], msg = s.t(200, 304, '', 'nm sm'), foot = s.t(200, 344, '', 'big'); LINK(s, S, F, 'dash'); s.hide([M, mt]);
    s.step('One page of the shop asks about thirty flags. The simple way: ask the flag service each time.', null, () => { s.pop(S, .1, 1.04); s.pop(F, .3); s.w(.7); });
    s.step('Each question takes two milliseconds on the network. Thirty of them make the page 60 milliseconds slower.', null, () => { for (let i = 0; i < 5; i++) s.pkt([182, 92], [274, 92], '?', 'ready', .3, .1 + i * .28); tk.forEach((t, i) => s.wd(t, 9, .05, .1 + i * .05)); s.count(v[0], 0, 60, 1.5, .1, q => Math.round(q) + ' ms'); s.w(1.8); });
    s.step('And it is worse: if the flag service is down, every other service is down as well. A helper has become the most important part.', null, () => { s.cls(F, 'mbox err', .1); s.shake(F, .1); s.cls(S, 'pbox err', .6); s.shake(S, .6); s.txt(msg, 'one small service, all others wait', .7); s.w(1.1); });
    s.step('So turn it around. Each service loads all flags at the start and keeps them in its own memory.', 'next', () => { s.cls(F, 'mbox', .1); s.cls(S, 'pbox', .1); s.txt(msg, '', .1); s.pkt([274, 92], [166, 104], 'all', 'val', .6, .2); s.show([M, mt], .8); s.w(1.2); });
    s.step('Now a check is a look into a table in the same program. Thirty checks take less than a tenth of a millisecond.', 'c.now.Load()', () => { s.cls(M, 'chan on', .1); s.wd(b2, 2, .1, .3); s.txt(v[1], '0.05 ms', .4); s.pop(v[1], .4); s.w(.9); });
    s.step('The flag service only has to say when something changes. If it is silent for an hour, nobody notices.', null, () => { s.cls(F, 'mbox ok', .1); s.cls(M, 'chan', .1); s.txt(msg, '6 million checks a second, 0 on the network', .2); s.txt(foot, 'send the rules, not the questions', .5); s.w(.9); });
  }
};

SC.rollout = {
  h: 384, alt: 'Users stand on a line from 0 to 99. Moving the border from 10 to 25 percent only adds users',
  build(s) {
    const L = 24, W = 352, X = p => L + p / 100 * W, P = [1, 8, 15, 22, 29, 38, 46, 55, 63, 72, 81, 93], A = P.map((p, i) => s.tok(i + 1, X(p), 74, 'idle', 11)), b1 = s.bar(L, 96, 0, 12, 'done', W), t1 = s.t(L, 40, 'flag “new checkout”', 'nm sm', 'start'), v1 = s.t(X(100), 40, '', 'val', 'end'), Q = [62, 17, 88, 3, 47, 95, 31, 77, 10, 40, 24, 70], B = Q.map((p, i) => s.tok(i + 1, X(p), 206, 'idle', 11)), b2 = s.bar(L, 228, 0, 12, 'ready', W), t2 = s.t(L, 172, 'flag “new search”', 'nm sm', 'start'), v2 = s.t(X(100), 172, '', 'val', 'end'), msg = s.t(200, 288, '', 'nm sm'), m2 = s.t(200, 314, '', 'mono'), foot = s.t(200, 366, '', 'big'); s.hide([...B, b2, t2]); [0, 25, 50, 75].forEach(p => s.t(X(p) + (p ? 0 : 6), 128, p, 'lb'));
    const on = (T, pos, a, b, c, at) => pos.forEach((p, i) => { if (p >= a && p < b) { s.cls(T[i], c, at + i * .04); s.pop(T[i], at + i * .04); } });
    s.step('We want to show the new checkout to a few people first. Each user gets a place between 0 and 99.', 'function place', () => { A.forEach((t, i) => s.pop(t, i * .05)); s.txt(m2, 'hash(“new checkout:7”) → 46', .4); s.w(1); });
    s.step('Ten percent: everybody whose place is below 10 gets it. Here, these are users 1 and 2.', null, () => { s.wd(b1, X(10) - L, .5, .1); s.txt(v1, '10 %', .1); on(A, P, 0, 10, 'done', .5); s.w(1); });
    s.step('It works well, so we go to 25. Users 3 and 4 are new. Users 1 and 2 keep it. Nobody loses something they already had.', 'r.percent', () => { s.wd(b1, X(25) - L, .6, .1); s.txt(v1, '25 %', .1); on(A, P, 10, 25, 'done', .6); s.txt(m2, '', .1); s.txt(msg, 'the border moves, the people stay', .5); s.w(1.2); });
    s.step('With a dice, user 1 would see the new page now and the old one after the next click. And your numbers would mean nothing.', null, () => { [0, 1, 2, 3].forEach(i => { s.cls(A[i], i % 2 ? 'done' : 'err', .1 + i * .1); s.shake(A[i], .3 + i * .1); }); s.cls(A.slice(0, 4), 'done', 1.2); s.txt(msg, 'dice: new, old, new, old …', .2); s.w(1.4); });
    s.step('A second flag puts the same people in another order, because its name is part of the calculation.', "flag + ':' + userId", () => { s.show([...B, b2, t2], .1); s.wd(b2, X(25) - L, .5, .4); s.txt(v2, '25 %', .4); on(B, Q, 0, 25, 'vio', .7); s.txt(msg, 'here: users 2, 4, 9 and 11', .6); s.w(1.3); });
    s.step('Without that, the same people would always be first. They would get every bug, and you could not tell which flag has caused it.', null, () => { s.txt(msg, 'we tried 100,000: about 1 in 100 is in both', .1); s.txt(foot, 'no list of users, only a calculation', .5); s.w(.9); });
  }
};

SC.spread = {
  h: 376, alt: 'A change reaches a wall of servers in seconds. Servers that missed the message find out by asking',
  build(s) {
    const F = s.node(56, 58, 'settings', 'flags', 'version 41', 'mbox', 92, 82), g = s.grid(128, 24, 7, 8, 28, { gap: 5, cls: 'done' }), miss = [[2, 5], [5, 3], [6, 6]], isM = (r, c) => miss.some(m => m[0] === r && m[1] === c), n = s.t(256, 280, '', 'nm'), msg = s.t(200, 310, '', 'nm sm'), foot = s.t(200, 358, '', 'big'), nw = s.grid(20, 152, 1, 1, 28, { cls: 'done' }), nl = s.t(56, 172, 'new', 'lb', 'start'); s.hide([...nw.bg, nl]);
    s.step('Each square is a server. In reality there are 10,000. All of them have version 41 in memory.', null, () => { s.txt(n, 'version 42: 0 of 56', .3); s.w(.6); });
    s.step('Somebody changes a flag. It is saved with a new number, 42. Then a short message goes out over the open lines: “there is a 42”.', '{"version": 42}', () => { s.cls(F, 'mbox on', .1); s.txt(F.s, 'version 42', .2); s.pop(F, .2); [0, 1, 2].forEach(i => s.pkt([104, 58], [240, 70 + i * 50], '42', 'val', .5, .5 + i * .05)); s.w(1.2); });
    s.step('Each server fetches the change and puts it into its memory. A moment is not the same as the same moment: for some seconds, both versions are alive.', null, () => { for (let r = 0; r < 7; r++) for (let c = 0; c < 8; c++) if (!isM(r, c)) g.set(r, c, .9, .2, .1 + ((r * 5 + c * 3) % 11) * .09); s.count(n, 0, 53, 1.1, .1, v => `version 42: ${Math.round(v)} of 56`); s.w(1.4); });
    s.step('Three servers did not hear it, because their line was just broken. They still have the old rules, and do not know it.', null, () => { miss.forEach(([r, c]) => { s.cls(g.cell(r, c), 'err', 0); g.set(r, c, .8, .3, .2); }); s.txt(msg, 'three do not know that they are late', .3); s.w(.9); });
    s.step('So every server also asks once in 30 seconds: “I have 41. Is there something new?” Nearly always the answer is no. This time it is yes.', 'after=41', () => { miss.forEach(([r, c], i) => { s.pkt(g.at(r, c), [104, 70], '41?', 'ready', .4, .1 + i * .15); s.cls(g.cell(r, c), 'done', .9 + i * .15); g.set(r, c, .9, .2, .9 + i * .15); }); s.txt(n, 'version 42: 56 of 56', 1.3); s.txt(msg, 'the message is fast, the question is sure', .8); s.w(1.7); });
    s.step('The numbers also help against a wrong order. If 41 arrives after 42, it is simply ignored.', null, () => { s.pkt([104, 58], [240, 110], '41', 'err', .5, .2); s.txt(msg, '41 is not newer than 42: ignore', .7); s.txt(foot, 'push to be fast, ask to be sure', .9); s.w(1.2); });
  }
};

SC.bad = {
  h: 380, alt: 'A wrong setting is shown to one percent first. Errors rise there, and the system goes back by itself',
  build(s) {
    const g = s.grid(14, 40, 5, 10, 32, { gap: 5.6, cls: 'done' }), can = [[0, 0]], bar = [s.bar(150, 258, 0, 14, 'done', 200), s.bar(150, 284, 0, 14, 'done', 200)], bl = [s.t(142, 270, 'without the flag', 'lb', 'end'), s.t(142, 296, 'with the flag', 'lb', 'end')], bv = [s.t(392, 270, '', 'mono', 'end'), s.t(392, 296, '', 'mono', 'end')], lab = s.t(14, 26, 'a normal day', 'nm sm', 'start'), msg = s.t(200, 328, '', 'nm sm'), foot = s.t(200, 364, '', 'big'); s.hide([...bar, ...bl]); const all = (c, v, at, st = .008) => { for (let r = 0; r < 5; r++) for (let q = 0; q < 10; q++) { s.cls(g.cell(r, q), c, at + (r * 10 + q) * st); g.set(r, q, v, .15, at + (r * 10 + q) * st); } };
    s.step('Fifty groups of users, all fine. Now somebody wants to change a time limit from 2000 to 200 milliseconds, but forgets a zero.', null, () => { all('done', .7, .1); s.txt(msg, 'limit: 20', .7); s.w(1); });
    s.step('A setting is not a release, so nobody tests it. Three seconds later it is everywhere, and everything is red.', null, () => { s.txt(lab, 'without care', .1); all('err', .85, .2, .004); s.txt(foot, 'as dangerous as code, but much faster', .7); s.w(1.1); });
    s.step('Once more, with care. First check: does the value make sense? The flag says “number from 100 to 10,000”. 20 is refused at once.', null, () => { all('done', .7, .1, .004); s.txt(lab, 'step 1: check the value', .1); s.txt(foot, '', .1); s.txt(msg, '20 is not between 100 and 10,000', .4); s.w(1); });
    s.step('But 200 is allowed, and might still be bad. So it does not go to everybody. One percent gets it first, and we compare.', 'const STEPS', () => { s.txt(lab, 'step 2: a few first', .1); can.forEach(([r, c]) => { s.cls(g.cell(r, c), 'run', .2); g.set(r, c, 1, .2, .2); }); s.show([...bar, ...bl], .4); s.wd(bar[0], 10, .4, .6); s.wd(bar[1], 10, .4, .6); s.txt(bv[0], '0.1 %', .8); s.txt(bv[1], '0.1 %', .8); s.txt(msg, '', .1); s.w(1.2); });
    s.step('After a minute, the errors go up, but only for those with the new value. It is not the weather. It is our change.', "a > b * 2", () => { s.wd(bar[1], 130, .7, .1); s.cls(bar[1], 'err', .3); s.txt(bv[1], '1.3 %', .6); can.forEach(([r, c]) => { s.cls(g.cell(r, c), 'err', .4); s.shake(g.cell(r, c), .5); }); s.w(1.1); });
    s.step('The system goes back by itself. Nobody had to wake up, and nearly all users have noticed nothing.', "'back to 0'", () => { can.forEach(([r, c]) => { s.cls(g.cell(r, c), 'done', .2); g.set(r, c, .7, .2, .2); }); s.wd(bar[1], 10, .5, .2); s.cls(bar[1], 'done', .3); s.txt(bv[1], '0.1 %', .6); s.txt(lab, 'step 3: back, without a person', .1); s.txt(foot, 'small first, compare, go back', .6); s.w(1); });
  }
};

SC.down = {
  h: 372, alt: 'When the flag service is down, running servers use their memory, new ones use a stored file, and the code has a default',
  build(s) {
    const F = s.node(200, 48, 'settings', 'flag service', null, 'mbox', 112, 66), A = s.box(8, 124, 184, 78, 'running server', null, 'pbox'), B = s.box(208, 124, 184, 78, 'new server', null, 'pbox'), at = s.t(100, 182, 'memory: 42', 'mono'), bt = s.t(300, 182, 'memory: empty', 'mono'), D = s.box(8, 222, 184, 52, null, null, 'chip'), dt = s.t(100, 253, 'file on disk: 42', 'nm sm'), O = s.box(208, 222, 184, 52, null, null, 'chip'), ot = s.t(300, 253, 'file in storage: 42', 'nm sm'), w = [LINK(s, F, A, 'dash'), LINK(s, F, B, 'dash')], msg = s.t(200, 306, '', 'nm sm'), foot = s.t(200, 354, '', 'big'); s.hide([B, bt, w[1]]);
    s.step('A server has the flags in memory. Each time something new comes, it also writes a file, and the flag service puts a copy into a simple storage.', null, () => { s.pop(D, .2, 1.05); s.pop(O, .5, 1.05); s.w(1); });
    s.step('The flag service goes down. The running server notices that the line is dead, and goes on with what it has.', null, () => { s.cls(F, 'mbox err', .1); s.shake(F, .1); s.cls(w[0], 'bad', .2); s.cls(A, 'pbox ok', .6); s.txt(msg, 'old rules are better than no rules', .6); s.w(1.1); });
    s.step('At this very moment a new server starts, because many people are coming. Its memory is empty. May it start without flags?', null, () => { s.show([B, bt, w[1]], .1); s.cls(w[1], 'bad', .2); s.pop(B, .3); s.txt(msg, '', .1); s.w(.9); });
    s.step('It reads the copy from the storage. This is a file, and it does not need the flag service. It may be some minutes old.', null, () => { s.pkt([300, 236], [300, 206], '42', 'val', .5, .2); s.txt(bt, 'memory: 42', .7); s.cls(B, 'pbox ok', .7); s.w(1.1); });
    s.step('And if that is not there either? Then the value in the code counts. Every check must name one, and it should be the careful one.', null, () => { s.cls(O, 'chip err', .1); s.fade(ot, .4, .2, .1); s.txt(bt, 'default in the code', .4); s.cls(B, 'pbox warn', .4); s.txt(msg, 'flags.on(“new-checkout”, false)', .5); s.w(1); });
    s.step('Choose the default for the worst day: new things off, security checks on. Test it by blocking the flag service once a month.', null, () => { s.txt(msg, 'memory → file → storage → code', .1); s.txt(foot, 'four places before we have no answer', .4); s.w(.8); });
  }
};
const FN = { ppl: [56, 50, 'user', 'developer'], ui: [200, 50, 'monitor', 'website', 'rights, reasons', 'mbox', 104], db: [344, 50, 'database', 'flags', 'history', 'chan'], pub: [344, 164, 'git-branch', 'publisher', null, 'mbox'], st: [200, 164, 'hard-drive', 'storage', 'a file', 'chan'], gw: [344, 272, 'network', 'open lines', null, 'mbox'], a: [200, 272, 'server', 'services', 'with memory', 'pbox'], ph: [56, 272, 'smartphone', 'phones'], mon: [200, 376, 'chart-line', 'errors'], gd: [344, 376, 'shield-check', 'guard', null, 'mbox'] };
SC.grow = GROW('The feature flag drawing grows from four boxes to ten', FN, [
  { cap: 'The first idea: people change a table, and all services ask it. But that would be six million questions a second.', add: ['ppl', 'ui', 'db', 'a'], link: [['ppl', 'ui'], ['ui', 'db'], ['a', 'db']], go: [['ui', 'db', 'on'], ['a', 'db', '?', 'err'], ['a', 'db', '?', 'err']], foot: 'every page would depend on us' },
  { cap: 'So turn it around. A publisher writes all rules into one file, and each service keeps them in its own memory.', add: ['pub', 'st'], cut: [['a', 'db']], link: [['db', 'pub'], ['pub', 'st'], ['st', 'a']], go: [['db', 'pub', 'v42'], ['pub', 'st', 'v42'], ['st', 'a', 'v42', 'ready']], foot: 'a check needs no network' },
  { cap: 'Problem: an emergency switch must work within seconds. So the servers keep a line open and hear about each new version.', add: ['gw'], link: [['pub', 'gw'], ['gw', 'a']], go: [['pub', 'gw', 'v43'], ['gw', 'a', 'v43']], foot: 'push to be fast, ask to be sure' },
  { cap: 'Problem: a bad value is everywhere just as fast. So errors are counted with and without the flag, and a guard goes back by itself.', add: ['mon', 'gd'], link: [['a', 'mon'], ['mon', 'gd']], go: [['a', 'mon', 'errors', 'err'], ['mon', 'gd', '4 %', 'err']], foot: 'a setting can break as much as code' },
  { cap: 'Later: phones want flags too. They only get results, on or off. The rules stay on our side.', add: ['ph'], link: [['a', 'ph']], go: [['a', 'ph', 'on', 'done']], foot: 'rules contain names of secret projects' }]);
SC.fails = FAILS('A part of the flag system fails. Users keep getting answers, only changing may stop', { ui: [56, 50, 'monitor', 'website', null, 'mbox'], db: [200, 50, 'database', 'flags', null, 'chan'], pub: [344, 50, 'git-branch', 'publisher', null, 'mbox'], st: [56, 164, 'hard-drive', 'storage', null, 'chan'], a: [200, 164, 'server', 'services', null, 'pbox'], gw: [344, 164, 'network', 'open lines', null, 'mbox'] },
  [['ui', 'db'], ['db', 'pub'], ['pub', 'gw'], ['gw', 'a'], ['st', 'a'], ['pub', 'st']], ['users get their pages', 'a new server starts', 'change a flag'], {
  'the flag database': [
    { cap: 'The database with the flags dies. All servers go on with the rules in their memory. New ones read the file. Only changing stops.', dead: ['db'], go: [['st', 'a', 'v42', 'ready']], rows: ['works', 'works', 'stops'], foot: 'no user notices' },
    { cap: 'The copy of the database takes over, and changes work again. For an emergency in between, keep a second way by hand, and practise it.', back: ['db'], go: [['ui', 'db', 'off']], rows: ['works', 'works', 'works'], foot: 'practised, not only written down' }],
  'the open lines': [
    { cap: 'The short messages do not arrive any more. But every server also asks by itself every 30 seconds. So changes only become slower.', dead: ['gw'], go: [['a', 'st', 'new?', 'ready'], ['st', 'a', 'v43', 'ready']], rows: ['works', 'works', 'slower'], foot: 'half a minute instead of three seconds' },
    { cap: 'The lines are back. 10,000 servers connect again after a random wait. Each says its version and gets what it has missed.', back: ['gw'], go: [['gw', 'a', 'v44']], rows: ['works', 'works', 'works'], foot: 'one number is enough to catch up' }],
  'the storage': [
    { cap: 'The storage with the file is gone. Running servers do not notice. A server that restarts takes the last file from its own disk.', dead: ['st'], rows: ['works', 'old', 'works'], foot: 'memory, own file, storage, default' },
    { cap: 'A completely new server has no file. It uses the default that the team has written into the code. Later it loads the rules and reports “fresh”.', back: ['st'], go: [['st', 'a', 'v42', 'ready']], rows: ['works', 'works', 'works'], foot: 'every check names a default' }] });
SC.test = { h: 410, alt: 'People are divided into A and B, only those who saw the button are counted, and more people make the result certain',
  build(s) {
    const A = s.box(8, 96, 184, 104, 'A: blue button', null, 'chan'), B = s.box(208, 96, 184, 104, 'B: green button', null, 'chan'), P = Array.from({ length: 8 }, (_, i) => s.tok(i + 1, 46 + i * 44, 44, 'ready', 13)), side = [0, 1, 1, 0, 0, 1, 0, 1], cnt = [0, 0], spot = side.map(d => [(d ? 238 : 38) + cnt[d]++ * 40, 162]), ra = s.t(100, 226, '', 'mono'), rb = s.t(300, 226, '', 'mono'), a = s.bar(20, 246, 0, 16, 'ready', 160), b = s.bar(220, 246, 0, 16, 'done', 160), pa = s.t(100, 288, '', 'nm'), pb = s.t(300, 288, '', 'nm'), msg = s.t(200, 326, '', 'nm sm'), foot = s.t(200, 390, '', 'nm'); s.hide([a, b]);
    s.step('Does a green button sell more than a blue one? The same calculation as before puts half of the people on each side.', "place('green-button'", () => { P.forEach((p, i) => { s.mv(p, ...spot[i], .5, .2 + i * .08); }); s.txt(msg, 'the same person always sees the same one', .9); s.w(1.5); });
    s.step('Person 5 never opens this page. So write down who has really seen a button, once for each person. Only those count.', null, () => { s.cls(P[4], 'idle', .3); s.cls(P.filter((_, i) => i !== 4), 'run', .3); s.txt(msg, 'seen, not only chosen', .3); s.w(1); });
    s.step('After a day, 1,000 people on each side have seen it. 50 bought with blue, 58 with green. Is green better?', null, () => { s.show([a, b], .1); s.wd(a, 100, .6, .2); s.wd(b, 116, .6, .2); s.txt(ra, '50 of 1,000', .3); s.txt(rb, '58 of 1,000', .3); s.txt(pa, '5.0 %', .7); s.txt(pb, '5.8 %', .7); s.txt(msg, '', .1); s.w(1.2); });
    s.step('Nobody can say yet. If you flip coins twice, you also get different numbers. A difference like this often happens by chance.', 'chance(50, 58, 1000)', () => { s.cls([A, B], 'chan warn', .2); s.txt(msg, 'by chance alone: in 43 of 100 tests', .3); s.w(1); });
    s.step('Now with 20,000 people on each side. The shares are the same, 5.0 and 5.8 percent. But now chance is a very bad explanation.', 'chance(1000, 1160, 20000)', () => { s.txt(ra, '1,000 of 20,000', .2); s.txt(rb, '1,160 of 20,000', .2); s.cls(A, 'chan', .4); s.cls(B, 'chan ok', .4); s.txt(msg, 'by chance alone: less than 1 in 1,000', .5); s.pop(pb, .6); s.w(1.2); });
    s.step('So decide before the start how many people you need. And do not stop early only because you like today’s number.', null, () => { s.txt(foot, 'here: about 12,500 on each side', .3); s.pop(foot, .4); s.w(.9); });
  } };

DG.bigpicture = PLAN([['0', 'Ask and count', 'who changes them? how fast?', 'message-square'], ['8', 'Draw', 'one place to edit, many copies', 'boxes'], ['18', 'Go deep', 'local checks, percent, bad values', 'layers'], ['35', 'Harder questions', 'phones, experiments, old flags', 'triangle-alert'], ['42', 'Close', 'what can still go wrong', 'circle-check']]);
DG.picture = ARCH(446, 'People edit flags on the left. The change goes through database and publisher to all servers', {
  ppl: [56, 50, 'user', 'developer'], ui: [200, 50, 'monitor', 'website', 'rights, reasons', 'mbox', 104], db: [344, 50, 'database', 'flags', 'history', 'chan'],
  pub: [344, 164, 'git-branch', 'publisher', null, 'mbox'], st: [200, 164, 'hard-drive', 'storage', 'a file', 'chan'], gw: [344, 272, 'network', 'open lines', null, 'mbox'],
  a: [200, 272, 'server', 'services', 'with memory', 'pbox on'], ph: [56, 272, 'smartphone', 'phones'], mon: [200, 376, 'chart-line', 'errors'], gd: [344, 376, 'shield-check', 'guard', null, 'mbox'] },
  [['ppl', 'ui', 1], ['ui', 'db', 2], ['db', 'pub', 3], ['pub', 'st', 4], ['pub', 'gw', 5], ['gw', 'a', 6], ['a', 'ph'], ['a', 'mon', 7], ['mon', 'gd', 8], ['st', 'a']], 'no user request ever crosses the top half');
DG.local = { h: 236, alt: 'What travels: thirty questions per page, or one change per hour',
  draw(s) {
    [['questions travel', '30 for each page', 'user data leaves the service', 'err', 100], ['rules travel', 'one for each change', 'user data stays inside', 'ok', 300]].forEach(([a, b, d, c, x]) => { s.box(x - 94, 12, 188, 120, null, null, 'pbox ' + c); s.t(x, 42, a, 'nm'); s.t(x, 76, b, 'nm sm'); s.t(x, 106, d, 'lb'); }); s.t(200, 172, '2,000 flags × 500 bytes = 1 MB', 'mono'); s.t(200, 206, 'small enough for every server', 'nm sm');
  } };
DG.rollout = { h: 226, alt: 'From name and user number to a place to a decision',
  draw(s) {
    const B = [s.box(8, 34, 116, 60, 'flag + user', '“checkout:7”', 'pbox', { c: 1 }), s.box(150, 34, 100, 60, 'hash', 'a big number', 'chan', { c: 1 }), s.box(276, 34, 116, 60, 'place 46', 'the last 2 digits', 'pbox on', { c: 1 })]; s.arrow('M126 64H146'); s.arrow('M252 64H272'); [['10 %', '46 < 10', 'no'], ['50 %', '46 < 50', 'yes'], ['100 %', '46 < 100', 'yes']].forEach(([a, b, c], i) => { const y = 128 + i * 26; s.t(104, y, a, 'nm sm', 'start'); s.t(174, y, b, 'mono', 'start'); s.t(278, y, c, c === 'yes' ? 'val' : 'lb', 'start'); }); s.t(200, 214, '', 'lb');
  } };
DG.spread = { h: 224, alt: 'Push alone, ask alone, or both',
  draw(s) {
    s.t(170, 28, 'normal', 'lb'); s.t(262, 28, 'line broken', 'lb'); s.t(352, 28, 'load', 'lb'); [['only push', '1 s', 'never', 'low', 0], ['only ask, 30 s', '15 s', '30 s', 'steady', 0], ['both', '1 s', '30 s', 'low', 1]].forEach(([a, b, c, d, o], i) => { const y = 44 + i * 48; s.box(8, y, 384, 40, null, null, o ? 'pbox on' : 'pbox'); s.t(20, y + 25, a, 'nm sm', 'start'); s.t(170, y + 25, b, 'mono'); s.t(262, y + 25, c, 'mono'); s.t(352, y + 25, d, 'lb'); }); s.t(200, 210, 'time until a server has the new rule', 'nm sm');
  } };
DG.bad = { h: 214, alt: 'Steps of a rollout with a waiting time between them',
  draw(s) {
    [1, 5, 25, 50, 100].forEach((p, i) => { const x = 44 + i * 78; s.col(x, 126, 44, 10 + p * .9, i ? 'ready' : 'run'); s.t(x, 146, p + ' %', 'mono'); if (i < 4) s.arrow(`M${x + 26} 160H${x + 52}`); }); s.t(200, 184, 'before each arrow: 1,000 requests, and compare', 'nm sm'); s.t(200, 204, 'back is always one step: to 0', 'lb');
  } };
DG.down = { h: 238, alt: 'Which default is the careful one',
  draw(s) {
    s.t(12, 26, 'if we know nothing, then …', 'nm sm', 'start'); [['new checkout', 'off', 'the old one works'], ['fraud check', 'on', 'safety first'], ['advert on the page', 'off', 'nobody misses it'], ['limit of requests', '1,000', 'a value that has worked']].forEach(([a, b, c], i) => { const y = 40 + i * 42; s.box(8, y, 384, 36, null, null, 'pbox'); s.t(20, y + 23, a, 'nm sm', 'start'); s.t(196, y + 23, b, 'val'); s.t(380, y + 23, c, 'lb', 'end'); }); s.t(200, 226, 'not always “off”', 'nm sm');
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
