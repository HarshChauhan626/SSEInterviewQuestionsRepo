{
const GUIDE = {"key":"guide-lld-job-scheduler"};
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
  h: 372, alt: 'Two jobs on a time line of one minute, with bars where they run and marks where a start was skipped',
  params: [{ k: 'long', label: 'Job A needs', opts: ['4 s', '14 s'], def: '14 s' }, { k: 'slots', label: 'Jobs at the same time', opts: [1, 2], def: 2 }],
  build(s) {
    const D = s.p.long === '4 s' ? 4 : 14, K = s.p.slots, X = t => 40 + t * 5.6, y = { A: 96, B: 186 }, ev = [], run = {}, skip = []; let busy = [];
    [10, 20, 30, 40, 50].forEach(t => ev.push([t, 'A', D])); [[20, 12], [50, 12]].forEach(([t, d]) => ev.push([t, 'B', d])); ev.sort((a, b) => a[0] - b[0] || (a[1] < b[1] ? -1 : 1));
    const R = []; ev.forEach(([t, j, d]) => { if (run[j] > t) { skip.push([t, j]); return; } busy = busy.filter(e => e > t).sort((a, b) => a - b); const st = busy.length < K ? t : busy[busy.length - K]; busy.push(st + d); run[j] = st + d; R.push([t, st, d, j]); });
    s.t(8, 40, 'A every 10 seconds,', 'nm sm', 'start'); s.t(150, 40, `needs ${D} seconds`, 'lb', 'start'); s.t(8, 142, 'B every 30 seconds,', 'nm sm', 'start'); s.t(150, 142, 'needs 12 seconds', 'lb', 'start'); ['A', 'B'].forEach(j => { s.t(12, y[j] + 5, j, 'nm'); s.wire(`M${X(0)} ${y[j] + 18}H392`); }); [0, 10, 20, 30, 40, 50, 60].forEach(t => { s.t(X(t), 238, t, 'lb'); }); s.t(216, 256, 'seconds', 'lb');
    const now = s.wire(`M${X(0)} 62V116M${X(0)} 156V206`, 'on'), B = R.map(([t, st, d, j]) => ({ w: s.bar(X(t), y[j] - 6, 0, 12, 'idle'), b: s.bar(X(st), y[j] - 12, 0, 24, j === 'A' ? 'run' : 'ready'), t, st, d })), S = skip.map(([t, j]) => { const o = s.item('✕', X(t), y[j] - 28, 'hot', 20); s.hide(o); return [t, o]; }), foot = s.t(200, 350, '', 'big'), sub = s.t(200, 306, '', 'mono'); const v = .07; let at = 0;
    const go = to => { s.mv(now, (to) * 5.6, 0, (to - at) * v, 0, linear); B.forEach(q => { if (q.st > q.t && q.t >= at && q.t < to) s.wd(q.w, (q.st - q.t) * 5.6, (q.st - q.t) * v, (q.t - at) * v, linear); const e = Math.min(q.st + q.d, 63), a = Math.max(q.st, at), z = Math.min(e, to); if (z > a) s.wd(q.b, (z - q.st) * 5.6, (z - a) * v, (a - at) * v, linear); }); S.forEach(([t, o]) => { if (t >= at && t < to) { s.fade(o, 1, .1, (t - at) * v); s.pop(o, (t - at) * v + .05); } }); s.w((to - at) * v + .3); at = to; };
    s.step('Two jobs with a plan. The line shows the time. At the beginning, nothing is due.', null, () => { s.w(.5); });
    s.step(D > 10 ? 'At 10, A starts. At 20 it would be due again, but it is still running. This start is skipped, and A does not run twice at once.' : 'At 10, A starts. It is finished long before 20, so it starts again on time.', null, () => { go(27); });
    s.step(K === 1 ? 'Only one job may run at a time. So a job that is due has to wait for a free place. The thin grey bar shows this.' : 'There are two places. A and B run next to each other and do not disturb each other.', null, () => { go(48); });
    s.step('The plan always counts from the beginning, not from the end of the last run. So A stays on 10, 20, 30, whatever happens.', null, () => { go(60); });
    const late = R.filter(q => q[1] > q[0]).length;
    s.step(`In one minute: ${R.filter(q => q[3] === 'A').length} runs of A, ${R.filter(q => q[3] === 'B').length} of B, ${skip.length} skipped, ${late} started late. Change the settings and compare.`, null, () => { s.txt(sub, `skipped ${skip.length}, late ${late}`); s.txt(foot, D > 10 ? 'too slow for its own plan' : K === 1 && late ? 'one place is not enough' : 'everything on time'); s.pop(foot); s.w(.6); });
  }
};

