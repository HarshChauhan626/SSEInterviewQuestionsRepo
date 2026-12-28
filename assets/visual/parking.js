{
const GUIDE = {"key":"guide-lld-parking-lot"};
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
  h: 392, alt: 'Vehicles drive into a parking lot with two floors and get the nearest spot that fits',
  params: [{ k: 'n', label: 'Vehicles', opts: [6, 9, 12], def: 9 }, { k: 'up', label: 'May use a larger spot', opts: ['yes', 'no'], def: 'yes' }],
  build(s) {
    const Z = { S: 0, M: 1, L: 2 }, F = ['SSMMML', 'SMMMLL'], W = { S: 38, M: 52, L: 68 }, nm = { S: 'bike', M: 'car', L: 'truck' }, V = [...'MSMLMMSMMSML'].slice(0, s.p.n), spots = [];
    F.forEach((row, f) => { const y = 148 + f * 96; s.box(6, y - 40, 388, 80, null, null, 'chan'); s.t(16, y - 22, 'floor ' + (f + 1), 'lb', 'start'); let x = 14; [...row].forEach((z, i) => { const w = W[z]; s.slots(x + w / 2, y + 12, 1, 0, w, 40); s.t(x + w / 2, y - 14 + 0, '', 'lb'); spots.push({ z, x: x + w / 2, y: y + 12, f, i, used: 0, l: s.t(x + w / 2, y + 17, z, 'lb') }); x += w + 6; }); });
    s.t(8, 22, 'at the entrance', 'nm', 'start'); const vx = i => 26 + (i % 12) * 31.6, car = V.map((v, i) => s.item(v, vx(i), 52, 'ready', 26)), free = s.t(110, 336, '12', 'huge'), no = s.t(290, 336, '0', 'huge'); s.t(110, 358, 'free spots', 'lb'); s.t(290, 358, 'sent away', 'lb'); const foot = s.t(200, 384, '', 'nm sm');
    let fr = 12, out = 0; const drive = (i, t) => {
      const v = V[i], sp = spots.filter(p => !p.used && (s.p.up === 'yes' ? Z[p.z] >= Z[v] : p.z === v)).sort((a, b) => Z[a.z] - Z[b.z] || a.f - b.f || a.i - b.i)[0]; s.cls(car[i], 'run', t); s.pop(car[i], t);
      if (sp) { sp.used = 1; s.fade(sp.l, 0, .1, t + .4); s.mv(car[i], sp.x, sp.y, .5, t + .2); s.cls(car[i], sp.z === v ? 'done' : 'hot', t + .7); s.txt(free, --fr, t + .6); s.txt(foot, `${nm[v]} → floor ${sp.f + 1}, ${sp.z === v ? 'same size' : 'a larger spot'}`, t + .3); }
      else { s.cls(car[i], 'err', t + .3); s.shake(car[i], t + .3); s.txt(no, ++out, t + .4); s.txt(foot, `${nm[v]} → nothing fits`, t + .3); }
    }, h = Math.ceil(V.length / 2);
    s.step('S is a motorcycle, M a car, L a truck. The nearest spot is on the lowest floor, on the left.', null, () => { car.forEach((o, i) => s.pop(o, i * .05)); s.w(.9); });
    s.step('Each vehicle gets the smallest size that fits, and among those the nearest one.', null, () => { for (let i = 0; i < h; i++) drive(i, i * .85); s.w(h * .85 + .3); });
    s.step(s.p.up === 'yes' ? 'When its own size is full, a vehicle takes a larger spot. It never takes a smaller one.' : 'With this rule, each vehicle may only use its own size. Spots stay empty while others are sent away.', null, () => { for (let i = h; i < V.length; i++) drive(i, (i - h) * .85); s.w((V.length - h) * .85 + .3); });
    s.step(`${fr} spots are free and ${out} ${out === 1 ? 'vehicle was' : 'vehicles were'} sent away. Try 12 vehicles and compare the two rules.`, null, () => { s.pop(free); s.pop(no, .2); s.txt(foot, ''); s.w(.6); });
  }
};

