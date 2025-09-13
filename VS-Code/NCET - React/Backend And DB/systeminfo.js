import { log } from 'console';
import os from 'os';
log("platform", os.platform());
log("Architecture:", os.arch());
log("Free memory:", os.freemem());
log("Total memory:", os.totalmem());
log("Hostname:",os.hostname());
log("Uptime:", os.uptime() , "seconds");