SC.loop = {
  h: 366, alt: 'One loop sleeps until the first job is due and is woken when an earlier one is added',
  build(s) {
    const lab = s.t(8, 28, '', 'nm', 'start'), H = [['mail', '9:00', 200, 78, 'run'], ['report', '12:00', 120, 134, 'ready'], ['backup', '23:00', 280, 134, 'ready']], w1 = s.wire('M180 92L140 120'), w2 = s.wire('M220 92L260 120'), o = H.map(([n, t, x, y, c]) => s.box(x - 52, y - 20, 104, 42, n, t, 'pbox', { c: 1 })), nw = s.box(8, 58, 84, 42, 'call', '8:30', 'pbox', { c: 1 }), lp = s.box(110, 222, 180, 60, 'the loop', 'sleeps until 9:00', 'mbox', { c: 1 }), ck = s.t(344, 256, '8:00', 'val'), foot = s.t(200, 346, '', 'big'), sub = s.t(200, 312, '', 'mono'); s.hide(nw);
    s.step('Ten thousand jobs, each with its next time. Which one has to be started now?', null, () => { o.forEach((q, i) => s.pop(q, i * .15)); s.w(.8); });
    s.step('Look at all of them every second? That is ten thousand looks for nothing. And with a pause of a second, every job starts a little late.', null, () => { s.txt(lab, 'look at all, all the time'); s.txt(lp.s, 'looks, looks, looks', .1); s.cls(lp, 'mbox warn', .1); s.count(sub, 0, 10000, 1, .2, v => Math.round(v) + ' looks per second'); s.w(1.4); });
    s.step('Put them into a heap, ordered by time. The first one is always on top. The loop looks at it once and sleeps exactly until then.', 's.startDue(ctx, &wg)', () => { s.txt(lab, 'sleep until the first one'); s.txt(sub, ''); s.cls(lp, 'mbox'); s.txt(lp.s, 'sleeps until 9:00', .2); s.cls(o[0], 'pbox on', .2); s.pop(o[0], .3); s.txt(foot, 'one look, one sleep', .4); s.w(.9); });
    s.step('Now somebody adds a job for 8:30. But the loop sleeps until 9. It would be half an hour late.', null, () => { s.show(nw, .1); s.pop(nw, .2); s.shake(lp, .6); s.txt(foot, 'who wakes the loop?', .6); s.w(1); });
    s.step('`Add` leaves a note in a box. The loop waits for two things, the time and the note. It wakes up, looks again and sleeps until 8:30.', ['time.After(sleep)', '<-s.news'], () => { s.flow([[50, 102], [50, 252], [106, 252]], 'note', 'run', .7, .1); s.cls(lp, 'mbox on', .8); s.mv(nw, 200, 79, .5, .9); s.mv(o[0], 120, 135, .5, .9); s.mv(o[1], 120, 190, .5, .9); s.cls(o[0], 'pbox', .9); s.cls(nw, 'pbox on', 1.3); s.txt(lp.s, 'sleeps until 8:30', 1.3); s.txt(foot, 'woken up, looked again', 1.3); s.w(1.8); });
  }
};