SC.model = {
  h: 372, alt: 'Words from the question become types, others are dropped',
  build(s) {
    const y1 = 40, w = s.words(['vehicle', 'gate', 'spot', 'floor', 'ticket', 'fee'], 200, y1, { gap: 8 }), foot = s.t(200, 352, '', 'big'), lot = s.box(136, 158, 128, 58, 'Lot', 'keeps the rules', 'pbox', { c: 1 });
    const D = [['Vehicle', 'plate, size', 8], ['Spot', 'floor, number', 138], ['Ticket', 'who, where, when', 268]].map(([a, b, x]) => s.box(x, 248, 124, 60, a, b, 'chan', { c: 1 })), I = [['Allocator', 'which spot?', 8], ['Pricing', 'what does it cost?', 138], ['Payer', 'take the money', 268]].map(([a, b, x]) => s.box(x, 72, 124, 56, a, b, 'mbox', { c: 1 })); s.hide([lot, ...D, ...I]); const W = [...[70, 200, 330].map(x => s.wire(`M200 158L${x} 128`)), ...[70, 200, 330].map(x => s.wire(`M200 216L${x} 248`))]; s.hide(W);
    s.step('Read the question again and mark the nouns. These are the candidates for your types.', null, () => { w.forEach((o, i) => { s.cls(o, 'run', i * .15); s.pop(o, i * .15); }); s.w(1.2); });
    s.step('Three of them carry data. They become plain structs.', ['type Vehicle struct', 'type Spot struct', 'type Ticket struct'], () => { [0, 2, 4].forEach((k, i) => { s.cls(w[k], 'done', i * .2); s.show(D[i], i * .2 + .1); s.pop(D[i], i * .2 + .3); }); s.txt(foot, 'data'); s.w(1.2); });
    s.step('A gate does nothing but call `Enter`. A floor is only a number of the spot. Neither needs a type of its own.', null, () => { [1, 3].forEach((k, i) => { s.cls(w[k], 'idle', i * .2); s.fade(w[k], .35, .3, i * .2); }); s.txt(foot, 'do not make a class for every noun'); s.w(.8); });
    s.step('One type keeps everything together and guards the rules: the lot.', null, () => { s.show(lot); s.pop(lot, .2); W.slice(3).forEach((q, i) => s.fade(q, 1, .2, .3 + i * .1)); s.txt(foot, 'one owner for the state'); s.w(.9); });
    s.step('Then ask what is likely to change: how a spot is chosen, what it costs, how one pays. Each of these becomes an interface.', null, () => { s.cls(w[5], 'done'); I.forEach((q, i) => { s.show(q, i * .25); s.pop(q, i * .25 + .2); s.fade(W[i], 1, .2, i * .25 + .1); }); s.txt(foot, 'what may change goes behind an interface', .6); s.w(1.2); });
  }
};

SC.fit = {
  h: 306, alt: 'A car looks for a medium spot, then a large one, and never a small one',
  build(s) {
    const R = [['Small', 2, 'ready'], ['Medium', 0, 'ready'], ['Large', 1, 'ready']], y = i => 100 + i * 60, foot = s.t(200, 290, '', 'big'), rows = R.map(([n], i) => s.box(110, y(i) - 24, 282, 48, null, null, 'chan')); R.forEach(([n], i) => { s.t(124, y(i) + 5, n, 'nm', 'start'); s.slots(232, y(i), 4, 40, 34, 30); });
    const cars = [0, 1, 2, 3].map(j => s.item('M', 232 + j * 40, y(1), 'idle', 30)), v = s.item('car', 48, 40, 'ready', 34), res = s.t(48, 76, '', 'lb'); [2, 3].forEach(j => s.item('S', 232 + j * 40, y(0), 'idle', 30)); [0, 1, 2].forEach(j => s.item('L', 232 + j * 40, y(2), 'idle', 30));
    s.step('A car arrives. Sizes have an order: small, medium, large. A car needs medium or larger.', null, () => { s.pop(v); s.w(.6); });
    s.step('So the search starts at medium. The two free small spots are not even looked at.', 's := size', () => { s.cls(v, 'run'); s.mv(v, 48, y(1), .5); s.cls(rows[1], 'chan on', .5); s.txt(foot, 'start at its own size', .5); s.w(.9); });
    s.step('Medium is full. Try the next larger size.', ['s <= Large; s++', 'n.free[s].Len() > 0'], () => { s.cls(rows[1], 'chan err'); s.shake(v); s.mv(v, 48, y(2), .4, .6); s.cls(rows[1], 'chan', 1); s.cls(rows[2], 'chan on', 1); s.txt(foot, 'full, so go one up', .5); s.w(1.3); });
    s.step('One large spot is free. The car takes it.', 'heap.Pop', () => { s.via(v, [[130, y(2)], [232 + 3 * 40, y(2)]], .4); s.cls(v, 'done', .8); s.fade(v, 1, .1); s.txt(foot, 'a large spot is fine for a car', .8); s.w(1.1); });
    s.step('Now a truck comes. It starts at large, finds nothing and has nowhere to go. That is the price of this rule.', 'return Spot{}, false', () => { const t = s.item('truck', 48, 40, 'run', 60); s.hide(t); s.fade(t, 1, .1); s.mv(t, 48, y(2), .5, .1); s.cls(rows[2], 'chan err', .7); s.cls(t, 'err', .7); s.shake(t, .7); s.txt(foot, 'sent away: keep some spots for trucks?', .7); s.w(1.2); });
  }
};

