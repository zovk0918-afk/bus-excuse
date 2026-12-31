import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "Sorry, I saw you waving, but a passenger was arguing with my ticket machine in the mirror, and by the time I looked back my timetable had decided we should both pretend it never happened.\n");