SC.drift = {
  h: 340, alt: 'Counting from the end of the last run moves all later times, counting from the start does not',
  build(s) {
    const X = t => 30 + t * 8.2, rows = [90, 200], N = ['pause after each run', 'count from the start'].map((n, i) => s.t(8, rows[i] - 32, n, 'nm sm', 'start')); rows.forEach(y => { s.wire(`M${X(0)} ${y + 14}H392`); [0, 10, 20, 30, 40].forEach(t => { s.wire(`M${X(t)} ${y + 10}v8`); s.t(X(t), y + 32, t, 'lb'); }); });
    const A = [10, 23, 36], Bt = [10, 20, 30, 40], a = A.map(t => s.bar(X(t), rows[0] - 10, 0, 20, 'hot')), b = Bt.map(t => s.bar(X(t), rows[1] - 10, 0, 20, 'done')), foot = s.t(200, 320, '', 'big'), sub = s.t(200, 278, '', 'mono');
    s.step('A job every 10 minutes. It needs 3 minutes itself. When is the second run?', null, () => { N.forEach((n, i) => s.pop(n, i * .2)); s.w(.6); });
    s.step('The usual loop: run, then sleep 10 minutes, then again. So the second run is at 23, the third at 36.', null, () => { a.forEach((q, i) => s.wd(q, 25, .3, .1 + i * .5)); s.txt(sub, '10, 23, 36, 49 …', .6); s.w(1.6); });
    s.step('After a day, nobody knows when it runs. “Every hour, on the hour” has become “somewhere in the hour”. This is called drift.', null, () => { s.shake(a[2], .1); s.txt(foot, 'each run moves all the next ones', .1); s.w(.8); });
    s.step('Better: the plan has a fixed start. The next time is start plus 1, 2, 3 times the gap. How long the job took does not matter.', ['e.Start.Add(n * e.Gap)', 't.Sub(e.Start)/e.Gap + 1'], () => { s.txt(foot, ''); b.forEach((q, i) => s.wd(q, 25, .3, .1 + i * .35)); s.txt(sub, 'start + n × gap', .3); s.txt(foot, '10, 20, 30, 40', 1.3); s.w(1.7); });
    s.step('The plan is only a question with an answer: what is the next time after now? It knows nothing about running. So it is easy to test.', 'Next(t time.Time) time.Time', () => { s.txt(sub, 'Next(33) = 40'); s.pop(b[3], .1); s.txt(foot, 'a plan is a pure function', .2); s.w(.7); });
  }
};

SC.missed = {
  h: 340, alt: 'After a pause of an hour a job runs once and not sixty times',
  build(s) {
    const lab = s.t(8, 28, '', 'nm', 'start'), X = t => 24 + t * 4.4, y = 116, off = s.bar(X(10), y - 26, 0, 52, 'idle'), ot = s.t(X(40), y - 38, '', 'lb'); s.wire(`M${X(0)} ${y + 34}H392`); [0, 10, 70, 80].forEach(t => s.t(X(t), y + 52, t, 'lb'));
    const T = Array.from({ length: 16 }, (_, i) => i * 5 + 2.5), tick = T.map(t => s.item('', X(t), y, 'ready', 8)), first = [X(0) + 11, X(7.5)], burst = Array.from({ length: 12 }, (_, i) => s.item('', 326 + (i % 6) * 10, 200 + (i / 6 | 0) * 26, 'err', 8)), one = s.item('1 ×', 344, 224, 'run', 40), foot = s.t(200, 320, '', 'big'), sub = s.t(150, 230, '', 'mono'), res = s.t(344, 262, '', 'lb'); s.hide([...burst, one, ...tick]); const live = tick.filter((_, i) => T[i] < 10 || T[i] > 70), dead = tick.filter((_, i) => T[i] > 10 && T[i] < 70);
    s.step('A job runs every minute. After ten minutes, the server is switched off for an hour.', null, () => { tick.slice(0, 2).forEach((q, i) => s.show(q, i * .2, .1)); s.wd(off, 264, .7, .5); s.txt(ot, 'switched off', .8); s.w(1.4); });
    s.step('Sixty starts were missed. The server is back. What now?', null, () => { dead.forEach((q, i) => { s.fade(q, .3, .1, i * .04); }); s.txt(sub, '60 starts missed', .5); s.txt(foot, 'ask what the job is for', .6); s.w(1); });
    s.step('Naive: the old time plus one minute, is it due? Yes. Again plus one minute, also due. So the job runs sixty times in a row.', null, () => { s.txt(lab, 'next = next + 1 minute'); s.txt(foot, ''); burst.forEach((q, i) => s.show(q, .1 + i * .06, .08)); burst.forEach(q => s.shake(q, .9)); s.txt(res, '60 runs at once', .8); s.w(1.3); });
    s.step('Better: ask the plan for the next time after now, not after the old time. The job runs once, and then it is on time again.', 't.Sub(e.Start)/e.Gap + 1', () => { s.txt(lab, 'next = first time after now'); s.fade(burst, 0, .2); s.show(one, .3); s.pop(one, .4); s.txt(res, 'one run', .4); live.slice(2).forEach((q, i) => s.show(q, .6 + i * .2, .1)); s.txt(foot, 'catch up once, then go on', .7); s.w(1.3); });
    s.step('For “clean up old files”, one run is right. For “write the bill of each hour”, every single one matters. Then the job must know its time, and you do want sixty.', null, () => { s.txt(sub, 'clean up: once'); s.txt(res, 'bills: every hour'); s.txt(foot, 'the interviewer has to decide this'); s.w(.7); });
  }
};