SC.heap = {
  h: 336, alt: 'A heap keeps the nearest spot on top while spots are taken and given back',
  build(s) {
    const P = [[200, 66], [112, 138], [288, 138], [66, 210], [158, 210]], L = ['1-3', '1-7', '2-1', '2-4', '3-2'], foot = s.t(200, 316, '', 'big'); [[0, 1], [0, 2], [1, 3], [1, 4]].forEach(([a, b]) => s.wire(`M${P[a][0]} ${P[a][1] + 12}L${P[b][0]} ${P[b][1] - 12}`)); s.t(8, 24, 'free medium spots, written as floor-number', 'nm sm', 'start');
    const n = L.map((l, i) => s.item(l, ...P[i], 'ready', 52)); s.t(262, 71, 'nearest', 'lb', 'start');
    s.step('A heap is a tree with one rule: each spot is nearer than the two below it. So the nearest is always on top.', 'type spotHeap', () => { s.cls(n[0], 'run'); s.pop(n[0]); s.w(.7); });
    s.step('A car takes the top one: floor 1, number 3. No search was needed.', 'free map[Size]*spotHeap', () => { s.mv(n[0], 352, 262, .6); s.cls(n[0], 'done', .6); s.txt(foot, 'take: just the top', .4); s.w(.9); });
    s.step('The last one fills the gap. It is too far away for the top, so it changes places with the nearer child until the rule holds again.', 'cmp.Compare(h[i].Floor', () => { s.cls(n[4], 'hot'); s.mv(n[4], ...P[0], .5); s.mv(n[4], ...P[1], .4, .8); s.mv(n[1], ...P[0], .4, .8); s.mv(n[4], ...P[3], .4, 1.5); s.mv(n[3], ...P[1], .4, 1.5); s.cls(n[4], 'ready', 2); s.txt(foot, '1-7 is now the nearest', 1.9); s.w(2.2); });
    s.step('The first car leaves. Its spot goes in at the bottom and climbs while it is nearer than the one above.', 'func (n *Nearest) Release', () => { s.cls(n[0], 'hot'); s.mv(n[0], ...P[4], .5); s.mv(n[0], ...P[1], .4, .8); s.mv(n[3], ...P[4], .4, .8); s.mv(n[0], ...P[0], .4, 1.5); s.mv(n[1], ...P[1], .4, 1.5); s.cls(n[0], 'run', 2); s.txt(foot, 'back on top', 1.9); s.w(2.2); });
    s.step('Both ways touch only one path through the tree. With 1,000 free spots that is about 10 steps instead of 1,000.', null, () => { s.txt(foot, 'O(log n) instead of O(n)'); s.pop(foot); s.w(.6); });
  }
};

