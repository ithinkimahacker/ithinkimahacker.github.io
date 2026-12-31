// The tool list, in the order it shows on the page. To add a tool, put one line in the right file.
import people from './people.js';
import places from './places.js';
import internet from './internet.js';
import records from './records.js';
import { threats, more } from './more.js';

export const GROUPS = [people, places, internet, records, threats, more];