SC.overlap = {
  h: 352, alt: 'A job that is still running is not started a second time',
  build(s) {
    const lab = s.t(8, 28, '', 'nm', 'start'), X = t => 30 + t * 7, Y = [84, 118, 152], bars = [[10, 25], [20, 25], [30, 20]].map(([t, d], i) => s.bar(X(t), Y[i] - 11, 0, 22, i ? 'err' : 'run')), t2 = s.bar(X(40), Y[0] - 11, 0, 22, 'run'), sk = [20, 30].map(t => s.item('skip', X(t) + 12, 152, 'hot', 40)), foot = s.t(200, 332, '', 'big'), sub = s.t(200, 262, '', 'mono'); s.wire('M30 178H392'); [0, 10, 20, 30, 40, 50].forEach(t => s.t(X(t), 196, t, 'lb')); s.t(200, 216, 'minutes', 'lb'); s.hide(sk);
    s.step('A job starts every 10 minutes. Usually it needs 2. Today the database is slow, and it needs 25.', null, () => { s.wd(bars[0], 70, .5, .1); s.w(.9); });
    s.step('At 20, the next one starts, although the first is still running. At 30 a third one. They all work on the same data.', null, () => { s.txt(lab, 'start every time'); s.wd(bars[0], 175, 1, .1); s.wd(bars[1], 140, .9, .2); s.wd(bars[2], 90, .7, .5); s.txt(foot, 'three at once: the database gets slower still', 1); s.w(1.5); });
    s.step('So the scheduler looks: is this job still running? Then this start is skipped and counted.', '// not nil: running', () => { s.txt(lab, 'skip while it is running'); s.txt(foot, ''); s.wd(bars[1], 0, .15); s.wd(bars[2], 0, .15); s.show(sk, .3); s.pop(sk, .4); s.txt(sub, 'skipped: 2', .5); s.w(.9); });
    s.step('At 40 the first one is finished, and the job starts again on time. Its plan did not move.', null, () => { s.wd(t2, 14, .3, .2); s.txt(foot, 'never twice at once', .4); s.w(.8); });
    s.step('The number is important. A job that is skipped again and again is too slow for its plan, and somebody should know that.', 'Skipped      int', () => { s.pop(sub); s.txt(foot, 'skip, but do not hide it'); s.w(.6); });
  }
};