SC.enter = {
  h: 330, alt: 'A car passes three checks at the gate and gets a ticket',
  build(s) {
    const X = [76, 200, 324], b = [['inside?', 'map of plates'], ['a spot?', 'ask the allocator'], ['ticket', 'write it down']].map(([a, c], i) => s.box(X[i] - 56, 120, 112, 78, a, c, 'pbox', { c: 1 })), foot = s.t(200, 310, '', 'big'), v = s.item('DL 01', 30, 60, 'ready', 58), note = s.t(200, 252, '', 'mono'), lk = s.box(8, 96, 384, 124, null, null, 'room'); s.mid.prepend(lk.g); [0, 1].forEach(i => s.arrow(`M${X[i] + 56} 159H${X[i + 1] - 60}`)); s.back.append(...b.map(q => q.g)); s.hide(lk);
    s.step('A car drives up to the gate. `Enter` has three small jobs, always in this order.', null, () => { b.forEach((q, i) => s.pop(q, i * .15)); s.w(.8); });
    s.step('First: is this plate already inside? If yes, a camera has misread something, or someone has copied a plate.', ['l.inside[v.Plate]', 'ErrInside'], () => { s.cls(v, 'run'); s.mv(v, X[0], 86, .4); s.cls(b[0], 'pbox on', .4); s.txt(note, 'inside["DL 01"] = false', .5); s.cls(b[0], 'pbox ok', 1); s.w(1.2); });
    s.step('Then ask the allocator for a spot. If there is none, stop here. Nothing has been written yet, so there is nothing to undo.', ['l.alloc.Take(v.Size)', 'ErrFull'], () => { s.mv(v, X[1], 86, .4); s.cls(b[1], 'pbox on', .4); s.txt(note, 'floor 1, number 3', .6); s.cls(b[1], 'pbox ok', 1); s.w(1.2); });
    s.step('Last, write the ticket and note the plate. The caller gets a copy of the ticket, not a pointer into our data.', ['l.tickets[t.ID] = t', 'return *t, nil'], () => { s.mv(v, X[2], 86, .4); s.cls(b[2], 'pbox on', .4); s.txt(note, 'T1: DL 01, 1-3, 10:00', .6); s.pop(note, .6); s.cls(b[2], 'pbox ok', 1); s.cls(v, 'done', 1); s.w(1.2); });
    s.step('Checks first, changes after. If you keep this order, an error never leaves a half-finished state behind.', null, () => { s.txt(foot, 'check, then change'); s.pop(foot); s.w(.6); });
  }
};

SC.gates = {
  h: 356, alt: 'Two gates give away the same last spot, then a lock prevents it',
  build(s) {
    const sp = s.box(134, 14, 132, 72, 'last free spot', null, 'chan', { c: 1 }), g = [84, 316].map((x, i) => s.box(x - 76, 160, 152, 104, 'gate ' + (i + 1), null, 'mbox')), a = [84, 316].map(x => s.t(x, 212, '', 'mono')), b = [84, 316].map(x => s.t(x, 240, '', 'mono')), foot = s.t(200, 336, '', 'big'), lk = s.item('lock', 200, 128, 'idle', 54); s.hide(lk);
    const ask = (i, at) => s.flow([[i ? 316 : 84, 160], [200, 90]], '?', 'ready', .4, at);
    s.step('One spot is left. Two cars arrive at two gates in the same second.', null, () => { s.pop(sp); g.forEach((q, i) => s.pop(q, .2 + i * .1)); s.w(.8); });
    s.step('Both gates ask for the nearest free spot, and both get the same answer.', null, () => { ask(0, 0); ask(1, .1); s.txt(a[0], 'gets 2-9', .5); s.txt(a[1], 'gets 2-9', .6); s.w(.9); });
    s.step('Two tickets for one spot. The second driver goes up two floors and finds a car there.', null, () => { s.txt(b[0], 'ticket T8', .1); s.txt(b[1], 'ticket T9', .2); s.cls(sp, 'chan err', .4); s.cls(g[1], 'mbox err', .4); s.txt(foot, 'one spot, two tickets', .4); s.pop(foot, .4); s.w(.9); });
    s.step('So `Enter` runs under one lock, from the first check to the last change. Gate 2 waits a moment.', ['l.mu.Lock()', 'defer l.mu.Unlock()'], () => { s.cls(sp, 'chan'); s.cls(g[1], 'mbox'); a.concat(b).forEach(t => s.txt(t, '')); s.txt(foot, ''); s.fade(lk, 1, .2); s.cls(lk, 'run', .4); s.mv(lk, 84, 134, .4, .3); s.txt(a[1], 'waits', .7); s.txt(a[0], 'gets 2-9', .9); s.txt(b[0], 'ticket T8', 1.2); s.w(1.5); });
    s.step('When its turn comes, there is nothing left, and it says so honestly.', 'ErrFull', () => { s.mv(lk, 316, 134, .4); s.txt(a[1], 'nothing free', .5); s.txt(b[1], 'lot is full', .8); s.cls(g[0], 'mbox ok'); s.cls(g[1], 'mbox ok', .8); s.cls(lk, 'idle', 1); s.txt(foot, 'one spot, one ticket', .8); s.w(1.2); });
    s.step('Is one lock for the whole lot too slow? A gate takes seconds to open, and the lock is held for microseconds. It is fine.', null, () => { s.txt(foot, 'say this before you add more locks'); s.pop(foot); s.w(.6); });
  }
};

