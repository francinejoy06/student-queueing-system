# Deployment Record — Student Queueing System

DEPLOYMENT  1
Date        December 17, 2026, 10:06 PM PST   By   Abanes, Francine Joy; Dimacali, Edgardo; Tominio, Angel
Commit      <Commit      2d4e7d2 (main)>(feat/lab-1-3-deployment / main)
Target      Render / student-queueing-system (connected to TiDB Cloud Serverless test DB)
Changes     Configured environment-based settings, helmet security headers, trust proxy, production cookies, SSL-enabled MySQL/TiDB session store (express-mysql-session), /health endpoint, and documentation
Schema      applied db/schema.sql (and ran scripts/seed.js)
Smoke       /health 200 · login OK · main task OK · privileged action OK · logout redirect OK
Rollback    In Render Dashboard, open student-queueing-system -> Events, locate the previous "Deploy live" entry, and click Rollback (or revert the commit in Git and push)