SC.slots = {
  h: 362, alt: 'At midnight fifty jobs are due. Slots limit how many run at once, and the loop never waits',
  build(s) {
    const lab = s.t(8, 28, '', 'nm', 'start'), lp = s.box(8, 62, 104, 60, 'the loop', 'starts jobs', 'mbox', { c: 1 }), J = Array.from({ length: 12 }, (_, i) => s.item('', 150 + (i % 4) * 26, 68 + (i / 4 | 0) * 26, 'ready', 20)), pl = [0, 1, 2].map(i => s.slots(326, 66 + i * 40, 1, 0, 100, 32)), cap = s.t(326, 40, 'slots: 3', 'nm sm'), foot = s.t(200, 342, '', 'big'), sub = s.t(200, 226, '', 'mono'), sub2 = s.t(200, 256, '', 'mono');
    s.step('It is midnight. Everybody likes round numbers, so fifty jobs are due at the same second.', null, () => { J.forEach((q, i) => s.pop(q, i * .04)); s.txt(sub, '50 jobs, all at 00:00', .4); s.w(.9); });
    s.step('Run them one after the other in the loop? Then one slow job stops all others, and also the loop itself.', null, () => { s.txt(lab, 'inside the loop'); s.cls(lp, 'mbox err', .3); s.txt(lp.s, 'waits for job 1', .3); s.cls(J.slice(1), 'idle', .4); s.txt(foot, 'one slow job, everything stops', .5); s.w(1); });
    s.step('All fifty at once? Then the database gets fifty heavy queries in one second.', null, () => { s.txt(lab, 'all at once'); s.cls(lp, 'mbox'); s.txt(lp.s, 'starts jobs'); s.cls(J, 'err', .2); J.forEach(q => s.shake(q, .3)); s.txt(foot, 'a storm at midnight', .4); s.w(1); });
    s.step('The middle way. Each job gets a goroutine, so the loop is free at once. But before the work, it needs one of three places.', ['s.slots <- struct{}{}', '<-s.slots'], () => { s.txt(lab, 'three places'); s.txt(foot, ''); s.cls(J, 'ready'); s.pop(cap); [0, 1, 2].forEach(i => { s.mv(J[i], 326, 66 + i * 40, .4, .2 + i * .15); s.cls(J[i], 'run', .6 + i * .15); }); s.txt(sub, 'running 3, waiting 47', .8); s.w(1.3); });
    s.step('When one is finished, it gives its place back and the next one takes it. All get their turn, and never more than three at a time.', null, () => { [0, 1, 2].forEach(i => { s.cls(J[i], 'done', .1 + i * .3); s.fade(J[i], 0, .15, .3 + i * .3); s.mv(J[i + 3], 326, 66 + i * 40, .3, .5 + i * .3); s.cls(J[i + 3], 'run', .8 + i * .3); }); s.txt(sub, 'running 3, waiting 44', 1.4); s.txt(foot, 'many jobs, small load', 1.5); s.w(1.9); });
    s.step('Better still, spread them. Give each job a fixed small shift, for example from its name. Then midnight is no rush hour any more.', null, () => { s.txt(sub, 'mail 00:00:07, report 00:00:31'); s.txt(sub2, 'always the same shift for the same job'); s.txt(foot, 'spread what does not have to be exact'); s.w(.7); });
  }
};