SC.exit = {
  h: 372, alt: 'Holding the lock during a payment stops every gate. Without it, only the paying car waits',
  build(s) {
    const T = v => 78 + v * 30, y = [92, 142, 192], names = ['exit', 'gate 1', 'gate 2'], foot = s.t(200, 352, '', 'big'), lab = s.t(8, 26, '', 'nm', 'start'); names.forEach((n, i) => { s.t(8, y[i] + 5, n, 'nm sm', 'start'); s.wire(`M${T(0)} ${y[i]}H392`); }); [0, 2, 4, 6, 8, 10].forEach(v => s.t(T(v), 224, v + ' s', 'lb'));
    const bar = (i, a, cls) => s.bar(T(a), y[i] - 9, 0, 18, cls), t1 = s.t(T(3), y[0] - 17, '', 'lb'), g1 = s.t(392, y[1] - 15, '', 'lb', 'end'), g2 = s.t(392, y[2] - 15, '', 'lb', 'end'), st = s.t(200, 268, '', 'mono'), st2 = s.t(200, 292, '', 'mono');
    const old = [bar(0, 0, 'err'), bar(1, 1, 'hot'), bar(2, 2, 'hot')];
    s.step('A driver pays by card. The bank needs six seconds. The simple version holds the lock all that time.', null, () => { s.txt(lab, 'lock held while paying'); s.wd(old[0], 180, 1.6); s.txt(t1, 'lock + payment', .3); s.w(1.8); });
    s.step('Two cars arrive at the gates. They need the lock to get a ticket, so they wait for the bank of someone else.', null, () => { s.wd(old[1], 150, 1); s.wd(old[2], 120, 1); s.txt(g1, 'waits 5 s', .8); s.txt(g2, 'waits 4 s', .8); s.txt(foot, 'one slow bank stops the whole lot', .8); s.w(1.3); });
    s.step('Better: three parts. First, with the lock, mark the ticket as being paid and work out the fee.', 'l.startPaying(id)', () => { s.fade(old, 0, .2); s.txt([t1][0], ''); s.txt(g1, ''); s.txt(g2, ''); s.txt(foot, ''); s.txt(lab, 'lock held only for the changes'); const a = bar(0, 0, 'run'); s.wd(a, 9, .2, .3); s.txt(st, 'T8: active → paying', .4); s.w(.9); });
    s.step('Second, without the lock, talk to the bank. The gates keep working.', 'l.payer.Charge', () => { const p = bar(0, .4, 'ready'); s.wd(p, 168, 1.4); s.txt(t1, 'payment, no lock', .3); const a = bar(1, 1, 'run'), b = bar(2, 2, 'run'); s.wd(a, 9, .2, .4); s.wd(b, 9, .2, .7); s.txt(g1, 'gets a ticket at once', .6); s.txt(g2, 'gets a ticket at once', .9); s.w(1.6); });
    s.step('Third, with the lock again: close the ticket and free the spot. Only now may someone else park there.', ['t.State = Closed', 'l.alloc.Release(t.Spot)'], () => { const c = bar(0, 6.1, 'run'); s.wd(c, 9, .2); s.txt(st, 'T8: paying → closed', .2); s.txt(st2, 'spot 2-9 is free', .4); s.txt(foot, 'never hold a lock while you wait', .5); s.pop(foot, .5); s.w(.9); });
  }
};