SC.remove = {
  h: 372, alt: 'A job knows its place in the heap, so it can be removed without searching',
  build(s) {
    const lab = s.t(8, 28, '', 'nm', 'start'), P = [[200, 78], [120, 134], [280, 134], [80, 190], [160, 190]], E = [[0, 1], [0, 2], [1, 3], [1, 4]].map(([a, b]) => s.wire(`M${P[a][0]} ${P[a][1] + 16}L${P[b][0]} ${P[b][1] - 16}`)), V = ['9:00', '9:30', '11:00', '10:00', '12:00'], o = V.map((v, i) => s.item(v, P[i][0], P[i][1], i ? 'ready' : 'run', 56)), ix = P.map(([x, y], i) => s.t(x + 38, y + 4, i, 'lb')), map = s.box(300, 176, 92, 62, 'jobs', 'by ID', 'chan', { c: 1 }), eye = s.icon(60, 78, 'search', 24), foot = s.t(200, 352, '', 'big'), sub = s.t(200, 292, '', 'mono'); s.hide(eye);
    s.step('The user deletes the job of 9:30. It is somewhere in the heap. How do we find it?', null, () => { s.cls(o[1], 'hot', .2); s.pop(o[1], .2); s.pop(map, .3); s.w(.7); });
    s.step('A heap is only good at finding the first one. To find another, you have to look at all of them.', null, () => { s.txt(lab, 'search'); s.fade(eye, 1, .1); P.forEach(([x, y], i) => s.mv(eye, x - 40, y, .2, .1 + i * .28)); s.txt(foot, 'O(n) for each delete', 1.2); s.w(1.6); });
    s.step('So each job remembers its own place. Whenever the heap swaps two jobs, both write down their new number.', 'q[i].index, q[j].index = i, j', () => { s.txt(lab, 'remember the place'); s.fade(eye, 0, .1); s.txt(foot, ''); ix.forEach((t, i) => s.pop(t, .1 + i * .1)); s.txt(sub, 'job.index = 1', .4); s.w(1); });
    s.step('Now: the ID gives the job, the job gives the place. The last one in the heap takes the empty place and moves to where it belongs.', 'heap.Remove(&s.queue, it.index)', () => { s.fade(o[1], 0, .25, .2); s.mv(o[4], P[1][0], P[1][1], .4, .5); s.mv(o[4], P[3][0], P[3][1], .35, 1.1); s.mv(o[3], P[1][0], P[1][1], .35, 1.1); s.fade([E[3], ix[4]], 0, .2, .6); s.txt(sub, ''); s.txt(foot, 'O(log n), without a search', 1.4); s.w(1.8); });
    s.step('And if the job is running at this moment? Then its context ends. A well-written job looks at the context and stops soon.', 'it.stop()', () => { s.txt(sub, 'ctx.Done()'); s.pop(sub); s.txt(foot, 'you can ask a goroutine to stop, not force it'); s.w(.7); });
  }
};

SC.lease = {
  h: 384, alt: 'A machine gets a job for one minute only, with a token. An old token is refused',
  build(s) {
    const M = [['machine 1', 60], ['machine 2', 340]].map(([n, x]) => s.node(x, 70, 'server', n, '–', 'pbox', 104, 84)), tb = s.box(110, 170, 180, 86, 'job “bills”', '', 'chan'), t1 = s.t(126, 222, 'free', 'mono', 'start'), t2 = s.t(126, 242, 'token 6', 'mono', 'start'), ck = s.t(200, 60, '', 'val'), foot = s.t(200, 364, '', 'big'), sub = s.t(200, 304, '', 'mono');
    const go = (i, l, c, at) => s.flow([[M[i] && [60, 340][i], 114], [i ? 262 : 138, 168]], l, c, .5, at), back = (i, l, c, at) => s.flow([[i ? 262 : 138, 168], [[60, 340][i], 114]], l, c, .5, at);
    s.step('Two machines run the same scheduler, so that one may fail. But the bills must not be written twice.', null, () => { M.forEach((m, i) => s.pop(m, i * .2)); s.pop(tb, .4); s.w(.9); });
    s.step('Both ask the database. It gives the job to one of them, and only for one minute. This is a lease. Each lease has a new number, the token.', 'lease_until = now()', () => { go(0, 'mine?', 'ready', .1); go(1, 'mine?', 'ready', .2); back(0, '7', 'run', .8); s.txt(t1, 'until 10:01', .8); s.txt(t2, 'token 7', .8); s.txt(M[0].s, 'token 7', 1.3); s.cls(M[0], 'pbox on', 1.3); s.txt(ck, '10:00', .8); s.w(1.7); });
    s.step('Machine 1 hangs. A lock would now be closed for ever. A lease simply ends, and machine 2 gets the job with token 8.', 'lease_until < now()', () => { s.cls(M[0], 'pbox err', .1); s.txt(M[0].s, 'hangs', .1); s.txt(ck, '10:01', .6); s.pop(ck, .6); go(1, 'mine?', 'ready', .8); back(1, '8', 'run', 1.4); s.txt(t1, 'until 10:02', 1.4); s.txt(t2, 'token 8', 1.4); s.txt(M[1].s, 'token 8', 1.9); s.cls(M[1], 'pbox on', 1.9); s.w(2.3); });
    s.step('Now machine 1 wakes up. It does not know that time has passed, and wants to write “finished”, with its old token 7.', null, () => { s.cls(M[0], 'pbox', .1); s.txt(M[0].s, 'token 7', .1); go(0, '7', 'err', .4); s.shake(tb, .9); s.txt(sub, '7 is not 8: refused', .9); s.w(1.4); });
    s.step('The database compares the numbers. The old one changes nothing. Only machine 2 can finish the job.', null, () => { s.cls(M[0], 'pbox err', .1); s.txt(M[0].s, 'too late', .1); go(1, '8', 'done', .3); s.cls(tb, 'chan ok', .8); s.txt(t1, 'next: tomorrow', .8); s.txt(sub, '8 is 8: finished', .8); s.txt(foot, 'a lease for time, a token for truth', .9); s.w(1.4); });
    s.step('One gap stays: machine 1 may have written half of the bills already. So the job itself must also be harmless when it runs again.', null, () => { s.txt(sub, 'one bill per customer and month'); s.txt(foot, 'at least once, and harmless'); s.w(.7); });
  }
};

DG.bigpicture = { h: 420, alt: 'The 45 minutes of the interview: ask, model, write, extend, close',
  draw(s) {
    s.wire('M40 34V392', 'pipe'); [['0', 'Ask', 'plans, long jobs, missed times', 'message-square', ''], ['5', 'Model', 'job, plan, one function: Next', 'boxes', ''], ['12', 'Write', 'a heap, one loop, a way to wake it', 'code', ' on'], ['28', 'Extend', 'places, removing, several machines', 'layers', ''], ['42', 'Close', 'say what you would do next', 'circle-check', '']].forEach(([m, a, b, i, c], k) => { const y = 44 + k * 82; s.tok(m, 40, y, k === 2 ? 'run' : 'ready', 20); s.box(80, y - 30, 312, 60, null, null, 'pbox' + c); s.icon(108, y, i, 24); s.t(136, y - 4, a, 'nm', 'start'); s.t(136, y + 15, b, 'lb', 'start'); });
  } };

DG.loop = { h: 246, alt: 'The loop: start what is due, then wait for the time, a note or the end',
  draw(s) {
    s.box(110, 10, 180, 56, 'start what is due', 'look at the top', 'pbox on', { c: 1 }); s.arrow('M200 68V94', 'ar on'); s.box(110, 98, 180, 40, 'wait for one of three', null, 'pbox', { c: 1 }); [['the time', 60, 'ready'], ['a note', 200, 'ready'], ['the end', 340, 'err']].forEach(([t, x, c]) => { s.item(t, x, 176, c, 84); s.wire(`M200 140L${x} 162`); }); s.arrow('M20 176C0 40 40 38 104 38'); s.t(200, 216, 'after the time or a note: from the top', 'nm sm'); s.t(200, 236, 'after the end: wait for running jobs, then leave', 'lb');
  } };

DG.drift = { h: 236, alt: 'Three kinds of plans behind one method',
  draw(s) {
    s.box(130, 10, 140, 48, 'Plan', 'Next(after)', 'pbox on', { c: 1 }); [['At', 'once', '1 May, 9:00'], ['Every', 'gap', 'start + n × gap'], ['Daily', 'clock', '9:00 in Delhi']].forEach(([a, b, e], i) => { const x = 8 + i * 131; s.wire(`M200 60L${x + 61} 96`); s.box(x, 98, 122, 54, a, b, 'chan', { c: 1 }); s.t(x + 61, 174, e, 'lb'); }); s.t(200, 206, 'a day can have 23 or 25 hours,', 'nm sm'); s.t(200, 226, 'so “daily” is not “every 24 hours”', 'nm sm');
  } };