SC.twice = {
  h: 336, alt: 'States of a ticket: active, paying, closed, and back to active when the payment fails',
  build(s) {
    const S = [[76, 120, 'active', 'parked'], [200, 120, 'paying', 'bank is asked'], [324, 120, 'closed', 'spot is free']].map(([x, y, a, b]) => s.box(x - 54, y - 32, 108, 64, a, b, 'pbox', { c: 1 })), foot = s.t(200, 316, '', 'big'); s.arrow('M130 112H144'); s.arrow('M254 120H268'); const back = s.arrow('M200 154C190 214 90 214 78 156', 'ar warn'); s.t(138, 222, 'payment failed', 'lb');
    const t = s.tok('T8', 76, 60, 'run', 16), p = [0, 1].map(i => s.item('Pay', 300 + i * 52, 262, 'ready', 44)), r = s.t(200, 268, '', 'mono'); s.fade(back, 1, .01);
    s.step('A ticket has three states. Draw them before you write the code for the exit.', null, () => { S.forEach((q, i) => s.pop(q, i * .15)); s.cls(S[0], 'pbox on', .5); s.w(.9); });
    s.step('The driver presses Pay. The ticket goes from active to paying, under the lock.', 't.State = Paying', () => { s.cls(p[0], 'run'); s.pop(p[0]); s.mv(t, 200, 60, .5, .2); s.cls(S[0], 'pbox', .5); s.cls(S[1], 'pbox on', .6); s.w(.9); });
    s.step('Nothing seems to happen, so the driver presses again. The state is no longer active, and the second call is turned away.', ['t.State != Active', 'ErrBusy'], () => { s.cls(p[1], 'err'); s.shake(p[1]); s.txt(r, 'ErrBusy', .3); s.txt(foot, 'charged once, not twice', .4); s.w(.8); });
    s.step('The bank says no. The ticket goes back to active, and the driver can try another card. The spot is still taken.', null, () => { s.cls(p[1], 'ready'); s.txt(r, ''); s.txt(foot, 'try again'); s.mv(t, 76, 60, .5, .2); s.cls(S[1], 'pbox err'); s.cls(S[1], 'pbox', .6); s.cls(S[0], 'pbox on', .6); s.w(.9); });
    s.step('The second try works: closed. From here no way leads back, so this ticket can never be paid again.', null, () => { s.cls(S[0], 'pbox'); s.via(t, [[200, 60], [324, 60]], .5); s.cls(S[2], 'pbox ok', 1); s.cls(t, 'done', 1); s.txt(foot, 'closed is final', 1); s.w(1.2); });
  }
};

SC.price = {
  h: 330, alt: 'A stay of 26 hours goes through the daily maximum and the hourly price',
  build(s) {
    const c = s.box(8, 54, 384, 168, 'DailyCap', 'at most 300 per day', 'mbox'), h = s.box(206, 104, 174, 96, 'Hourly', '50 per started hour', 'pbox'), foot = s.t(200, 310, '', 'big'), a = s.t(20, 136, '', 'mono', 'start'), b = s.t(20, 164, '', 'mono', 'start'), d = s.t(293, 172, '', 'mono'), res = s.t(200, 262, '', 'huge'), q = s.item('26 h', 60, 28, 'ready', 56);
    s.step('A car stayed for 26 hours. The price rules are stacked: the outer one knows about days, the inner one about hours.', null, () => { s.pop(q); s.pop(c, .2); s.pop(h, .4); s.w(.8); });
    s.step('The outer rule cuts off the full days: one day at the maximum of 300.', 'days := int64(stay / day)', () => { s.cls(c, 'mbox on'); s.txt(a, '1 day  = 300', .2); s.txt(q, '2 h', .4); s.pop(q, .4); s.w(.8); });
    s.step('It passes the rest to the inner rule: two started hours cost 100.', ['p.Next.Fee', 'hours * p.Rate[size]'], () => { s.mv(q, 293, 132 + 6, .5); s.fade(q, 0, .2, .5); s.cls(h, 'pbox on', .5); s.txt(d, '2 × 50 = 100', .7); s.flow([[206, 160], [150, 160]], '100', 'val', .4, 1); s.txt(b, '2 hours = 100', 1.4); s.w(1.6); });
    s.step('The rest may not cost more than one day either. 100 is less than 300, so it stays. Together: 400.', 'min(rest', () => { s.cls(h, 'pbox'); s.count(res, 0, 400, .7, .1, v => Math.round(v) + ' rupees'); s.cls(c, 'mbox ok', .7); s.w(1); });
    s.step('Weekend prices or a discount card? Add another layer. The lot sees only `Fee` and never changes.', 'Next Pricing', () => { const o = s.box(2, 44, 396, 184, null, null, 'room'); s.lines.append(o.g); s.hide(o); s.fade(o, 1, .3); s.txt(foot, 'one rule wraps the other: decorator'); s.pop(foot); s.w(.7); });
  }
};

DG.bigpicture = { h: 420, alt: 'The 45 minutes of the interview: ask, model, write, extend, close',
  draw(s) {
    s.wire('M40 34V392', 'pipe'); [['0', 'Ask', 'sizes, floors, gates, price, payment', 'message-square', ''], ['5', 'Model', 'types, interfaces, one owner', 'boxes', ''], ['13', 'Write', 'choose a spot, enter, leave', 'code', ' on'], ['30', 'Extend', 'price rules, booking, many lots', 'layers', ''], ['42', 'Close', 'say what you would do next', 'circle-check', '']].forEach(([m, a, b, i, c], k) => { const y = 44 + k * 82; s.tok(m, 40, y, k === 2 ? 'run' : 'ready', 20); s.box(80, y - 30, 312, 60, null, null, 'pbox' + c); s.icon(108, y, i, 24); s.t(136, y - 4, a, 'nm', 'start'); s.t(136, y + 15, b, 'lb', 'start'); });
  } };

DG.model = { h: 250, alt: 'A class tree for vehicles against one struct with a size',
  draw(s) {
    s.t(100, 24, 'often seen', 'nm sm'); s.box(52, 38, 96, 36, 'Vehicle', null, 'pbox err', { c: 1 }); ['Bike', 'Car', 'Truck'].forEach((t, i) => { const x = 38 + i * 62; s.wire(`M100 74L${x} 112`); s.box(x - 28, 112, 56, 36, t, null, 'pbox err', { c: 1, r: 8 }); }); s.t(100, 178, 'three empty classes', 'lb'); s.t(100, 194, 'that do nothing different', 'lb'); s.wire('M200 14V206', 'dash');
    s.t(300, 24, 'enough here', 'nm sm'); s.box(222, 60, 156, 84, null, null, 'pbox ok'); s.t(300, 84, 'Vehicle', 'nm'); s.t(300, 108, 'Plate  string', 'mono'); s.t(300, 130, 'Size   Size', 'mono'); s.t(300, 178, 'different data,', 'lb'); s.t(300, 194, 'same behaviour', 'lb'); s.t(200, 236, 'a new type needs different behaviour', 'nm sm');
  } };

DG.fit = { h: 226, alt: 'Which vehicle fits into which spot',
  draw(s) {
    ['small', 'medium', 'large'].forEach((t, i) => s.t(172 + i * 84, 24, t, 'nm sm')); [['motorcycle', 1, 1, 1], ['car', 0, 1, 1], ['truck', 0, 0, 1]].forEach(([a, ...r], k) => { const y = 58 + k * 50; s.box(8, y - 20, 384, 40, null, null, 'pbox'); s.t(20, y + 5, a, 'nm sm', 'start'); r.forEach((v, i) => s.item(v ? 'yes' : 'no', 172 + i * 84, y, v ? 'done' : 'err', 44)); }); s.t(200, 210, 'one comparison: spot size ≥ vehicle size', 'nm sm');
  } };

DG.heap = { h: 236, alt: 'Three ways to find the nearest free spot and what they cost',
  draw(s) {
    [['list of all spots', 'look at each one', 'O(n)', 'pbox', 'err'], ['heap of free spots', 'nearest is on top', 'O(log n)', 'pbox ok', 'done'], ['simple stack', 'any free spot', 'O(1)', 'pbox', 'ready']].forEach(([a, b, c, k, st], i) => { const y = 38 + i * 60; s.box(8, y - 25, 384, 50, null, null, k); s.t(20, y - 2, a, 'nm sm', 'start'); s.t(20, y + 15, b, 'lb', 'start'); s.item(c, 340, y, st, 76); }); s.t(200, 212, 'if “nearest” does not matter, take the stack', 'nm sm'); s.t(200, 230, 'so ask first', 'lb');
  } };