DG.missed = { h: 230, alt: 'Three answers to missed starts and when each one is right',
  draw(s) {
    [['forget them', 'refresh a cache', 'pbox'], ['run once', 'clean up, send a report', 'pbox on'], ['run each one', 'a bill for every hour', 'pbox']].forEach(([a, b, c], i) => { const y = 12 + i * 60; s.box(8, y, 384, 52, null, null, c); s.t(22, y + 31, a, 'nm sm', 'start'); s.t(378, y + 31, b, 'lb', 'end'); }); s.t(200, 212, 'our code runs once. Say it, and ask', 'nm sm');
  } };

DG.overlap = { h: 240, alt: 'What to do when a job is due but still running',
  draw(s) {
    [['start it anyway', 'both write the same data', 'circle-x', 'pbox err'], ['skip and count', 'good for most jobs', 'circle-check', 'pbox ok'], ['remember one more run', 'good when new data must be seen', 'clock', 'pbox']].forEach(([a, b, i, c], k) => { const y = 12 + k * 62; s.box(8, y, 384, 54, null, null, c); s.icon(36, y + 27, i, 24); s.t(66, y + 24, a, 'nm sm', 'start'); s.t(66, y + 42, b, 'lb', 'start'); }); s.t(200, 222, 'never keep a queue of the same job', 'nm sm');
  } };

DG.slots = { h: 236, alt: 'One goroutine per job, but only a few places for work',
  draw(s) {
    s.box(8, 40, 100, 100, 'loop', 'never waits', 'mbox', { c: 1 }); s.arrow('M110 90H142', 'ar on'); s.box(146, 40, 110, 100, null, null, 'chan'); s.t(201, 30, 'goroutines', 'nm sm'); [0, 1, 2, 3, 4, 5].forEach(i => s.tok('', 176 + (i % 3) * 25, 74 + (i / 3 | 0) * 32, 'ready', 8)); s.arrow('M258 90H288', 'ar on'); s.t(340, 30, 'places', 'nm sm'); [0, 1, 2].forEach(i => s.item('works', 340, 56 + i * 34, 'run', 90)); s.t(200, 178, 'a goroutine costs a few kilobytes,', 'nm sm'); s.t(200, 198, 'a heavy query costs the database', 'nm sm'); s.t(200, 224, 'so limit the work, not the goroutines', 'lb');
  } };

DG.remove = { h: 226, alt: 'Map and heap point to the same job',
  draw(s) {
    s.box(8, 34, 110, 110, 'map', 'find by ID', 'pbox', { c: 1 }); s.box(282, 34, 110, 110, 'heap', 'find the first', 'pbox', { c: 1 }); s.box(146, 48, 108, 82, 'job', 'index = 3', 'pbox on', { c: 1 }); s.arrow('M120 89H142', 'ar on'); s.arrow('M280 89H258', 'ar on'); s.t(200, 180, 'two ways to the same thing, like in an', 'nm sm'); s.t(200, 200, 'LRU cache with a map and a list', 'nm sm');
  } };

DG.lease = { h: 244, alt: 'A lock can stay closed for ever, a lease ends by itself, a token shows who is current',
  draw(s) {
    [['lock', 'owner dies: closed for ever', 'circle-x', 'pbox err'], ['lease', 'ends by itself, but the old owner may wake up', 'clock', 'pbox warn'], ['lease + token', 'the old owner is recognised', 'circle-check', 'pbox ok']].forEach(([a, b, i, c], k) => { const y = 12 + k * 62; s.box(8, y, 384, 54, null, null, c); s.icon(36, y + 27, i, 24); s.t(66, y + 24, a, 'nm sm', 'start'); s.t(66, y + 42, b, 'lb', 'start'); }); s.t(200, 226, 'the token has a name: fencing token', 'nm sm');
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