DG.enter = { h: 214, alt: 'Three maps or structures that must agree after each entry',
  draw(s) {
    [['tickets', 'T1 → DL 01, 1-3', 'files'], ['inside', 'DL 01 → yes', 'user'], ['free spots', '1-3 is gone', 'map-pin']].forEach(([a, b, i], k) => { const x = 70 + k * 130; s.node(x, 76, i, a, null, 'chan', 112, 80); s.t(x, 136, b, 'lb'); }); s.t(200, 24, 'one entry changes three things', 'nm sm'); s.wire('M14 160H386', 'on'); s.t(200, 182, 'they must always agree,', 'nm sm'); s.t(200, 202, 'so one lock covers all three', 'nm sm');
  } };

DG.gates = { h: 226, alt: 'How long a gate, a lock and a payment take',
  draw(s) {
    [['the lock', 'about a microsecond', 4, 'done'], ['the gate opens', 'a few seconds', 200, 'ready'], ['the bank answers', 'up to many seconds', 330, 'hot']].forEach(([a, b, w, c], i) => { const y = 34 + i * 58; s.t(12, y, a, 'nm sm', 'start'); s.t(388, y, b, 'lb', 'end'); s.bar(12, y + 10, w, 14, c, 376); }); s.t(200, 214, 'the lock is not your problem, the bank is', 'nm sm');
  } };

DG.exit = { h: 236, alt: 'The exit in three parts: lock, no lock, lock',
  draw(s) {
    [['mark as paying', 'work out the fee', 'pbox on', 'lock'], ['ask the bank', 'seconds', 'parkbox', 'clock'], ['close the ticket', 'free the spot', 'pbox on', 'lock']].forEach(([a, b, c, i], k) => { const x = 70 + k * 130; s.box(x - 60, 60, 120, 78, null, null, c); s.icon(x, 80, i, 20); s.t(x, 108, a, 'nm sm'); s.t(x, 126, b, 'lb'); if (k) s.arrow(`M${x - 70 - 2} 99H${x - 60}`); s.t(x, 40, k === 1 ? 'without the lock' : 'with the lock', 'lb'); }); s.t(200, 176, 'the state “paying” protects the ticket', 'nm sm'); s.t(200, 196, 'while nobody holds the lock', 'nm sm');
  } };

DG.twice = { h: 232, alt: 'Three layers that stop a double payment',
  draw(s) {
    [['button', 'grey after the first press', 'smartphone', 'pbox'], ['ticket state', 'only active may be paid', 'files', 'pbox on'], ['key at the bank', 'same key, charged once', 'key-round', 'pbox']].forEach(([a, b, i, c], k) => { const y = 36 + k * 60; s.box(8, y - 24, 384, 48, null, null, c); s.icon(34, y, i, 22); s.t(62, y - 2, a, 'nm sm', 'start'); s.t(62, y + 15, b, 'lb', 'start'); s.t(380, y + 5, ['nice to have', 'must', 'must'][k], 'lb', 'end'); }); s.t(200, 214, 'the last one also helps when the answer got lost', 'nm sm');
  } };

DG.price = { h: 226, alt: 'Prices for some stays, with and without the daily maximum',
  draw(s) {
    ['stay', 'per hour', 'with maximum'].forEach((t, i) => s.t(70 + i * 130, 24, t, 'nm sm')); [['10 min', '0', '0'], ['61 min', '100', '100'], ['9 h', '450', '300'], ['26 h', '1,300', '400']].forEach((r, k) => { const y = 54 + k * 36; s.wire(`M12 ${y + 16}H388`); s.t(70, y + 5, r[0], 'mono'); s.t(200, y + 5, r[1], 'mono'); s.t(330, y + 5, r[2], k > 1 ? 'val' : 'mono'); }); s.t(200, 214, 'car, 50 rupees per started hour, 10 minutes free', 'nm sm');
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
